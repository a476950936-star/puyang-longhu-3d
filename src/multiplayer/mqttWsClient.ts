export type MqttConnState = 'connecting' | 'connected' | 'disconnected';

export interface MqttBrokerSpec {
  url: string;
  label: string;
}

export const DEFAULT_MQTT_BROKERS: MqttBrokerSpec[] = [
  { url: 'wss://broker.emqx.io:8084/mqtt', label: 'EMQX' },
  { url: 'wss://broker.hivemq.com:8884/mqtt', label: 'HiveMQ' },
];

export interface MqttWillSpec {
  topic: string;
  payload: string;
}

export interface MqttWsClientOptions {
  clientId: string;
  brokers?: MqttBrokerSpec[];
  keepAliveSec?: number;
  will?: MqttWillSpec;
  onStateChange?: (state: MqttConnState, brokerLabel: string) => void;
  onMessage?: (topic: string, payload: string) => void;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function encodeUtf8String(str: string): Uint8Array {
  const bytes = textEncoder.encode(str);
  const out = new Uint8Array(2 + bytes.length);
  out[0] = (bytes.length >> 8) & 0xff;
  out[1] = bytes.length & 0xff;
  out.set(bytes, 2);
  return out;
}

function encodeRemainingLength(len: number): number[] {
  const bytes: number[] = [];
  let x = len;
  do {
    let encoded = x % 128;
    x = Math.floor(x / 128);
    if (x > 0) encoded |= 0x80;
    bytes.push(encoded);
  } while (x > 0);
  return bytes;
}

function buildPacket(firstByte: number, chunks: Uint8Array[]): Uint8Array {
  let remaining = 0;
  for (const c of chunks) remaining += c.length;
  const remBytes = encodeRemainingLength(remaining);
  const packet = new Uint8Array(1 + remBytes.length + remaining);
  packet[0] = firstByte;
  let offset = 1;
  for (const b of remBytes) {
    packet[offset++] = b;
  }
  for (const c of chunks) {
    packet.set(c, offset);
    offset += c.length;
  }
  return packet;
}

/**
 * 零外部依赖的轻量级 MQTT 3.1.1 over WebSocket (WSS) 客户端
 * 支持 CleanSession、LWT 遗嘱消息、自动主备 Broker 轮换与流式分包解析
 */
export class MqttWsClient {
  private readonly brokers: MqttBrokerSpec[];
  private readonly keepAliveSec: number;
  private ws: WebSocket | null = null;
  private state: MqttConnState = 'disconnected';
  private brokerIdx = 0;
  private retryStep = 0;
  private manualClosed = false;
  private nextPacketId = 1;

  private willSpec: MqttWillSpec | undefined;
  private subscribedTopics = new Set<string>();
  private rxBuffer = new Uint8Array(0);
  private pingTimer: number | null = null;
  private reconnectTimer: number | null = null;
  private connectTimeoutTimer: number | null = null;

  constructor(private readonly options: MqttWsClientOptions) {
    this.brokers = options.brokers && options.brokers.length > 0 ? options.brokers : DEFAULT_MQTT_BROKERS;
    this.keepAliveSec = options.keepAliveSec ?? 25;
    this.willSpec = options.will;
  }

  public getState(): MqttConnState {
    return this.state;
  }

  public getBrokerLabel(): string {
    return this.brokers[this.brokerIdx]?.label ?? 'MQTT';
  }

  public setWill(will: MqttWillSpec | undefined): void {
    this.willSpec = will;
  }

  public connect(): void {
    this.manualClosed = false;
    this.clearTimers();
    this.openSocket();
  }

