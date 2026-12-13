import type { HeroAnimState } from '../zelda/heroModel';
import {
  loadAvatarConfig,
  packAvatarConfig,
  sanitizeAvatarConfig,
  saveAvatarConfig,
  unpackAvatarConfig,
  type AvatarConfig,
} from '../zelda/avatarConfig';
import type { FireworkStyle } from '../zelda/fireworks';
import type { LanternKind, LanternStyleIndex } from '../zelda/lanterns';
import type { DrivableBoatKind } from '../zelda/player';
import { MqttWsClient, type MqttConnState } from './mqttWsClient';

export interface HeroPalettePreset {
  id: number;
  name: string;
  swatch: string;
  yoke: string;
  cap: string;
  accent: string;
  shoeTrim: string;
}

export const HERO_PALETTES: HeroPalettePreset[] = [
  { id: 0, name: '晴空蓝', swatch: '#457db8', yoke: '#457db8', cap: '#26436e', accent: '#eb6e4b', shoeTrim: '#3b6cb5' },
  { id: 1, name: '晚霞橙', swatch: '#e06a3b', yoke: '#e06a3b', cap: '#9c3d1e', accent: '#ffd257', shoeTrim: '#d95c2b' },
  { id: 2, name: '碧湖青', swatch: '#2e9e86', yoke: '#2e9e86', cap: '#1a6154', accent: '#ff9e5e', shoeTrim: '#23826d' },
  { id: 3, name: '丁香紫', swatch: '#7e5ad1', yoke: '#7e5ad1', cap: '#4a3288', accent: '#ff89b5', shoeTrim: '#6844b8' },
  { id: 4, name: '荷花粉', swatch: '#de5b88', yoke: '#de5b88', cap: '#8f2e54', accent: '#ffd978', shoeTrim: '#c44572' },
  { id: 5, name: '琥珀金', swatch: '#c98f28', yoke: '#c98f28', cap: '#7a5314', accent: '#4cc4e8', shoeTrim: '#b0781a' },
];

export type MpEmoteId = 'wave' | 'cheer' | 'heart' | 'firework' | 'music' | 'photo';

export interface MpEmoteSpec {
  id: MpEmoteId;
  icon: string;
  label: string;
}

export const MP_EMOTES: MpEmoteSpec[] = [
  { id: 'wave', icon: '👋', label: '打招呼' },
  { id: 'cheer', icon: '🎉', label: '欢呼' },
  { id: 'heart', icon: '❤️', label: '比心' },
  { id: 'firework', icon: '🎆', label: '赏烟花' },
  { id: 'music', icon: '🎵', label: '听湖曲' },
  { id: 'photo', icon: '📸', label: '合影' },
];

export interface MpRoomPreset {
  id: string;
  name: string;
  shortName: string;
}

export const MP_ROOM_PRESETS: MpRoomPreset[] = [
  { id: 'longhu-plaza', name: '龙湖公共大厅', shortName: '公共大厅' },
  { id: 'island-fireworks', name: '湖心岛烟花房', shortName: '烟花房' },
];

export type MpEventData =
  | { kind: 'firework'; x: number; y: number; z: number; style: FireworkStyle }
  | { kind: 'firework_show'; x: number; y: number; z: number }
  | { kind: 'feed'; x: number; y: number; z: number; yaw: number }
  | {
      kind: 'lantern';
      lKind: LanternKind;
      lStyle: LanternStyleIndex;
      msg: string;
      author?: string;
      x: number;
      z: number;
      hours: number;
    }
  | { kind: 'lightshow'; index: number }
  | { kind: 'bike_bell'; x: number; z: number }
  | { kind: 'highfive'; targetId: string; targetName: string; x: number; y: number; z: number }
  | { kind: 'rally'; x: number; y: number; z: number; placeName: string }
  | { kind: 'countdown_fw'; x: number; y: number; z: number; placeName: string }
  | { kind: 'catch'; category: 'fish' | 'cicada'; name: string; rarity: string }
  | { kind: 'hold_hand'; leaderId: string; leaderName: string; followerId: string; followerName: string; active: boolean }
  | { kind: 'boat_coop'; captainId: string; captainName: string; passengerId: string; passengerName: string; active: boolean }
  | { kind: 'boat_boost'; captainId: string; boosterName: string }
  | { kind: 'duo_pose'; partnerId: string; partnerName: string; pose: 'heart' | 'peace'; x: number; y: number; z: number; yaw: number }
  | { kind: 'env_sync'; hours: number; season: number; rain: boolean };

export interface RemotePeerSummary {
  id: string;
  name: string;
  colorIdx: number;
  avatar: AvatarConfig;
  avPacked: string;
  x: number;
  y: number;
  z: number;
  yaw: number;
  act: HeroAnimState;
  bk?: DrivableBoatKind;
  fl?: boolean;
  fc: number;
  cc: number;
  hf: number;
  lastSeenMs: number;
}

export interface ChatFeedItem {
  id: string;
  senderId: string;
  senderName: string;
  colorIdx: number;
  text: string;
  isSystem?: boolean;
  isSelf?: boolean;
  timeStr: string;
}

export interface MultiplayerSnapshot {
  selfId: string;
  selfName: string;
  selfColorIdx: number;
  selfAvatar: AvatarConfig;
  selfHighFives: number;
  roomId: string;
  roomLabel: string;
  roomShortLabel: string;
  enabled: boolean;
  mqttState: MqttConnState;
  brokerLabel: string;
  onlineCount: number;
  peers: RemotePeerSummary[];
}

export interface LocalTickPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
  act: HeroAnimState;
  bk?: DrivableBoatKind;
  fl?: boolean;
  fc?: number;
  cc?: number;
  hf?: number;
}

export interface MultiplayerHandlers {
  onPeerState?: (peer: RemotePeerSummary, isNew: boolean) => void;
  onPeerLeave?: (peerId: string, peerName: string) => void;
  onPeerChat?: (peerId: string, peerName: string, colorIdx: number, message: string) => void;
  onPeerEmote?: (peerId: string, peerName: string, colorIdx: number, emote: MpEmoteId) => void;
  onPeerEvent?: (peerId: string, peerName: string, event: MpEventData) => void;
  onChatFeedUpdated?: (items: ChatFeedItem[]) => void;
  onSnapshotChange?: (snap: MultiplayerSnapshot) => void;
}

type WireMessage =
  | {
      t: 's';
      id: string;
      seq: number;
      n: string;
      c: number;
      x: number;
      y: number;
      z: number;
      yaw: number;
      act: HeroAnimState;
      bk?: DrivableBoatKind;
      fl?: 1;
      fc?: number;
      cc?: number;
      hf?: number;
      av?: string;
    }
  | { t: 'c'; id: string; seq: number; n: string; c: number; m: string }
  | { t: 'e'; id: string; seq: number; n: string; c: number; em: MpEmoteId }
  | { t: 'v'; id: string; seq: number; n: string; ev: MpEventData }
  | { t: 'l'; id: string; seq?: number };

const PROFILE_STORAGE_KEY = 'puyang_longhu_mp_profile_v1';
const HIGHFIVE_STORAGE_KEY = 'puyang_longhu_highfive_v1';
const DEFAULT_ROOM_ID = 'longhu-plaza';
const PEER_TIMEOUT_MS = 12000;
const DEDUP_MAX = 200;

const NICKNAME_PREFIXES = ['龙湖旅人', '濮阳小龙', '戚城清风', '龙都追风', '水秀漫步', '柳岸拾光', '湖心观澜'];

function generateRandomId(len = 8): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let out = 'p_';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function generateDefaultName(): string {
  const prefix = NICKNAME_PREFIXES[Math.floor(Math.random() * NICKNAME_PREFIXES.length)];
  const num = 10 + Math.floor(Math.random() * 89);
  return `${prefix}${num}`;
}

export function sanitizeRoomId(raw: string | null | undefined): string {
  if (!raw) return DEFAULT_ROOM_ID;
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
  return cleaned.length >= 2 ? cleaned : DEFAULT_ROOM_ID;
}

export function sanitizeNickname(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ').slice(0, 12);
  return trimmed || generateDefaultName();
}