  public disconnect(sendGraceful = true): void {
    this.manualClosed = true;
    this.clearTimers();
    if (this.ws) {
      try {
        if (sendGraceful && this.ws.readyState === WebSocket.OPEN && this.state === 'connected') {
          this.ws.send(new Uint8Array([0xe0, 0x00])); // MQTT DISCONNECT
        }
        this.ws.onopen = null;
        this.ws.onmessage = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
        this.ws.close();
      } catch {
        // 忽略关闭异常
      }
      this.ws = null;
    }
    this.rxBuffer = new Uint8Array(0);
    this.updateState('disconnected');
  }

  public subscribe(topic: string): void {
    this.subscribedTopics.add(topic);
    if (this.ws && this.ws.readyState === WebSocket.OPEN && this.state === 'connected') {
      this.sendSubscribe(topic);
    }
  }

  public unsubscribeAllLocal(): void {
    this.subscribedTopics.clear();
  }

  public publish(topic: string, payload: string): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || this.state !== 'connected') {
      return false;
    }
    const topicBytes = encodeUtf8String(topic);
    const payloadBytes = textEncoder.encode(payload);
    const pkt = buildPacket(0x30, [topicBytes, payloadBytes]); // QoS 0
    try {
      this.ws.send(pkt);
      return true;
    } catch {
      return false;
    }
  }

  private updateState(next: MqttConnState): void {
    if (this.state === next && next !== 'connecting') return;
    this.state = next;
    this.options.onStateChange?.(next, this.getBrokerLabel());
  }

  private clearTimers(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.connectTimeoutTimer !== null) {
      window.clearTimeout(this.connectTimeoutTimer);
      this.connectTimeoutTimer = null;
    }
  }

  private openSocket(): void {
    if (this.manualClosed) return;
    if (this.ws) {
      try {
        this.ws.onopen = null;
        this.ws.onmessage = null;
        this.ws.onerror = null;
        this.ws.onclose = null;
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }

    this.rxBuffer = new Uint8Array(0);
    const broker = this.brokers[this.brokerIdx];
    this.updateState('connecting');

    let ws: WebSocket;
    try {
      ws = new WebSocket(broker.url, ['mqtt']);
    } catch {
      this.scheduleReconnect(true);
      return;
    }
    ws.binaryType = 'arraybuffer';
    this.ws = ws;

    this.connectTimeoutTimer = window.setTimeout(() => {
      if (this.state !== 'connected' && !this.manualClosed) {
        try {
          ws.close();
        } catch {
          // ignore
        }
      }
    }, 6000);

    ws.onopen = () => {
      if (this.ws !== ws || this.manualClosed) return;
      this.sendConnectPacket();
    };

    ws.onmessage = (ev) => {
      if (this.ws !== ws || this.manualClosed) return;
      if (ev.data instanceof ArrayBuffer) {
        this.appendBytes(new Uint8Array(ev.data));
      } else if (ev.data instanceof Blob) {
        void ev.data.arrayBuffer().then((buf) => {
          if (this.ws === ws && !this.manualClosed) {
            this.appendBytes(new Uint8Array(buf));
          }
        });
      }
    };

    ws.onerror = () => {
      // 交由 onclose 统一触发主备轮换重连
    };

    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.ws = null;
      this.clearTimers();
      if (!this.manualClosed) {
        this.updateState('disconnected');
        this.scheduleReconnect(true);
      }
    };
  }

  private scheduleReconnect(rotateBroker: boolean): void {
    if (this.manualClosed) return;
    if (rotateBroker && this.brokers.length > 1) {
      this.brokerIdx = (this.brokerIdx + 1) % this.brokers.length;
    }
    const delays = [1500, 3000, 6000];
    const delay = delays[Math.min(this.retryStep, delays.length - 1)];
    this.retryStep += 1;
    this.reconnectTimer = window.setTimeout(() => {
      this.openSocket();
    }, delay);
  }

  private sendConnectPacket(): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

    const proto = encodeUtf8String('MQTT');
    const level = new Uint8Array([0x04]); // MQTT 3.1.1

    let flagsByte = 0x02; // CleanSession
    const payloadChunks: Uint8Array[] = [encodeUtf8String(this.options.clientId)];
    if (this.willSpec) {
      flagsByte |= 0x04; // Will Flag (QoS 0, retain 0)
      payloadChunks.push(encodeUtf8String(this.willSpec.topic));
      payloadChunks.push(encodeUtf8String(this.willSpec.payload));
    }

    const flags = new Uint8Array([flagsByte]);
    const keepAlive = new Uint8Array([(this.keepAliveSec >> 8) & 0xff, this.keepAliveSec & 0xff]);
    const pkt = buildPacket(0x10, [proto, level, flags, keepAlive, ...payloadChunks]);
    this.ws.send(pkt);
  }

  private sendSubscribe(topic: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const pid = this.nextPacketId;
    this.nextPacketId = (this.nextPacketId % 65535) + 1;
    const pidBytes = new Uint8Array([(pid >> 8) & 0xff, pid & 0xff]);
    const topicBytes = encodeUtf8String(topic);
    const qosByte = new Uint8Array([0x00]); // QoS 0
    const pkt = buildPacket(0x82, [pidBytes, topicBytes, qosByte]);
    this.ws.send(pkt);
  }

  private startHeartbeat(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
    }
    this.pingTimer = window.setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN && this.state === 'connected') {
        try {
          this.ws.send(new Uint8Array([0xc0, 0x00])); // PINGREQ
        } catch {
          // ignore
        }
      }
    }, 18000);
  }

  private appendBytes(chunk: Uint8Array): void {
    if (chunk.length === 0) return;
    const merged = new Uint8Array(this.rxBuffer.length + chunk.length);
    merged.set(this.rxBuffer, 0);
    merged.set(chunk, this.rxBuffer.length);
    this.rxBuffer = merged;

    while (this.rxBuffer.length >= 2) {
      const header = this.rxBuffer[0];
      let multiplier = 1;
      let remLen = 0;
      let idx = 1;
      let hasFullVarInt = false;

      while (idx < this.rxBuffer.length && idx <= 4) {
        const encodedByte = this.rxBuffer[idx++];
        remLen += (encodedByte & 0x7f) * multiplier;
        multiplier *= 128;
        if ((encodedByte & 0x80) === 0) {
          hasFullVarInt = true;
          break;
        }
      }

      if (!hasFullVarInt) break;
      const totalLen = idx + remLen;
      if (this.rxBuffer.length < totalLen) break;

      const body = this.rxBuffer.subarray(idx, totalLen);
      this.rxBuffer = this.rxBuffer.subarray(totalLen);
      this.handlePacket(header, body);
    }
  }

  private handlePacket(header: number, body: Uint8Array): void {
    const packetType = header & 0xf0;
    if (packetType === 0x20) {
      // CONNACK
      if (body.length >= 2 && body[1] === 0x00) {
        if (this.connectTimeoutTimer !== null) {
          window.clearTimeout(this.connectTimeoutTimer);
          this.connectTimeoutTimer = null;
        }
        this.retryStep = 0;
        this.updateState('connected');
        this.startHeartbeat();
        this.subscribedTopics.forEach((topic) => this.sendSubscribe(topic));
      } else {
        try {
          this.ws?.close();
        } catch {
          // ignore
        }
      }
      return;
    }

    if (packetType === 0x30) {
      // PUBLISH
      if (body.length < 2) return;
      const topicLen = (body[0] << 8) | body[1];
      let cursor = 2 + topicLen;
      if (cursor > body.length) return;
      const topic = textDecoder.decode(body.subarray(2, cursor));

      const qos = (header >> 1) & 0x03;
      if (qos > 0) {
        cursor += 2; // 跳过 Packet Identifier
      }
      if (cursor > body.length) return;
      const payload = textDecoder.decode(body.subarray(cursor));
      this.options.onMessage?.(topic, payload);
      return;
    }

    // 0x90 SUBACK, 0xD0 PINGRESP 无需额外处理
  }
}