export function generatePrivateRoomId(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let code = 'lh-';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function formatNowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function loadProfile(): { name: string; colorIdx: number } {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { name?: string; colorIdx?: number };
      const name = typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name.trim().slice(0, 12) : generateDefaultName();
      const colorIdx =
        typeof parsed.colorIdx === 'number' && parsed.colorIdx >= 0 && parsed.colorIdx < HERO_PALETTES.length
          ? Math.floor(parsed.colorIdx)
          : Math.floor(Math.random() * HERO_PALETTES.length);
      return { name, colorIdx };
    }
  } catch {
    // 忽略隐私模式读取异常
  }
  return {
    name: generateDefaultName(),
    colorIdx: Math.floor(Math.random() * HERO_PALETTES.length),
  };
}

function saveProfile(name: string, colorIdx: number): void {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify({ name, colorIdx }));
  } catch {
    // ignore
  }
}

function loadHighFiveCount(): number {
  try {
    const raw = localStorage.getItem(HIGHFIVE_STORAGE_KEY);
    if (!raw) return 0;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}

function saveHighFiveCount(count: number): void {
  try {
    localStorage.setItem(HIGHFIVE_STORAGE_KEY, String(count));
  } catch {
    // ignore
  }
}

export function getRoomDisplayLabels(roomId: string): { label: string; shortLabel: string } {
  const preset = MP_ROOM_PRESETS.find((r) => r.id === roomId);
  if (preset) return { label: preset.name, shortLabel: preset.shortName };
  if (roomId.startsWith('lh-')) return { label: `私密房间 (${roomId})`, shortLabel: roomId };
  return { label: `房间 ${roomId}`, shortLabel: roomId.slice(0, 10) };
}

/**
 * 濮阳龙湖多人实时联机核心客户端
 * - 双通道同步：公网 MQTT-over-WSS（跨设备直连）+ BroadcastChannel（同浏览器多标签 0ms 同步）
 * - 自动按 senderId + seq 去重，支持断线重连、房间切换、邀请链接与本地互动事件全服同步
 */
export class MultiplayerClient {
  public readonly selfId = generateRandomId(8);
  private selfName: string;
  private selfColorIdx: number;
  private selfAvatar: AvatarConfig;
  private selfAvatarPacked: string;
  private selfHighFives = loadHighFiveCount();
  private roomId: string;
  private enabled = true;

  private mqtt: MqttWsClient;
  private bc: BroadcastChannel | null = null;
  private seq = 1;

  private readonly peers = new Map<string, RemotePeerSummary>();
  private readonly lastStateSeq = new Map<string, number>();
  private readonly dedupQueue: string[] = [];
  private readonly dedupSet = new Set<string>();
  private readonly chatFeed: ChatFeedItem[] = [];

  private lastSentPose: LocalTickPose | null = null;
  private lastSentTimeMs = 0;
  private forceBroadcastNext = false;
  private cleanupTimer: number | null = null;
  private readonly onPageHideBound: () => void;

  constructor(initialRoom: string | null, private readonly handlers: MultiplayerHandlers) {
    const profile = loadProfile();
    this.selfName = profile.name;
    this.selfAvatar = loadAvatarConfig(profile.colorIdx);
    this.selfColorIdx = this.selfAvatar.colorIdx;
    this.selfAvatarPacked = packAvatarConfig(this.selfAvatar);
    this.roomId = sanitizeRoomId(initialRoom);

    this.mqtt = new MqttWsClient({
      clientId: `puyang_${this.selfId}_${Math.floor(Math.random() * 1000)}`,
      will: {
        topic: this.getRoomTopic(this.roomId),
        payload: JSON.stringify({ t: 'l', id: this.selfId }),
      },
      onStateChange: () => {
        if (this.mqtt.getState() === 'connected') {
          this.forceBroadcastNext = true;
        }
        this.emitSnapshot();
      },
      onMessage: (_topic, payload) => {
        this.handleRawPayload(payload);
      },
    });

    this.onPageHideBound = () => {
      this.broadcastLeave();
    };
    window.addEventListener('pagehide', this.onPageHideBound);

    this.cleanupTimer = window.setInterval(() => {
      this.pruneStalePeers();
    }, 2000);

    this.connectRoom(this.roomId);
    this.pushSystemFeed(`已加入「${getRoomDisplayLabels(this.roomId).label}」，可与同房旅人实时漫游与放烟花`);
  }

  private getRoomTopic(roomId: string): string {
    return `puyang-longhu/v1/rooms/${roomId}`;
  }

  private connectRoom(roomId: string): void {
    this.roomId = sanitizeRoomId(roomId);
    if (this.bc) {
      this.bc.close();
      this.bc = null;
    }

    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.bc = new BroadcastChannel(`puyang-longhu-mp-v1:${this.roomId}`);
        this.bc.onmessage = (ev) => {
          if (typeof ev.data === 'string') {
            this.handleRawPayload(ev.data);
          }
        };
      } catch {
        this.bc = null;
      }
    }

    if (this.enabled) {
      this.mqtt.unsubscribeAllLocal();
      this.mqtt.setWill({
        topic: this.getRoomTopic(this.roomId),
        payload: JSON.stringify({ t: 'l', id: this.selfId }),
      });
      this.mqtt.subscribe(this.getRoomTopic(this.roomId));
      this.mqtt.connect();
      this.forceBroadcastNext = true;
    }
    this.emitSnapshot();
  }

  public setEnabled(next: boolean): void {
    if (this.enabled === next) return;
    this.enabled = next;
    if (!next) {
      this.broadcastLeave();
      this.mqtt.disconnect(true);
      if (this.bc) {
        this.bc.close();
        this.bc = null;
      }
      const oldPeers = Array.from(this.peers.values());
      this.peers.clear();
      this.lastStateSeq.clear();
      oldPeers.forEach((p) => this.handlers.onPeerLeave?.(p.id, p.name));
      this.pushSystemFeed('已切换为离线单人漫游模式');
    } else {
      this.pushSystemFeed('正在重新连接多人联机通道…');
      this.connectRoom(this.roomId);
    }
    this.emitSnapshot();
  }

  public switchRoom(newRoomId: string): string {
    const target = sanitizeRoomId(newRoomId);
    if (target === this.roomId && this.enabled) return target;
    this.broadcastLeave();
    const oldPeers = Array.from(this.peers.values());
    this.peers.clear();
    this.lastStateSeq.clear();
    oldPeers.forEach((p) => this.handlers.onPeerLeave?.(p.id, p.name));

    this.enabled = true;
    this.mqtt.disconnect(true);
    this.connectRoom(target);
    this.pushSystemFeed(`已切换至「${getRoomDisplayLabels(target).label}」`);
    return target;
  }

  public setProfile(name: string, colorIdx: number): void {
    this.selfName = sanitizeNickname(name);
    this.selfColorIdx = Math.max(0, Math.min(HERO_PALETTES.length - 1, Math.floor(colorIdx)));
    this.selfAvatar = sanitizeAvatarConfig({ ...this.selfAvatar, colorIdx: this.selfColorIdx }, this.selfColorIdx);
    this.selfAvatarPacked = packAvatarConfig(this.selfAvatar);
    saveProfile(this.selfName, this.selfColorIdx);
    saveAvatarConfig(this.selfAvatar);
    this.forceBroadcastNext = true;
    this.emitSnapshot();
  }

  public setAvatar(next: Partial<AvatarConfig>, name?: string): AvatarConfig {
    if (typeof name === 'string') {
      this.selfName = sanitizeNickname(name);
    }
    this.selfAvatar = sanitizeAvatarConfig({ ...this.selfAvatar, ...next }, this.selfColorIdx);
    this.selfColorIdx = this.selfAvatar.colorIdx;
    this.selfAvatarPacked = packAvatarConfig(this.selfAvatar);
    saveProfile(this.selfName, this.selfColorIdx);
    saveAvatarConfig(this.selfAvatar);
    this.forceBroadcastNext = true;
    this.emitSnapshot();
    return { ...this.selfAvatar };
  }

  public getAvatar(): AvatarConfig {
    return { ...this.selfAvatar };
  }

  public getHighFiveCount(): number {
    return this.selfHighFives;
  }

  public incrementHighFiveCount(): number {
    this.selfHighFives += 1;
    saveHighFiveCount(this.selfHighFives);
    this.forceBroadcastNext = true;
    this.emitSnapshot();
    return this.selfHighFives;
  }

  public getInviteUrl(): string {
    const url = new URL(window.location.href);
    url.searchParams.set('room', this.roomId);
    url.searchParams.set('mode', 'play');
    return url.toString();
  }

  public getSnapshot(): MultiplayerSnapshot {
    const labels = getRoomDisplayLabels(this.roomId);
    return {
      selfId: this.selfId,
      selfName: this.selfName,
      selfColorIdx: this.selfColorIdx,
      selfAvatar: { ...this.selfAvatar },
      selfHighFives: this.selfHighFives,
      roomId: this.roomId,
      roomLabel: labels.label,
      roomShortLabel: labels.shortLabel,
      enabled: this.enabled,
      mqttState: this.mqtt.getState(),
      brokerLabel: this.mqtt.getBrokerLabel(),
      onlineCount: this.enabled ? 1 + this.peers.size : 1,
      peers: Array.from(this.peers.values()),
    };
  }

  public getChatFeed(): ChatFeedItem[] {
    return this.chatFeed;
  }

  public tickLocalState(pose: LocalTickPose): void {
    if (!this.enabled) return;
    const now = performance.now();
    const moved =
      !this.lastSentPose ||
      Math.abs(pose.x - this.lastSentPose.x) > 0.04 ||
      Math.abs(pose.y - this.lastSentPose.y) > 0.04 ||
      Math.abs(pose.z - this.lastSentPose.z) > 0.04 ||
      Math.abs(pose.yaw - this.lastSentPose.yaw) > 0.04 ||
      pose.act !== this.lastSentPose.act ||
      pose.bk !== this.lastSentPose.bk ||
      Boolean(pose.fl) !== Boolean(this.lastSentPose.fl) ||
      (pose.fc ?? 0) !== (this.lastSentPose.fc ?? 0) ||
      (pose.cc ?? 0) !== (this.lastSentPose.cc ?? 0) ||
      (pose.hf ?? 0) !== (this.lastSentPose.hf ?? 0);

    const intervalMs = moved ? 100 : 2500;
    if (!this.forceBroadcastNext && now - this.lastSentTimeMs < intervalMs) {
      return;
    }

    this.forceBroadcastNext = false;
    this.lastSentTimeMs = now;
    this.lastSentPose = { ...pose };

    const msg: WireMessage = {
      t: 's',
      id: this.selfId,
      seq: this.seq++,
      n: this.selfName,
      c: this.selfColorIdx,
      x: Math.round(pose.x * 100) / 100,
      y: Math.round(pose.y * 100) / 100,
      z: Math.round(pose.z * 100) / 100,
      yaw: Math.round(pose.yaw * 1000) / 1000,
      act: pose.act,
    };
    if (pose.bk && pose.act === 'row') msg.bk = pose.bk;
    if (pose.fl) msg.fl = 1;
    if (pose.fc) msg.fc = pose.fc;
    if (pose.cc) msg.cc = pose.cc;
    if (pose.hf) msg.hf = pose.hf;
    msg.av = this.selfAvatarPacked;

    this.transmit(msg);
  }

  public sendChat(text: string): boolean {
    const clean = text.trim().slice(0, 60);
    if (!clean) return false;
    this.pushChatFeed({
      id: `self_${Date.now()}_${Math.random()}`,
      senderId: this.selfId,
      senderName: this.selfName,
      colorIdx: this.selfColorIdx,
      text: clean,
      isSelf: true,
      timeStr: formatNowTime(),
    });
    if (this.enabled) {
      this.transmit({
        t: 'c',
        id: this.selfId,
        seq: this.seq++,
        n: this.selfName,
        c: this.selfColorIdx,
        m: clean,
      });
    }
    return true;
  }

  public sendEmote(emote: MpEmoteId): void {
    const spec = MP_EMOTES.find((e) => e.id === emote) ?? MP_EMOTES[0];
    this.pushChatFeed({
      id: `self_em_${Date.now()}_${Math.random()}`,
      senderId: this.selfId,
      senderName: this.selfName,
      colorIdx: this.selfColorIdx,
      text: `${spec.icon} ${spec.label}`,
      isSelf: true,
      timeStr: formatNowTime(),
    });
    if (this.enabled) {
      this.transmit({
        t: 'e',
        id: this.selfId,
        seq: this.seq++,
        n: this.selfName,
        c: this.selfColorIdx,
        em: emote,
      });
    }
  }

  public sendEvent(ev: MpEventData): void {
    if (!this.enabled) return;
    this.transmit({
      t: 'v',
      id: this.selfId,
      seq: this.seq++,
      n: this.selfName,
      ev,
    });
  }

  public pushSystemFeed(text: string): void {
    this.pushChatFeed({
      id: `sys_${Date.now()}_${Math.random()}`,
      senderId: 'system',
      senderName: '系统',
      colorIdx: 0,
      text,
      isSystem: true,
      timeStr: formatNowTime(),
    });
  }

  private pushChatFeed(item: ChatFeedItem): void {
    this.chatFeed.push(item);
    while (this.chatFeed.length > 30) {
      this.chatFeed.shift();
    }
    this.handlers.onChatFeedUpdated?.(this.chatFeed);
  }

  private broadcastLeave(): void {
    const raw = JSON.stringify({ t: 'l', id: this.selfId, seq: this.seq++ });
    try {
      this.bc?.postMessage(raw);
    } catch {
      // ignore
    }
    this.mqtt.publish(this.getRoomTopic(this.roomId), raw);
  }

  private transmit(msg: WireMessage): void {
    const raw = JSON.stringify(msg);
    try {
      this.bc?.postMessage(raw);
    } catch {
      // ignore
    }
    this.mqtt.publish(this.getRoomTopic(this.roomId), raw);
  }

  private markDedup(key: string): boolean {
    if (this.dedupSet.has(key)) return false;
    this.dedupSet.add(key);
    this.dedupQueue.push(key);
    while (this.dedupQueue.length > DEDUP_MAX) {
      const oldest = this.dedupQueue.shift();
      if (oldest) this.dedupSet.delete(oldest);
    }
    return true;
  }

  private handleRawPayload(raw: string): void {
    if (!this.enabled) return;
    let msg: WireMessage;
    try {
      msg = JSON.parse(raw) as WireMessage;
    } catch {
      return;
    }
    if (!msg || typeof msg.id !== 'string' || msg.id === this.selfId) return;

    const now = performance.now();

    if (msg.t === 'l') {
      const existing = this.peers.get(msg.id);
      if (existing) {
        this.peers.delete(msg.id);
        this.lastStateSeq.delete(msg.id);
        this.handlers.onPeerLeave?.(msg.id, existing.name);
        this.pushSystemFeed(`${existing.name} 离开了龙湖`);
        this.emitSnapshot();
      }
      return;
    }

    if (typeof msg.seq !== 'number') return;

    if (msg.t === 's') {
      const prevSeq = this.lastStateSeq.get(msg.id);
      // 若对方刷新或重连（seq 回落很多），允许重置计数
      if (prevSeq !== undefined && msg.seq <= prevSeq && prevSeq - msg.seq < 20) {
        return;
      }
      this.lastStateSeq.set(msg.id, msg.seq);

      const prevPeer = this.peers.get(msg.id);
      const isNew = !prevPeer;
      const fc = typeof msg.fc === 'number' && Number.isFinite(msg.fc) ? Math.max(0, Math.floor(msg.fc)) : 0;
      const cc = typeof msg.cc === 'number' && Number.isFinite(msg.cc) ? Math.max(0, Math.floor(msg.cc)) : 0;
      const hf = typeof msg.hf === 'number' && Number.isFinite(msg.hf) ? Math.max(0, Math.floor(msg.hf)) : 0;
      const colorIdx =
        typeof msg.c === 'number' && msg.c >= 0 && msg.c < HERO_PALETTES.length ? Math.floor(msg.c) : 0;
      const avatar = unpackAvatarConfig(msg.av, colorIdx);
      const avPacked = packAvatarConfig(avatar);
      const summary: RemotePeerSummary = {
        id: msg.id,
        name: sanitizeNickname(msg.n || '旅人'),
        colorIdx: avatar.colorIdx,
        avatar,
        avPacked,
        x: Number.isFinite(msg.x) ? msg.x : 68,
        y: Number.isFinite(msg.y) ? msg.y : 1.3,
        z: Number.isFinite(msg.z) ? msg.z : 66,
        yaw: Number.isFinite(msg.yaw) ? msg.yaw : 0,
        act: msg.act || 'run',
        bk: msg.bk,
        fl: msg.fl === 1,
        fc,
        cc,
        hf,
        lastSeenMs: now,
      };
      const metaChanged =
        !prevPeer ||
        prevPeer.name !== summary.name ||
        prevPeer.colorIdx !== summary.colorIdx ||
        prevPeer.avPacked !== summary.avPacked ||
        prevPeer.act !== summary.act ||
        prevPeer.bk !== summary.bk ||
        prevPeer.fc !== summary.fc ||
        prevPeer.cc !== summary.cc ||
        prevPeer.hf !== summary.hf;
      this.peers.set(msg.id, summary);
      this.handlers.onPeerState?.(summary, isNew);

      if (isNew) {
        this.forceBroadcastNext = true;
        this.pushSystemFeed(`${summary.name} 来到了龙湖`);
        this.emitSnapshot();
      } else if (metaChanged) {
        this.emitSnapshot();
      }
      return;
    }

    // 聊天、表情与互动事件使用通用去重集
    const dedupKey = `${msg.t}:${msg.id}:${msg.seq}`;
    if (!this.markDedup(dedupKey)) return;

    if (msg.t === 'c') {
      const name = sanitizeNickname(msg.n || this.peers.get(msg.id)?.name || '旅人');
      const colorIdx =
        typeof msg.c === 'number' && msg.c >= 0 && msg.c < HERO_PALETTES.length ? Math.floor(msg.c) : 0;
      const text = String(msg.m ?? '').trim().slice(0, 60);
      if (!text) return;
      this.pushChatFeed({
        id: `chat_${msg.id}_${msg.seq}`,
        senderId: msg.id,
        senderName: name,
        colorIdx,
        text,
        timeStr: formatNowTime(),
      });
      this.handlers.onPeerChat?.(msg.id, name, colorIdx, text);
      return;
    }

    if (msg.t === 'e') {
      const name = sanitizeNickname(msg.n || this.peers.get(msg.id)?.name || '旅人');
      const colorIdx =
        typeof msg.c === 'number' && msg.c >= 0 && msg.c < HERO_PALETTES.length ? Math.floor(msg.c) : 0;
      const spec = MP_EMOTES.find((e) => e.id === msg.em) ?? MP_EMOTES[0];
      this.pushChatFeed({
        id: `em_${msg.id}_${msg.seq}`,
        senderId: msg.id,
        senderName: name,
        colorIdx,
        text: `${spec.icon} ${spec.label}`,
        timeStr: formatNowTime(),
      });
      this.handlers.onPeerEmote?.(msg.id, name, colorIdx, spec.id);
      return;
    }

    if (msg.t === 'v') {
      const name = sanitizeNickname(msg.n || this.peers.get(msg.id)?.name || '旅人');
      this.handlers.onPeerEvent?.(msg.id, name, msg.ev);
    }
  }

  private pruneStalePeers(): void {
    if (this.peers.size === 0) return;
    const now = performance.now();
    let changed = false;
    for (const [id, peer] of this.peers.entries()) {
      if (now - peer.lastSeenMs > PEER_TIMEOUT_MS) {
        this.peers.delete(id);
        this.lastStateSeq.delete(id);
        this.handlers.onPeerLeave?.(id, peer.name);
        this.pushSystemFeed(`${peer.name} 已离线`);
        changed = true;
      }
    }
    if (changed) {
      this.emitSnapshot();
    }
  }

  private emitSnapshot(): void {
    this.handlers.onSnapshotChange?.(this.getSnapshot());
  }

  public dispose(): void {
    this.broadcastLeave();
    window.removeEventListener('pagehide', this.onPageHideBound);
    if (this.cleanupTimer !== null) {
      window.clearInterval(this.cleanupTimer);
      this.cleanupTimer = null;
    }
    this.mqtt.disconnect(true);
    if (this.bc) {
      this.bc.close();
      this.bc = null;
    }
  }
}
