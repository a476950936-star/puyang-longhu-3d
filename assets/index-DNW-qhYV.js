(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="172",ks={ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pf=0,Jl=1,mf=2,qu=1,$u=2,Ei=3,fi=0,xn=1,Re=2,di=0,ji=1,mn=2,Ql=3,th=4,gf=5,ls=100,vf=101,yf=102,xf=103,wf=104,_f=200,Mf=201,bf=202,Sf=203,wc=204,_c=205,Tf=206,Ef=207,Af=208,Cf=209,Rf=210,Pf=211,Lf=212,Df=213,If=214,Mc=0,bc=1,Sc=2,Vs=3,Tc=4,Ec=5,Ac=6,Cc=7,Ml=0,Nf=1,Ff=2,Li=0,Ju=1,Qu=2,td=3,ed=4,Uf=5,nd=6,bl=7,eh="attached",zf="detached",id=300,Ws=301,Xs=302,Rc=303,Pc=304,da=306,Ze=1e3,zn=1001,na=1002,rn=1003,sd=1004,Ao=1005,Je=1006,Yr=1007,Ri=1008,Ni=1009,od=1010,rd=1011,ko=1012,Sl=1013,Zi=1014,si=1015,Yn=1016,Tl=1017,El=1018,Ys=1020,ad=35902,cd=1021,ld=1022,Bn=1023,hd=1024,ud=1025,Os=1026,js=1027,Al=1028,Cl=1029,dd=1030,Rl=1031,Pl=1033,jr=33776,Kr=33777,Zr=33778,qr=33779,Lc=35840,Dc=35841,Ic=35842,Nc=35843,Fc=36196,Uc=37492,zc=37496,Bc=37808,kc=37809,Oc=37810,Gc=37811,Hc=37812,Vc=37813,Wc=37814,Xc=37815,Yc=37816,jc=37817,Kc=37818,Zc=37819,qc=37820,$c=37821,$r=36492,Jc=36494,Qc=36495,fd=36283,tl=36284,el=36285,nl=36286,Oo=2300,Go=2301,Sa=2302,nh=2400,ih=2401,sh=2402,Bf=2500,kf=0,pd=1,il=2,Of=3200,md=3201,fa=0,Gf=1,hi="",Te="srgb",An="srgb-linear",ia="linear",Ne="srgb",ys=7680,oh=519,Hf=512,Vf=513,Wf=514,gd=515,Xf=516,Yf=517,jf=518,Kf=519,sl=35044,rh="300 es",Pi=2e3,sa=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ah=1234567;const Lo=Math.PI/180,Ks=180/Math.PI;function jn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Ll(s,t){return(s%t+t)%t}function Zf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function qf(s,t,e){return s!==t?(e-s)/(t-s):0}function Do(s,t,e){return(1-e)*s+e*t}function $f(s,t,e,n){return Do(s,t,1-Math.exp(-e*n))}function Jf(s,t=1){return t-Math.abs(Ll(s,t*2)-t)}function Qf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function tp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ep(s,t){return s+Math.floor(Math.random()*(t-s+1))}function np(s,t){return s+Math.random()*(t-s)}function ip(s){return s*(.5-Math.random())}function sp(s){s!==void 0&&(ah=s);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function op(s){return s*Lo}function rp(s){return s*Ks}function ap(s){return(s&s-1)===0&&s!==0}function cp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function lp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hp(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ei(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const et={DEG2RAD:Lo,RAD2DEG:Ks,generateUUID:jn,clamp:pe,euclideanModulo:Ll,mapLinear:Zf,inverseLerp:qf,lerp:Do,damp:$f,pingpong:Jf,smoothstep:Qf,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:op,radToDeg:rp,isPowerOfTwo:ap,ceilPowerOfTwo:cp,floorPowerOfTwo:lp,setQuaternionFromProperEuler:hp,normalize:Fe,denormalize:ei};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(t,e,n,i,o,r,a,c,l){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],w=i[1],x=i[4],y=i[7],_=i[2],b=i[5],M=i[8];return o[0]=r*v+a*w+c*_,o[3]=r*m+a*x+c*b,o[6]=r*p+a*y+c*M,o[1]=l*v+h*w+u*_,o[4]=l*m+h*x+u*b,o[7]=l*p+h*y+u*M,o[2]=d*v+f*w+g*_,o[5]=d*m+f*x+g*b,o[8]=d*p+f*y+g*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ta=new ge;function vd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function up(){const s=Ho("canvas");return s.style.display="block",s}const ch={};function Is(s){s in ch||(ch[s]=!0,console.warn(s))}function dp(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function fp(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const lh=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){const s={enabled:!0,workingColorSpace:An,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ne&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ne&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[An]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:lh,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:lh,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),s}const Me=mp();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xs;class gp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Ho("canvas")),xs.width=t.width,xs.height=t.height;const n=xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ho("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Di(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vp=0;class yd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Ea(i[r].image)):o.push(Ea(i[r]))}else o=Ea(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ea(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yp=0;class an extends ps{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=zn,i=zn,o=Je,r=Ri,a=Bn,c=Ni,l=an.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=jn(),this.name="",this.source=new yd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ze:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ze:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=id;an.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,i=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(f+1)/2,_=(p+1)/2,b=(h+d)/4,M=(u+v)/4,C=(g+m)/4;return x>y&&x>_?x<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(x),i=b/n,o=M/n):y>_?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=b/i,o=C/i):_<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(_),n=M/o,i=C/o),this.set(n,i,o,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xp extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new an(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new yd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class xd extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const _=Math.sqrt(x),b=Math.atan2(_,p*w);m=Math.sin(m*b)/_,a=Math.sin(a*b)/_}const y=a*w;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-a){const _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(o/2),d=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-o*c,this._y=i*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=i+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new E,uh=new ri;class ai{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,qn):qn.fromBufferAttribute(o,r),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),er.subVectors(this.max,lo),ws.subVectors(t.a,lo),_s.subVectors(t.b,lo),Ms.subVectors(t.c,lo),Ui.subVectors(_s,ws),zi.subVectors(Ms,_s),Ji.subVectors(ws,Ms);let e=[0,-Ui.z,Ui.y,0,-zi.z,zi.y,0,-Ji.z,Ji.y,Ui.z,0,-Ui.x,zi.z,0,-zi.x,Ji.z,0,-Ji.x,-Ui.y,Ui.x,0,-zi.y,zi.x,0,-Ji.y,Ji.x,0];return!Ca(e,ws,_s,Ms,er)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,ws,_s,Ms,er))?!1:(nr.crossVectors(Ui,zi),e=[nr.x,nr.y,nr.z],Ca(e,ws,_s,Ms,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wi=[new E,new E,new E,new E,new E,new E,new E,new E],qn=new E,tr=new ai,ws=new E,_s=new E,Ms=new E,Ui=new E,zi=new E,Ji=new E,lo=new E,er=new E,nr=new E,Qi=new E;function Ca(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Qi.fromArray(s,o);const a=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const _p=new ai,ho=new E,Ra=new E;class gi{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);const e=ho.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ho,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Ra)),this.expandByPoint(ho.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new E,Pa=new E,ir=new E,Bi=new E,La=new E,sr=new E,Da=new E;class no{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pa.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Pa);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ir),a=Bi.dot(this.direction),c=-Bi.dot(ir),l=Bi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Pa).addScaledVector(ir,d),f}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),i=_i.dot(_i)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,o){La.subVectors(e,t),sr.subVectors(n,t),Da.crossVectors(La,sr);let r=this.direction.dot(Da),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bi.subVectors(this.origin,t);const c=a*this.direction.dot(sr.crossVectors(Bi,sr));if(c<0)return null;const l=a*this.direction.dot(La.cross(Bi));if(l<0||c+l>r)return null;const h=-a*Bi.dot(Da);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,i,o,r,a,c,l,h,u,d,f,g,v,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,i,o,r,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/bs.setFromMatrixColumn(t,0).length(),o=1/bs.setFromMatrixColumn(t,1).length(),r=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,bp)}lookAt(t,e,n){const i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),ki.crossVectors(n,In),ki.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ki.crossVectors(n,In)),ki.normalize(),or.crossVectors(In,ki),i[0]=ki.x,i[4]=or.x,i[8]=In.x,i[1]=ki.y,i[5]=or.y,i[9]=In.y,i[2]=ki.z,i[6]=or.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],x=n[7],y=n[11],_=n[15],b=i[0],M=i[4],C=i[8],A=i[12],S=i[1],P=i[5],k=i[9],T=i[13],I=i[2],L=i[6],N=i[10],B=i[14],z=i[3],U=i[7],W=i[11],H=i[15];return o[0]=r*b+a*S+c*I+l*z,o[4]=r*M+a*P+c*L+l*U,o[8]=r*C+a*k+c*N+l*W,o[12]=r*A+a*T+c*B+l*H,o[1]=h*b+u*S+d*I+f*z,o[5]=h*M+u*P+d*L+f*U,o[9]=h*C+u*k+d*N+f*W,o[13]=h*A+u*T+d*B+f*H,o[2]=g*b+v*S+m*I+p*z,o[6]=g*M+v*P+m*L+p*U,o[10]=g*C+v*k+m*N+p*W,o[14]=g*A+v*T+m*B+p*H,o[3]=w*b+x*S+y*I+_*z,o[7]=w*M+x*P+y*L+_*U,o[11]=w*C+x*k+y*N+_*W,o[15]=w*A+x*T+y*B+_*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*c*u-i*l*u-o*a*d+n*l*d+i*a*f-n*c*f)+v*(+e*c*f-e*l*d+o*r*d-i*r*f+i*l*h-o*c*h)+m*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,y=h*v*l-g*u*l+g*a*f-r*v*f-h*a*p+r*u*p,_=g*u*c-h*v*c-g*a*d+r*v*d+h*a*m-r*u*m,b=e*w+n*x+i*y+o*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/b;return t[0]=w*M,t[1]=(v*d*o-u*m*o-v*i*f+n*m*f+u*i*p-n*d*p)*M,t[2]=(a*m*o-v*c*o+v*i*l-n*m*l-a*i*p+n*c*p)*M,t[3]=(u*c*o-a*d*o-u*i*l+n*d*l+a*i*f-n*c*f)*M,t[4]=x*M,t[5]=(h*m*o-g*d*o+g*i*f-e*m*f-h*i*p+e*d*p)*M,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*p-e*c*p)*M,t[7]=(r*d*o-h*c*o+h*i*l-e*d*l-r*i*f+e*c*f)*M,t[8]=y*M,t[9]=(g*u*o-h*v*o-g*n*f+e*v*f+h*n*p-e*u*p)*M,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*p+e*a*p)*M,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*M,t[12]=_*M,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*M,t[14]=(g*a*i-r*v*i-g*n*c+e*v*c+r*n*m-e*a*m)*M,t[15]=(r*u*i-h*a*i+h*n*c-e*u*c-r*n*d+e*a*d)*M,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,v=r*h,m=r*u,p=a*u,w=c*l,x=c*h,y=c*u,_=n.x,b=n.y,M=n.z;return i[0]=(1-(v+p))*_,i[1]=(f+y)*_,i[2]=(g-x)*_,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+p))*b,i[6]=(m+w)*b,i[7]=0,i[8]=(g+x)*M,i[9]=(m-w)*M,i[10]=(1-(d+v))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=bs.set(i[0],i[1],i[2]).length();const r=bs.set(i[4],i[5],i[6]).length(),a=bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],$n.copy(this);const l=1/o,h=1/r,u=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Pi){const c=this.elements,l=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Pi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===sa)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Pi){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*l,f=(n+i)*h;let g,v;if(a===Pi)g=(r+o)*u,v=-2*u;else if(a===sa)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bs=new E,$n=new ae,Mp=new E(0,0,0),bp=new E(1,1,1),ki=new E,or=new E,In=new E,dh=new ae,fh=new ri;class On{constructor(t=0,e=0,n=0,i=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sp=0;const ph=new E,Ss=new ri,Mi=new ae,rr=new E,uo=new E,Tp=new E,Ep=new ri,mh=new E(1,0,0),gh=new E(0,1,0),vh=new E(0,0,1),yh={type:"added"},Ap={type:"removed"},Ts={type:"childadded",child:null},Ia={type:"childremoved",child:null};class Ee extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new E,e=new On,n=new ri,i=new E(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new ge}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(uo,rr,this.up):Mi.lookAt(rr,uo,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),Ss.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ee.DEFAULT_UP=new E(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new E,bi=new E,Na=new E,Si=new E,Es=new E,As=new E,xh=new E,Fa=new E,Ua=new E,za=new E,Ba=new be,ka=new be,Oa=new be;class ni{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Jn.subVectors(i,e),bi.subVectors(n,e),Na.subVectors(t,e);const r=Jn.dot(Jn),a=Jn.dot(bi),c=Jn.dot(Na),l=bi.dot(bi),h=bi.dot(Na),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Si.x),c.addScaledVector(r,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return Ba.setScalar(0),ka.setScalar(0),Oa.setScalar(0),Ba.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ba,o.x),r.addScaledVector(ka,o.y),r.addScaledVector(Oa,o.z),r}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),bi.subVectors(t,e),Jn.cross(bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return ni.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Es.subVectors(i,n),As.subVectors(o,n),Fa.subVectors(t,n);const c=Es.dot(Fa),l=As.dot(Fa);if(c<=0&&l<=0)return e.copy(n);Ua.subVectors(t,i);const h=Es.dot(Ua),u=As.dot(Ua);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Es,r);za.subVectors(t,o);const f=Es.dot(za),g=As.dot(za);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(As,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return xh.subVectors(o,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(xh,a);const p=1/(m+v+d);return r=v*p,a=d*p,e.copy(n).addScaledVector(Es,r).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Ga(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class K{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=Ll(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ga(r,o,t+1/3),this.g=Ga(r,o,t),this.b=Ga(r,o,t-1/3)}return Me.toWorkingColorSpace(this,i),this}setStyle(t,e=Te){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Me.fromWorkingColorSpace(vn.copy(this),t),Math.round(pe(vn.r*255,0,255))*65536+Math.round(pe(vn.g*255,0,255))*256+Math.round(pe(vn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(vn.copy(this),e);const n=vn.r,i=vn.g,o=vn.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-o)/u+(i<o?6:0);break;case i:c=(o-n)/u+2;break;case o:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Te){Me.fromWorkingColorSpace(vn.copy(this),t);const e=vn.r,n=vn.g,i=vn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(ar);const n=Do(Oi.h,ar.h,e),i=Do(Oi.s,ar.s,e),o=Do(Oi.l,ar.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new K;K.NAMES=wd;let Cp=0;class Kn extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=ji,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=_c,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class je extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const en=new E,cr=new mt;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array),o=Fe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}}class _d extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Md extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rp=0;const Vn=new ae,Ha=new Ee,Cs=new E,Nn=new ai,fo=new ai,hn=new E;class Ae extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Md:_d)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ge().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Nn.min,fo.min),Nn.expandByPoint(hn),hn.addVectors(Nn.max,fo.max),Nn.expandByPoint(hn)):(Nn.expandByPoint(fo.min),Nn.expandByPoint(fo.max))}Nn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)hn.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(hn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(t,l),hn.add(Cs)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new E,c[C]=new E;const l=new E,h=new E,u=new E,d=new mt,f=new mt,g=new mt,v=new E,m=new E;function p(C,A,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),d.fromBufferAttribute(o,C),f.fromBufferAttribute(o,A),g.fromBufferAttribute(o,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(v),a[A].add(v),a[S].add(v),c[C].add(m),c[A].add(m),c[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,A=w.length;C<A;++C){const S=w[C],P=S.start,k=S.count;for(let T=P,I=P+k;T<I;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const x=new E,y=new E,_=new E,b=new E;function M(C){_.fromBufferAttribute(i,C),b.copy(_);const A=a[C];x.copy(A),x.sub(_.multiplyScalar(_.dot(A))).normalize(),y.crossVectors(b,A);const P=y.dot(c[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,A=w.length;C<A;++C){const S=w[C],P=S.start,k=S.count;for(let T=P,I=P+k;T<I;T+=3)M(t.getX(T+0)),M(t.getX(T+1)),M(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,o=new E,r=new E,a=new E,c=new E,l=new E,h=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new de(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new ae,ts=new no,lr=new gi,_h=new E,hr=new E,ur=new E,dr=new E,Va=new E,fr=new E,Mh=new E,pr=new E;class V extends Ee{constructor(t=new Ae,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){fr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Va.fromBufferAttribute(u,t),r?fr.addScaledVector(Va,h):fr.addScaledVector(Va.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(o),ts.copy(t.ray).recast(t.near),!(lr.containsPoint(ts.origin)===!1&&(ts.intersectSphere(lr,_h)===null||ts.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(wh.copy(o).invert(),ts.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],w=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=w,_=x;y<_;y+=3){const b=a.getX(y),M=a.getX(y+1),C=a.getX(y+2);i=mr(this,p,t,n,l,h,u,b,M,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const w=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=mr(this,r,t,n,l,h,u,w,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],w=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=w,_=x;y<_;y+=3){const b=y,M=y+1,C=y+2;i=mr(this,p,t,n,l,h,u,b,M,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const w=m,x=m+1,y=m+2;i=mr(this,r,t,n,l,h,u,w,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Pp(s,t,e,n,i,o,r,a){let c;if(t.side===xn?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===fi,a),c===null)return null;pr.copy(a),pr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:s}}function mr(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,hr),s.getVertexPosition(c,ur),s.getVertexPosition(l,dr);const h=Pp(s,t,e,n,hr,ur,dr,Mh);if(h){const u=new E;ni.getBarycoord(Mh,hr,ur,dr,u),i&&(h.uv=ni.getInterpolatedAttribute(i,a,c,l,u,new mt)),o&&(h.uv1=ni.getInterpolatedAttribute(o,a,c,l,u,new mt)),r&&(h.normal=ni.getInterpolatedAttribute(r,a,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new E,materialIndex:0};ni.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class he extends Ae{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(v,m,p,w,x,y,_,b,M,C,A){const S=y/M,P=_/C,k=y/2,T=_/2,I=b/2,L=M+1,N=C+1;let B=0,z=0;const U=new E;for(let W=0;W<N;W++){const H=W*P-T;for(let at=0;at<L;at++){const vt=at*S-k;U[v]=vt*w,U[m]=H*x,U[p]=I,l.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[p]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(at/M),u.push(1-W/C),B+=1}}for(let W=0;W<C;W++)for(let H=0;H<M;H++){const at=d+H+L*W,vt=d+H+L*(W+1),j=d+(H+1)+L*(W+1),st=d+(H+1)+L*W;c.push(at,vt,st),c.push(vt,j,st),z+=6}a.addGroup(f,z,A),f+=z,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Mn(s){const t={};for(let e=0;e<s.length;e++){const n=Zs(s[e]);for(const i in n)t[i]=n[i]}return t}function Lp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const us={clone:Zs,merge:Mn};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ye extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sd extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new E,bh=new mt,Sh=new mt;class yn extends Sd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Sh),e.subVectors(Sh,bh)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Rs=-90,Ps=1;class Np extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new yn(Rs,Ps,t,e);i.layers=this.layers,this.add(i);const o=new yn(Rs,Ps,t,e);o.layers=this.layers,this.add(o);const r=new yn(Rs,Ps,t,e);r.layers=this.layers,this.add(r);const a=new yn(Rs,Ps,t,e);a.layers=this.layers,this.add(a);const c=new yn(Rs,Ps,t,e);c.layers=this.layers,this.add(c);const l=new yn(Rs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Td extends an{constructor(t,e,n,i,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,n,i,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fp extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Td(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new he(5,5,5),o=new Ye({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:di});o.uniforms.tEquirect.value=e;const r=new V(i,o),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Je),new Np(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class Il{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new K(t),this.density=e}clone(){return new Il(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ed extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Up{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new E;class Nl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array),o=Fe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Th=new E,Eh=new be,Ah=new be,zp=new E,Ch=new ae,gr=new E,Wa=new gi,Rh=new ae,Xa=new no;class Bp extends V{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gr),this.boundingBox.expandByPoint(gr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gr),this.boundingSphere.expandByPoint(gr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),t.ray.intersectsSphere(Wa)!==!1&&(Rh.copy(i).invert(),Xa.copy(t.ray).applyMatrix4(Rh),!(this.boundingBox!==null&&Xa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Eh.fromBufferAttribute(i.attributes.skinIndex,t),Ah.fromBufferAttribute(i.attributes.skinWeight,t),Th.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){const r=Ah.getComponent(o);if(r!==0){const a=Eh.getComponent(o);Ch.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(zp.copy(Th).applyMatrix4(Ch),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ad extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fl extends an{constructor(t=null,e=1,n=1,i,o,r,a,c,l=rn,h=rn,u,d){super(null,r,a,c,l,h,i,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ph=new ae,kp=new ae;class Ul{constructor(t=[],e=[]){this.uuid=jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=t.length;o<r;o++){const a=t[o]?t[o].matrixWorld:kp;Ph.multiplyMatrices(a,e[o]),Ph.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ul(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Fl(e,t,t,Bn,si);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const o=t.bones[n];let r=e[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new Ad),this.bones.push(r),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,o=e.length;i<o;i++){const r=e[i];t.bones.push(r.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class oa extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new ae,Lh=new ae,vr=[],Dh=new ai,Op=new ae,po=new V,mo=new gi;class Be extends V{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Dh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Dh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),mo.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),t.ray.intersectsSphere(mo)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Ls),Lh.multiplyMatrices(n,Ls),po.matrixWorld=Lh,po.raycast(t,vr);for(let r=0,a=vr.length;r<a;r++){const c=vr[r];c.instanceId=o,c.object=this,e.push(c)}vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fl(new Float32Array(i*this.count),i,this.count,Al,si));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ya=new E,Gp=new E,Hp=new ge;class Ci{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ya.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hp.getNormalMatrix(t),i=this.coplanarPoint(Ya).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new gi,yr=new E;class zl{constructor(t=new Ci,e=new Ci,n=new Ci,i=new Ci,o=new Ci,r=new Ci){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],w=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-o,d-l,m-f,y-p).normalize(),n[1].setComponents(c+o,d+l,m+f,y+p).normalize(),n[2].setComponents(c+r,d+h,m+g,y+w).normalize(),n[3].setComponents(c-r,d-h,m-g,y-w).normalize(),n[4].setComponents(c-a,d-u,m-v,y-x).normalize(),e===Pi)n[5].setComponents(c+a,d+u,m+v,y+x).normalize();else if(e===sa)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(yr.x=i.normal.x>0?t.max.x:t.min.x,yr.y=i.normal.y>0?t.max.y:t.min.y,yr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class io extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ra=new E,aa=new E,Ih=new ae,go=new no,xr=new gi,ja=new E,Nh=new E;class qs extends Ee{constructor(t=new Ae,e=new io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)ra.fromBufferAttribute(e,i-1),aa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ra.distanceTo(aa);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=o,t.ray.intersectsSphere(xr)===!1)return;Ih.copy(i).invert(),go.copy(t.ray).applyMatrix4(Ih);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),w=h.getX(v+1),x=wr(this,t,go,c,p,w);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=wr(this,t,go,c,v,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=wr(this,t,go,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=wr(this,t,go,c,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function wr(s,t,e,n,i,o){const r=s.geometry.attributes.position;if(ra.fromBufferAttribute(r,i),aa.fromBufferAttribute(r,o),e.distanceSqToSegment(ra,aa,ja,Nh)>n)return;ja.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ja);if(!(c<t.near||c>t.far))return{distance:c,point:Nh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Fh=new E,Uh=new E;class pa extends qs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Fh.fromBufferAttribute(e,i),Uh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fh.distanceTo(Uh);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vp extends qs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ms extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zh=new ae,ol=new no,_r=new gi,Mr=new E;class qi extends Ee{constructor(t=new Ae,e=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=o,t.ray.intersectsSphere(_r)===!1)return;zh.copy(i).invert(),ol.copy(t.ray).applyMatrix4(zh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);Mr.fromBufferAttribute(u,m),Bh(Mr,m,c,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,v=f;g<v;g++)Mr.fromBufferAttribute(u,g),Bh(Mr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Bh(s,t,e,n,i,o,r){const a=ol.distanceSqToPoint(s);if(a<e){const c=new E;ol.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Pt extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}class nn extends an{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bl extends an{constructor(t,e,n,i,o,r,a,c,l,h=Os){if(h!==Os&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Os&&(n=Zi),n===void 0&&h===js&&(n=Ys),super(null,i,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new mt:new E);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,i=[],o=[],r=[],a=new E,c=new ae;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new E)}o[0]=new E,r[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(pe(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(pe(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kl extends vi{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wp extends kl{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ol(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const br=new E,Ka=new Ol,Za=new Ol,qa=new Ol;class Fi extends vi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%o]:(br.subVectors(i[0],i[1]).add(i[0]),l=br);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(br.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ka.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Za.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),qa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Za.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),qa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ka.calc(c),Za.calc(c),qa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kh(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function Xp(s,t){const e=1-s;return e*e*t}function Yp(s,t){return 2*(1-s)*s*t}function jp(s,t){return s*s*t}function Io(s,t,e,n){return Xp(s,t)+Yp(s,e)+jp(s,n)}function Kp(s,t){const e=1-s;return e*e*e*t}function Zp(s,t){const e=1-s;return 3*e*e*s*t}function qp(s,t){return 3*(1-s)*s*s*t}function $p(s,t){return s*s*s*t}function No(s,t,e,n,i){return Kp(s,t)+Zp(s,e)+qp(s,n)+$p(s,i)}class Cd extends vi{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(No(t,i.x,o.x,r.x,a.x),No(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jp extends vi{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(No(t,i.x,o.x,r.x,a.x),No(t,i.y,o.y,r.y,a.y),No(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rd extends vi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qp extends vi{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pd extends vi{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Io(t,i.x,o.x,r.x),Io(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends vi{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Io(t,i.x,o.x,r.x),Io(t,i.y,o.y,r.y),Io(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(kh(a,c.x,l.x,h.x,u.x),kh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var ca=Object.freeze({__proto__:null,ArcCurve:Wp,CatmullRomCurve3:Fi,CubicBezierCurve:Cd,CubicBezierCurve3:Jp,EllipseCurve:kl,LineCurve:Rd,LineCurve3:Qp,QuadraticBezierCurve:Pd,QuadraticBezierCurve3:Ld,SplineCurve:Dd});class tm extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ca[i.type]().fromJSON(i))}return this}}class Oh extends tm{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rd(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Pd(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Cd(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Dd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new kl(t,e,n,i,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gl extends Ae{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=pe(i,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new E,d=new mt,f=new E,g=new E,v=new E;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*i,y=Math.sin(x),_=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*_,r.push(u.x,u.y,u.z),d.x=w/e,d.y=b/(t.length-1),a.push(d.x,d.y);const M=c[3*b+0]*y,C=c[3*b+1],A=c[3*b+0]*_;l.push(M,C,A)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const y=x+w*t.length,_=y,b=y+t.length,M=y+t.length+1,C=y+1;o.push(_,b,C),o.push(M,C,b)}this.setIndex(o),this.setAttribute("position",new ve(r,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ko extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new E,h=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Zt extends Ae{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function w(){const y=new E,_=new E;let b=0;const M=(e-t)/n;for(let C=0;C<=o;C++){const A=[],S=C/o,P=S*(e-t)+t;for(let k=0;k<=i;k++){const T=k/i,I=T*c+a,L=Math.sin(I),N=Math.cos(I);_.x=P*L,_.y=-S*n+m,_.z=P*N,u.push(_.x,_.y,_.z),y.set(L,M,N).normalize(),d.push(y.x,y.y,y.z),f.push(T,1-S),A.push(g++)}v.push(A)}for(let C=0;C<i;C++)for(let A=0;A<o;A++){const S=v[A][C],P=v[A+1][C],k=v[A+1][C+1],T=v[A][C+1];(t>0||A!==0)&&(h.push(S,P,T),b+=3),(e>0||A!==o-1)&&(h.push(P,k,T),b+=3)}l.addGroup(p,b,0),p+=b}function x(y){const _=g,b=new mt,M=new E;let C=0;const A=y===!0?t:e,S=y===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const P=g;for(let k=0;k<=i;k++){const I=k/i*c+a,L=Math.cos(I),N=Math.sin(I);M.x=A*N,M.y=m*S,M.z=A*L,u.push(M.x,M.y,M.z),d.push(0,S,0),b.x=L*.5+.5,b.y=N*.5*S+.5,f.push(b.x,b.y),g++}for(let k=0;k<i;k++){const T=_+k,I=P+k;y===!0?h.push(I,I+1,T):h.push(I+1,I,T),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oe extends Zt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Oe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ma extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),h(),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(o.slice(),3)),this.setAttribute("uv",new ve(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new E,y=new E,_=new E;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],y),f(e[b+2],_),c(x,y,_,w)}function c(w,x,y,_){const b=_+1,M=[];for(let C=0;C<=b;C++){M[C]=[];const A=w.clone().lerp(y,C/b),S=x.clone().lerp(y,C/b),P=b-C;for(let k=0;k<=P;k++)k===0&&C===b?M[C][k]=A:M[C][k]=A.clone().lerp(S,k/P)}for(let C=0;C<b;C++)for(let A=0;A<2*(b-C)-1;A++){const S=Math.floor(A/2);A%2===0?(d(M[C][S+1]),d(M[C+1][S]),d(M[C][S])):(d(M[C][S+1]),d(M[C+1][S+1]),d(M[C+1][S]))}}function l(w){const x=new E;for(let y=0;y<o.length;y+=3)x.x=o[y+0],x.y=o[y+1],x.z=o[y+2],x.normalize().multiplyScalar(w),o[y+0]=x.x,o[y+1]=x.y,o[y+2]=x.z}function h(){const w=new E;for(let x=0;x<o.length;x+=3){w.x=o[x+0],w.y=o[x+1],w.z=o[x+2];const y=m(w)/2/Math.PI+.5,_=p(w)/Math.PI+.5;r.push(y,1-_)}g(),u()}function u(){for(let w=0;w<r.length;w+=6){const x=r[w+0],y=r[w+2],_=r[w+4],b=Math.max(x,y,_),M=Math.min(x,y,_);b>.9&&M<.1&&(x<.2&&(r[w+0]+=1),y<.2&&(r[w+2]+=1),_<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function f(w,x){const y=w*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const w=new E,x=new E,y=new E,_=new E,b=new mt,M=new mt,C=new mt;for(let A=0,S=0;A<o.length;A+=9,S+=6){w.set(o[A+0],o[A+1],o[A+2]),x.set(o[A+3],o[A+4],o[A+5]),y.set(o[A+6],o[A+7],o[A+8]),b.set(r[S+0],r[S+1]),M.set(r[S+2],r[S+3]),C.set(r[S+4],r[S+5]),_.copy(w).add(x).add(y).divideScalar(3);const P=m(_);v(b,S+0,w,P),v(M,S+2,x,P),v(C,S+4,y,P)}}function v(w,x,y,_){_<0&&w.x===1&&(r[x]=w.x-1),y.x===0&&y.z===0&&(r[x]=_/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.vertices,t.indices,t.radius,t.details)}}class Hl extends ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hl(t.radius,t.detail)}}class rl extends Oh{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Oh().fromJSON(i))}return this}}const em={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Id(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,f;if(n&&(o=rm(s,t,o,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Vo(o,r,e,a,c,f,0),r}};function Id(s,t,e,n,i){let o,r;if(i===vm(s,t,e,n)>0)for(o=t;o<e;o+=n)r=Gh(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=Gh(o,s[o],s[o+1],r);return r&&ga(r,r.next)&&(Xo(r),r=r.next),r}function ds(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ga(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vo(s,t,e,n,i,o,r){if(!s)return;!r&&o&&um(s,n,i,o);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,o?im(s,n,i,o):nm(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Xo(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=sm(ds(s),t,e),Vo(s,t,e,n,i,o,2)):r===2&&om(s,t,e,n,i,o):Vo(ds(s),t,e,n,i,o,1);break}}}function nm(s){const t=s.prev,e=s,n=s.next;if(Ke(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=i>o?i>r?i:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Fs(i,a,o,c,r,l,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function im(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Ke(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,h=i.y,u=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=al(f,g,t,e,n),w=al(v,m,t,e,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=w;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Fs(a,h,c,u,l,d,x.x,x.y)&&Ke(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&Fs(a,h,c,u,l,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Fs(a,h,c,u,l,d,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=w;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&Fs(a,h,c,u,l,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sm(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!ga(i,o)&&Nd(i,n,n.next,o)&&Wo(i,o)&&Wo(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Xo(n),Xo(n.next),n=s=o),n=n.next}while(n!==s);return ds(n)}function om(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&pm(r,a)){let c=Fd(r,a);r=ds(r,r.next),c=ds(c,c.next),Vo(r,t,e,n,i,o,0),Vo(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function rm(s,t,e,n){const i=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=Id(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(fm(l));for(i.sort(am),o=0;o<i.length;o++)e=cm(i[o],e);return e}function am(s,t){return s.x-t.x}function cm(s,t){const e=lm(s,t);if(!e)return t;const n=Fd(e,s);return ds(n,n.next),ds(e,e.next)}function lm(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=c&&o!==e.x&&Fs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Wo(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&hm(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function hm(s,t){return Ke(s.prev,s,t.prev)<0&&Ke(t.next,s,s.next)<0}function um(s,t,e,n){let i=s;do i.z===0&&(i.z=al(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,dm(i)}function dm(s){let t,e,n,i,o,r,a,c,l=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,l*=2}while(r>1);return s}function al(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function fm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Fs(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function pm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!mm(s,t)&&(Wo(s,t)&&Wo(t,s)&&gm(s,t)&&(Ke(s.prev,s,t.prev)||Ke(s,t.prev,t))||ga(s,t)&&Ke(s.prev,s,s.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ga(s,t){return s.x===t.x&&s.y===t.y}function Nd(s,t,e,n){const i=Tr(Ke(s,t,e)),o=Tr(Ke(s,t,n)),r=Tr(Ke(e,n,s)),a=Tr(Ke(e,n,t));return!!(i!==o&&r!==a||i===0&&Sr(s,e,t)||o===0&&Sr(s,n,t)||r===0&&Sr(e,s,n)||a===0&&Sr(e,t,n))}function Sr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Tr(s){return s>0?1:s<0?-1:0}function mm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Nd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Wo(s,t){return Ke(s.prev,s,s.next)<0?Ke(s,t,s.next)>=0&&Ke(s,s.prev,t)>=0:Ke(s,t,s.prev)<0||Ke(s,s.next,t)<0}function gm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Fd(s,t){const e=new cl(s.i,s.x,s.y),n=new cl(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Gh(s,t,e,n){const i=new cl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Xo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vm(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Fo{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Fo.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Hh(t),Vh(n,t);let r=t.length;e.forEach(Hh);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,Vh(n,e[c]);const a=em.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Hh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class la extends Ae{constructor(t=new rl([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:ym;let x,y=!1,_,b,M,C;p&&(x=p.getSpacedPoints(h),y=!0,d=!1,_=p.computeFrenetFrames(h,!1),b=new E,M=new E,C=new E),d||(m=0,f=0,g=0,v=0);const A=a.extractPoints(l);let S=A.shape;const P=A.holes;if(!Fo.isClockWise(S)){S=S.reverse();for(let ot=0,ht=P.length;ot<ht;ot++){const F=P[ot];Fo.isClockWise(F)&&(P[ot]=F.reverse())}}const T=Fo.triangulateShape(S,P),I=S;for(let ot=0,ht=P.length;ot<ht;ot++){const F=P[ot];S=S.concat(F)}function L(ot,ht,F){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(ht,F)}const N=S.length,B=T.length;function z(ot,ht,F){let Rt,ut,Et;const Mt=ot.x-ht.x,Wt=ot.y-ht.y,bt=F.x-ot.x,O=F.y-ot.y,D=Mt*Mt+Wt*Wt,Q=Mt*O-Wt*bt;if(Math.abs(Q)>Number.EPSILON){const nt=Math.sqrt(D),gt=Math.sqrt(bt*bt+O*O),it=ht.x-Wt/nt,Xt=ht.y+Mt/nt,Ft=F.x-O/gt,Ot=F.y+bt/gt,qt=((Ft-it)*O-(Ot-Xt)*bt)/(Mt*O-Wt*bt);Rt=it+Mt*qt-ot.x,ut=Xt+Wt*qt-ot.y;const At=Rt*Rt+ut*ut;if(At<=2)return new mt(Rt,ut);Et=Math.sqrt(At/2)}else{let nt=!1;Mt>Number.EPSILON?bt>Number.EPSILON&&(nt=!0):Mt<-Number.EPSILON?bt<-Number.EPSILON&&(nt=!0):Math.sign(Wt)===Math.sign(O)&&(nt=!0),nt?(Rt=-Wt,ut=Mt,Et=Math.sqrt(D)):(Rt=Mt,ut=Wt,Et=Math.sqrt(D/2))}return new mt(Rt/Et,ut/Et)}const U=[];for(let ot=0,ht=I.length,F=ht-1,Rt=ot+1;ot<ht;ot++,F++,Rt++)F===ht&&(F=0),Rt===ht&&(Rt=0),U[ot]=z(I[ot],I[F],I[Rt]);const W=[];let H,at=U.concat();for(let ot=0,ht=P.length;ot<ht;ot++){const F=P[ot];H=[];for(let Rt=0,ut=F.length,Et=ut-1,Mt=Rt+1;Rt<ut;Rt++,Et++,Mt++)Et===ut&&(Et=0),Mt===ut&&(Mt=0),H[Rt]=z(F[Rt],F[Et],F[Mt]);W.push(H),at=at.concat(H)}for(let ot=0;ot<m;ot++){const ht=ot/m,F=f*Math.cos(ht*Math.PI/2),Rt=g*Math.sin(ht*Math.PI/2)+v;for(let ut=0,Et=I.length;ut<Et;ut++){const Mt=L(I[ut],U[ut],Rt);J(Mt.x,Mt.y,-F)}for(let ut=0,Et=P.length;ut<Et;ut++){const Mt=P[ut];H=W[ut];for(let Wt=0,bt=Mt.length;Wt<bt;Wt++){const O=L(Mt[Wt],H[Wt],Rt);J(O.x,O.y,-F)}}}const vt=g+v;for(let ot=0;ot<N;ot++){const ht=d?L(S[ot],at[ot],vt):S[ot];y?(M.copy(_.normals[0]).multiplyScalar(ht.x),b.copy(_.binormals[0]).multiplyScalar(ht.y),C.copy(x[0]).add(M).add(b),J(C.x,C.y,C.z)):J(ht.x,ht.y,0)}for(let ot=1;ot<=h;ot++)for(let ht=0;ht<N;ht++){const F=d?L(S[ht],at[ht],vt):S[ht];y?(M.copy(_.normals[ot]).multiplyScalar(F.x),b.copy(_.binormals[ot]).multiplyScalar(F.y),C.copy(x[ot]).add(M).add(b),J(C.x,C.y,C.z)):J(F.x,F.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const ht=ot/m,F=f*Math.cos(ht*Math.PI/2),Rt=g*Math.sin(ht*Math.PI/2)+v;for(let ut=0,Et=I.length;ut<Et;ut++){const Mt=L(I[ut],U[ut],Rt);J(Mt.x,Mt.y,u+F)}for(let ut=0,Et=P.length;ut<Et;ut++){const Mt=P[ut];H=W[ut];for(let Wt=0,bt=Mt.length;Wt<bt;Wt++){const O=L(Mt[Wt],H[Wt],Rt);y?J(O.x,O.y+x[h-1].y,x[h-1].x+F):J(O.x,O.y,u+F)}}}j(),st();function j(){const ot=i.length/3;if(d){let ht=0,F=N*ht;for(let Rt=0;Rt<B;Rt++){const ut=T[Rt];wt(ut[2]+F,ut[1]+F,ut[0]+F)}ht=h+m*2,F=N*ht;for(let Rt=0;Rt<B;Rt++){const ut=T[Rt];wt(ut[0]+F,ut[1]+F,ut[2]+F)}}else{for(let ht=0;ht<B;ht++){const F=T[ht];wt(F[2],F[1],F[0])}for(let ht=0;ht<B;ht++){const F=T[ht];wt(F[0]+N*h,F[1]+N*h,F[2]+N*h)}}n.addGroup(ot,i.length/3-ot,0)}function st(){const ot=i.length/3;let ht=0;ct(I,ht),ht+=I.length;for(let F=0,Rt=P.length;F<Rt;F++){const ut=P[F];ct(ut,ht),ht+=ut.length}n.addGroup(ot,i.length/3-ot,1)}function ct(ot,ht){let F=ot.length;for(;--F>=0;){const Rt=F;let ut=F-1;ut<0&&(ut=ot.length-1);for(let Et=0,Mt=h+m*2;Et<Mt;Et++){const Wt=N*Et,bt=N*(Et+1),O=ht+Rt+Wt,D=ht+ut+Wt,Q=ht+ut+bt,nt=ht+Rt+bt;yt(O,D,Q,nt)}}}function J(ot,ht,F){c.push(ot),c.push(ht),c.push(F)}function wt(ot,ht,F){Dt(ot),Dt(ht),Dt(F);const Rt=i.length/3,ut=w.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);kt(ut[0]),kt(ut[1]),kt(ut[2])}function yt(ot,ht,F,Rt){Dt(ot),Dt(ht),Dt(Rt),Dt(ht),Dt(F),Dt(Rt);const ut=i.length/3,Et=w.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);kt(Et[0]),kt(Et[1]),kt(Et[3]),kt(Et[1]),kt(Et[2]),kt(Et[3])}function Dt(ot){i.push(c[ot*3+0]),i.push(c[ot*3+1]),i.push(c[ot*3+2])}function kt(ot){o.push(ot.x),o.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xm(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ca[i.type]().fromJSON(i)),new la(n,t.options)}}const ym={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new mt(o,r),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new mt(r,1-c),new mt(l,1-u),new mt(d,1-g),new mt(v,1-p)]:[new mt(a,1-c),new mt(h,1-u),new mt(f,1-g),new mt(m,1-p)]}};function xm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zo extends ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zo(t.radius,t.detail)}}class Ve extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const w=p*d-r;for(let x=0;x<l;x++){const y=x*u-o;g.push(y,-w,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const x=w+l*p,y=w+l*(p+1),_=w+1+l*(p+1),b=w+1+l*p;f.push(x,y,b),f.push(y,_,b)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class qo extends Ae{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new E,g=new mt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const w=p+m,x=w,y=w+n+1,_=w+n+2,b=w+1;a.push(x,y,b),a.push(y,_,b)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class te extends Ae{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new E,d=new E,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){const b=_/e;u.x=-t*Math.cos(i+b*o)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(i+b*o)*Math.sin(r+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+y,1-x),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],y=h[p][w],_=h[p+1][w],b=h[p+1][w+1];(p!==0||r>0)&&f.push(x,y,b),(p!==n-1||c<Math.PI)&&f.push(y,_,b)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ln extends Ae{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,w=(i+1)*f+g;r.push(v,m,w),r.push(m,p,w)}this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fs extends Ae{constructor(t=new Ld(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new E,c=new E,l=new mt;let h=new E;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function v(){for(let x=0;x<e;x++)m(x);m(o===!1?e:0),w(),p()}function m(x){h=t.getPointAt(x/e,h);const y=r.normals[x],_=r.binormals[x];for(let b=0;b<=i;b++){const M=b/i*Math.PI*2,C=Math.sin(M),A=-Math.cos(M);c.x=A*y.x+C*_.x,c.y=A*y.y+C*_.y,c.z=A*y.z+C*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){const _=(i+1)*(x-1)+(y-1),b=(i+1)*x+(y-1),M=(i+1)*x+y,C=(i+1)*(x-1)+y;g.push(_,b,C),g.push(b,M,C)}}function w(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)l.x=x/e,l.y=y/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fs(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class wm extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sn extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yi extends Sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _m extends Kn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Mm extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bm extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Er(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tm(s){function t(i,o){return s[i]-s[o]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Wh(s,t,e){const n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)i[r++]=s[a+c]}return i}function zd(s,t,e,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=s[i++];while(o!==void 0)}class $o{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Em extends $o{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){const i=this.parameterPositions;let o=t-2,r=t+1,a=i[o],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ih:o=t,a=2*e-n;break;case sh:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:r=t,c=2*n-e;break;case sh:r=1,c=n+i[1]-i[0];break;default:r=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let _=0;_!==a;++_)o[_]=p*r[h+_]+w*r[l+_]+x*r[c+_]+y*r[u+_];return o}}class Am extends $o{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)o[d]=r[l+d]*u+r[c+d]*h;return o}}class Cm extends $o{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class xi{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Am(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Em(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let o=0,r=i-1;for(;o!==i&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(i!==void 0&&Sm(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sa,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Go;class so extends xi{constructor(t,e,n){super(t,e,n)}}so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=Oo;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;class Bd extends xi{}Bd.prototype.ValueTypeName="color";class $s extends xi{}$s.prototype.ValueTypeName="number";class Rm extends $o{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)ri.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Js extends xi{InterpolantFactoryMethodLinear(t){return new Rm(this.times,this.values,this.getValueSize(),t)}}Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;class oo extends xi{constructor(t,e,n){super(t,e,n)}}oo.prototype.ValueTypeName="string";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=Oo;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends xi{}Qs.prototype.ValueTypeName="vector";class Pm{constructor(t="",e=-1,n=[],i=Bf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=jn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(Dm(n[r]).scale(i));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(xi.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const h=Tm(c);c=Wh(c,1,h),l=Wh(l,1,h),!i&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new $s(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(o);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,v){if(f.length!==0){const m=[],p=[];zd(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},i=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let w=0;w!==d[g].morphTargets.length;++w){const x=d[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new $s(".morphTargetInfluence["+v+"]",m,p))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(Qs,f+".position",d,"pos",i),n(Js,f+".quaternion",d,"rot",i),n(Qs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(o,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Lm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return Bd;case"quaternion":return Js;case"bool":case"boolean":return so;case"string":return oo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Dm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Lm(s.type);if(s.times===void 0){const e=[],n=[];zd(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Xi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Im{constructor(t,e,n){const i=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Nm=new Im;class ro{constructor(t){this.manager=t!==void 0?t:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ro.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class Fm extends Error{constructor(t,e){super(t),this.response=e}}class kd extends ro{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=Xi.get(t);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(o),this.manager.itemEnd(t)},0),o;if(Ti[t]!==void 0){Ti[t].push({onLoad:e,onProgress:n,onError:i});return}Ti[t]=[],Ti[t].push({onLoad:e,onProgress:n,onError:i});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Ti[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){w();function w(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;const _=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let b=0,M=h.length;b<M;b++){const C=h[b];C.onProgress&&C.onProgress(_)}p.enqueue(y),w()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Fm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Xi.add(t,l);const h=Ti[t];delete Ti[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Ti[t];if(h===void 0)throw this.manager.itemError(t),l;delete Ti[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Um extends ro{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Xi.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ho("img");function c(){h(),Xi.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){h(),i&&i(u),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Od extends ro{constructor(t){super(t)}load(t,e,n,i){const o=new an,r=new Um(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class va extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zm extends va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $a=new ae,Xh=new E,Yh=new E;class Vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bm extends Vl{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ks*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Gd extends va{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Bm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const jh=new ae,vo=new E,Ja=new E;class km extends Vl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),vo.setFromMatrixPosition(t.matrixWorld),n.position.copy(vo),Ja.copy(n.position),Ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ja),n.updateMatrixWorld(),i.makeTranslation(-vo.x,-vo.y,-vo.z),jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh)}}class ya extends va{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xa extends Sd{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Om extends Vl{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ll extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Om}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Uo{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Gm extends ro{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Xi.get(t);if(r!==void 0){if(o.manager.itemStart(t),r.then){r.then(l=>{e&&e(l),o.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xi.add(t,l),e&&e(l),o.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Xi.remove(t),o.manager.itemError(t),o.manager.itemEnd(t)});Xi.add(t,c),o.manager.itemStart(t)}}class Hm extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Hd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Kh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Kh(){return performance.now()}const Wl="\\[\\]\\.:\\/",Vm=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",Wm="[^"+Wl.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Xl),Ym=/(WCOD+)?/.source.replace("WCOD",Wm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),Zm=new RegExp("^"+Xm+Ym+jm+Km+"$"),qm=["material","materials","bones","map"];class $m{constructor(t,e,n){const i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ue{constructor(t,e,n){this.path=e,this.parsedPath=n||Ue.parseTrackName(e),this.node=Ue.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ue.Composite(t,e,n):new Ue(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){const e=Zm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const o=n.nodeName.substring(i+1);qm.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let o=e.propertyIndex;if(t||(t=Ue.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[i];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ue.Composite=$m;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Zh=new ae;class Jm{constructor(t,e,n=0,i=1/0){this.ray=new no(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(qh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)hl(t[i],this,n,e);return n.sort(qh),n}}function qh(s,t){return s.distance-t.distance}function hl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let r=0,a=o.length;r<a;r++)hl(o[r],t,e,!0)}}class $h{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qm extends ps{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Jh(s,t,e,n){const i=t0(n);switch(e){case cd:return s*t;case hd:return s*t;case ud:return s*t*2;case Al:return s*t/i.components*i.byteLength;case Cl:return s*t/i.components*i.byteLength;case dd:return s*t*2/i.components*i.byteLength;case Rl:return s*t*2/i.components*i.byteLength;case ld:return s*t*3/i.components*i.byteLength;case Bn:return s*t*4/i.components*i.byteLength;case Pl:return s*t*4/i.components*i.byteLength;case jr:case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Nc:return Math.max(s,16)*Math.max(t,8)/4;case Lc:case Ic:return Math.max(s,8)*Math.max(t,8)/2;case Fc:case Uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $r:case Jc:case Qc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fd:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(s){switch(s){case Ni:case od:return{byteLength:1,components:1};case ko:case rd:case Yn:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case Zi:case Sl:case si:return{byteLength:4,components:1};case ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vd(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function e0(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,m0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,g0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,T0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,A0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,K0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ug=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:o0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:c0,aomap_pars_fragment:l0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:d0,beginnormal_vertex:f0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:w0,color_fragment:_0,color_pars_fragment:M0,color_pars_vertex:b0,color_vertex:S0,common:T0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:A0,displacementmap_pars_vertex:C0,displacementmap_vertex:R0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:U0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:K0,envmap_vertex:B0,fog_vertex:k0,fog_pars_vertex:O0,fog_fragment:G0,fog_pars_fragment:H0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:Y0,lights_pars_begin:j0,lights_toon_fragment:Z0,lights_toon_pars_fragment:q0,lights_phong_fragment:$0,lights_phong_pars_fragment:J0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:xg,normal_fragment_maps:wg,normal_pars_fragment:_g,normal_pars_vertex:Mg,normal_vertex:bg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Cg,opaque_fragment:Rg,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ig,dithering_pars_fragment:Ng,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:Og,skinbase_vertex:Gg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:Yg,tonemapping_fragment:jg,tonemapping_pars_fragment:Kg,transmission_fragment:Zg,transmission_pars_fragment:qg,uv_pars_fragment:$g,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:tv,background_vert:ev,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:sv,cube_vert:ov,cube_frag:rv,depth_vert:av,depth_frag:cv,distanceRGBA_vert:lv,distanceRGBA_frag:hv,equirect_vert:uv,equirect_frag:dv,linedashed_vert:fv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:vv,meshlambert_frag:yv,meshmatcap_vert:xv,meshmatcap_frag:wv,meshnormal_vert:_v,meshnormal_frag:Mv,meshphong_vert:bv,meshphong_frag:Sv,meshphysical_vert:Tv,meshphysical_frag:Ev,meshtoon_vert:Av,meshtoon_frag:Cv,points_vert:Rv,points_frag:Pv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Iv,sprite_frag:Nv},Bt={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},li={basic:{uniforms:Mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new K(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Mn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Mn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new K(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Mn([Bt.points,Bt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Mn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Mn([Bt.common,Bt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Mn([Bt.sprite,Bt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Mn([Bt.common,Bt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Mn([Bt.lights,Bt.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};li.physical={uniforms:Mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Ar={r:0,b:0,g:0},ns=new On,Fv=new ae;function Uv(s,t,e,n,i,o,r){const a=new K(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=g(x);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===da)?(h===void 0&&(h=new V(new he(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Zs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ns.copy(y.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(ns)),h.material.toneMapped=Me.getTransfer(_.colorSpace)!==Ne,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new V(new Ve(2,2),new Ye({name:"BackgroundMaterial",uniforms:Zs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Me.getTransfer(_.colorSpace)!==Ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(Ar,bd(s)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,y,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m,dispose:w}}function zv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(S,P,k,T,I){let L=!1;const N=u(T,k,P);o!==N&&(o=N,l(o.object)),L=f(S,T,k,I),L&&g(S,T,k,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,y(S,P,k,T),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,k){const T=k.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let L=I[P.id];L===void 0&&(L={},I[P.id]=L);let N=L[T];return N===void 0&&(N=d(c()),L[T]=N),N}function d(S){const P=[],k=[],T=[];for(let I=0;I<e;I++)P[I]=0,k[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:T,object:S,attributes:{},index:null}}function f(S,P,k,T){const I=o.attributes,L=P.attributes;let N=0;const B=k.getAttributes();for(const z in B)if(B[z].location>=0){const W=I[z];let H=L[z];if(H===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),W===void 0||W.attribute!==H||H&&W.data!==H.data)return!0;N++}return o.attributesNum!==N||o.index!==T}function g(S,P,k,T){const I={},L=P.attributes;let N=0;const B=k.getAttributes();for(const z in B)if(B[z].location>=0){let W=L[z];W===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));const H={};H.attribute=W,W&&W.data&&(H.data=W.data),I[z]=H,N++}o.attributes=I,o.attributesNum=N,o.index=T}function v(){const S=o.newAttributes;for(let P=0,k=S.length;P<k;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const k=o.newAttributes,T=o.enabledAttributes,I=o.attributeDivisors;k[S]=1,T[S]===0&&(s.enableVertexAttribArray(S),T[S]=1),I[S]!==P&&(s.vertexAttribDivisor(S,P),I[S]=P)}function w(){const S=o.newAttributes,P=o.enabledAttributes;for(let k=0,T=P.length;k<T;k++)P[k]!==S[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function x(S,P,k,T,I,L,N){N===!0?s.vertexAttribIPointer(S,P,k,I,L):s.vertexAttribPointer(S,P,k,T,I,L)}function y(S,P,k,T){v();const I=T.attributes,L=k.getAttributes(),N=P.defaultAttributeValues;for(const B in L){const z=L[B];if(z.location>=0){let U=I[B];if(U===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(U=S.instanceColor)),U!==void 0){const W=U.normalized,H=U.itemSize,at=t.get(U);if(at===void 0)continue;const vt=at.buffer,j=at.type,st=at.bytesPerElement,ct=j===s.INT||j===s.UNSIGNED_INT||U.gpuType===Sl;if(U.isInterleavedBufferAttribute){const J=U.data,wt=J.stride,yt=U.offset;if(J.isInstancedInterleavedBuffer){for(let Dt=0;Dt<z.locationSize;Dt++)p(z.location+Dt,J.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)m(z.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,vt);for(let Dt=0;Dt<z.locationSize;Dt++)x(z.location+Dt,H/z.locationSize,j,W,wt*st,(yt+H/z.locationSize*Dt)*st,ct)}else{if(U.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,U.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);s.bindBuffer(s.ARRAY_BUFFER,vt);for(let J=0;J<z.locationSize;J++)x(z.location+J,H/z.locationSize,j,W,H*st,H/z.locationSize*J*st,ct)}}else if(N!==void 0){const W=N[B];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(z.location,W);break;case 3:s.vertexAttrib3fv(z.location,W);break;case 4:s.vertexAttrib4fv(z.location,W);break;default:s.vertexAttrib1fv(z.location,W)}}}}w()}function _(){C();for(const S in n){const P=n[S];for(const k in P){const T=P[k];for(const I in T)h(T[I].object),delete T[I];delete P[k]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const k in P){const T=P[k];for(const I in T)h(T[I].object),delete T[I];delete P[k]}delete n[S.id]}function M(S){for(const P in n){const k=n[P];if(k[S.id]===void 0)continue;const T=k[S.id];for(const I in T)h(T[I].object),delete T[I];delete k[S.id]}}function C(){A(),r=!0,o!==i&&(o=i,l(o.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Bv(s,t,e){let n;function i(l){n=l}function o(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kv(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){return!(M!==Bn&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const C=M===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ni&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==si&&!C)}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:_,maxSamples:b}}function Ov(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Ci,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):l();else{const w=o?0:n,x=w*4;let y=p.clippingState||null;c.value=y,y=h(g,d,x,f);for(let _=0;_!==x;++_)y[_]=e[_];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(w,a),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Gv(s){let t=new WeakMap;function e(r,a){return a===Rc?r.mapping=Ws:a===Pc&&(r.mapping=Xs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Rc||a===Pc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Fp(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Us=4,Qh=[.125,.215,.35,.446,.526,.582],hs=20,Qa=new xa,tu=new K;let tc=null,ec=0,nc=0,ic=!1;const as=(1+Math.sqrt(5))/2,Ds=1/as,eu=[new E(-as,Ds,0),new E(as,Ds,0),new E(-Ds,0,as),new E(Ds,0,as),new E(0,as,-Ds),new E(0,as,Ds),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,Cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Yn,format:Bn,colorSpace:An,depthBuffer:!1},i=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hv(o)),this._blurMaterial=Vv(o,t,e)}return i}_compileMaterial(t){const e=new V(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,i){const a=new yn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(tu),h.toneMapping=Li,h.autoClear=!1;const f=new je({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new V(new he,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(tu),v=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):w===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;Cr(i,w*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ws||t.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new V(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Cr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=eu[(i-o-1)%eu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new V(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*hs-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):hs;m>hs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);const p=[];let w=0;for(let M=0;M<hs;++M){const C=M/v,A=Math.exp(-C*C/2);p.push(A),M===0?w+=A:M<m&&(w+=2*A)}for(let M=0;M<p.length;M++)p[M]=p[M]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[i],_=3*y*(i>x-Us?i-x+Us:0),b=4*(this._cubeSize-y);Cr(e,_,b,3*y,2*y),c.setRenderTarget(e),c.render(u,Qa)}}function Hv(s){const t=[],e=[],n=[];let i=s;const o=s-Us+1+Qh.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-Us?c=Qh[r-s+Us-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let b=0;b<f;b++){const M=b%3*2/3-1,C=b>2?0:-1,A=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];w.set(A,v*g*b),x.set(d,m*g*b);const S=[b,b,b,b,b,b];y.set(S,p*g*b)}const _=new Ae;_.setAttribute("position",new de(w,v)),_.setAttribute("uv",new de(x,m)),_.setAttribute("faceIndex",new de(y,p)),t.push(_),i>Us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(s,t,e){const n=new En(s,t,e);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Vv(s,t,e){const n=new Float32Array(hs),i=new E(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function iu(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function su(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Yl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wv(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Rc||c===Pc,h=c===Ws||c===Xs;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ul(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new ul(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Xv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Yv(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const w=f.array;v=f.version;for(let x=0,y=w.length;x<y;x+=3){const _=w[x+0],b=w[x+1],M=w[x+2];d.push(_,b,b,M,M,_)}}else if(g!==void 0){const w=g.array;v=g.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const _=x+0,b=x+1,M=x+2;d.push(_,b,b,M,M,_)}}else return;const m=new(vd(d)?Md:_d)(d,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function jv(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*v[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Zv(s,t,e){const n=new WeakMap,i=new be;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const M=new Float32Array(_*b*4*u),C=new xd(M,_,b,u);C.type=si,C.needsUpdate=!0;const A=y*4;for(let P=0;P<u;P++){const k=p[P],T=w[P],I=x[P],L=_*b*4*P;for(let N=0;N<k.count;N++){const B=N*A;g===!0&&(i.fromBufferAttribute(k,N),M[L+B+0]=i.x,M[L+B+1]=i.y,M[L+B+2]=i.z,M[L+B+3]=0),v===!0&&(i.fromBufferAttribute(T,N),M[L+B+4]=i.x,M[L+B+5]=i.y,M[L+B+6]=i.z,M[L+B+7]=0),m===!0&&(i.fromBufferAttribute(I,N),M[L+B+8]=i.x,M[L+B+9]=i.y,M[L+B+10]=i.z,M[L+B+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new mt(_,b)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function qv(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Wd=new an,ou=new Bl(1,1),Xd=new xd,Yd=new wp,jd=new Td,ru=[],au=[],cu=new Float32Array(16),lu=new Float32Array(9),hu=new Float32Array(4);function ao(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=ru[i];if(o===void 0&&(o=new Float32Array(i),ru[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wa(s,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $v(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function Qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function ty(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function ey(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;hu.set(n),s.uniformMatrix2fv(this.addr,!1,hu),ln(e,n)}}function ny(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;lu.set(n),s.uniformMatrix3fv(this.addr,!1,lu),ln(e,n)}}function iy(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;cu.set(n),s.uniformMatrix4fv(this.addr,!1,cu),ln(e,n)}}function sy(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function oy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function ry(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function ay(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function cy(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ly(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function hy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function uy(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function dy(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(ou.compareFunction=gd,o=ou):o=Wd,e.setTexture2D(t||o,i)}function fy(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yd,i)}function py(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||jd,i)}function my(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xd,i)}function gy(s){switch(s){case 5126:return $v;case 35664:return Jv;case 35665:return Qv;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return oy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return cy;case 36294:return ly;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function vy(s,t){s.uniform1fv(this.addr,t)}function yy(s,t){const e=ao(t,this.size,2);s.uniform2fv(this.addr,e)}function xy(s,t){const e=ao(t,this.size,3);s.uniform3fv(this.addr,e)}function wy(s,t){const e=ao(t,this.size,4);s.uniform4fv(this.addr,e)}function _y(s,t){const e=ao(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function My(s,t){const e=ao(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function by(s,t){const e=ao(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sy(s,t){s.uniform1iv(this.addr,t)}function Ty(s,t){s.uniform2iv(this.addr,t)}function Ey(s,t){s.uniform3iv(this.addr,t)}function Ay(s,t){s.uniform4iv(this.addr,t)}function Cy(s,t){s.uniform1uiv(this.addr,t)}function Ry(s,t){s.uniform2uiv(this.addr,t)}function Py(s,t){s.uniform3uiv(this.addr,t)}function Ly(s,t){s.uniform4uiv(this.addr,t)}function Dy(s,t,e){const n=this.cache,i=t.length,o=wa(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Wd,o[r])}function Iy(s,t,e){const n=this.cache,i=t.length,o=wa(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Yd,o[r])}function Ny(s,t,e){const n=this.cache,i=t.length,o=wa(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||jd,o[r])}function Fy(s,t,e){const n=this.cache,i=t.length,o=wa(e,i);cn(n,o)||(s.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Xd,o[r])}function Uy(s){switch(s){case 5126:return vy;case 35664:return yy;case 35665:return xy;case 35666:return wy;case 35674:return _y;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ey;case 35669:case 35673:return Ay;case 5125:return Cy;case 36294:return Ry;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Fy}}class zy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gy(e.type)}}class By{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}}class ky{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function uu(s,t){s.seq.push(t),s.map[t.id]=t}function Oy(s,t,e){const n=s.name,i=n.length;for(sc.lastIndex=0;;){const o=sc.exec(n),r=sc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){uu(e,l===void 0?new zy(a,s,t):new By(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ky(a),uu(e,u)),e=u}}}class Jr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);Oy(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function du(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Gy=37297;let Hy=0;function Vy(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const fu=new ge;function Wy(s){Me._getMatrix(fu,Me.workingColorSpace,s);const t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case ia:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function pu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+Vy(s.getShaderSource(t),r)}else return i}function Xy(s,t){const e=Wy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yy(s,t){let e;switch(t){case Ju:e="Linear";break;case Qu:e="Reinhard";break;case td:e="Cineon";break;case ed:e="ACESFilmic";break;case nd:e="AgX";break;case bl:e="Neutral";break;case Uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new E;function jy(){Me.getLuminanceCoefficients(Rr);const s=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Zy(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Co(s){return s!==""}function mu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(s){return s.replace($y,Qy)}const Jy=new Map;function Qy(s,t){let e=ye[t];if(e===void 0){const n=Jy.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(s){return s.replace(tx,ex)}function ex(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function yu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function ix(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xs:t="ENVMAP_MODE_REFRACTION";break}return t}function ox(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function rx(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ax(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=nx(e),l=ix(e),h=sx(e),u=ox(e),d=rx(e),f=Ky(e),g=Zy(o),v=i.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Co).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(m=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ye.tonemapping_pars_fragment:"",e.toneMapping!==Li?Yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Xy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),r=dl(r),r=mu(r,e),r=gu(r,e),a=dl(a),a=mu(a,e),a=gu(a,e),r=vu(r),a=vu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+r,y=w+p+a,_=du(i,i.VERTEX_SHADER,x),b=du(i,i.FRAGMENT_SHADER,y);i.attachShader(v,_),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function M(P){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),T=i.getShaderInfoLog(_).trim(),I=i.getShaderInfoLog(b).trim();let L=!0,N=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,_,b);else{const B=pu(i,_,"vertex"),z=pu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+B+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(T===""||I==="")&&(N=!1);N&&(P.diagnostics={runnable:L,programLog:k,vertexShader:{log:T,prefix:m},fragmentShader:{log:I,prefix:p}})}i.deleteShader(_),i.deleteShader(b),C=new Jr(i,v),A=qy(i,v)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,Gy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=b,this}let cx=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hx(t),e.set(t,n)),n}}class hx{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function ux(s,t,e,n,i,o,r){const a=new Dl,c=new lx,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,S,P,k,T){const I=k.fog,L=T.geometry,N=A.isMeshStandardMaterial?k.environment:null,B=(A.isMeshStandardMaterial?e:t).get(A.envMap||N),z=B&&B.mapping===da?B.image.height:null,U=g[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,H=W!==void 0?W.length:0;let at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let vt,j,st,ct;if(U){const xe=li[U];vt=xe.vertexShader,j=xe.fragmentShader}else vt=A.vertexShader,j=A.fragmentShader,c.update(A),st=c.getVertexShaderID(A),ct=c.getFragmentShaderID(A);const J=s.getRenderTarget(),wt=s.state.buffers.depth.getReversed(),yt=T.isInstancedMesh===!0,Dt=T.isBatchedMesh===!0,kt=!!A.map,ot=!!A.matcap,ht=!!B,F=!!A.aoMap,Rt=!!A.lightMap,ut=!!A.bumpMap,Et=!!A.normalMap,Mt=!!A.displacementMap,Wt=!!A.emissiveMap,bt=!!A.metalnessMap,O=!!A.roughnessMap,D=A.anisotropy>0,Q=A.clearcoat>0,nt=A.dispersion>0,gt=A.iridescence>0,it=A.sheen>0,Xt=A.transmission>0,Ft=D&&!!A.anisotropyMap,Ot=Q&&!!A.clearcoatMap,qt=Q&&!!A.clearcoatNormalMap,At=Q&&!!A.clearcoatRoughnessMap,G=gt&&!!A.iridescenceMap,ft=gt&&!!A.iridescenceThicknessMap,xt=it&&!!A.sheenColorMap,pt=it&&!!A.sheenRoughnessMap,Qt=!!A.specularMap,$t=!!A.specularColorMap,ee=!!A.specularIntensityMap,q=Xt&&!!A.transmissionMap,zt=Xt&&!!A.thicknessMap,lt=!!A.gradientMap,_t=!!A.alphaMap,Gt=A.alphaTest>0,It=!!A.alphaHash,re=!!A.extensions;let _e=Li;A.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Ge={shaderID:U,shaderType:A.type,shaderName:A.name,vertexShader:vt,fragmentShader:j,defines:A.defines,customVertexShaderID:st,customFragmentShaderID:ct,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&T._colorsTexture!==null,instancing:yt,instancingColor:yt&&T.instanceColor!==null,instancingMorph:yt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:An,alphaToCoverage:!!A.alphaToCoverage,map:kt,matcap:ot,envMap:ht,envMapMode:ht&&B.mapping,envMapCubeUVHeight:z,aoMap:F,lightMap:Rt,bumpMap:ut,normalMap:Et,displacementMap:d&&Mt,emissiveMap:Wt,normalMapObjectSpace:Et&&A.normalMapType===Gf,normalMapTangentSpace:Et&&A.normalMapType===fa,metalnessMap:bt,roughnessMap:O,anisotropy:D,anisotropyMap:Ft,clearcoat:Q,clearcoatMap:Ot,clearcoatNormalMap:qt,clearcoatRoughnessMap:At,dispersion:nt,iridescence:gt,iridescenceMap:G,iridescenceThicknessMap:ft,sheen:it,sheenColorMap:xt,sheenRoughnessMap:pt,specularMap:Qt,specularColorMap:$t,specularIntensityMap:ee,transmission:Xt,transmissionMap:q,thicknessMap:zt,gradientMap:lt,opaque:A.transparent===!1&&A.blending===ji&&A.alphaToCoverage===!1,alphaMap:_t,alphaTest:Gt,alphaHash:It,combine:A.combine,mapUv:kt&&v(A.map.channel),aoMapUv:F&&v(A.aoMap.channel),lightMapUv:Rt&&v(A.lightMap.channel),bumpMapUv:ut&&v(A.bumpMap.channel),normalMapUv:Et&&v(A.normalMap.channel),displacementMapUv:Mt&&v(A.displacementMap.channel),emissiveMapUv:Wt&&v(A.emissiveMap.channel),metalnessMapUv:bt&&v(A.metalnessMap.channel),roughnessMapUv:O&&v(A.roughnessMap.channel),anisotropyMapUv:Ft&&v(A.anisotropyMap.channel),clearcoatMapUv:Ot&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(A.sheenRoughnessMap.channel),specularMapUv:Qt&&v(A.specularMap.channel),specularColorMapUv:$t&&v(A.specularColorMap.channel),specularIntensityMapUv:ee&&v(A.specularIntensityMap.channel),transmissionMapUv:q&&v(A.transmissionMap.channel),thicknessMapUv:zt&&v(A.thicknessMap.channel),alphaMapUv:_t&&v(A.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||D),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(kt||_t),fog:!!I,useFog:A.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:at,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:kt&&A.map.isVideoTexture===!0&&Me.getTransfer(A.map.colorSpace)===Ne,decodeVideoTextureEmissive:Wt&&A.emissiveMap.isVideoTexture===!0&&Me.getTransfer(A.emissiveMap.colorSpace)===Ne,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Re,flipSided:A.side===xn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:re&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&A.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(A){const S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(const P in A.defines)S.push(P),S.push(A.defines[P]);return A.isRawShaderMaterial===!1&&(w(S,A),x(S,A),S.push(s.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function w(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function x(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const S=g[A.type];let P;if(S){const k=li[S];P=us.clone(k.uniforms)}else P=A.uniforms;return P}function _(A,S){let P;for(let k=0,T=h.length;k<T;k++){const I=h[k];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new ax(s,S,A,o),h.push(P)),P}function b(A){if(--A.usedTimes===0){const S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function M(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:h,dispose:C}}function dx(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function fx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function xu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wu(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||fx),n.length>1&&n.sort(d||xu),i.length>1&&i.sort(d||xu)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:h,sort:l}}function px(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new wu,s.set(n,[r])):i>=o.length?(r=new wu,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function mx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new K};break;case"SpotLight":e={position:new E,direction:new E,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new K,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new K,groundColor:new K};break;case"RectAreaLight":e={color:new K,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function gx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let vx=0;function yx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xx(s){const t=new mx,e=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const i=new E,o=new ae,r=new ae;function a(l){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,w=0,x=0,y=0,_=0,b=0,M=0;l.sort(yx);for(let A=0,S=l.length;A<S;A++){const P=l[A],k=P.color,T=P.intensity,I=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*T,u+=k.g*T,d+=k.b*T;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],T);M++}else if(P.isDirectionalLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=N,f++}else if(P.isSpotLight){const N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(k).multiplyScalar(T),N.distance=I,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[v]=N;const B=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,B.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=B.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=L,y++}v++}else if(P.isRectAreaLight){const N=t.get(P);N.color.copy(k).multiplyScalar(T),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=N,m++}else if(P.isPointLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const B=P.shadow,z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=N,g++}else if(P.isHemisphereLight){const N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(T),N.groundColor.copy(P.groundColor).multiplyScalar(T),n.hemi[p]=N,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==_||C.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=M,n.version=vx++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const x=l[p];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function _u(s){const t=new xx(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function wx(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new _u(s),t.set(i,[a])):o>=r.length?(a=new _u(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bx(s,t,e){let n=new zl;const i=new mt,o=new mt,r=new be,a=new Ud({depthPacking:md}),c=new bm,l={},h=e.maxTextureSize,u={[fi]:xn,[xn]:fi,[Re]:Re},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:_x,fragmentShader:Mx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new V(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let p=this.type;this.render=function(b,M,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const A=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(di),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const T=p!==Ei&&this.type===Ei,I=p===Ei&&this.type!==Ei;for(let L=0,N=b.length;L<N;L++){const B=b[L],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const U=z.getFrameExtents();if(i.multiply(U),o.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/U.x),i.x=o.x*U.x,z.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/U.y),i.y=o.y*U.y,z.mapSize.y=o.y)),z.map===null||T===!0||I===!0){const H=this.type!==Ei?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new En(i.x,i.y,H),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const W=z.getViewportCount();for(let H=0;H<W;H++){const at=z.getViewport(H);r.set(o.x*at.x,o.y*at.y,o.x*at.z,o.y*at.w),k.viewport(r),z.updateMatrices(B,H),n=z.getFrustum(),y(M,C,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Ei&&w(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(A,S,P)};function w(b,M){const C=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new En(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(M,null,C,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(M,null,C,f,v,null)}function x(b,M,C,A){let S=null;const P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const k=S.uuid,T=M.uuid;let I=l[k];I===void 0&&(I={},l[k]=I);let L=I[T];L===void 0&&(L=S.clone(),I[T]=L,M.addEventListener("dispose",_)),S=L}if(S.visible=M.visible,S.wireframe=M.wireframe,A===Ei?S.side=M.shadowSide!==null?M.shadowSide:M.side:S.side=M.shadowSide!==null?M.shadowSide:u[M.side],S.alphaMap=M.alphaMap,S.alphaTest=M.alphaTest,S.map=M.map,S.clipShadows=M.clipShadows,S.clippingPlanes=M.clippingPlanes,S.clipIntersection=M.clipIntersection,S.displacementMap=M.displacementMap,S.displacementScale=M.displacementScale,S.displacementBias=M.displacementBias,S.wireframeLinewidth=M.wireframeLinewidth,S.linewidth=M.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=s.properties.get(S);k.light=C}return S}function y(b,M,C,A,S){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const T=t.update(b),I=b.material;if(Array.isArray(I)){const L=T.groups;for(let N=0,B=L.length;N<B;N++){const z=L[N],U=I[z.materialIndex];if(U&&U.visible){const W=x(b,U,A,S);b.onBeforeShadow(s,b,M,C,T,W,z),s.renderBufferDirect(C,null,T,W,b,z),b.onAfterShadow(s,b,M,C,T,W,z)}}}else if(I.visible){const L=x(b,I,A,S);b.onBeforeShadow(s,b,M,C,T,L,null),s.renderBufferDirect(C,null,T,L,b,null),b.onAfterShadow(s,b,M,C,T,L,null)}}const k=b.children;for(let T=0,I=k.length;T<I;T++)y(k[T],M,C,A,S)}function _(b){b.target.removeEventListener("dispose",_);for(const C in l){const A=l[C],S=b.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}const Sx={[Mc]:bc,[Sc]:Ac,[Tc]:Cc,[Vs]:Ec,[bc]:Mc,[Ac]:Sc,[Cc]:Tc,[Ec]:Vs};function Tx(s,t){function e(){let q=!1;const zt=new be;let lt=null;const _t=new be(0,0,0,0);return{setMask:function(Gt){lt!==Gt&&!q&&(s.colorMask(Gt,Gt,Gt,Gt),lt=Gt)},setLocked:function(Gt){q=Gt},setClear:function(Gt,It,re,_e,Ge){Ge===!0&&(Gt*=_e,It*=_e,re*=_e),zt.set(Gt,It,re,_e),_t.equals(zt)===!1&&(s.clearColor(Gt,It,re,_e),_t.copy(zt))},reset:function(){q=!1,lt=null,_t.set(-1,0,0,0)}}}function n(){let q=!1,zt=!1,lt=null,_t=null,Gt=null;return{setReversed:function(It){if(zt!==It){const re=t.get("EXT_clip_control");zt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);const _e=Gt;Gt=null,this.setClear(_e)}zt=It},getReversed:function(){return zt},setTest:function(It){It?J(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(It){lt!==It&&!q&&(s.depthMask(It),lt=It)},setFunc:function(It){if(zt&&(It=Sx[It]),_t!==It){switch(It){case Mc:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case Sc:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case Tc:s.depthFunc(s.EQUAL);break;case Ec:s.depthFunc(s.GEQUAL);break;case Ac:s.depthFunc(s.GREATER);break;case Cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=It}},setLocked:function(It){q=It},setClear:function(It){Gt!==It&&(zt&&(It=1-It),s.clearDepth(It),Gt=It)},reset:function(){q=!1,lt=null,_t=null,Gt=null,zt=!1}}}function i(){let q=!1,zt=null,lt=null,_t=null,Gt=null,It=null,re=null,_e=null,Ge=null;return{setTest:function(xe){q||(xe?J(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(xe){zt!==xe&&!q&&(s.stencilMask(xe),zt=xe)},setFunc:function(xe,Qe,X){(lt!==xe||_t!==Qe||Gt!==X)&&(s.stencilFunc(xe,Qe,X),lt=xe,_t=Qe,Gt=X)},setOp:function(xe,Qe,X){(It!==xe||re!==Qe||_e!==X)&&(s.stencilOp(xe,Qe,X),It=xe,re=Qe,_e=X)},setLocked:function(xe){q=xe},setClear:function(xe){Ge!==xe&&(s.clearStencil(xe),Ge=xe)},reset:function(){q=!1,zt=null,lt=null,_t=null,Gt=null,It=null,re=null,_e=null,Ge=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,_=null,b=null,M=new K(0,0,0),C=0,A=!1,S=null,P=null,k=null,T=null,I=null;const L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,B=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=B>=2);let U=null,W={};const H=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),vt=new be().fromArray(H),j=new be().fromArray(at);function st(q,zt,lt,_t){const Gt=new Uint8Array(4),It=s.createTexture();s.bindTexture(q,It),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<lt;re++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(zt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,Gt):s.texImage2D(zt+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Gt);return It}const ct={};ct[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(s.DEPTH_TEST),r.setFunc(Vs),ut(!1),Et(Jl),J(s.CULL_FACE),F(di);function J(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function wt(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function yt(q,zt){return u[q]!==zt?(s.bindFramebuffer(q,zt),u[q]=zt,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=zt),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(q,zt){let lt=f,_t=!1;if(q){lt=d.get(zt),lt===void 0&&(lt=[],d.set(zt,lt));const Gt=q.textures;if(lt.length!==Gt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let It=0,re=Gt.length;It<re;It++)lt[It]=s.COLOR_ATTACHMENT0+It;lt.length=Gt.length,_t=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(lt)}function kt(q){return g!==q?(s.useProgram(q),g=q,!0):!1}const ot={[ls]:s.FUNC_ADD,[vf]:s.FUNC_SUBTRACT,[yf]:s.FUNC_REVERSE_SUBTRACT};ot[xf]=s.MIN,ot[wf]=s.MAX;const ht={[_f]:s.ZERO,[Mf]:s.ONE,[bf]:s.SRC_COLOR,[wc]:s.SRC_ALPHA,[Rf]:s.SRC_ALPHA_SATURATE,[Af]:s.DST_COLOR,[Tf]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[_c]:s.ONE_MINUS_SRC_ALPHA,[Cf]:s.ONE_MINUS_DST_COLOR,[Ef]:s.ONE_MINUS_DST_ALPHA,[Pf]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[Df]:s.CONSTANT_ALPHA,[If]:s.ONE_MINUS_CONSTANT_ALPHA};function F(q,zt,lt,_t,Gt,It,re,_e,Ge,xe){if(q===di){v===!0&&(wt(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),q!==gf){if(q!==m||xe!==A){if((p!==ls||y!==ls)&&(s.blendEquation(s.FUNC_ADD),p=ls,y=ls),xe)switch(q){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}w=null,x=null,_=null,b=null,M.set(0,0,0),C=0,m=q,A=xe}return}Gt=Gt||zt,It=It||lt,re=re||_t,(zt!==p||Gt!==y)&&(s.blendEquationSeparate(ot[zt],ot[Gt]),p=zt,y=Gt),(lt!==w||_t!==x||It!==_||re!==b)&&(s.blendFuncSeparate(ht[lt],ht[_t],ht[It],ht[re]),w=lt,x=_t,_=It,b=re),(_e.equals(M)===!1||Ge!==C)&&(s.blendColor(_e.r,_e.g,_e.b,Ge),M.copy(_e),C=Ge),m=q,A=!1}function Rt(q,zt){q.side===Re?wt(s.CULL_FACE):J(s.CULL_FACE);let lt=q.side===xn;zt&&(lt=!lt),ut(lt),q.blending===ji&&q.transparent===!1?F(di):F(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);const _t=q.stencilWrite;a.setTest(_t),_t&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Wt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(q){S!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),S=q)}function Et(q){q!==pf?(J(s.CULL_FACE),q!==P&&(q===Jl?s.cullFace(s.BACK):q===mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),P=q}function Mt(q){q!==k&&(N&&s.lineWidth(q),k=q)}function Wt(q,zt,lt){q?(J(s.POLYGON_OFFSET_FILL),(T!==zt||I!==lt)&&(s.polygonOffset(zt,lt),T=zt,I=lt)):wt(s.POLYGON_OFFSET_FILL)}function bt(q){q?J(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function O(q){q===void 0&&(q=s.TEXTURE0+L-1),U!==q&&(s.activeTexture(q),U=q)}function D(q,zt,lt){lt===void 0&&(U===null?lt=s.TEXTURE0+L-1:lt=U);let _t=W[lt];_t===void 0&&(_t={type:void 0,texture:void 0},W[lt]=_t),(_t.type!==q||_t.texture!==zt)&&(U!==lt&&(s.activeTexture(lt),U=lt),s.bindTexture(q,zt||ct[q]),_t.type=q,_t.texture=zt)}function Q(){const q=W[U];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function nt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xt(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function G(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ft(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(q){vt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),vt.copy(q))}function pt(q){j.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),j.copy(q))}function Qt(q,zt){let lt=l.get(zt);lt===void 0&&(lt=new WeakMap,l.set(zt,lt));let _t=lt.get(q);_t===void 0&&(_t=s.getUniformBlockIndex(zt,q.name),lt.set(q,_t))}function $t(q,zt){const _t=l.get(zt).get(q);c.get(zt)!==_t&&(s.uniformBlockBinding(zt,_t,q.__bindingPointIndex),c.set(zt,_t))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},U=null,W={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,x=null,y=null,_=null,b=null,M=new K(0,0,0),C=0,A=!1,S=null,P=null,k=null,T=null,I=null,vt.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:wt,bindFramebuffer:yt,drawBuffers:Dt,useProgram:kt,setBlending:F,setMaterial:Rt,setFlipSided:ut,setCullFace:Et,setLineWidth:Mt,setPolygonOffset:Wt,setScissorTest:bt,activeTexture:O,bindTexture:D,unbindTexture:Q,compressedTexImage2D:nt,compressedTexImage3D:gt,texImage2D:G,texImage3D:ft,updateUBOMapping:Qt,uniformBlockBinding:$t,texStorage2D:qt,texStorage3D:At,texSubImage2D:it,texSubImage3D:Xt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ot,scissor:xt,viewport:pt,reset:ee}}function Ex(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,D){return f?new OffscreenCanvas(O,D):Ho("canvas")}function v(O,D,Q){let nt=1;const gt=bt(O);if((gt.width>Q||gt.height>Q)&&(nt=Q/Math.max(gt.width,gt.height)),nt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const it=Math.floor(nt*gt.width),Xt=Math.floor(nt*gt.height);u===void 0&&(u=g(it,Xt));const Ft=D?g(it,Xt):u;return Ft.width=it,Ft.height=Xt,Ft.getContext("2d").drawImage(O,0,0,it,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+it+"x"+Xt+")."),Ft}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){s.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(O,D,Q,nt,gt=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let it=D;if(D===s.RED&&(Q===s.FLOAT&&(it=s.R32F),Q===s.HALF_FLOAT&&(it=s.R16F),Q===s.UNSIGNED_BYTE&&(it=s.R8)),D===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(it=s.R8UI),Q===s.UNSIGNED_SHORT&&(it=s.R16UI),Q===s.UNSIGNED_INT&&(it=s.R32UI),Q===s.BYTE&&(it=s.R8I),Q===s.SHORT&&(it=s.R16I),Q===s.INT&&(it=s.R32I)),D===s.RG&&(Q===s.FLOAT&&(it=s.RG32F),Q===s.HALF_FLOAT&&(it=s.RG16F),Q===s.UNSIGNED_BYTE&&(it=s.RG8)),D===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(it=s.RG8UI),Q===s.UNSIGNED_SHORT&&(it=s.RG16UI),Q===s.UNSIGNED_INT&&(it=s.RG32UI),Q===s.BYTE&&(it=s.RG8I),Q===s.SHORT&&(it=s.RG16I),Q===s.INT&&(it=s.RG32I)),D===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(it=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(it=s.RGB16UI),Q===s.UNSIGNED_INT&&(it=s.RGB32UI),Q===s.BYTE&&(it=s.RGB8I),Q===s.SHORT&&(it=s.RGB16I),Q===s.INT&&(it=s.RGB32I)),D===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),Q===s.UNSIGNED_INT&&(it=s.RGBA32UI),Q===s.BYTE&&(it=s.RGBA8I),Q===s.SHORT&&(it=s.RGBA16I),Q===s.INT&&(it=s.RGBA32I)),D===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),D===s.RGBA){const Xt=gt?ia:Me.getTransfer(nt);Q===s.FLOAT&&(it=s.RGBA32F),Q===s.HALF_FLOAT&&(it=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(it=Xt===Ne?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(O,D){let Q;return O?D===null||D===Zi||D===Ys?Q=s.DEPTH24_STENCIL8:D===si?Q=s.DEPTH32F_STENCIL8:D===ko&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Zi||D===Ys?Q=s.DEPTH_COMPONENT24:D===si?Q=s.DEPTH_COMPONENT32F:D===ko&&(Q=s.DEPTH_COMPONENT16),Q}function _(O,D){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==rn&&O.minFilter!==Je?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function b(O){const D=O.target;D.removeEventListener("dispose",b),C(D),D.isVideoTexture&&h.delete(D)}function M(O){const D=O.target;D.removeEventListener("dispose",M),S(D)}function C(O){const D=n.get(O);if(D.__webglInit===void 0)return;const Q=O.source,nt=d.get(Q);if(nt){const gt=nt[D.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&A(O),Object.keys(nt).length===0&&d.delete(Q)}n.remove(O)}function A(O){const D=n.get(O);s.deleteTexture(D.__webglTexture);const Q=O.source,nt=d.get(Q);delete nt[D.__cacheKey],r.memory.textures--}function S(O){const D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(D.__webglFramebuffer[nt]))for(let gt=0;gt<D.__webglFramebuffer[nt].length;gt++)s.deleteFramebuffer(D.__webglFramebuffer[nt][gt]);else s.deleteFramebuffer(D.__webglFramebuffer[nt]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[nt])}else{if(Array.isArray(D.__webglFramebuffer))for(let nt=0;nt<D.__webglFramebuffer.length;nt++)s.deleteFramebuffer(D.__webglFramebuffer[nt]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let nt=0;nt<D.__webglColorRenderbuffer.length;nt++)D.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[nt]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Q=O.textures;for(let nt=0,gt=Q.length;nt<gt;nt++){const it=n.get(Q[nt]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(Q[nt])}n.remove(O)}let P=0;function k(){P=0}function T(){const O=P;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),P+=1,O}function I(O){const D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function L(O,D){const Q=n.get(O);if(O.isVideoTexture&&Mt(O),O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){const nt=O.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Q,O,D);return}}e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+D)}function N(O,D){const Q=n.get(O);if(O.version>0&&Q.__version!==O.version){j(Q,O,D);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+D)}function B(O,D){const Q=n.get(O);if(O.version>0&&Q.__version!==O.version){j(Q,O,D);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+D)}function z(O,D){const Q=n.get(O);if(O.version>0&&Q.__version!==O.version){st(Q,O,D);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+D)}const U={[Ze]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[na]:s.MIRRORED_REPEAT},W={[rn]:s.NEAREST,[sd]:s.NEAREST_MIPMAP_NEAREST,[Ao]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[Ri]:s.LINEAR_MIPMAP_LINEAR},H={[Hf]:s.NEVER,[Kf]:s.ALWAYS,[Vf]:s.LESS,[gd]:s.LEQUAL,[Wf]:s.EQUAL,[jf]:s.GEQUAL,[Xf]:s.GREATER,[Yf]:s.NOTEQUAL};function at(O,D){if(D.type===si&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Je||D.magFilter===Yr||D.magFilter===Ao||D.magFilter===Ri||D.minFilter===Je||D.minFilter===Yr||D.minFilter===Ao||D.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,U[D.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,U[D.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,U[D.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,W[D.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,W[D.minFilter]),D.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,H[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===rn||D.minFilter!==Ao&&D.minFilter!==Ri||D.type===si&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function vt(O,D){let Q=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",b));const nt=D.source;let gt=d.get(nt);gt===void 0&&(gt={},d.set(nt,gt));const it=I(D);if(it!==O.__cacheKey){gt[it]===void 0&&(gt[it]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),gt[it].usedTimes++;const Xt=gt[O.__cacheKey];Xt!==void 0&&(gt[O.__cacheKey].usedTimes--,Xt.usedTimes===0&&A(D)),O.__cacheKey=it,O.__webglTexture=gt[it].texture}return Q}function j(O,D,Q){let nt=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(nt=s.TEXTURE_3D);const gt=vt(O,D),it=D.source;e.bindTexture(nt,O.__webglTexture,s.TEXTURE0+Q);const Xt=n.get(it);if(it.version!==Xt.__version||gt===!0){e.activeTexture(s.TEXTURE0+Q);const Ft=Me.getPrimaries(Me.workingColorSpace),Ot=D.colorSpace===hi?null:Me.getPrimaries(D.colorSpace),qt=D.colorSpace===hi||Ft===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let At=v(D.image,!1,i.maxTextureSize);At=Wt(D,At);const G=o.convert(D.format,D.colorSpace),ft=o.convert(D.type);let xt=x(D.internalFormat,G,ft,D.colorSpace,D.isVideoTexture);at(nt,D);let pt;const Qt=D.mipmaps,$t=D.isVideoTexture!==!0,ee=Xt.__version===void 0||gt===!0,q=it.dataReady,zt=_(D,At);if(D.isDepthTexture)xt=y(D.format===js,D.type),ee&&($t?e.texStorage2D(s.TEXTURE_2D,1,xt,At.width,At.height):e.texImage2D(s.TEXTURE_2D,0,xt,At.width,At.height,0,G,ft,null));else if(D.isDataTexture)if(Qt.length>0){$t&&ee&&e.texStorage2D(s.TEXTURE_2D,zt,xt,Qt[0].width,Qt[0].height);for(let lt=0,_t=Qt.length;lt<_t;lt++)pt=Qt[lt],$t?q&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,pt.width,pt.height,G,ft,pt.data):e.texImage2D(s.TEXTURE_2D,lt,xt,pt.width,pt.height,0,G,ft,pt.data);D.generateMipmaps=!1}else $t?(ee&&e.texStorage2D(s.TEXTURE_2D,zt,xt,At.width,At.height),q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At.width,At.height,G,ft,At.data)):e.texImage2D(s.TEXTURE_2D,0,xt,At.width,At.height,0,G,ft,At.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){$t&&ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,xt,Qt[0].width,Qt[0].height,At.depth);for(let lt=0,_t=Qt.length;lt<_t;lt++)if(pt=Qt[lt],D.format!==Bn)if(G!==null)if($t){if(q)if(D.layerUpdates.size>0){const Gt=Jh(pt.width,pt.height,D.format,D.type);for(const It of D.layerUpdates){const re=pt.data.subarray(It*Gt/pt.data.BYTES_PER_ELEMENT,(It+1)*Gt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,It,pt.width,pt.height,1,G,re)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,pt.width,pt.height,At.depth,G,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,xt,pt.width,pt.height,At.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?q&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,pt.width,pt.height,At.depth,G,ft,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,xt,pt.width,pt.height,At.depth,0,G,ft,pt.data)}else{$t&&ee&&e.texStorage2D(s.TEXTURE_2D,zt,xt,Qt[0].width,Qt[0].height);for(let lt=0,_t=Qt.length;lt<_t;lt++)pt=Qt[lt],D.format!==Bn?G!==null?$t?q&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,pt.width,pt.height,G,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,xt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?q&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,pt.width,pt.height,G,ft,pt.data):e.texImage2D(s.TEXTURE_2D,lt,xt,pt.width,pt.height,0,G,ft,pt.data)}else if(D.isDataArrayTexture)if($t){if(ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,xt,At.width,At.height,At.depth),q)if(D.layerUpdates.size>0){const lt=Jh(At.width,At.height,D.format,D.type);for(const _t of D.layerUpdates){const Gt=At.data.subarray(_t*lt/At.data.BYTES_PER_ELEMENT,(_t+1)*lt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_t,At.width,At.height,1,G,ft,Gt)}D.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,G,ft,At.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,xt,At.width,At.height,At.depth,0,G,ft,At.data);else if(D.isData3DTexture)$t?(ee&&e.texStorage3D(s.TEXTURE_3D,zt,xt,At.width,At.height,At.depth),q&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,G,ft,At.data)):e.texImage3D(s.TEXTURE_3D,0,xt,At.width,At.height,At.depth,0,G,ft,At.data);else if(D.isFramebufferTexture){if(ee)if($t)e.texStorage2D(s.TEXTURE_2D,zt,xt,At.width,At.height);else{let lt=At.width,_t=At.height;for(let Gt=0;Gt<zt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,xt,lt,_t,0,G,ft,null),lt>>=1,_t>>=1}}else if(Qt.length>0){if($t&&ee){const lt=bt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,zt,xt,lt.width,lt.height)}for(let lt=0,_t=Qt.length;lt<_t;lt++)pt=Qt[lt],$t?q&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,G,ft,pt):e.texImage2D(s.TEXTURE_2D,lt,xt,G,ft,pt);D.generateMipmaps=!1}else if($t){if(ee){const lt=bt(At);e.texStorage2D(s.TEXTURE_2D,zt,xt,lt.width,lt.height)}q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,G,ft,At)}else e.texImage2D(s.TEXTURE_2D,0,xt,G,ft,At);m(D)&&p(nt),Xt.__version=it.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function st(O,D,Q){if(D.image.length!==6)return;const nt=vt(O,D),gt=D.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+Q);const it=n.get(gt);if(gt.version!==it.__version||nt===!0){e.activeTexture(s.TEXTURE0+Q);const Xt=Me.getPrimaries(Me.workingColorSpace),Ft=D.colorSpace===hi?null:Me.getPrimaries(D.colorSpace),Ot=D.colorSpace===hi||Xt===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const qt=D.isCompressedTexture||D.image[0].isCompressedTexture,At=D.image[0]&&D.image[0].isDataTexture,G=[];for(let _t=0;_t<6;_t++)!qt&&!At?G[_t]=v(D.image[_t],!0,i.maxCubemapSize):G[_t]=At?D.image[_t].image:D.image[_t],G[_t]=Wt(D,G[_t]);const ft=G[0],xt=o.convert(D.format,D.colorSpace),pt=o.convert(D.type),Qt=x(D.internalFormat,xt,pt,D.colorSpace),$t=D.isVideoTexture!==!0,ee=it.__version===void 0||nt===!0,q=gt.dataReady;let zt=_(D,ft);at(s.TEXTURE_CUBE_MAP,D);let lt;if(qt){$t&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,Qt,ft.width,ft.height);for(let _t=0;_t<6;_t++){lt=G[_t].mipmaps;for(let Gt=0;Gt<lt.length;Gt++){const It=lt[Gt];D.format!==Bn?xt!==null?$t?q&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,0,0,It.width,It.height,xt,It.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,Qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,0,0,It.width,It.height,xt,pt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,Qt,It.width,It.height,0,xt,pt,It.data)}}}else{if(lt=D.mipmaps,$t&&ee){lt.length>0&&zt++;const _t=bt(G[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,Qt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){$t?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,G[_t].width,G[_t].height,xt,pt,G[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Qt,G[_t].width,G[_t].height,0,xt,pt,G[_t].data);for(let Gt=0;Gt<lt.length;Gt++){const re=lt[Gt].image[_t].image;$t?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,0,0,re.width,re.height,xt,pt,re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,Qt,re.width,re.height,0,xt,pt,re.data)}}else{$t?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,xt,pt,G[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Qt,xt,pt,G[_t]);for(let Gt=0;Gt<lt.length;Gt++){const It=lt[Gt];$t?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,0,0,xt,pt,It.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,Qt,xt,pt,It.image[_t])}}}m(D)&&p(s.TEXTURE_CUBE_MAP),it.__version=gt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function ct(O,D,Q,nt,gt,it){const Xt=o.convert(Q.format,Q.colorSpace),Ft=o.convert(Q.type),Ot=x(Q.internalFormat,Xt,Ft,Q.colorSpace),qt=n.get(D),At=n.get(Q);if(At.__renderTarget=D,!qt.__hasExternalTextures){const G=Math.max(1,D.width>>it),ft=Math.max(1,D.height>>it);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?e.texImage3D(gt,it,Ot,G,ft,D.depth,0,Xt,Ft,null):e.texImage2D(gt,it,Ot,G,ft,0,Xt,Ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),Et(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,gt,At.__webglTexture,0,ut(D)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,gt,At.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function J(O,D,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,O),D.depthBuffer){const nt=D.depthTexture,gt=nt&&nt.isDepthTexture?nt.type:null,it=y(D.stencilBuffer,gt),Xt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=ut(D);Et(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft,it,D.width,D.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,it,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,it,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xt,s.RENDERBUFFER,O)}else{const nt=D.textures;for(let gt=0;gt<nt.length;gt++){const it=nt[gt],Xt=o.convert(it.format,it.colorSpace),Ft=o.convert(it.type),Ot=x(it.internalFormat,Xt,Ft,it.colorSpace),qt=ut(D);Q&&Et(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,Ot,D.width,D.height):Et(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,Ot,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Ot,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(D.depthTexture);nt.__renderTarget=D,(!nt.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),L(D.depthTexture,0);const gt=nt.__webglTexture,it=ut(D);if(D.depthTexture.format===Os)Et(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,gt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,gt,0);else if(D.depthTexture.format===js)Et(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,gt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function yt(O){const D=n.get(O),Q=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){const nt=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),nt){const gt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,nt.removeEventListener("dispose",gt)};nt.addEventListener("dispose",gt),D.__depthDisposeCallback=gt}D.__boundDepthTexture=nt}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");wt(D.__webglFramebuffer,O)}else if(Q){D.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[nt]),D.__webglDepthbuffer[nt]===void 0)D.__webglDepthbuffer[nt]=s.createRenderbuffer(),J(D.__webglDepthbuffer[nt],O,!1);else{const gt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=D.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,it)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),J(D.__webglDepthbuffer,O,!1);else{const nt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(O,D,Q){const nt=n.get(O);D!==void 0&&ct(nt.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&yt(O)}function kt(O){const D=O.texture,Q=n.get(O),nt=n.get(D);O.addEventListener("dispose",M);const gt=O.textures,it=O.isWebGLCubeRenderTarget===!0,Xt=gt.length>1;if(Xt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=D.version,r.memory.textures++),it){Q.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(D.mipmaps&&D.mipmaps.length>0){Q.__webglFramebuffer[Ft]=[];for(let Ot=0;Ot<D.mipmaps.length;Ot++)Q.__webglFramebuffer[Ft][Ot]=s.createFramebuffer()}else Q.__webglFramebuffer[Ft]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ft=0;Ft<D.mipmaps.length;Ft++)Q.__webglFramebuffer[Ft]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Xt)for(let Ft=0,Ot=gt.length;Ft<Ot;Ft++){const qt=n.get(gt[Ft]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),r.memory.textures++)}if(O.samples>0&&Et(O)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ft=0;Ft<gt.length;Ft++){const Ot=gt[Ft];Q.__webglColorRenderbuffer[Ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ft]);const qt=o.convert(Ot.format,Ot.colorSpace),At=o.convert(Ot.type),G=x(Ot.internalFormat,qt,At,Ot.colorSpace,O.isXRRenderTarget===!0),ft=ut(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,G,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),J(Q.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),at(s.TEXTURE_CUBE_MAP,D);for(let Ft=0;Ft<6;Ft++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ot=0;Ot<D.mipmaps.length;Ot++)ct(Q.__webglFramebuffer[Ft][Ot],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ot);else ct(Q.__webglFramebuffer[Ft],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);m(D)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let Ft=0,Ot=gt.length;Ft<Ot;Ft++){const qt=gt[Ft],At=n.get(qt);e.bindTexture(s.TEXTURE_2D,At.__webglTexture),at(s.TEXTURE_2D,qt),ct(Q.__webglFramebuffer,O,qt,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Ft=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ft=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ft,nt.__webglTexture),at(Ft,D),D.mipmaps&&D.mipmaps.length>0)for(let Ot=0;Ot<D.mipmaps.length;Ot++)ct(Q.__webglFramebuffer[Ot],O,D,s.COLOR_ATTACHMENT0,Ft,Ot);else ct(Q.__webglFramebuffer,O,D,s.COLOR_ATTACHMENT0,Ft,0);m(D)&&p(Ft),e.unbindTexture()}O.depthBuffer&&yt(O)}function ot(O){const D=O.textures;for(let Q=0,nt=D.length;Q<nt;Q++){const gt=D[Q];if(m(gt)){const it=w(O),Xt=n.get(gt).__webglTexture;e.bindTexture(it,Xt),p(it),e.unbindTexture()}}}const ht=[],F=[];function Rt(O){if(O.samples>0){if(Et(O)===!1){const D=O.textures,Q=O.width,nt=O.height;let gt=s.COLOR_BUFFER_BIT;const it=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xt=n.get(O),Ft=D.length>1;if(Ft)for(let Ot=0;Ot<D.length;Ot++)e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ot=0;Ot<D.length;Ot++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),Ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ot]);const qt=n.get(D[Ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,Q,nt,0,0,Q,nt,gt,s.NEAREST),c===!0&&(ht.length=0,F.length=0,ht.push(s.COLOR_ATTACHMENT0+Ot),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ht.push(it),F.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ft)for(let Ot=0;Ot<D.length;Ot++){e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ot]);const qt=n.get(D[Ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){const D=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function ut(O){return Math.min(i.maxSamples,O.samples)}function Et(O){const D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Mt(O){const D=r.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function Wt(O,D){const Q=O.colorSpace,nt=O.format,gt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Q!==An&&Q!==hi&&(Me.getTransfer(Q)===Ne?(nt!==Bn||gt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),D}function bt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=k,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=Dt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Et}function Ax(s,t){function e(n,i=hi){let o;const r=Me.getTransfer(i);if(n===Ni)return s.UNSIGNED_BYTE;if(n===Tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===El)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return s.BYTE;if(n===rd)return s.SHORT;if(n===ko)return s.UNSIGNED_SHORT;if(n===Sl)return s.INT;if(n===Zi)return s.UNSIGNED_INT;if(n===si)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===cd)return s.ALPHA;if(n===ld)return s.RGB;if(n===Bn)return s.RGBA;if(n===hd)return s.LUMINANCE;if(n===ud)return s.LUMINANCE_ALPHA;if(n===Os)return s.DEPTH_COMPONENT;if(n===js)return s.DEPTH_STENCIL;if(n===Al)return s.RED;if(n===Cl)return s.RED_INTEGER;if(n===dd)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Pl)return s.RGBA_INTEGER;if(n===jr||n===Kr||n===Zr||n===qr)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===jr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===jr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Ic||n===Nc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Lc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===Uc||n===zc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Fc||n===Uc)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===zc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===kc||n===Oc||n===Gc||n===Hc||n===Vc||n===Wc||n===Xc||n===Yc||n===jc||n===Kc||n===Zc||n===qc||n===$c)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Bc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$r||n===Jc||n===Qc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===$r)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===tl||n===el||n===nl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===$r)return o.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Cx={type:"move"};class oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Lx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new an,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ye({vertexShader:Rx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new V(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dx extends ps{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new Lx,m=e.getContextAttributes();let p=null,w=null;const x=[],y=[],_=new mt;let b=null;const M=new yn;M.viewport=new be;const C=new yn;C.viewport=new be;const A=[M,C],S=new Hm;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=x[j];return st===void 0&&(st=new oc,x[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=x[j];return st===void 0&&(st=new oc,x[j]=st),st.getGripSpace()},this.getHand=function(j){let st=x[j];return st===void 0&&(st=new oc,x[j]=st),st.getHandSpace()};function T(j){const st=y.indexOf(j.inputSource);if(st===-1)return;const ct=x[st];ct!==void 0&&(ct.update(j.inputSource,j.frame,l||r),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){i.removeEventListener("select",T),i.removeEventListener("selectstart",T),i.removeEventListener("selectend",T),i.removeEventListener("squeeze",T),i.removeEventListener("squeezestart",T),i.removeEventListener("squeezeend",T),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",L);for(let j=0;j<x.length;j++){const st=y[j];st!==null&&(y[j]=null,x[j].disconnect(st))}P=null,k=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,w=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",T),i.addEventListener("selectstart",T),i.addEventListener("selectend",T),i.addEventListener("squeeze",T),i.addEventListener("squeezestart",T),i.addEventListener("squeezeend",T),i.addEventListener("end",I),i.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ct=null,J=null,wt=null;m.depth&&(wt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?js:Os,J=m.stencil?Ys:Zi);const yt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new En(d.textureWidth,d.textureHeight,{format:Bn,type:Ni,depthTexture:new Bl(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new En(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),vt.setContext(i),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(j){for(let st=0;st<j.removed.length;st++){const ct=j.removed[st],J=y.indexOf(ct);J>=0&&(y[J]=null,x[J].disconnect(ct))}for(let st=0;st<j.added.length;st++){const ct=j.added[st];let J=y.indexOf(ct);if(J===-1){for(let yt=0;yt<x.length;yt++)if(yt>=y.length){y.push(ct),J=yt;break}else if(y[yt]===null){y[yt]=ct,J=yt;break}if(J===-1)break}const wt=x[J];wt&&wt.connect(ct)}}const N=new E,B=new E;function z(j,st,ct){N.setFromMatrixPosition(st.matrixWorld),B.setFromMatrixPosition(ct.matrixWorld);const J=N.distanceTo(B),wt=st.projectionMatrix.elements,yt=ct.projectionMatrix.elements,Dt=wt[14]/(wt[10]-1),kt=wt[14]/(wt[10]+1),ot=(wt[9]+1)/wt[5],ht=(wt[9]-1)/wt[5],F=(wt[8]-1)/wt[0],Rt=(yt[8]+1)/yt[0],ut=Dt*F,Et=Dt*Rt,Mt=J/(-F+Rt),Wt=Mt*-F;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(Mt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),wt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const bt=Dt+Mt,O=kt+Mt,D=ut-Wt,Q=Et+(J-Wt),nt=ot*kt/O*bt,gt=ht*kt/O*bt;j.projectionMatrix.makePerspective(D,Q,nt,gt,bt,O),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function U(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let st=j.near,ct=j.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),S.near=C.near=M.near=st,S.far=C.far=M.far=ct,(P!==S.near||k!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,k=S.far),M.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,S.layers.mask=M.layers.mask|C.layers.mask;const J=j.parent,wt=S.cameras;U(S,J);for(let yt=0;yt<wt.length;yt++)U(wt[yt],J);wt.length===2?z(S,M,C):S.projectionMatrix.copy(M.projectionMatrix),W(j,S,J)};function W(j,st,ct){ct===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ks*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let H=null;function at(j,st){if(h=st.getViewerPose(l||r),g=st,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let J=!1;ct.length!==S.cameras.length&&(S.cameras.length=0,J=!0);for(let yt=0;yt<ct.length;yt++){const Dt=ct[yt];let kt=null;if(f!==null)kt=f.getViewport(Dt);else{const ht=u.getViewSubImage(d,Dt);kt=ht.viewport,yt===0&&(t.setRenderTargetTextures(w,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(w))}let ot=A[yt];ot===void 0&&(ot=new yn,ot.layers.enable(yt),ot.viewport=new be,A[yt]=ot),ot.matrix.fromArray(Dt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Dt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(kt.x,kt.y,kt.width,kt.height),yt===0&&(S.matrix.copy(ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),J===!0&&S.cameras.push(ot)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const yt=u.getDepthInformation(ct[0]);yt&&yt.isValid&&yt.texture&&v.init(t,yt,i.renderState)}}for(let ct=0;ct<x.length;ct++){const J=y[ct],wt=x[ct];J!==null&&wt!==void 0&&wt.update(J,st,l||r)}H&&H(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const vt=new Vd;vt.setAnimationLoop(at),this.setAnimationLoop=function(j){H=j},this.dispose=function(){}}}const is=new On,Ix=new ae;function Nx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,y=w.envMapRotation;x&&(m.envMap.value=x,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(is)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fx(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,x){const y=x.program;n.uniformBlockBinding(w,y)}function l(w,x){let y=i[w.id];y===void 0&&(g(w),y=h(w),i[w.id]=y,w.addEventListener("dispose",m));const _=x.program;n.updateUBOMapping(w,_);const b=t.render.frame;o[w.id]!==b&&(d(w),o[w.id]=b)}function h(w){const x=u();w.__bindingPointIndex=x;const y=s.createBuffer(),_=w.__size,b=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const x=i[w.id],y=w.uniforms,_=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,M=y.length;b<M;b++){const C=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,S=C.length;A<S;A++){const P=C[A];if(f(P,b,A,_)===!0){const k=P.__offset,T=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let L=0;L<T.length;L++){const N=T[L],B=v(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,k+I,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,x,y,_){const b=w.value,M=x+"_"+y;if(_[M]===void 0)return typeof b=="number"||typeof b=="boolean"?_[M]=b:_[M]=b.clone(),!0;{const C=_[M];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return _[M]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(w){const x=w.uniforms;let y=0;const _=16;for(let M=0,C=x.length;M<C;M++){const A=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,P=A.length;S<P;S++){const k=A[S],T=Array.isArray(k.value)?k.value:[k.value];for(let I=0,L=T.length;I<L;I++){const N=T[I],B=v(N),z=y%_,U=z%B.boundary,W=z+U;y+=U,W!==0&&_-W<B.storage&&(y+=_-W),k.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=B.storage}}}const b=y%_;return b>0&&(y+=_-b),w.__size=y,w.__cache={},this}function v(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete o[x.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);r=[],i={},o={}}return{bind:c,update:l,dispose:p}}class Ux{constructor(t={}){const{canvas:e=up(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=Li,this.toneMappingExposure=1;const y=this;let _=!1,b=0,M=0,C=null,A=-1,S=null;const P=new be,k=new be;let T=null;const I=new K(0);let L=0,N=e.width,B=e.height,z=1,U=null,W=null;const H=new be(0,0,N,B),at=new be(0,0,N,B);let vt=!1;const j=new zl;let st=!1,ct=!1;this.transmissionResolutionScale=1;const J=new ae,wt=new ae,yt=new E,Dt=new be,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ht(){return C===null?z:1}let F=n;function Rt(R,Y){return e.getContext(R,Y)}try{const R={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_l}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",It,!1),F===null){const Y="webgl2";if(F=Rt(Y,R),F===null)throw Rt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ut,Et,Mt,Wt,bt,O,D,Q,nt,gt,it,Xt,Ft,Ot,qt,At,G,ft,xt,pt,Qt,$t,ee,q;function zt(){ut=new Xv(F),ut.init(),$t=new Ax(F,ut),Et=new kv(F,ut,t,$t),Mt=new Tx(F,ut),Et.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Wt=new Kv(F),bt=new dx,O=new Ex(F,ut,Mt,bt,Et,$t,Wt),D=new Gv(y),Q=new Wv(y),nt=new e0(F),ee=new zv(F,nt),gt=new Yv(F,nt,Wt,ee),it=new qv(F,gt,nt,Wt),xt=new Zv(F,Et,O),At=new Ov(bt),Xt=new ux(y,D,Q,ut,Et,ee,At),Ft=new Nx(y,bt),Ot=new px,qt=new wx(ut),ft=new Uv(y,D,Q,Mt,it,f,c),G=new bx(y,it,Et),q=new Fx(F,Wt,Et,Mt),pt=new Bv(F,ut,Wt),Qt=new jv(F,ut,Wt),Wt.programs=Xt.programs,y.capabilities=Et,y.extensions=ut,y.properties=bt,y.renderLists=Ot,y.shadowMap=G,y.state=Mt,y.info=Wt}zt();const lt=new Dx(y,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(N,B,!1))},this.getSize=function(R){return R.set(N,B)},this.setSize=function(R,Y,$=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,B=Y,e.width=Math.floor(R*z),e.height=Math.floor(Y*z),$===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(N*z,B*z).floor()},this.setDrawingBufferSize=function(R,Y,$){N=R,B=Y,z=$,e.width=Math.floor(R*$),e.height=Math.floor(Y*$),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,Y,$,tt){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,Y,$,tt),Mt.viewport(P.copy(H).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,Y,$,tt){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,Y,$,tt),Mt.scissor(k.copy(at).multiplyScalar(z).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){Mt.setScissorTest(vt=R)},this.setOpaqueSort=function(R){U=R},this.setTransparentSort=function(R){W=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,Y=!0,$=!0){let tt=0;if(R){let Z=!1;if(C!==null){const Tt=C.texture.format;Z=Tt===Pl||Tt===Rl||Tt===Cl}if(Z){const Tt=C.texture.type,Ut=Tt===Ni||Tt===Zi||Tt===ko||Tt===Ys||Tt===Tl||Tt===El,Ht=ft.getClearColor(),Kt=ft.getClearAlpha(),ce=Ht.r,le=Ht.g,ie=Ht.b;Ut?(g[0]=ce,g[1]=le,g[2]=ie,g[3]=Kt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=ce,v[1]=le,v[2]=ie,v[3]=Kt,F.clearBufferiv(F.COLOR,0,v))}else tt|=F.COLOR_BUFFER_BIT}Y&&(tt|=F.DEPTH_BUFFER_BIT),$&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ft.dispose(),Ot.dispose(),qt.dispose(),bt.dispose(),D.dispose(),Q.dispose(),it.dispose(),ee.dispose(),q.dispose(),Xt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",St),lt.removeEventListener("sessionend",Nt),Vt.stop()};function _t(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const R=Wt.autoReset,Y=G.enabled,$=G.autoUpdate,tt=G.needsUpdate,Z=G.type;zt(),Wt.autoReset=R,G.enabled=Y,G.autoUpdate=$,G.needsUpdate=tt,G.type=Z}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){const Y=R.target;Y.removeEventListener("dispose",re),_e(Y)}function _e(R){Ge(R),bt.remove(R)}function Ge(R){const Y=bt.get(R).programs;Y!==void 0&&(Y.forEach(function($){Xt.releaseProgram($)}),R.isShaderMaterial&&Xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,$,tt,Z,Tt){Y===null&&(Y=kt);const Ut=Z.isMesh&&Z.matrixWorld.determinant()<0,Ht=sn(R,Y,$,tt,Z);Mt.setMaterial(tt,Ut);let Kt=$.index,ce=1;if(tt.wireframe===!0){if(Kt=gt.getWireframeAttribute($),Kt===void 0)return;ce=2}const le=$.drawRange,ie=$.attributes.position;let Ce=le.start*ce,Le=(le.start+le.count)*ce;Tt!==null&&(Ce=Math.max(Ce,Tt.start*ce),Le=Math.min(Le,(Tt.start+Tt.count)*ce)),Kt!==null?(Ce=Math.max(Ce,0),Le=Math.min(Le,Kt.count)):ie!=null&&(Ce=Math.max(Ce,0),Le=Math.min(Le,ie.count));const tn=Le-Ce;if(tn<0||tn===1/0)return;ee.setup(Z,tt,Ht,$,Kt);let qe,Pe=pt;if(Kt!==null&&(qe=nt.get(Kt),Pe=Qt,Pe.setIndex(qe)),Z.isMesh)tt.wireframe===!0?(Mt.setLineWidth(tt.wireframeLinewidth*ht()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(Z.isLine){let oe=tt.linewidth;oe===void 0&&(oe=1),Mt.setLineWidth(oe*ht()),Z.isLineSegments?Pe.setMode(F.LINES):Z.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else Z.isPoints?Pe.setMode(F.POINTS):Z.isSprite&&Pe.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Pe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const oe=Z._multiDrawStarts,fn=Z._multiDrawCounts,De=Z._multiDrawCount,Zn=Kt?nt.get(Kt).bytesPerElement:1,vs=bt.get(tt).currentProgram.getUniforms();for(let Dn=0;Dn<De;Dn++)vs.setValue(F,"_gl_DrawID",Dn),Pe.render(oe[Dn]/Zn,fn[Dn])}else if(Z.isInstancedMesh)Pe.renderInstances(Ce,tn,Z.count);else if($.isInstancedBufferGeometry){const oe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,fn=Math.min($.instanceCount,oe);Pe.renderInstances(Ce,tn,fn)}else Pe.render(Ce,tn)};function xe(R,Y,$){R.transparent===!0&&R.side===Re&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,Ie(R,Y,$),R.side=fi,R.needsUpdate=!0,Ie(R,Y,$),R.side=Re):Ie(R,Y,$)}this.compile=function(R,Y,$=null){$===null&&($=R),p=qt.get($),p.init(Y),x.push(p),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const tt=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){const Ht=Tt[Ut];xe(Ht,$,Z),tt.add(Ht)}else xe(Tt,$,Z),tt.add(Tt)}),x.pop(),p=null,tt},this.compileAsync=function(R,Y,$=null){const tt=this.compile(R,Y,$);return new Promise(Z=>{function Tt(){if(tt.forEach(function(Ut){bt.get(Ut).currentProgram.isReady()&&tt.delete(Ut)}),tt.size===0){Z(R);return}setTimeout(Tt,10)}ut.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Qe=null;function X(R){Qe&&Qe(R)}function St(){Vt.stop()}function Nt(){Vt.start()}const Vt=new Vd;Vt.setAnimationLoop(X),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(R){Qe=R,lt.setAnimationLoop(R),R===null?Vt.stop():Vt.start()},lt.addEventListener("sessionstart",St),lt.addEventListener("sessionend",Nt),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Y),Y=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Y,C),p=qt.get(R,x.length),p.init(Y),x.push(p),wt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),j.setFromProjectionMatrix(wt),ct=this.localClippingEnabled,st=At.init(this.clippingPlanes,ct),m=Ot.get(R,w.length),m.init(),w.push(m),lt.enabled===!0&&lt.isPresenting===!0){const Tt=y.xr.getDepthSensingMesh();Tt!==null&&me(Tt,Y,-1/0,y.sortObjects)}me(R,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(U,W),ot=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ot&&ft.addToRenderList(m,R),this.info.render.frame++,st===!0&&At.beginShadows();const $=p.state.shadowsArray;G.render($,R,Y),st===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){const Tt=Y.cameras;if(Z.length>0)for(let Ut=0,Ht=Tt.length;Ut<Ht;Ut++){const Kt=Tt[Ut];Jt(tt,Z,R,Kt)}ot&&ft.render(R);for(let Ut=0,Ht=Tt.length;Ut<Ht;Ut++){const Kt=Tt[Ut];ne(m,R,Kt,Kt.viewport)}}else Z.length>0&&Jt(tt,Z,R,Y),ot&&ft.render(R),ne(m,R,Y);C!==null&&M===0&&(O.updateMultisampleRenderTarget(C),O.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,Y),ee.resetDefaultState(),A=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],st===!0&&At.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function me(R,Y,$,tt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){tt&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);const Ut=it.update(R),Ht=R.material;Ht.visible&&m.push(R,Ut,Ht,$,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){const Ut=it.update(R),Ht=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Dt.copy(Ut.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(Ht)){const Kt=Ut.groups;for(let ce=0,le=Kt.length;ce<le;ce++){const ie=Kt[ce],Ce=Ht[ie.materialIndex];Ce&&Ce.visible&&m.push(R,Ut,Ce,$,Dt.z,ie)}}else Ht.visible&&m.push(R,Ut,Ht,$,Dt.z,null)}}const Tt=R.children;for(let Ut=0,Ht=Tt.length;Ut<Ht;Ut++)me(Tt[Ut],Y,$,tt)}function ne(R,Y,$,tt){const Z=R.opaque,Tt=R.transmissive,Ut=R.transparent;p.setupLightsView($),st===!0&&At.setGlobalState(y.clippingPlanes,$),tt&&Mt.viewport(P.copy(tt)),Z.length>0&&jt(Z,Y,$),Tt.length>0&&jt(Tt,Y,$),Ut.length>0&&jt(Ut,Y,$),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Jt(R,Y,$,tt){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new En(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Yn:Ni,minFilter:Ri,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[tt.id],Ut=tt.viewport||P;Tt.setSize(Ut.z*y.transmissionResolutionScale,Ut.w*y.transmissionResolutionScale);const Ht=y.getRenderTarget();y.setRenderTarget(Tt),y.getClearColor(I),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),ot&&ft.render($);const Kt=y.toneMapping;y.toneMapping=Li;const ce=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),st===!0&&At.setGlobalState(y.clippingPlanes,tt),jt(R,$,tt),O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ie=0,Ce=Y.length;ie<Ce;ie++){const Le=Y[ie],tn=Le.object,qe=Le.geometry,Pe=Le.material,oe=Le.group;if(Pe.side===Re&&tn.layers.test(tt.layers)){const fn=Pe.side;Pe.side=xn,Pe.needsUpdate=!0,ke(tn,$,tt,qe,Pe,oe),Pe.side=fn,Pe.needsUpdate=!0,le=!0}}le===!0&&(O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt))}y.setRenderTarget(Ht),y.setClearColor(I,L),ce!==void 0&&(tt.viewport=ce),y.toneMapping=Kt}function jt(R,Y,$){const tt=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Tt=R.length;Z<Tt;Z++){const Ut=R[Z],Ht=Ut.object,Kt=Ut.geometry,ce=tt===null?Ut.material:tt,le=Ut.group;Ht.layers.test($.layers)&&ke(Ht,Y,$,Kt,ce,le)}}function ke(R,Y,$,tt,Z,Tt){R.onBeforeRender(y,Y,$,tt,Z,Tt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(y,Y,$,tt,R,Tt),Z.transparent===!0&&Z.side===Re&&Z.forceSinglePass===!1?(Z.side=xn,Z.needsUpdate=!0,y.renderBufferDirect($,Y,tt,Z,R,Tt),Z.side=fi,Z.needsUpdate=!0,y.renderBufferDirect($,Y,tt,Z,R,Tt),Z.side=Re):y.renderBufferDirect($,Y,tt,Z,R,Tt),R.onAfterRender(y,Y,$,tt,Z,Tt)}function Ie(R,Y,$){Y.isScene!==!0&&(Y=kt);const tt=bt.get(R),Z=p.state.lights,Tt=p.state.shadowsArray,Ut=Z.state.version,Ht=Xt.getParameters(R,Z.state,Tt,Y,$),Kt=Xt.getProgramCacheKey(Ht);let ce=tt.programs;tt.environment=R.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(R.isMeshStandardMaterial?Q:D).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ce===void 0&&(R.addEventListener("dispose",re),ce=new Map,tt.programs=ce);let le=ce.get(Kt);if(le!==void 0){if(tt.currentProgram===le&&tt.lightsStateVersion===Ut)return He(R,Ht),le}else Ht.uniforms=Xt.getUniforms(R),R.onBeforeCompile(Ht,y),le=Xt.acquireProgram(Ht,Kt),ce.set(Kt,le),tt.uniforms=Ht.uniforms;const ie=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ie.clippingPlanes=At.uniform),He(R,Ht),tt.needsLights=rt(R),tt.lightsStateVersion=Ut,tt.needsLights&&(ie.ambientLightColor.value=Z.state.ambient,ie.lightProbe.value=Z.state.probe,ie.directionalLights.value=Z.state.directional,ie.directionalLightShadows.value=Z.state.directionalShadow,ie.spotLights.value=Z.state.spot,ie.spotLightShadows.value=Z.state.spotShadow,ie.rectAreaLights.value=Z.state.rectArea,ie.ltc_1.value=Z.state.rectAreaLTC1,ie.ltc_2.value=Z.state.rectAreaLTC2,ie.pointLights.value=Z.state.point,ie.pointLightShadows.value=Z.state.pointShadow,ie.hemisphereLights.value=Z.state.hemi,ie.directionalShadowMap.value=Z.state.directionalShadowMap,ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ie.spotShadowMap.value=Z.state.spotShadowMap,ie.spotLightMatrix.value=Z.state.spotLightMatrix,ie.spotLightMap.value=Z.state.spotLightMap,ie.pointShadowMap.value=Z.state.pointShadowMap,ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=le,tt.uniformsList=null,le}function We(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=Jr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function He(R,Y){const $=bt.get(R);$.outputColorSpace=Y.outputColorSpace,$.batching=Y.batching,$.batchingColor=Y.batchingColor,$.instancing=Y.instancing,$.instancingColor=Y.instancingColor,$.instancingMorph=Y.instancingMorph,$.skinning=Y.skinning,$.morphTargets=Y.morphTargets,$.morphNormals=Y.morphNormals,$.morphColors=Y.morphColors,$.morphTargetsCount=Y.morphTargetsCount,$.numClippingPlanes=Y.numClippingPlanes,$.numIntersection=Y.numClipIntersection,$.vertexAlphas=Y.vertexAlphas,$.vertexTangents=Y.vertexTangents,$.toneMapping=Y.toneMapping}function sn(R,Y,$,tt,Z){Y.isScene!==!0&&(Y=kt),O.resetTextureUnits();const Tt=Y.fog,Ut=tt.isMeshStandardMaterial?Y.environment:null,Ht=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:An,Kt=(tt.isMeshStandardMaterial?Q:D).get(tt.envMap||Ut),ce=tt.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,le=!!$.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ie=!!$.morphAttributes.position,Ce=!!$.morphAttributes.normal,Le=!!$.morphAttributes.color;let tn=Li;tt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(tn=y.toneMapping);const qe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=qe!==void 0?qe.length:0,oe=bt.get(tt),fn=p.state.lights;if(st===!0&&(ct===!0||R!==S)){const wn=R===S&&tt.id===A;At.setState(tt,R,wn)}let De=!1;tt.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==fn.state.version||oe.outputColorSpace!==Ht||Z.isBatchedMesh&&oe.batching===!1||!Z.isBatchedMesh&&oe.batching===!0||Z.isBatchedMesh&&oe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&oe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&oe.instancing===!1||!Z.isInstancedMesh&&oe.instancing===!0||Z.isSkinnedMesh&&oe.skinning===!1||!Z.isSkinnedMesh&&oe.skinning===!0||Z.isInstancedMesh&&oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&oe.instancingMorph===!1&&Z.morphTexture!==null||oe.envMap!==Kt||tt.fog===!0&&oe.fog!==Tt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==At.numPlanes||oe.numIntersection!==At.numIntersection)||oe.vertexAlphas!==ce||oe.vertexTangents!==le||oe.morphTargets!==ie||oe.morphNormals!==Ce||oe.morphColors!==Le||oe.toneMapping!==tn||oe.morphTargetsCount!==Pe)&&(De=!0):(De=!0,oe.__version=tt.version);let Zn=oe.currentProgram;De===!0&&(Zn=Ie(tt,Y,Z));let vs=!1,Dn=!1,co=!1;const Xe=Zn.getUniforms(),Gn=oe.uniforms;if(Mt.useProgram(Zn.program)&&(vs=!0,Dn=!0,co=!0),tt.id!==A&&(A=tt.id,Dn=!0),vs||S!==R){Mt.buffers.depth.getReversed()?(J.copy(R.projectionMatrix),fp(J),pp(J),Xe.setValue(F,"projectionMatrix",J)):Xe.setValue(F,"projectionMatrix",R.projectionMatrix),Xe.setValue(F,"viewMatrix",R.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(F,yt.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&Xe.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Xe.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Dn=!0,co=!0)}if(Z.isSkinnedMesh){Xe.setOptional(F,Z,"bindMatrix"),Xe.setOptional(F,Z,"bindMatrixInverse");const wn=Z.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Xe.setValue(F,"boneTexture",wn.boneTexture,O))}Z.isBatchedMesh&&(Xe.setOptional(F,Z,"batchingTexture"),Xe.setValue(F,"batchingTexture",Z._matricesTexture,O),Xe.setOptional(F,Z,"batchingIdTexture"),Xe.setValue(F,"batchingIdTexture",Z._indirectTexture,O),Xe.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Xe.setValue(F,"batchingColorTexture",Z._colorsTexture,O));const Hn=$.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&xt.update(Z,$,Zn),(Dn||oe.receiveShadow!==Z.receiveShadow)&&(oe.receiveShadow=Z.receiveShadow,Xe.setValue(F,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Gn.envMap.value=Kt,Gn.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(Gn.envMapIntensity.value=Y.environmentIntensity),Dn&&(Xe.setValue(F,"toneMappingExposure",y.toneMappingExposure),oe.needsLights&&$e(Gn,co),Tt&&tt.fog===!0&&Ft.refreshFogUniforms(Gn,Tt),Ft.refreshMaterialUniforms(Gn,tt,z,B,p.state.transmissionRenderTarget[R.id]),Jr.upload(F,We(oe),Gn,O)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Jr.upload(F,We(oe),Gn,O),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Xe.setValue(F,"center",Z.center),Xe.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Xe.setValue(F,"normalMatrix",Z.normalMatrix),Xe.setValue(F,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const wn=tt.uniformsGroups;for(let Cn=0,ba=wn.length;Cn<ba;Cn++){const $i=wn[Cn];q.update($i,Zn),q.bind($i,Zn)}}return Zn}function $e(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function rt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,Y,$){bt.get(R.texture).__webglTexture=Y,bt.get(R.depthTexture).__webglTexture=$;const tt=bt.get(R);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=$===void 0,tt.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){const $=bt.get(R);$.__webglFramebuffer=Y,$.__useDefaultFramebuffer=Y===void 0};const Ct=F.createFramebuffer();this.setRenderTarget=function(R,Y=0,$=0){C=R,b=Y,M=$;let tt=!0,Z=null,Tt=!1,Ut=!1;if(R){const Kt=bt.get(R);if(Kt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(F.FRAMEBUFFER,null),tt=!1;else if(Kt.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Kt.__hasExternalTextures)O.rebindTextures(R,bt.get(R.texture).__webglTexture,bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ie=R.depthTexture;if(Kt.__boundDepthTexture!==ie){if(ie!==null&&bt.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const ce=R.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Ut=!0);const le=bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(le[Y])?Z=le[Y][$]:Z=le[Y],Tt=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?Z=bt.get(R).__webglMultisampledFramebuffer:Array.isArray(le)?Z=le[$]:Z=le,P.copy(R.viewport),k.copy(R.scissor),T=R.scissorTest}else P.copy(H).multiplyScalar(z).floor(),k.copy(at).multiplyScalar(z).floor(),T=vt;if($!==0&&(Z=Ct),Mt.bindFramebuffer(F.FRAMEBUFFER,Z)&&tt&&Mt.drawBuffers(R,Z),Mt.viewport(P),Mt.scissor(k),Mt.setScissorTest(T),Tt){const Kt=bt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Kt.__webglTexture,$)}else if(Ut){const Kt=bt.get(R.texture),ce=Y;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,$,ce)}else if(R!==null&&$!==0){const Kt=bt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,$)}A=-1},this.readRenderTargetPixels=function(R,Y,$,tt,Z,Tt,Ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ht=Ht[Ut]),Ht){Mt.bindFramebuffer(F.FRAMEBUFFER,Ht);try{const Kt=R.texture,ce=Kt.format,le=Kt.type;if(!Et.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-tt&&$>=0&&$<=R.height-Z&&F.readPixels(Y,$,tt,Z,$t.convert(ce),$t.convert(le),Tt)}finally{const Kt=C!==null?bt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,$,tt,Z,Tt,Ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ht=Ht[Ut]),Ht){const Kt=R.texture,ce=Kt.format,le=Kt.type;if(!Et.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-tt&&$>=0&&$<=R.height-Z){Mt.bindFramebuffer(F.FRAMEBUFFER,Ht);const ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(Y,$,tt,Z,$t.convert(ce),$t.convert(le),0);const Ce=C!==null?bt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(F.FRAMEBUFFER,Ce);const Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dp(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.deleteBuffer(ie),F.deleteSync(Le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,$=0){R.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);const tt=Math.pow(2,-$),Z=Math.floor(R.image.width*tt),Tt=Math.floor(R.image.height*tt),Ut=Y!==null?Y.x:0,Ht=Y!==null?Y.y:0;O.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ut,Ht,Z,Tt),Mt.unbindTexture()};const Yt=F.createFramebuffer(),Lt=F.createFramebuffer();this.copyTextureToTexture=function(R,Y,$=null,tt=null,Z=0,Tt=null){R.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,R=arguments[1],Y=arguments[2],Tt=arguments[3]||0,$=null),Tt===null&&(Z!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=Z,Z=0):Tt=0);let Ut,Ht,Kt,ce,le,ie,Ce,Le,tn;const qe=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if($!==null)Ut=$.max.x-$.min.x,Ht=$.max.y-$.min.y,Kt=$.isBox3?$.max.z-$.min.z:1,ce=$.min.x,le=$.min.y,ie=$.isBox3?$.min.z:0;else{const Hn=Math.pow(2,-Z);Ut=Math.floor(qe.width*Hn),Ht=Math.floor(qe.height*Hn),R.isDataArrayTexture?Kt=qe.depth:R.isData3DTexture?Kt=Math.floor(qe.depth*Hn):Kt=1,ce=0,le=0,ie=0}tt!==null?(Ce=tt.x,Le=tt.y,tn=tt.z):(Ce=0,Le=0,tn=0);const Pe=$t.convert(Y.format),oe=$t.convert(Y.type);let fn;Y.isData3DTexture?(O.setTexture3D(Y,0),fn=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(O.setTexture2DArray(Y,0),fn=F.TEXTURE_2D_ARRAY):(O.setTexture2D(Y,0),fn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);const De=F.getParameter(F.UNPACK_ROW_LENGTH),Zn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),vs=F.getParameter(F.UNPACK_SKIP_PIXELS),Dn=F.getParameter(F.UNPACK_SKIP_ROWS),co=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,qe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ce),F.pixelStorei(F.UNPACK_SKIP_ROWS,le),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);const Xe=R.isDataArrayTexture||R.isData3DTexture,Gn=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const Hn=bt.get(R),wn=bt.get(Y),Cn=bt.get(Hn.__renderTarget),ba=bt.get(wn.__renderTarget);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let $i=0;$i<Kt;$i++)Xe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(R).__webglTexture,Z,ie+$i),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(Y).__webglTexture,Tt,tn+$i)),F.blitFramebuffer(ce,le,Ut,Ht,Ce,Le,Ut,Ht,F.DEPTH_BUFFER_BIT,F.NEAREST);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||bt.has(R)){const Hn=bt.get(R),wn=bt.get(Y);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Yt),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt);for(let Cn=0;Cn<Kt;Cn++)Xe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Hn.__webglTexture,Z,ie+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Hn.__webglTexture,Z),Gn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,Tt,tn+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,Tt),Z!==0?F.blitFramebuffer(ce,le,Ut,Ht,Ce,Le,Ut,Ht,F.COLOR_BUFFER_BIT,F.NEAREST):Gn?F.copyTexSubImage3D(fn,Tt,Ce,Le,tn+Cn,ce,le,Ut,Ht):F.copyTexSubImage2D(fn,Tt,Ce,Le,ce,le,Ut,Ht);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(fn,Tt,Ce,Le,tn,Ut,Ht,Kt,Pe,oe,qe.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(fn,Tt,Ce,Le,tn,Ut,Ht,Kt,Pe,qe.data):F.texSubImage3D(fn,Tt,Ce,Le,tn,Ut,Ht,Kt,Pe,oe,qe):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,Ce,Le,Ut,Ht,Pe,oe,qe.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,Ce,Le,qe.width,qe.height,Pe,qe.data):F.texSubImage2D(F.TEXTURE_2D,Tt,Ce,Le,Ut,Ht,Pe,oe,qe);F.pixelStorei(F.UNPACK_ROW_LENGTH,De),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Zn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vs),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,co),Tt===0&&Y.generateMipmaps&&F.generateMipmap(fn),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,$=null,tt=null,Z=0){return R.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,tt=arguments[1]||null,R=arguments[2],Y=arguments[3],Z=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,$,tt,Z)},this.initRenderTarget=function(R){bt.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){b=0,M=0,C=null,Mt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}function Tn(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,c=new Ae;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Mu(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=Mu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Mu(s){let t,e,n,i=-1,o=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new de(r,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function zx(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),o=n?n.count:i.count;let r=0;const a=Object.keys(s.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let w=0,x=a.length;w<x;w++){const y=a[w],_=s.attributes[y];c[y]=new _.constructor(new _.array.constructor(_.count*_.itemSize),_.itemSize,_.normalized);const b=s.morphAttributes[y];b&&(l[y]||(l[y]=[]),b.forEach((M,C)=>{const A=new M.array.constructor(M.count*M.itemSize);l[y][C]=new M.constructor(A,M.itemSize,M.normalized)}))}const f=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=f*v;for(let w=0;w<o;w++){const x=n?n.getX(w):w;let y="";for(let _=0,b=a.length;_<b;_++){const M=a[_],C=s.getAttribute(M),A=C.itemSize;for(let S=0;S<A;S++)y+=`${~~(C[u[S]](x)*v+m)},`}if(y in e)h.push(e[y]);else{for(let _=0,b=a.length;_<b;_++){const M=a[_],C=s.getAttribute(M),A=s.morphAttributes[M],S=C.itemSize,P=c[M],k=l[M];for(let T=0;T<S;T++){const I=u[T],L=d[T];if(P[L](r,C[I](x)),A)for(let N=0,B=A.length;N<B;N++)k[N][L](r,A[N][I](x))}}e[y]=r,h.push(r),r++}}const p=s.clone();for(const w in s.attributes){const x=c[w];if(p.setAttribute(w,new x.constructor(x.array.slice(0,r*x.itemSize),x.itemSize,x.normalized)),w in l)for(let y=0;y<l[w].length;y++){const _=l[w][y];p.morphAttributes[w][y]=new _.constructor(_.array.slice(0,r*_.itemSize),_.itemSize,_.normalized)}}return p.setIndex(h),p}function bu(s,t){if(t===kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===il||t===pd){let e=s.getIndex();if(e===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===il)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=s.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class Bx{constructor(t,e){this.renderer=t,this.scene=e,this.pmremGen=new ul(t),this.pmremGen.compileCubemapShader(),this.envDayRT=this.bakeSkyEnvironment("#1f73eb","#65bcfa","#d8f0ff","#87a86a","#fffbe6"),this.envSunsetRT=this.bakeSkyEnvironment("#2c4d84","#ef8f64","#ffc796","#72564a","#ffd29e"),this.envNightRT=this.bakeSkyEnvironment("#0a1632","#173262","#264980","#182438","#90b8f0"),this.scene.environment=this.envDayRT.texture,this.scene.environmentIntensity=.82,this.skyDome=this.createSkyDome(),this.skyDome.layers.set(1),this.scene.add(this.skyDome),this.cloudShaderMat=this.createCloudShaderMaterial(),this.cloudRing=this.createCartoonClouds(),this.scene.add(this.cloudRing);const n=this.createStarField();this.starField=n.points,this.starShaderMat=n.mat,this.starField.layers.set(1),this.scene.add(this.starField);const i=this.createMeteorStreak();this.meteorMesh=i.mesh,this.meteorMat=i.mat,this.meteorMesh.layers.set(1),this.scene.add(this.meteorMesh),this.sunLight=new ll("#fff5e0",2.45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.setShadowCoverage(270,15,-10),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=920,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.04,this.sunLight.shadow.radius=2,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.moonLight=new ll("#76a4eb",0),this.moonLight.position.set(-140,150,110),this.scene.add(this.moonLight),this.hemiLight=new zm("#88ccff","#6a8e4c",.92),this.scene.add(this.hemiLight),this.fog=new Il("#a6dcff",38e-5),this.scene.fog=this.fog,this.scene.background=this.fog.color.clone(),this.update(10,!0)}skyDome;cloudRing;sunLight;moonLight;hemiLight;fog;starField;cloudShaderMat;driftClouds=[];pmremGen;envDayRT;envSunsetRT;envNightRT;starUniforms={uTime:{value:0},uOpacity:{value:0},uPixelRatio:{value:1}};starShaderMat;meteorMesh;meteorMat;meteorUniforms={uProgress:{value:0}};meteorStart=new E;meteorEnd=new E;meteorCooldown=2.2;meteorActive=!1;meteorElapsed=0;meteorSide=1;lastElapsedSec=-1;tmpCamFwd=new E;tmpCamRight=new E;tmpCamUp=new E;tmpHead=new E;tmpTail=new E;tmpMid=new E;tmpAxisX=new E;tmpAxisY=new E;tmpAxisZ=new E;tmpBasisMat=new ae;fogDensityScale=1;rainFactor=0;shadowSpan=270;currentShadowSize=2048;seasonFogTint=new K("#a6dcff");seasonFogMix=0;seasonSkyWarmth=0;seasonWinter=0;domeUniforms={uTime:{value:0},uSunDir:{value:new E(-.35,.65,.68).normalize()},uNightFactor:{value:0},uSunsetFactor:{value:0},uRainFactor:{value:0},uSkyWarmth:{value:0},uWinterFactor:{value:0}};cloudUniforms={uSunDir:{value:new E(-.35,.65,.68).normalize()},uNightFactor:{value:0},uSunsetFactor:{value:0},uRainFactor:{value:0}};state={hours:10,sunDirection:new E(.32,.62,.71).normalize(),sunColor:new K("#fff5e0"),skyTintColor:new K("#6ec0ff"),fogColor:new K("#a6dcff"),fogDensity:38e-5,nightFactor:0,sunsetFactor:0,sunElevationDeg:38,recommendedExposure:1};createSkyDome(){const t=new te(2600,40,28),e=new Ye({uniforms:this.domeUniforms,side:xn,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform float uNightFactor;
        uniform float uSunsetFactor;
        uniform float uRainFactor;
        uniform float uSkyWarmth;
        uniform float uWinterFactor;
        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          vec3 dir = normalize(vDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 sunDir = normalize(uSunDir);
          float sunDot = max(dot(dir, sunDir), 0.0);

          // 1. 宫崎骏夏日高通透湛蓝渐变晴空
          vec3 dayZenith  = vec3(0.118, 0.435, 0.910); // #1E6FE8 深钴蓝
          vec3 dayMid     = vec3(0.302, 0.659, 0.961); // #4DA8F5 清澈天蓝
          vec3 dayHorizon = vec3(0.710, 0.910, 0.996); // #B5E8FE 微淡天青
          vec3 daySky = mix(dayHorizon, mix(dayMid, dayZenith, smoothstep(0.10, 0.62, h)), smoothstep(0.0, 0.22, h));

          // 2. 暖琥珀桃粉黄昏晚霞
          vec3 sunsetZenith = vec3(0.18, 0.36, 0.68);
          vec3 sunsetMid = vec3(0.90, 0.56, 0.44);
          vec3 sunsetHorizon = vec3(0.99, 0.70, 0.45);
          vec3 sunsetSky = mix(sunsetHorizon, mix(sunsetMid, sunsetZenith, smoothstep(0.12, 0.66, h)), smoothstep(0.0, 0.24, h));
          sunsetSky += vec3(1.0, 0.62, 0.32) * pow(sunDot, 10.0) * 0.36;

          // 3. 通透深邃宝石蓝调夜空（兼顾低空繁星与银河层次）
          vec3 nightZenith = vec3(0.038, 0.088, 0.215);
          vec3 nightMid = vec3(0.068, 0.148, 0.325);
          vec3 nightHorizon = vec3(0.115, 0.225, 0.425);
          vec3 nightSky = mix(nightHorizon, mix(nightMid, nightZenith, smoothstep(0.14, 0.68, h)), smoothstep(0.0, 0.22, h));

          vec3 col = mix(daySky, sunsetSky, uSunsetFactor * 0.90);
          vec3 autumnHor = vec3(0.94, 0.85, 0.70);
          vec3 winterHor = vec3(0.82, 0.92, 0.99);
          float hBand = 1.0 - smoothstep(0.0, 0.30, h);
          col = mix(col, autumnHor, max(0.0, uSkyWarmth) * hBand * (1.0 - uNightFactor) * 0.36);
          col = mix(col, winterHor, uWinterFactor * hBand * (1.0 - uNightFactor) * 0.36);
          col = mix(col, nightSky, uNightFactor);

          // 轻薄丝絮高云纹（主视觉由蓬松 3D 大白云承担）
          if (dir.y > 0.10) {
            vec2 cuv = dir.xz / (dir.y + 0.38) * 1.35 + vec2(uTime * 0.004, 0.0);
            float wisp = smoothstep(0.60, 0.78, noise(cuv) * 0.65 + noise(cuv * 2.3) * 0.35);
            float fade = smoothstep(0.10, 0.30, dir.y);
            vec3 wispCol = mix(vec3(0.98, 0.99, 1.0), vec3(1.0, 0.82, 0.66), uSunsetFactor);
            wispCol = mix(wispCol, vec3(0.24, 0.38, 0.60), uNightFactor);
            col = mix(col, wispCol, wisp * fade * mix(0.22, 0.12, uNightFactor));
          }

          // 太阳圆盘 + 柔光晕
          float sunDisc = smoothstep(0.9978, 0.9990, sunDot);
          float sunHalo = pow(sunDot, 22.0) * 0.20;
          vec3 sunGlowCol = mix(vec3(1.0, 0.97, 0.86), vec3(1.0, 0.68, 0.35), uSunsetFactor);
          col += sunGlowCol * (sunDisc * 0.95 + sunHalo) * (1.0 - uNightFactor) * (1.0 - uRainFactor * 0.85);

          // 夜间清澄月亮圆盘
          vec3 moonDir = normalize(vec3(-0.46, 0.45, 0.76));
          float moonDot = max(dot(dir, moonDir), 0.0);
          float moonDisc = smoothstep(0.9984, 0.9992, moonDot);
          float moonHalo = pow(moonDot, 45.0) * 0.22;
          col += vec3(0.84, 0.92, 1.0) * (moonDisc * 0.9 + moonHalo) * uNightFactor * (1.0 - uRainFactor * 0.7);

          if (uRainFactor > 0.01) {
            vec3 rainDay = mix(vec3(0.50, 0.58, 0.68), vec3(0.32, 0.40, 0.52), pow(h, 0.6));
            vec3 rainNight = vec3(0.10, 0.16, 0.27);
            col = mix(col, mix(rainDay, rainNight, uNightFactor), uRainFactor * 0.80);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),n=new V(t,e);return n.renderOrder=-3,n}bakeSkyEnvironment(t,e,n,i,o){const r=new Ed,a=new te(20,24,16),c=new Ye({side:xn,uniforms:{uZenith:{value:new K(t)},uMid:{value:new K(e)},uHorizon:{value:new K(n)},uGround:{value:new K(i)},uSunGlow:{value:new K(o)}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunGlow;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 sky = mix(uHorizon, mix(uMid, uZenith, smoothstep(0.12, 0.72, h)), smoothstep(0.0, 0.24, h));
          float gT = smoothstep(-0.02, -0.35, d.y);
          vec3 col = mix(sky, uGround, gT);
          float sunHighlight = pow(max(dot(d, normalize(vec3(-0.35, 0.58, 0.68))), 0.0), 10.0);
          col += uSunGlow * sunHighlight * 0.75;
          gl_FragColor = vec4(col, 1.0);
        }
      `}),l=new V(a,c);r.add(l);const h=this.pmremGen.fromScene(r,.04);return a.dispose(),c.dispose(),h}createCloudShaderMaterial(){return new Ye({uniforms:this.cloudUniforms,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform float uNightFactor;
        uniform float uSunsetFactor;
        uniform float uRainFactor;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          vec3 n = normalize(vWorldNormal);
          vec3 l = normalize(uSunDir);
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float ndl = dot(n, l) * 0.5 + 0.5;
          float upMask = smoothstep(-0.32, 0.65, n.y);
          float lit = smoothstep(0.22, 0.82, ndl * 0.58 + upMask * 0.42);

          vec3 dayLit = vec3(1.00, 0.992, 0.976);
          vec3 dayShadow = vec3(0.66, 0.80, 0.96);

          vec3 sunsetLit = vec3(1.00, 0.88, 0.74);
          vec3 sunsetShadow = vec3(0.64, 0.54, 0.72);

          vec3 nightLit = vec3(0.28, 0.42, 0.68);
          vec3 nightShadow = vec3(0.14, 0.23, 0.42);

          vec3 litCol = mix(dayLit, sunsetLit, uSunsetFactor * 0.85);
          vec3 shadCol = mix(dayShadow, sunsetShadow, uSunsetFactor * 0.85);
          litCol = mix(litCol, nightLit, uNightFactor);
          shadCol = mix(shadCol, nightShadow, uNightFactor);

          vec3 col = mix(shadCol, litCol, lit);
          float ndv = abs(dot(n, viewDir));
          // 柔和轮廓羽化 + 太阳边缘银边光晕
          float silverRim = pow(max(dot(-viewDir, l), 0.0), 5.0) * (1.0 - ndv) * 0.30 * (1.0 - uNightFactor);
          col += litCol * silverRim;

          if (uRainFactor > 0.01) {
            vec3 rainCol = mix(vec3(0.58, 0.66, 0.76), vec3(0.76, 0.82, 0.90), lit);
            col = mix(col, rainCol, uRainFactor * 0.65);
          }

          float edgeSoft = smoothstep(0.06, 0.44, ndv);
          float alpha = mix(0.94, 0.38, uNightFactor) * edgeSoft;
          gl_FragColor = vec4(col, alpha);
        }
      `})}buildCumulusGeometry(t,e,n=1){const i=[];for(let o=0;o<e;o++){const r=new Zo(1,3),a=zx(r,1e-4),c=o===Math.floor(e/2),l=(34+(t*19+o*29)%44)*(c?1.25:1)*n,h=l*(c?.76:.52+o*5%3*.08),u=l*(.74+(t+o)%3*.11),d=a.attributes.position;for(let p=0;p<d.count;p++){const w=d.getX(p),x=d.getY(p),y=d.getZ(p),_=1+.08*Math.sin(w*3.2+t)*Math.cos(y*2.8+o);d.setXYZ(p,w*l*_,x*h*_,y*u*_)}const f=(o-(e-1)*.5)*34*n+Math.sin(t+o*1.7)*14*n,g=(c?20:(o%2===0?1:-1)*7)*n,v=Math.cos(t*2.1+o*1.3)*22*n;a.translate(f,g,v);const m=-12*n;for(let p=0;p<d.count;p++){const w=d.getY(p);w<m&&d.setY(p,m+(w-m)*.25)}a.computeVertexNormals(),i.push(a.index?a.toNonIndexed():a)}return Tn(i,!1)}createCartoonClouds(){const t=new Pt,e=14;for(let i=0;i<e;i++){const o=6+i%4,r=this.buildCumulusGeometry(i+1,o,1.05),a=new V(r,this.cloudShaderMat);a.layers.set(1);const c=i/e*Math.PI*2+i%3*.11,l=840+i%4*165,h=210+i%5*32;a.position.set(60+Math.cos(c)*l,h,-10+Math.sin(c)*l),a.rotation.y=-c+Math.PI*.5,t.add(a)}return[[-180,178,-320,.85],[90,194,-360,.96],[340,185,-260,.88],[-240,190,220,.82],[140,202,270,.92],[420,182,85,.86]].forEach(([i,o,r,a],c)=>{const l=this.buildCumulusGeometry(c+31,7,a),h=new V(l,this.cloudShaderMat);h.layers.set(1),h.position.set(i,o,r),h.rotation.y=c*.65,t.add(h),this.driftClouds.push({mesh:h,baseX:i,baseY:o,baseZ:r,speedX:2.2+c%3*.65,phase:c*1.3})}),t}createStarField(){const e=new Float32Array(4650),n=new Float32Array(1550),i=new Float32Array(1550),o=new Float32Array(1550),r=new Float32Array(1550*3),a=[new K("#ffffff"),new K("#b8dcff"),new K("#ffe6b5"),new K("#d8ceff"),new K("#d8efff")],c=new E;for(let d=0;d<1550;d++){const f=(d*.75487766%1+1)%1,g=((d*.56984029+d%7*.13)%1+1)%1,v=d>=1150;let m=f*Math.PI*2,p=Math.acos(.03+g*.95);if(v){const _=(d-1150)/400;m=_*Math.PI*2-.8;const b=.08+.34*Math.sin(_*Math.PI)+(f-.5)*.14;p=Math.acos(et.clamp(b,.04,.94))}const w=1850;c.set(w*Math.sin(p)*Math.cos(m),w*Math.cos(p),w*Math.sin(p)*Math.sin(m)),e[d*3]=c.x,e[d*3+1]=c.y,e[d*3+2]=c.z;const x=d<180&&d%2===0;n[d]=x?6.8+d%5*.9:v?2.6+d%3*.6:2.9+d%4*.75,i[d]=d*2.31,o[d]=.42+d*37%17*.028;const y=a[d%a.length];r[d*3]=y.r,r[d*3+1]=y.g,r[d*3+2]=y.b}const l=new Ae;l.setAttribute("position",new de(e,3)),l.setAttribute("aSize",new de(n,1)),l.setAttribute("aPhase",new de(i,1)),l.setAttribute("aSpeed",new de(o,1)),l.setAttribute("aColor",new de(r,3));const h=new Ye({uniforms:this.starUniforms,transparent:!0,depthWrite:!1,fog:!1,blending:mn,vertexShader:`
        uniform float uTime;
        uniform float uPixelRatio;
        attribute float aSize;
        attribute float aPhase;
        attribute float aSpeed;
        attribute vec3 aColor;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vSize;

        void main() {
          vColor = aColor;
          vSize = aSize;
          float wave = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);
          vTwinkle = 0.22 + 0.78 * pow(wave, 1.35);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (0.65 + 0.45 * vTwinkle) * uPixelRatio;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vSize;

        void main() {
          vec2 d = gl_PointCoord - vec2(0.5);
          float r = length(d) * 2.0;
          if (r > 1.0) discard;
          float core = exp(-r * r * 2.6);
          float crossGlow = vSize > 6.0
            ? (exp(-abs(d.x) * 13.0) * exp(-abs(d.y) * 3.2) + exp(-abs(d.y) * 13.0) * exp(-abs(d.x) * 3.2)) * 0.68
            : 0.0;
          float alpha = clamp((core + crossGlow) * uOpacity * vTwinkle * 1.18, 0.0, 1.0);
          gl_FragColor = vec4(vColor * (1.35 + crossGlow * 0.85), alpha);
        }
      `}),u=new qi(l,h);return u.renderOrder=-2,u.frustumCulled=!1,{points:u,mat:h}}createMeteorStreak(){const t=new Ve(1,1),e=new Ye({uniforms:this.meteorUniforms,transparent:!0,depthWrite:!1,fog:!1,side:Re,blending:mn,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float along = clamp(vUv.x, 0.0, 1.0);
          float crossDist = abs(vUv.y - 0.5) * 2.0;
          float tailFade = pow(along, 1.85);
          float widthProfile = mix(0.16, 0.85, along);
          float core = exp(-pow(crossDist / max(0.05, widthProfile * 0.30), 2.0));
          float brightHead = exp(-pow((1.0 - along) * 11.0, 2.0)) * exp(-crossDist * crossDist * 9.0);
          float lifeFade = smoothstep(0.0, 0.14, uProgress) * (1.0 - smoothstep(0.76, 1.0, uProgress));
          float alpha = clamp((tailFade * core * 0.88 + brightHead * 1.35) * lifeFade, 0.0, 1.0);
          vec3 col = mix(vec3(0.55, 0.84, 1.0), vec3(1.0, 0.99, 0.94), clamp(along * 0.85 + brightHead * 0.5, 0.0, 1.0));
          gl_FragColor = vec4(col * (1.05 + brightHead * 0.65), alpha);
        }
      `}),n=new V(t,e);return n.renderOrder=-1,n.frustumCulled=!1,n.visible=!1,{mesh:n,mat:e}}updateMeteor(t,e,n){if(e<=.42||!n){this.meteorMesh.visible=!1,this.meteorActive=!1,this.meteorCooldown=Math.min(this.meteorCooldown,2.2);return}if(!this.meteorActive&&(this.meteorCooldown-=t,this.meteorCooldown<=0)){n.getWorldDirection(this.tmpCamFwd),this.tmpCamRight.crossVectors(this.tmpCamFwd,Ee.DEFAULT_UP),this.tmpCamRight.lengthSq()<1e-4&&this.tmpCamRight.set(1,0,0),this.tmpCamRight.normalize(),this.tmpCamUp.crossVectors(this.tmpCamRight,this.tmpCamFwd).normalize();const c=this.meteorSide;this.meteorSide*=-1;const l=new E().copy(this.tmpCamFwd).addScaledVector(this.tmpCamRight,c*.24).addScaledVector(this.tmpCamUp,.28);l.y=Math.max(l.y,.22),l.normalize();const h=new E().copy(this.tmpCamFwd).addScaledVector(this.tmpCamRight,-c*.16).addScaledVector(this.tmpCamUp,.1);h.y=Math.max(h.y,.1),h.normalize();const u=1400;this.meteorStart.copy(n.position).addScaledVector(l,u),this.meteorEnd.copy(n.position).addScaledVector(h,u),this.meteorActive=!0,this.meteorElapsed=0,this.meteorCooldown=10}if(!this.meteorActive){this.meteorMesh.visible=!1;return}const i=1.4;this.meteorElapsed+=t;const o=this.meteorElapsed/i;if(o>=1){this.meteorActive=!1,this.meteorMesh.visible=!1;return}const r=Math.max(0,o-.34);this.tmpHead.copy(this.meteorStart).lerp(this.meteorEnd,o),this.tmpTail.copy(this.meteorStart).lerp(this.meteorEnd,r);const a=this.tmpHead.distanceTo(this.tmpTail);if(a<1){this.meteorMesh.visible=!1;return}this.tmpMid.copy(this.tmpTail).add(this.tmpHead).multiplyScalar(.5),this.tmpAxisX.copy(this.tmpHead).sub(this.tmpTail).normalize(),this.tmpAxisZ.copy(n.position).sub(this.tmpMid).normalize(),this.tmpAxisY.crossVectors(this.tmpAxisZ,this.tmpAxisX).normalize(),this.tmpAxisZ.crossVectors(this.tmpAxisX,this.tmpAxisY).normalize(),this.tmpBasisMat.makeBasis(this.tmpAxisX,this.tmpAxisY,this.tmpAxisZ),this.meteorMesh.quaternion.setFromRotationMatrix(this.tmpBasisMat),this.meteorMesh.position.copy(this.tmpMid),this.meteorMesh.scale.set(a,7.5,1),this.meteorUniforms.uProgress.value=o,this.meteorMesh.visible=!0}setShadowMapSize(t){this.currentShadowSize!==t&&(this.currentShadowSize=t,this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null),this.sunLight.shadow.mapSize.set(t,t),this.sunLight.shadow.needsUpdate=!0)}getShadowMapSize(){return this.currentShadowSize}setShadowCoverage(t,e=0,n=0){this.shadowSpan=t,this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.camera.updateProjectionMatrix(),this.sunLight.target.position.set(e,0,n),this.sunLight.target.updateMatrixWorld()}setFogDensityScale(t){this.fogDensityScale=et.clamp(t,0,2.2),this.updateFogDensity()}setRainFactor(t){this.rainFactor=et.clamp(t,0,1),this.domeUniforms.uRainFactor.value=this.rainFactor,this.cloudUniforms.uRainFactor.value=this.rainFactor,this.updateFogDensity()}setSeason(t){this.seasonFogTint.copy(t.fogTint),this.seasonFogMix=t.fogTintMix,this.seasonSkyWarmth=t.skyWarmth,this.seasonWinter=t.weights.winter,this.domeUniforms.uSkyWarmth.value=this.seasonSkyWarmth,this.domeUniforms.uWinterFactor.value=this.seasonWinter}getState(){return this.state}computeSunElevationDeg(t){if(t<5.2)return-14;if(t<6.5){const e=(t-5.2)/1.3;return et.lerp(-8,8,e*e*(3-2*e))}if(t<=12){const e=(t-6.5)/5.5;return 8+Math.sin(e*Math.PI*.5)*38}if(t<=16.5){const e=(t-12)/4.5;return et.lerp(46,16,Math.pow(e,1.06))}if(t<=19.25){const e=(t-16.5)/2.75;return et.lerp(16,1.2,Math.pow(e,.92))}if(t<=20.3){const e=(t-19.25)/1.05;return et.lerp(1.2,-12,e*e*(3-2*e))}return-14}updateFogDensity(){const t=et.lerp(38e-5,68e-5,this.state.nightFactor),e=this.state.sunsetFactor*18e-5,n=this.rainFactor*75e-5,i=(t+e+n)*this.fogDensityScale;this.fog.density=i,this.state.fogDensity=i}update(t,e=!1,n=0,i){const o=(t%24+24)%24;this.state.hours=o;const r=this.computeSunElevationDeg(o),a=et.degToRad(r);this.state.sunElevationDeg=r;let c=-34;o<=12?c=et.lerp(78,-34,et.clamp((o-5.5)/6.5,0,1)):o<=16.5?c=et.lerp(-34,-58,et.clamp((o-12)/4.5,0,1)):c=et.lerp(-58,-94,et.clamp((o-16.5)/3,0,1));const l=et.degToRad(c),h=Math.cos(a);this.state.sunDirection.set(Math.sin(l)*h,Math.sin(a),Math.cos(l)*h).normalize();const u=1-et.smoothstep(r,-7,2.5),d=et.smoothstep(r,-2,4.5)*(1-et.smoothstep(r,10.5,22));this.state.nightFactor=u,this.state.sunsetFactor=d,this.domeUniforms.uTime.value=n,this.domeUniforms.uSunDir.value.copy(this.state.sunDirection),this.domeUniforms.uNightFactor.value=u,this.domeUniforms.uSunsetFactor.value=d,this.cloudUniforms.uSunDir.value.copy(this.state.sunDirection),this.cloudUniforms.uNightFactor.value=u,this.cloudUniforms.uSunsetFactor.value=d,this.cloudRing.rotation.y=n*.0022;for(let N=0;N<this.driftClouds.length;N++){const B=this.driftClouds[N],z=((B.baseX+550+n*B.speedX)%1100+1100)%1100-550;B.mesh.position.x=z,B.mesh.position.y=B.baseY+Math.sin(n*.25+B.phase)*2.5}this.state.recommendedExposure=et.lerp(1.02,1.1,u);const f=new K("#fff6e4"),g=new K("#ffa858"),v=new K("#ff6a3d"),m=new K;if(r>=9.5){const N=1-et.clamp((r-9.5)/11.5,0,1);m.copy(f).lerp(g,N)}else{const N=1-et.clamp((r-1.8)/7.7,0,1);m.copy(g).lerp(v,N)}this.state.sunColor.copy(m),this.sunLight.color.copy(m);const p=new K("#a6dcff"),w=new K("#e7a77a"),x=new K("#1e3762"),y=new K("#7b90a6"),_=new K("#192840"),b=p.clone().lerp(w,d*.9);this.seasonFogMix>.005&&b.lerp(this.seasonFogTint,this.seasonFogMix*.72*(1-d*.55)),b.lerp(x,u),this.rainFactor>.01&&b.lerp(y.clone().lerp(_,u),this.rainFactor*.78),this.state.fogColor.copy(b),this.fog.color.copy(b),this.scene.background instanceof K?this.scene.background.copy(b):this.scene.background=b.clone(),this.updateFogDensity();const M=Math.max(360,this.shadowSpan*1.95);if(u<.92){const N=this.sunLight.target.position;this.sunLight.position.copy(this.state.sunDirection).multiplyScalar(M).add(N);const B=Math.sin(et.degToRad(4.5))*M;this.sunLight.position.y<B&&(this.sunLight.position.y=B);const z=et.lerp(2.45,2.55,d)*(1-this.rainFactor*.48);this.sunLight.intensity=z*(1-u),this.sunLight.castShadow=!0}else this.sunLight.position.set(-140,165,110),this.sunLight.color.set("#7da8e6"),this.sunLight.intensity=.46,this.sunLight.castShadow=!0;this.moonLight.intensity=u*.56;const C=new K("#88ccff"),A=new K("#eab08a"),S=new K("#4d78ba"),P=new K("#6a8e4c"),k=new K("#6a4e42"),T=new K("#283a58"),I=C.clone().lerp(A,d*.8).lerp(S,u);this.state.skyTintColor.copy(I),this.hemiLight.color.copy(I),this.hemiLight.groundColor.copy(P).lerp(k,d*.72).lerp(T,u),this.hemiLight.intensity=et.lerp(.92,.56,u);const L=this.lastElapsedSec>=0?et.clamp(n-this.lastElapsedSec,0,.1):0;return this.lastElapsedSec=n,this.starUniforms.uTime.value=n,this.starUniforms.uPixelRatio.value=Math.min(this.renderer.getPixelRatio(),2),this.starUniforms.uOpacity.value=et.smoothstep(u,.3,.9)*(1-this.rainFactor*.55),this.scene.environment=u>.55?this.envNightRT.texture:d>.42?this.envSunsetRT.texture:this.envDayRT.texture,this.scene.environmentIntensity=et.lerp(.82,.34,u)*(1-this.rainFactor*.35),this.updateMeteor(L,u,i),this.state}dispose(){this.cloudShaderMat.dispose(),this.starShaderMat.dispose(),this.meteorMat.dispose(),this.envDayRT.dispose(),this.envSunsetRT.dispose(),this.envNightRT.dispose(),this.pmremGen.dispose()}}const Pr=2100,Lr=1400,yo=145,xo=145,Dr=96;function kx(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,2,64/2,64/2,64/2);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.45,"rgba(240, 248, 255, 0.85)"),n.addColorStop(1,"rgba(240, 248, 255, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new nn(t);return i.colorSpace=Te,i}class Ox{lines;positions;speeds;material;snowPoints;snowPositions;snowSpeeds;snowMaterial;enabled=!1;factor=0;winterFactor=0;elapsed=0;constructor(t){this.positions=new Float32Array(Pr*6),this.speeds=new Float32Array(Pr);for(let i=0;i<Pr;i++){const o=(i*73.13%1+1)%1,r=(i*191.37%1+1)%1,a=(i*317.71%1+1)%1,c=(o*2-1)*yo,l=r*Dr,h=(a*2-1)*xo,u=3.4+i%5*.55,d=i*6;this.positions[d]=c,this.positions[d+1]=l,this.positions[d+2]=h,this.positions[d+3]=c+.38,this.positions[d+4]=l+u,this.positions[d+5]=h+.16,this.speeds[i]=62+i%7*3.5}const e=new Ae;e.setAttribute("position",new de(this.positions,3)),this.material=new io({color:"#d6e8f8",transparent:!0,opacity:0,depthWrite:!1,fog:!0}),this.lines=new pa(e,this.material),this.lines.layers.set(1),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=25,t.add(this.lines),this.snowPositions=new Float32Array(Lr*3),this.snowSpeeds=new Float32Array(Lr);for(let i=0;i<Lr;i++){const o=(i*61.73%1+1)%1,r=(i*139.21%1+1)%1,a=(i*271.93%1+1)%1;this.snowPositions[i*3]=(o*2-1)*yo,this.snowPositions[i*3+1]=r*Dr,this.snowPositions[i*3+2]=(a*2-1)*xo,this.snowSpeeds[i]=5.5+i%6*.85}const n=new Ae;n.setAttribute("position",new de(this.snowPositions,3)),this.snowMaterial=new ms({map:kx(),color:"#ffffff",size:1.45,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),this.snowPoints=new qi(n,this.snowMaterial),this.snowPoints.layers.set(1),this.snowPoints.frustumCulled=!1,this.snowPoints.visible=!1,this.snowPoints.renderOrder=25,t.add(this.snowPoints)}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}setWinterFactor(t){this.winterFactor=et.clamp(t,0,1)}getFactor(){return this.factor}update(t,e,n){this.elapsed+=t;const i=this.enabled?1:0,o=Math.min(1,t*3.2);if(this.factor=et.lerp(this.factor,i,o),this.factor<.01)return this.lines.visible=!1,this.material.opacity=0,this.snowPoints.visible=!1,this.snowMaterial.opacity=0,0;const r=e.x-yo,a=e.x+yo,c=e.z-xo,l=e.z+xo,h=yo*2,u=xo*2,d=this.factor*(1-this.winterFactor),f=this.factor*this.winterFactor;if(d>.01){this.lines.visible=!0,this.material.opacity=d*et.lerp(.46,.32,n);const g=-8.5*t,v=-3.4*t,m=this.lines.geometry.getAttribute("position"),p=this.positions;for(let w=0;w<Pr;w++){const x=w*6,y=-this.speeds[w]*t;let _=p[x]+g,b=p[x+1]+y,M=p[x+2]+v;const C=3.4+w%5*.55;for(b<.2&&(b+=Dr);_<r;)_+=h;for(;_>a;)_-=h;for(;M<c;)M+=u;for(;M>l;)M-=u;p[x]=_,p[x+1]=b,p[x+2]=M,p[x+3]=_+.36,p[x+4]=b+C,p[x+5]=M+.14}m.needsUpdate=!0}else this.lines.visible=!1,this.material.opacity=0;if(f>.01){this.snowPoints.visible=!0,this.snowMaterial.opacity=f*et.lerp(.88,.72,n);const g=this.snowPoints.geometry.getAttribute("position"),v=this.snowPositions;for(let m=0;m<Lr;m++){const p=m*3,w=Math.sin(this.elapsed*1.3+m*.7)*2.2*t,x=Math.cos(this.elapsed*1.1+m*.5)*1.8*t;let y=v[p]+w-1.2*t,_=v[p+1]-this.snowSpeeds[m]*t,b=v[p+2]+x;for(_<.2&&(_+=Dr);y<r;)y+=h;for(;y>a;)y-=h;for(;b<c;)b+=u;for(;b>l;)b-=u;v[p]=y,v[p+1]=_,v[p+2]=b}g.needsUpdate=!0}else this.snowPoints.visible=!1,this.snowMaterial.opacity=0;return this.factor}}const Ki=["spring","summer","autumn","winter"],Qr={spring:"春",summer:"夏",autumn:"秋",winter:"冬"},Su={spring:new K("#eefcd8"),summer:new K("#ffffff"),autumn:new K("#e8c47a"),winter:new K("#eff6ff")},Tu={spring:.35,summer:0,autumn:.62,winter:.72},Eu={spring:new K("#4ca842"),summer:new K("#3e8a35"),autumn:new K("#8f6c28"),winter:new K("#b6cce0")},Au={spring:new K("#d8f278"),summer:new K("#c8e46a"),autumn:new K("#f4c454"),winter:new K("#f0f7ff")},Cu={spring:.96,summer:1,autumn:.88,winter:.45},Ru={spring:new K("#d4edff"),summer:new K("#bcdff5"),autumn:new K("#eed4ad"),winter:new K("#d6ebfc")},Pu={spring:.25,summer:0,autumn:.38,winter:.48};function Gx(s){if(typeof s=="number"){const e=Math.round(et.clamp(s,0,3));return Ki[e]}const t=(s??"").toLowerCase();return t==="spring"||t==="0"||t==="春"?"spring":t==="autumn"||t==="fall"||t==="2"||t==="秋"?"autumn":t==="winter"||t==="3"||t==="冬"?"winter":"summer"}function rc(s){return Ki.indexOf(s)}function cs(s,t,e,n,i,o){return s.setRGB(t.r*o.spring+e.r*o.summer+n.r*o.autumn+i.r*o.winter,t.g*o.spring+e.g*o.summer+n.g*o.autumn+i.g*o.winter,t.b*o.spring+e.b*o.summer+n.b*o.autumn+i.b*o.winter)}class Hx{currentVal=1;targetVal=1;state={value:1,activeId:"summer",label:"夏",weights:{spring:0,summer:1,autumn:0,winter:0},snowAmount:0,landTint:new K("#ffffff"),landTintMix:0,grassRootCol:new K("#3e8a35"),grassTipCol:new K("#c8e46a"),grassHeightScale:1,skyWarmth:0,fogTint:new K("#bcdff5"),fogTintMix:0};constructor(t="summer"){const e=typeof t=="number"?et.clamp(t,0,3):rc(t);this.currentVal=e,this.targetVal=e,this.recomputeState()}setTarget(t){const e=typeof t=="number"?et.clamp(t,0,3):rc(t);this.targetVal=e}snap(t){const e=typeof t=="number"?et.clamp(t,0,3):rc(t);return this.targetVal=e,this.currentVal=e,this.recomputeState(),this.state}getTargetValue(){return this.targetVal}getState(){return this.state}update(t){if(Math.abs(this.currentVal-this.targetVal)>5e-4){const e=Math.min(1,t*3.6);this.currentVal=et.lerp(this.currentVal,this.targetVal,e),Math.abs(this.currentVal-this.targetVal)<=5e-4&&(this.currentVal=this.targetVal),this.recomputeState()}return this.state}recomputeState(){const t=et.clamp(this.currentVal,0,3);this.state.value=t;const e=Math.min(2,Math.floor(t)),n=e+1,i=t-e,o=Ki[e],r=Ki[n],a=this.state.weights;a.spring=0,a.summer=0,a.autumn=0,a.winter=0,a[o]=1-i,a[r]=i;const c=Ki[Math.round(t)];this.state.activeId=c,this.state.label=Qr[c],this.state.snowAmount=et.smoothstep(a.winter,.22,.92),this.state.landTint.copy(Su[o]).lerp(Su[r],i),this.state.landTintMix=et.lerp(Tu[o],Tu[r],i),this.state.grassRootCol.copy(Eu[o]).lerp(Eu[r],i),this.state.grassTipCol.copy(Au[o]).lerp(Au[r],i),this.state.grassHeightScale=et.lerp(Cu[o],Cu[r],i),this.state.skyWarmth=a.autumn*.45-a.winter*.35+a.spring*.1,this.state.fogTint.copy(Ru[o]).lerp(Ru[r],i),this.state.fogTintMix=et.lerp(Pu[o],Pu[r],i)}}const Kd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vx=new xa(-1,1,1,-1,0,1);class Wx extends Ae{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}}const Xx=new Wx;class _a{constructor(t){this._mesh=new V(Xx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Zd extends gs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=us.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new _a(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Lu extends gs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class Yx extends gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class jx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new mt);this._width=n.width,this._height=n.height,e=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zd(Kd),this.copyPass.material.blending=di,this.clock=new Hd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lu!==void 0&&(r instanceof Lu?n=!0:r instanceof Yx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Kx extends gs{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Zx={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class qx extends gs{constructor(t,e,n){super(),this.scene=t,this.camera=e;const i=n.focus!==void 0?n.focus:1,o=n.aperture!==void 0?n.aperture:.025,r=n.maxblur!==void 0?n.maxblur:1;this.renderTargetDepth=new En(1,1,{minFilter:rn,magFilter:rn,type:Yn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Ud,this.materialDepth.depthPacking=md,this.materialDepth.blending=di;const a=Zx,c=us.clone(a.uniforms);c.tDepth.value=this.renderTargetDepth.texture,c.focus.value=i,c.aspect.value=e.aspect,c.aperture.value=o,c.maxblur.value=r,c.nearClip.value=e.near,c.farClip.value=e.far,this.materialBokeh=new Ye({defines:Object.assign({},a.defines),uniforms:c,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=c,this.fsQuad=new _a(this.materialBokeh),this._oldClearColor=new K}render(t,e,n){this.scene.overrideMaterial=this.materialDepth,t.getClearColor(this._oldClearColor);const i=t.getClearAlpha(),o=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this.renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this.fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(i),t.autoClear=o}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this.renderTargetDepth.setSize(t,e)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class to extends gs{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new mt(t.x,t.y):new mt(256,256),this.clearColor=new K(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new En(o,r,{type:Yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new En(o,r,{type:Yn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new En(o,r,{type:Yn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=$x;this.highPassUniforms=us.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new mt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Kd;this.copyUniforms=us.clone(h.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new K,this.oldClearAlpha=1,this.basic=new je,this.fsQuad=new _a(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new mt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=to.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=to.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new mt(.5,.5)},direction:{value:new mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}to.BlurDirectionX=new mt(1,0);to.BlurDirectionY=new mt(0,1);const Jx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Qx extends gs{constructor(){super();const t=Jx;this.uniforms=us.clone(t.uniforms),this.material=new wm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new _a(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ju?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===td?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ed?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const tw={uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},uResolution:{value:new mt(1440,900)},uCameraNear:{value:1},uCameraFar:{value:3200},uNightFactor:{value:0},uOutlineEnabled:{value:1},uTiltShift:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tNormal;
    uniform sampler2D tDepth;
    uniform vec2 uResolution;
    uniform float uCameraNear;
    uniform float uCameraFar;
    uniform float uNightFactor;
    uniform float uOutlineEnabled;
    uniform float uTiltShift;
    varying vec2 vUv;

    float readLinearDepth(vec2 coord) {
      float fragCoordZ = texture2D(tDepth, coord).x;
      float viewZ = perspectiveDepthToViewZ(fragCoordZ, uCameraNear, uCameraFar);
      return -viewZ;
    }

    void main() {
      vec4 sceneSample = texture2D(tDiffuse, vUv);
      vec3 col = sceneSample.rgb;

      // 1. 轻柔微缩模型移轴景深（仅虚化画面极上下边缘，营造实体沙盘纵深感）
      if (uTiltShift > 0.5) {
        float topBlur = smoothstep(0.81, 0.99, vUv.y);
        float botBlur = smoothstep(0.15, 0.01, vUv.y);
        float blurAmt = max(topBlur, botBlur);
        if (blurAmt > 0.01) {
          vec2 stepUv = (1.0 / max(uResolution, vec2(1.0))) * (2.6 * blurAmt);
          vec3 bCol = col * 0.28;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(stepUv.x, stepUv.y), 0.001, 0.999)).rgb * 0.18;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(-stepUv.x, stepUv.y), 0.001, 0.999)).rgb * 0.18;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(stepUv.x, -stepUv.y), 0.001, 0.999)).rgb * 0.18;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(-stepUv.x, -stepUv.y), 0.001, 0.999)).rgb * 0.18;
          col = mix(col, bCol, blurAmt * 0.85);
        }
      }

      // 2. 12 采样旋转 Poisson SSAO 环境光遮蔽（仅针对真实接触角/墙脚/桥洞暗部，严格截断远距防黑晕）
      if (uOutlineEnabled > 0.5) {
        float dC = readLinearDepth(vUv);
        if (dC > 2.2 && dC < 440.0) {
          float angle = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
          float cs = cos(angle);
          float sn = sin(angle);
          float aspect = uResolution.x / max(uResolution.y, 1.0);
          float rad = clamp(18.0 / max(dC, 8.0), 0.0045, 0.022);
          float occ = 0.0;

          vec2 taps[12];
          taps[0]  = vec2( 0.35,  0.12);
          taps[1]  = vec2(-0.28,  0.34);
          taps[2]  = vec2(-0.42, -0.18);
          taps[3]  = vec2( 0.16, -0.44);
          taps[4]  = vec2( 0.68,  0.42);
          taps[5]  = vec2(-0.56,  0.58);
          taps[6]  = vec2(-0.74, -0.35);
          taps[7]  = vec2( 0.52, -0.66);
          taps[8]  = vec2( 0.92, -0.14);
          taps[9]  = vec2(-0.12,  0.94);
          taps[10] = vec2(-0.88,  0.22);
          taps[11] = vec2( 0.24,  0.88);

          for (int i = 0; i < 12; i++) {
            vec2 o = taps[i];
            vec2 ro = vec2(o.x * cs - o.y * sn, o.x * sn + o.y * cs) * rad;
            ro.x /= aspect;
            vec2 sUv = clamp(vUv + ro, vec2(0.001), vec2(0.999));
            float dS = readLinearDepth(sUv);
            if (dS < 1800.0) {
              float diff = dC - dS;
              float contrib = smoothstep(0.18, 0.65, diff) * (1.0 - smoothstep(2.4, 7.8, diff));
              occ += contrib;
            }
          }

          float ao = clamp(occ / 7.5, 0.0, 1.0);
          float aoFade = smoothstep(2.2, 5.5, dC) * (1.0 - smoothstep(250.0, 440.0, dC));
          vec3 aoTint = mix(col * vec3(0.56, 0.62, 0.78), col * 0.68, uNightFactor);
          col = mix(col, aoTint, ao * aoFade * 0.44);
        }
      }

      // 3. 柔光微缩调色：清亮饱和度微抬 + 阳光暖吻高光 + 极轻柔边缘暗角
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.08);
      col += vec3(0.020, 0.014, -0.008) * smoothstep(0.58, 0.95, luma) * (1.0 - uNightFactor);

      vec2 centered = vUv - 0.5;
      float vignette = 1.0 - dot(centered, centered) * 0.22;
      col *= mix(1.0, clamp(vignette, 0.78, 1.0), 0.48);

      gl_FragColor = vec4(max(col, vec3(0.0)), sceneSample.a);
    }
  `};class ew{constructor(t,e,n,i,o){this.renderer=t,this.scene=e,this.camera=n,this.viewportW=i,this.viewportH=o,this.gBuffer=this.createGBuffer(i,o),this.composer=new jx(t),this.composer.setSize(i,o),this.renderPass=new Kx(e,n),this.composer.addPass(this.renderPass),this.toonPass=new Zd(tw),this.toonPass.uniforms.tNormal.value=this.gBuffer.texture,this.toonPass.uniforms.tDepth.value=this.gBuffer.depthTexture,this.toonPass.uniforms.uCameraNear.value=n.near,this.toonPass.uniforms.uCameraFar.value=n.far,this.composer.addPass(this.toonPass),this.bloomPass=new to(new mt(i,o),.14,.42,.92),this.composer.addPass(this.bloomPass),this.bokehPass=new qx(e,n,{focus:65,aperture:52e-6,maxblur:.0018}),this.bokehPass.enabled=!1,this.composer.addPass(this.bokehPass),this.outputPass=new Qx,this.composer.addPass(this.outputPass)}composer;renderPass;toonPass;bloomPass;bokehPass;outputPass;normalMat=new _m;gBuffer;aoSkipObjects=[];outlineScale=1;dofEnabled=!0;viewportW=1440;viewportH=900;currentDpr=1;setAoSkipObjects(t){this.aoSkipObjects=t}createGBuffer(t,e){const n=Math.max(2,Math.round(t)),i=Math.max(2,Math.round(e)),o=new Bl(n,i);return o.type=Zi,o.minFilter=rn,o.magFilter=rn,new En(n,i,{minFilter:Je,magFilter:Je,depthBuffer:!0,depthTexture:o})}setOutlineScale(t){const e=et.clamp(t,.25,1);Math.abs(e-this.outlineScale)<.01||(this.outlineScale=e,this.rebuildGBuffer())}rebuildGBuffer(){const t=Math.max(2,Math.round(this.viewportW*this.currentDpr*this.outlineScale)),e=Math.max(2,Math.round(this.viewportH*this.currentDpr*this.outlineScale)),n=this.gBuffer;this.gBuffer=this.createGBuffer(t,e),this.toonPass.uniforms.tNormal.value=this.gBuffer.texture,this.toonPass.uniforms.tDepth.value=this.gBuffer.depthTexture,this.toonPass.uniforms.uResolution.value.set(t,e),n.dispose()}setDofEnabled(t){this.dofEnabled=t,this.bokehPass.enabled=!1,this.toonPass.uniforms.uTiltShift.value=t?1:0}isDofEnabled(){return this.dofEnabled}update(t,e){this.toonPass.uniforms.uNightFactor.value=e,this.toonPass.uniforms.uCameraNear.value=this.camera.near,this.toonPass.uniforms.uCameraFar.value=this.camera.far,this.toonPass.uniforms.uTiltShift.value=this.dofEnabled?1:0;const n=et.smoothstep(e,.4,.95);this.bloomPass.strength=et.lerp(.14,.34,n),this.bloomPass.threshold=et.lerp(.92,.85,n),this.bloomPass.enabled=this.bloomPass.strength>.01}resize(t,e,n){this.viewportW=t,this.viewportH=e,this.currentDpr=n,this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.rebuildGBuffer()}render(){const t=this.renderer.getRenderTarget(),e=this.scene.overrideMaterial,n=this.scene.background,i=this.scene.fog,o=this.camera.layers.mask,r=this.aoSkipObjects.map(a=>a.visible);for(let a=0;a<this.aoSkipObjects.length;a++)this.aoSkipObjects[a].visible=!1;this.camera.layers.enable(0),this.camera.layers.enable(1),this.scene.overrideMaterial=this.normalMat,this.scene.background=null,this.scene.fog=null,this.renderer.setRenderTarget(this.gBuffer),this.renderer.clear(),this.renderer.render(this.scene,this.camera);for(let a=0;a<this.aoSkipObjects.length;a++)this.aoSkipObjects[a].visible=r[a];this.camera.layers.mask=o,this.scene.overrideMaterial=e,this.scene.background=n,this.scene.fog=i,this.renderer.setRenderTarget(t),this.composer.render()}dispose(){this.gBuffer.dispose(),this.normalMat.dispose(),this.bokehPass.dispose(),this.bloomPass.dispose(),this.outputPass.dispose(),this.composer.dispose()}}const Se=0,oi=1.3,bn=oi+.04,dn=[-255,-165,-70,32],ii=new E(-42,oi,-196),pi=new E(106,oi,-62),fl=new E(152,0,34),zs=new E(71,oi+.1,61.5),Fn=new E(78,.72,49.5),Ma=.28,Pn=new E(78,oi+.06,74);function ui(s,t,e){const n=et.clamp((e-s)/(t-s),0,1);return n*n*(3-2*n)}function kn(s){const t=-54+2.2*Math.sin(s*.016),e=11.5*Math.sin(ui(35,155,s)*Math.PI),n=-120*ui(125,265,s);return t+e+n}function pn(s){const t=54+2*Math.sin(s*.015),e=28*ui(38,260,s);return t+e}function Ro(s,t){const e=s-285,n=t+46;if(Math.abs(e)>56||Math.abs(n)>30)return!1;const i=Math.atan2(n,e),o=1+.14*Math.sin(i*3)+.08*Math.cos(i*5),r=e/(43*o),a=n/(21*o);return r*r+a*a<=1}function nw(s,t){return!(s<-360||s>485||t<=kn(s)||t>=pn(s)||Ro(s,t))}function Ii(s){const t=kn(s),e=pn(s);return{nShore:t,sShore:e,zMin:t-22,zMax:e+22}}function Wi(s,t){const{zMin:e,zMax:n}=Ii(s);if(t<=e||t>=n)return bn;const i=(t-e)/(n-e);return bn+4.85*Math.pow(Math.sin(i*Math.PI),1.35)}function ss(s,t){for(const e of dn)if(Math.abs(s-e)<=5.6){const{zMin:n,zMax:i}=Ii(e);if(t>=n&&t<=i)return!0}return!1}function Du(s,t){return Wi(s,t)}function qd(){const s=[],t=[-.33,-.155,.155,.33];for(const e of dn){const n=kn(e)-2,i=pn(e)+2,o=i-n,r=(n+i)*.5;for(const a of t)s.push(new mt(e,r+a*o))}return s}const Yo=-440,jl=580,jo=-320,Kl=240,Un=jl-Yo+1,Yi=Kl-jo+1,pl=40;let ac=null;function Iu(s,t,e){const n=new Float32Array(t*e),i=1e6;for(let r=0;r<t*e;r++)n[r]=s[r]?0:i;const o=1.41421356;for(let r=0;r<e;r++){const a=r*t;for(let c=0;c<t;c++){const l=a+c;let h=n[l];h!==0&&(c>0&&(h=Math.min(h,n[l-1]+1)),r>0&&(h=Math.min(h,n[l-t]+1),c>0&&(h=Math.min(h,n[l-t-1]+o)),c<t-1&&(h=Math.min(h,n[l-t+1]+o))),n[l]=h)}}for(let r=e-1;r>=0;r--){const a=r*t;for(let c=t-1;c>=0;c--){const l=a+c;let h=n[l];h!==0&&(c<t-1&&(h=Math.min(h,n[l+1]+1)),r<e-1&&(h=Math.min(h,n[l+t]+1),c>0&&(h=Math.min(h,n[l+t-1]+o)),c<t-1&&(h=Math.min(h,n[l+t+1]+o))),n[l]=h)}}return n}function $d(){if(ac)return ac;const s=Un*Yi,t=new Uint8Array(s),e=new Uint8Array(s);for(let r=0;r<Yi;r++){const a=jo+r,c=r*Un;for(let l=0;l<Un;l++){const h=Yo+l,u=nw(h,a)?1:0;t[c+l]=u,e[c+l]=u?0:1}}const n=Iu(t,Un,Yi),i=Iu(e,Un,Yi),o=new Float32Array(s);for(let r=0;r<s;r++){const a=t[r]?-i[r]:n[r];o[r]=et.clamp(a,-pl,pl)}return ac=o,o}function fe(s,t){if(s<=Yo||s>=jl||t<=jo||t>=Kl)return pl;const e=$d(),n=s-Yo,i=t-jo,o=Math.floor(n),r=Math.floor(i),a=Math.min(Un-1,o+1),c=Math.min(Yi-1,r+1),l=n-o,h=i-r,u=e[r*Un+o],d=e[r*Un+a],f=e[c*Un+o],g=e[c*Un+a],v=u+(d-u)*l,m=f+(g-f)*l;return v+(m-v)*h}const Ir={xMin:Yo,xMax:jl,zMin:jo,zMax:Kl};function iw(){const s=$d(),t=new Uint8Array(Un*Yi*4);for(let n=0;n<Un*Yi;n++){const i=et.clamp(s[n],-32,32)/64+.5,o=Math.round(i*255);t[n*4]=o,t[n*4+1]=o,t[n*4+2]=o,t[n*4+3]=255}const e=new Fl(t,Un,Yi,Bn);return e.minFilter=Je,e.magFilter=Je,e.wrapS=zn,e.wrapT=zn,e.flipY=!1,e.needsUpdate=!0,e}const Jo=[{x:-242,w:32,d:17,tiers:3,yaw:.04},{x:-206,w:28,d:15,tiers:2,yaw:-.02},{x:-138,w:34,d:17,tiers:3,yaw:.03},{x:-102,w:28,d:16,tiers:3,yaw:-.04},{x:-46,w:32,d:15,tiers:2,yaw:0},{x:-10,w:26,d:15,tiers:2,yaw:.04}],Qo=[{lx:-46,lz:4,yaw:-.14,w:26,d:15,tiers:3},{lx:-20,lz:-2,yaw:.04,w:24,d:14,tiers:2},{lx:6,lz:-4,yaw:.16,w:28,d:15,tiers:3},{lx:34,lz:4,yaw:.34,w:25,d:15,tiers:4},{lx:58,lz:-14,yaw:.52,w:24,d:14,tiers:3}],sw=[{x:-232,z:-108,w:24,h:48,d:12,style:"warm-residential",variant:"stepped-tower"},{x:-198,z:-116,w:22,h:56,d:13,style:"warm-residential",variant:"l-wing"},{x:-160,z:-108,w:25,h:58,d:12,style:"warm-residential",variant:"twin-crown"},{x:-124,z:-116,w:22,h:46,d:12,style:"warm-residential",variant:"slab"},{x:14,z:-102,w:24,h:54,d:13,style:"warm-residential",variant:"stepped-tower"},{x:86,z:-98,w:24,h:66,d:15,style:"glass-office",variant:"twin-crown",rotY:-.15},{x:118,z:-108,w:23,h:58,d:14,style:"warm-residential",variant:"l-wing",rotY:-.25},{x:148,z:-122,w:26,h:70,d:16,style:"glass-office",variant:"twin-crown",rotY:-.35},{x:178,z:-146,w:24,h:56,d:13,style:"warm-residential",variant:"stepped-tower",rotY:-.42},{x:132,z:-138,w:22,h:50,d:12,style:"warm-residential",variant:"slab"},{x:96,z:-134,w:22,h:48,d:13,style:"warm-residential",variant:"l-wing"}],ow=[{x:-210,z:-242,w:24,h:46,d:12,style:"warm-residential",variant:"slab"},{x:-165,z:-246,w:25,h:54,d:13,style:"warm-residential",variant:"stepped-tower"},{x:46,z:-240,w:24,h:56,d:12,style:"warm-residential",variant:"twin-crown"},{x:94,z:-244,w:26,h:60,d:13,style:"warm-residential",variant:"l-wing"},{x:146,z:-242,w:24,h:50,d:12,style:"warm-residential",variant:"stepped-tower"}];function rw(){const s=[],t=["stepped-tower","l-wing","twin-crown","slab"],e=[144,182,220];for(let n=0;n<e.length;n++){const i=e[n];for(let o=-235;o<=325;o+=44){const r=o+n%2*20,a=Math.abs(o*13+n*29),c=46+a%7*5.2,l=21+a%4*2.6,h=10.5+(a>>2)%3*1.4;s.push({x:r,z:i+o%3*3.5,w:l,h:c,d:h,style:a%9===0?"glass-office":"warm-residential",variant:t[(a+n)%t.length],rotY:(a%3-1)*.05})}}return s}const Zl=[...sw,...ow,...rw()];function ql(){return Zl}const Jd=[{asset:"city/commercial/building-a.glb",x:-176,z:-76,scale:8.5,rotY:.02,plinthW:18,plinthD:18,tint:"#f4f7fa"},{asset:"city/commercial/building-c.glb",x:-72,z:-74,scale:8.5,rotY:-.05,plinthW:18,plinthD:18,tint:"#e8b8a2"},{asset:"city/commercial/building-d.glb",x:18,z:-72,scale:8.5,rotY:.04,plinthW:18,plinthD:18,tint:"#dce5ec"},{asset:"city/commercial/building-e.glb",x:184,z:-102,scale:9.2,rotY:-.32,plinthW:20,plinthD:20,tint:"#f5f7fa"},{asset:"city/commercial/building-g.glb",x:214,z:-120,scale:9,rotY:-.45,plinthW:20,plinthD:20,tint:"#f7f4ec"},{asset:"city/commercial/building-skyscraper-a.glb",x:238,z:-158,scale:11.5,rotY:-.25,plinthW:22,plinthD:22,tint:"#dde6ef"},{asset:"city/commercial/building-skyscraper-b.glb",x:274,z:-162,scale:11.5,rotY:.12,plinthW:22,plinthD:22,tint:"#eef3ee"},{asset:"city/commercial/building-skyscraper-e.glb",x:-274,z:-108,scale:10.5,rotY:.08,plinthW:20,plinthD:20,tint:"#dce5ec"},{asset:"city/suburban/building-type-a.glb",x:-282,z:146,scale:6.4,rotY:0,plinthW:17,plinthD:17,tint:"#faf7f0"},{asset:"city/suburban/building-type-b.glb",x:356,z:146,scale:6.4,rotY:-.15,plinthW:17,plinthD:17,tint:"#e8b8a2"},{asset:"city/suburban/building-type-f.glb",x:382,z:150,scale:6.6,rotY:.08,plinthW:17,plinthD:17,tint:"#f4f7fa"},{asset:"city/suburban/building-type-h.glb",x:368,z:182,scale:6.8,rotY:0,plinthW:18,plinthD:18,tint:"#dce5ec"}];let cc=null;function aw(){if(cc)return cc;const s=[];for(const t of Zl)s.push({kind:"box",x:t.x,z:t.z,hw:(t.w+3.8)*.5+.85,hd:(t.d+3.4)*.5+.85,rotY:t.rotY});for(const t of Jo){const e=Ii(t.x).nShore-16;s.push({kind:"box",x:t.x,z:e,hw:t.w*.5+1,hd:t.d*.5+1,rotY:t.yaw})}for(const t of Qo)s.push({kind:"box",x:pi.x+t.lx,z:pi.z+t.lz,hw:t.w*.5+1,hd:t.d*.5+1,rotY:t.yaw});s.push({kind:"circle",x:52,z:-72,r:14.2});for(const t of Jd)s.push({kind:"box",x:t.x,z:t.z,hw:t.plinthW*.44+.6,hd:t.plinthD*.44+.6,rotY:t.rotY});return s.push({kind:"circle",x:ii.x-26*1.28,z:ii.z+12*1.28,r:22.5}),s.push({kind:"box",x:ii.x+20*1.28,z:ii.z-6*1.28,hw:28,hd:22}),s.push({kind:"circle",x:zs.x,z:zs.z,r:3.8}),cc=s,s}function ml(s,t){if(s>=-450&&s<=470&&Math.abs(t+148)<=10.5||s>=-390&&s<=460&&t>=93&&t<=127)return!0;for(const e of dn)if(Math.abs(s-e)<=8.5&&t>=-152&&t<=108)return!0;if(Math.abs(s+36)<=78&&Math.abs(t+196)<=52||Math.hypot(s-78,t-74)<=17.5||Math.hypot(s-71,t-61.5)<=6.5||Math.hypot(s-52,t+72)<=16.5)return!0;for(const e of Jo){const n=kn(e.x)-16;if(Math.abs(s-e.x)<=e.w*.6+3&&Math.abs(t-n)<=e.d*.65+3)return!0}for(const e of Qo){const n=pi.x+e.lx,i=pi.z+e.lz;if(Math.abs(s-n)<=e.w*.65+3&&Math.abs(t-i)<=e.d*.7+3)return!0}for(const e of Zl)if(Math.abs(s-e.x)<=e.w*.6+2.5&&Math.abs(t-e.z)<=e.d*.6+2.5)return!0;return!1}const cw=[[new E(-225,.08,-26),new E(-125,.08,-30),new E(-24,.08,-24),new E(-115,.08,-21),new E(-200,.08,-22)],[new E(-220,.08,28),new E(-130,.08,24),new E(-26,.08,27),new E(-110,.08,33),new E(-195,.08,33)],[new E(236,.08,12),new E(315,.08,24),new E(398,.08,-8),new E(375,.08,-96),new E(260,.08,-114),new E(238,.08,-32)]],lw=[new E(-112,.08,-2),new E(-70,.08,0),new E(-18,.08,-2),new E(32,.08,4),new E(56,.08,22),new E(78,.08,30),new E(106,.08,24),new E(156,.08,10),new E(204,.08,0),new E(206,.08,-14),new E(145,.08,-12),new E(32,.08,-6),new E(-70,.08,-4),new E(-112,.08,-11)],hw=[new E(-42,.22,8),new E(-28,.22,-2),new E(-12,.22,7),new E(4,.22,-4),new E(20,.22,6),new E(34,.22,-5),new E(45,.22,2)],Nr=[{pos:new E(-26,.2,1),r:5.5,height:12,color:"#3bc4ff"},{pos:new E(-6,.2,2),r:6.8,height:15.5,color:"#38beff"},{pos:new E(16,.2,2),r:5.6,height:13,color:"#ee4c90"},{pos:new E(35,.2,-1),r:4.5,height:10.5,color:"#42ccff"}],uw=[new E(114,.5,38),new E(136,.5,34),new E(158,.5,36),new E(182,.5,32),new E(168,.5,36),new E(144,.5,35)],Fr=[{key:"panorama",label:"西向东全景",mobileLabel:"西向东",pos:new E(-318,86,12),target:new E(32,10,-20)},{key:"east_to_west",label:"东向西全景",mobileLabel:"东向西",pos:new E(372,88,18),target:new E(24,10,-26)},{key:"admin",label:"市政服务中心",mobileLabel:"市政厅",pos:new E(-114,50,-76),target:new E(-34,25,-194)},{key:"fountain",label:"音乐喷泉与码头",mobileLabel:"喷泉码头",pos:new E(38,30,88),target:new E(134,5,26)},{key:"raft",label:"游龙竹筏跟拍",mobileLabel:"游龙",pos:new E(78,16,32),target:new E(114,2,10)}];class dw{ctx=null;masterGain=null;spatialGain=null;noteTimer=null;enabled=!1;step=0;noiseSource=null;waterGain=null;fountainGain=null;bioCooldown=1.6;cicadaPhase=0;scaleHz=[293.66,329.63,392,440,523.25,587.33,659.25];melodyPattern=[0,2,4,3,5,4,2,1,0,2,3,4,6,5,4,2];isEnabled(){return this.enabled}toggle(){return this.enabled?this.stop():this.start(),this.enabled}ensureAudioContext(){const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx||(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.spatialGain=this.ctx.createGain(),this.spatialGain.gain.value=1e-4,this.spatialGain.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx):null}start(){if(this.enabled)return;const t=this.ensureAudioContext();if(!t||!this.masterGain)return;this.enabled=!0;const e=t.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),e),this.masterGain.gain.linearRampToValueAtTime(.08,e+.65),this.spatialGain&&(this.spatialGain.gain.cancelScheduledValues(e),this.spatialGain.gain.setValueAtTime(Math.max(1e-4,this.spatialGain.gain.value),e),this.spatialGain.gain.linearRampToValueAtTime(.24,e+.65)),this.scheduleNextNote(),this.startSpatialLoops(),this.noteTimer=window.setInterval(()=>{this.enabled&&this.scheduleNextNote()},1750)}startSpatialLoops(){if(!this.ctx||!this.spatialGain||this.noiseSource)return;const t=this.ctx,e=t.sampleRate,n=e*2,i=t.createBuffer(1,n,e),o=i.getChannelData(0);let r=0;for(let h=0;h<n;h++){const u=Math.random()*2-1;r=(r+.04*u)/1.04,o[h]=r*2.8}const a=t.createBufferSource();a.buffer=i,a.loop=!0;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=440,this.waterGain=t.createGain(),this.waterGain.gain.value=0;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=950,l.Q.value=.8,this.fountainGain=t.createGain(),this.fountainGain.gain.value=0,a.connect(c).connect(this.waterGain).connect(this.spatialGain),a.connect(l).connect(this.fountainGain).connect(this.spatialGain),a.start(),this.noiseSource=a}stopSpatialLoops(){if(this.noiseSource){try{this.noiseSource.stop(),this.noiseSource.disconnect()}catch{}this.noiseSource=null}this.waterGain=null,this.fountainGain=null}updateSpatial(t,e,n,i=0){if(!this.enabled||!this.ctx||!this.spatialGain)return;const o=this.ctx.currentTime,r=et.clamp(1-(t.y-6)/76,.14,1);if(this.waterGain){const a=fe(t.x,t.z),c=a<=0?1:et.clamp(1-a/46,.08,1),l=.72+.28*Math.sin(i*1.35),h=c*r*l*.42;this.waterGain.gain.setTargetAtTime(h,o,.12)}if(this.fountainGain){const a=Math.hypot(t.x-fl.x,t.z-fl.z),c=et.clamp(1-a/95,0,1);this.fountainGain.gain.setTargetAtTime(c*r*.48,o,.12)}this.bioCooldown-=.016,this.bioCooldown<=0&&n<.4&&(e<.45?(this.bioCooldown=2.4+Math.random()*2.4,this.triggerBirdChirp(r)):(this.bioCooldown=2.1+Math.random()*1.9,this.cicadaPhase++,this.cicadaPhase%2===0?this.triggerSummerCicada(r):this.triggerCricketPulse(r)))}triggerBirdChirp(t){if(!this.ctx||!this.spatialGain)return;const e=this.ctx.currentTime,n=2450+Math.random()*1250;[0,.11].forEach((i,o)=>{if(!this.ctx||!this.spatialGain)return;const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n+o*320,e+i),r.frequency.exponentialRampToValueAtTime(n+580,e+i+.07),a.gain.setValueAtTime(1e-4,e+i),a.gain.linearRampToValueAtTime(.16*t,e+i+.015),a.gain.exponentialRampToValueAtTime(1e-4,e+i+.09),r.connect(a).connect(this.spatialGain),r.start(e+i),r.stop(e+i+.1)})}triggerCricketPulse(t){if(!this.ctx||!this.spatialGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(4250,e),i.gain.setValueAtTime(1e-4,e);for(let o=0;o<4;o++){const r=e+o*.065;i.gain.linearRampToValueAtTime(.095*t,r+.015),i.gain.linearRampToValueAtTime(.004,r+.05)}i.gain.exponentialRampToValueAtTime(1e-4,e+.3),n.connect(i).connect(this.spatialGain),n.start(e),n.stop(e+.32)}triggerSummerCicada(t){if(!this.ctx||!this.spatialGain)return;const e=this.ctx.currentTime;[0,.24].forEach((n,i)=>{if(!this.ctx||!this.spatialGain)return;const o=this.ctx.createOscillator(),r=this.ctx.createOscillator(),a=this.ctx.createGain(),c=this.ctx.createGain();o.type="sawtooth",o.frequency.setValueAtTime(i===0?5200:4950,e+n),r.type="sine",r.frequency.setValueAtTime(28,e+n),a.gain.setValueAtTime(320,e+n),r.connect(a).connect(o.frequency);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(4800,e+n),l.Q.setValueAtTime(2.5,e+n),c.gain.setValueAtTime(1e-4,e+n),c.gain.linearRampToValueAtTime(.075*t,e+n+.03),c.gain.exponentialRampToValueAtTime(1e-4,e+n+.19),o.connect(l).connect(c).connect(this.spatialGain),o.start(e+n),r.start(e+n),o.stop(e+n+.21),r.stop(e+n+.21)})}playCicadaCue(t=.7){const e=this.ensureAudioContext();if(!e)return;const n=e.currentTime,i=et.clamp(t,.25,1)*.042;[0,.16].forEach((o,r)=>{const a=e.createOscillator(),c=e.createBiquadFilter(),l=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(r===0?5350:5020,n+o),c.type="bandpass",c.frequency.setValueAtTime(4900,n+o),c.Q.setValueAtTime(2.4,n+o),l.gain.setValueAtTime(1e-4,n+o),l.gain.linearRampToValueAtTime(i,n+o+.02),l.gain.exponentialRampToValueAtTime(1e-4,n+o+.14),a.connect(c).connect(l).connect(e.destination),a.start(n+o),a.stop(n+o+.15)})}scheduleNextNote(){if(!this.ctx||!this.masterGain||!this.enabled)return;const t=this.ctx.currentTime,e=this.melodyPattern[this.step%this.melodyPattern.length],n=this.scaleHz[e];this.step++;const i=this.ctx.createOscillator(),o=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(n,t),o.type="triangle",o.frequency.setValueAtTime(n*.5,t);const a=this.ctx.createGain();a.gain.value=.22,r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.32,t+.08),r.gain.exponentialRampToValueAtTime(1e-4,t+2.6),i.connect(r),o.connect(a),a.connect(r),r.connect(this.masterGain),i.start(t),o.start(t),i.stop(t+2.7),o.stop(t+2.7)}stop(){if(this.enabled=!1,this.noteTimer!==null&&(clearInterval(this.noteTimer),this.noteTimer=null),this.stopSpatialLoops(),this.ctx&&this.masterGain){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(this.masterGain.gain.value,t),this.masterGain.gain.linearRampToValueAtTime(1e-4,t+.35)}if(this.ctx&&this.spatialGain){const t=this.ctx.currentTime;this.spatialGain.gain.cancelScheduledValues(t),this.spatialGain.gain.setValueAtTime(this.spatialGain.gain.value,t),this.spatialGain.gain.linearRampToValueAtTime(1e-4,t+.35)}}playFireworkLaunch(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(340,e),n.frequency.exponentialRampToValueAtTime(860,e+.42),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.04,e+.06),i.gain.exponentialRampToValueAtTime(1e-4,e+.46),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.48)}playFireworkBurst(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(145,e),n.frequency.exponentialRampToValueAtTime(42,e+.34),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.38),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.4)}playSplash(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(240,e),n.frequency.exponentialRampToValueAtTime(110,e+.16),i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.18),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.2)}playRowStroke(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(175,e),n.frequency.exponentialRampToValueAtTime(95,e+.14),i.gain.setValueAtTime(.028,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.16),n.connect(i).connect(t.destination),n.start(e),n.stop(e+.18)}playBiteAlert(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime;[659.25,880].forEach((n,i)=>{const o=t.createOscillator(),r=t.createGain();o.type="sine",o.frequency.setValueAtTime(n,e+i*.08),r.gain.setValueAtTime(.06,e+i*.08),r.gain.exponentialRampToValueAtTime(1e-4,e+i*.08+.22),o.connect(r).connect(t.destination),o.start(e+i*.08),o.stop(e+i*.08+.24)})}playCatchChime(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime;[392,440,523.25,659.25].forEach((n,i)=>{const o=t.createOscillator(),r=t.createGain();o.type="triangle",o.frequency.setValueAtTime(n,e+i*.075),r.gain.setValueAtTime(.07,e+i*.075),r.gain.exponentialRampToValueAtTime(1e-4,e+i*.075+.38),o.connect(r).connect(t.destination),o.start(e+i*.075),o.stop(e+i*.075+.4)})}playBikeBell(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime;[0,.14].forEach(n=>{[2480,3720].forEach((i,o)=>{const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(i,e+n),a.gain.setValueAtTime(o===0?.075:.035,e+n),a.gain.exponentialRampToValueAtTime(1e-4,e+n+.34),r.connect(a).connect(t.destination),r.start(e+n),r.stop(e+n+.36)})})}playDroneChime(t=!0){const e=this.ensureAudioContext();if(!e)return;const n=e.currentTime;(t?[523.25,659.25,783.99]:[783.99,659.25,523.25]).forEach((o,r)=>{const a=e.createOscillator(),c=e.createGain();a.type="sine",a.frequency.setValueAtTime(o,n+r*.065),c.gain.setValueAtTime(.05,n+r*.065),c.gain.exponentialRampToValueAtTime(1e-4,n+r*.065+.24),a.connect(c).connect(e.destination),a.start(n+r*.065),a.stop(n+r*.065+.26)})}playLanternChime(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime;[392,440,523.25,587.33,659.25].forEach((n,i)=>{const o=t.createOscillator(),r=t.createGain();o.type="sine",o.frequency.setValueAtTime(n,e+i*.06),r.gain.setValueAtTime(1e-4,e+i*.06),r.gain.linearRampToValueAtTime(.06,e+i*.06+.02),r.gain.exponentialRampToValueAtTime(1e-4,e+i*.06+.65),o.connect(r).connect(t.destination),o.start(e+i*.06),o.stop(e+i*.06+.68)})}playFeedSplash(){const t=this.ensureAudioContext();if(!t)return;const e=t.currentTime;[0,.11,.22].forEach((n,i)=>{const o=t.createOscillator(),r=t.createGain();o.type="sine",o.frequency.setValueAtTime(420+i*70,e+n),o.frequency.exponentialRampToValueAtTime(160,e+n+.12),r.gain.setValueAtTime(.055,e+n),r.gain.exponentialRampToValueAtTime(1e-4,e+n+.14),o.connect(r).connect(t.destination),o.start(e+n),o.stop(e+n+.15)})}dispose(){this.stop(),this.ctx&&(this.ctx.close(),this.ctx=null)}}const un={uTime:{value:0},uSunDir:{value:new E(-.7,.35,.6).normalize()},uRimColor:{value:new K("#ffe6a8")},uRimStrength:{value:.45},uNight:{value:0},uSnow:{value:0},uLandTint:{value:new K("#ffffff")},uLandTintMix:{value:0},uCloudShadowStrength:{value:1}},fw=new K("#ffe6a8"),pw=new K("#ffa860"),mw=new K("#7aa8f0");function gw(s,t,e,n=0){un.uTime.value=t,un.uSunDir.value.copy(s.sunDirection),un.uNight.value=s.nightFactor,un.uRimColor.value.copy(fw).lerp(pw,s.sunsetFactor*.9).lerp(mw,s.nightFactor);const i=et.lerp(.42,.58,s.sunsetFactor);un.uRimStrength.value=et.lerp(i,.28,s.nightFactor),un.uCloudShadowStrength.value=(1-s.nightFactor)*(1-s.sunsetFactor*.45)*(1-n*.85),e&&(un.uSnow.value=e.snowAmount,un.uLandTint.value.copy(e.landTint),un.uLandTintMix.value=e.landTintMix)}const vw=`
float zHash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float zNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(zHash21(i), zHash21(i + vec2(1.0, 0.0)), f.x),
    mix(zHash21(i + vec2(0.0, 1.0)), zHash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float zFbm2(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    v += amp * zNoise2(p);
    p *= 2.04;
    amp *= 0.5;
  }
  return v;
}
`;function dt(s={}){const t=new Sn({color:s.color??"#ffffff",map:s.map??null,vertexColors:s.vertexColors??!1,emissive:s.emissive??"#000000",emissiveMap:s.emissiveMap??null,emissiveIntensity:s.emissiveIntensity??1,aoMap:s.aoMap??null,aoMapIntensity:s.aoMapIntensity??.85,bumpMap:s.bumpMap??null,bumpScale:s.bumpScale??.035,roughness:s.roughness??.82,metalness:s.metalness??.02,envMapIntensity:s.envMapIntensity??.62,side:s.side??fi,transparent:s.transparent??!1,opacity:s.opacity??1,alphaTest:s.alphaTest??0,fog:s.fog??!0}),e=s.rim??.72,n=s.roofMask??!0,i=s.snow??!0,o=s.seasonLand??!1,r=s.wind??"none",a=s.warmCool??!0,c=s.foliageSSS??!1,l=s.meadow??!1,h=s.cloudShadow??!1,u=`pbr-diorama-${e.toFixed(2)}-${n?1:0}-${i?1:0}-${o?1:0}-${r}-${a?1:0}-${c?1:0}-${l?1:0}-${h?1:0}`;return t.customProgramCacheKey=()=>u,t.onBeforeCompile=d=>{d.uniforms.uZTime=un.uTime,d.uniforms.uZSunDir=un.uSunDir,d.uniforms.uZRimColor=un.uRimColor,d.uniforms.uZRimStrength=un.uRimStrength,d.uniforms.uZNight=un.uNight,d.uniforms.uZSnow=un.uSnow,d.uniforms.uZLandTint=un.uLandTint,d.uniforms.uZLandTintMix=un.uLandTintMix,d.uniforms.uZCloudShadow=un.uCloudShadowStrength;const f=r!=="none"?"uniform float uZTime;":"",g=r==="tree"?`
          #ifdef USE_INSTANCING
            vec4 zInstO = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          #else
            vec4 zInstO = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          #endif
          float zSwayH = smoothstep(1.5, 5.2, position.y);
          float zPhase = zInstO.x * 0.14 + zInstO.z * 0.19 + position.y * 0.35;
          transformed.x += sin(uZTime * 1.65 + zPhase) * 0.16 * zSwayH;
          transformed.z += cos(uZTime * 1.32 + zPhase * 0.85) * 0.12 * zSwayH;
        `:r==="bush"?`
            #ifdef USE_INSTANCING
              vec4 zInstO = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #else
              vec4 zInstO = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #endif
            float zSwayH = smoothstep(0.18, 1.25, position.y);
            float zPhase = zInstO.x * 0.22 + zInstO.z * 0.24;
            transformed.x += sin(uZTime * 1.9 + zPhase) * 0.08 * zSwayH;
            transformed.z += cos(uZTime * 1.55 + zPhase) * 0.05 * zSwayH;
          `:"";d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
        ${f}
        varying vec3 vZWorldNormal;
        varying vec3 vZWorldPos;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 zObjN = objectNormal;
        #ifdef USE_INSTANCING
          zObjN = mat3(instanceMatrix) * zObjN;
        #endif
        vZWorldNormal = normalize(mat3(modelMatrix) * zObjN);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${g}`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 zWPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          zWPos = instanceMatrix * zWPos;
        #endif
        zWPos = modelMatrix * zWPos;
        vZWorldPos = zWPos.xyz;`);const v=n?"totalEmissiveRadiance *= smoothstep(0.62, 0.25, abs(vZWorldNormal.y));":"",m=l?`
        float zGrassGreenMask = step(0.65, vZWorldPos.y)
          * (1.0 - smoothstep(660.0, 920.0, length(vZWorldPos.xz - vec2(60.0, -10.0))))
          * smoothstep(0.01, 0.08, diffuseColor.g - diffuseColor.b);
        if (zGrassGreenMask > 0.01) {
          float zN1 = zFbm2(vZWorldPos.xz * 0.016 + vec2(3.1, -5.7));
          float zN2 = zFbm2(vZWorldPos.xz * 0.058 - vec2(11.3, 7.9));
          vec3 zColBright = vec3(0.659, 0.871, 0.259); // #a8de42 嫩黄绿
          vec3 zColFresh  = vec3(0.369, 0.761, 0.251); // #5ec240 鲜草绿
          vec3 zColDeep   = vec3(0.204, 0.588, 0.235); // #34963c 翠绿
          vec3 zMeadowCol = mix(zColDeep, zColFresh, smoothstep(0.28, 0.62, zN1));
          zMeadowCol = mix(zMeadowCol, zColBright, smoothstep(0.50, 0.82, zN1 * 0.65 + zN2 * 0.35));
          // 风浪扫过草野的明亮高光带
          float zWavePhase = dot(vZWorldPos.xz, normalize(vec2(0.85, 0.52))) * 0.055 - uZTime * 1.35;
          float zWaveBand = smoothstep(0.25, 0.92, sin(zWavePhase) * 0.5 + 0.5);
          zMeadowCol += vec3(0.10, 0.14, 0.02) * zWaveBand * (1.0 - uZNight * 0.85);
          diffuseColor.rgb = mix(diffuseColor.rgb, zMeadowCol, zGrassGreenMask * 0.92);
        }
      `:"",p=o?`
        float zLandMask = smoothstep(0.18, 1.05, vZWorldPos.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uZLandTint, zLandMask * uZLandTintMix);
      `:"",w=i?o?`
          float zSnowMask = smoothstep(0.42, 0.78, vZWorldNormal.y) * smoothstep(0.22, 1.05, vZWorldPos.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.96, 1.0), zSnowMask * uZSnow * 0.90);
        `:`
          float zSnowMask = smoothstep(0.48, 0.82, vZWorldNormal.y) * smoothstep(0.2, 0.9, vZWorldPos.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.96, 1.0), zSnowMask * uZSnow * 0.84);
        `:"",x=a?`
        vec3 zWN = normalize(vZWorldNormal);
        vec3 zWL = normalize(uZSunDir);
        float zSunLit = smoothstep(-0.14, 0.52, dot(zWN, zWL));
        vec3 zCoolShadow = mix(vec3(0.84, 0.89, 1.08), vec3(0.88, 0.92, 1.04), uZNight);
        vec3 zWarmLit = mix(vec3(1.04, 1.00, 0.94), vec3(0.97, 1.00, 1.05), uZNight);
        reflectedLight.indirectDiffuse *= mix(zCoolShadow, zWarmLit, zSunLit);
        reflectedLight.directDiffuse *= mix(vec3(0.90, 0.93, 1.06), zWarmLit, zSunLit);
      `:"",y=h?`
        float zCF = zFbm2(vZWorldPos.xz * 0.0052 - vec2(uZTime * 0.022, uZTime * 0.009));
        float zCloudMask = smoothstep(0.50, 0.70, zCF) * uZCloudShadow;
        reflectedLight.directDiffuse *= mix(vec3(1.0), vec3(0.58, 0.70, 0.92), zCloudMask * 0.56);
        reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(0.82, 0.89, 1.02), zCloudMask * 0.28);
      `:"",_=c?`
        vec3 zVsss = normalize(cameraPosition - vZWorldPos);
        vec3 zLsss = normalize(uZSunDir);
        float zBack = pow(clamp(dot(-zVsss, zLsss), 0.0, 1.0), 3.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.94, 0.52) * (zBack * 0.44 * (1.0 - uZNight));
      `:"",b=c?`#include <normal_fragment_begin>
        normal = normalize(vNormal);`:"#include <normal_fragment_begin>",M=e>.001?`
          vec3 zN = normalize(vZWorldNormal);
          vec3 zV = normalize(cameraPosition - vZWorldPos);
          vec3 zL = normalize(uZSunDir);
          float zRim = pow(1.0 - clamp(dot(zN, zV), 0.0, 1.0), 3.0);
          float zSunFace = smoothstep(-0.2, 0.7, dot(zN, zL));
          float zVis = mix(zSunFace, 0.55, uZNight);
          reflectedLight.directDiffuse += diffuseColor.rgb * uZRimColor * (zRim * zVis * uZRimStrength * ${e.toFixed(3)});
        `:"",C=l||h;d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uZTime;
        uniform vec3 uZSunDir;
        uniform vec3 uZRimColor;
        uniform float uZRimStrength;
        uniform float uZNight;
        uniform float uZSnow;
        uniform vec3 uZLandTint;
        uniform float uZLandTintMix;
        uniform float uZCloudShadow;
        varying vec3 vZWorldNormal;
        varying vec3 vZWorldPos;
        ${C?vw:""}`).replace("#include <normal_fragment_begin>",b).replace("#include <color_fragment>",`#include <color_fragment>
        ${m}
        ${p}
        ${w}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${v}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        ${x}
        ${y}
        ${_}
        ${M}`)},t.needsUpdate=!0,t}let Ur=null;function Qd(s=1){if(!Ur){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#f8f8f6",i.fillRect(0,0,512,512);for(let r=0;r<64;r++){const a=r*137%512,c=r*223%512,l=64+r%4*24,u=r%2===0?"rgba(255, 255, 250, 0.08)":"rgba(218, 224, 214, 0.08)";for(const d of[-512,0,512])for(const f of[-512,0,512]){if(a+d+l<0||a+d-l>512||c+f+l<0||c+f-l>512)continue;const g=i.createRadialGradient(a+d,c+f,8,a+d,c+f,l);g.addColorStop(0,u),g.addColorStop(1,"rgba(248, 248, 246, 0)"),i.fillStyle=g,i.beginPath(),i.arc(a+d,c+f,l,0,Math.PI*2),i.fill()}}const o=new nn(n);o.colorSpace=Te,o.wrapS=Ze,o.wrapT=Ze,o.needsUpdate=!0,Ur=o}if(s===1)return Ur;const t=Ur.clone();return t.repeat.set(s,s),t.needsUpdate=!0,t}let zr=null;function gl(s=1){if(!zr){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d"),o=i.createImageData(256,256),r=o.data;for(let c=0;c<256;c++)for(let l=0;l<256;l++){const h=Math.sin(l*.245+Math.cos(c*.196)*2.1),u=Math.cos(c*.343-Math.sin(l*.294)*1.7),d=Math.sin(l*12.9898+c*78.233)*43758.5453,f=d-Math.floor(d)-.5,g=Math.max(0,Math.min(255,Math.round(128+h*18+u*16+f*28))),v=(c*256+l)*4;r[v]=g,r[v+1]=g,r[v+2]=g,r[v+3]=255}i.putImageData(o,0,0);const a=new nn(n);a.colorSpace=hi,a.wrapS=Ze,a.wrapT=Ze,a.anisotropy=4,a.needsUpdate=!0,zr=a}if(s===1)return zr;const t=zr.clone();return t.repeat.set(s,s),t.needsUpdate=!0,t}function Br(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function yw(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),c=Br(e,n),l=Br(e+1,n),h=Br(e,n+1),u=Br(e+1,n+1);return c+(l-c)*r+(h-c)*a+(c-l-h+u)*r*a}function ta(s,t){let e=0,n=.5,i=1;for(let o=0;o<4;o++)e+=n*yw(s*i,t*i),i*=2.03,n*=.5;return e}function ue(s,t){const e=fe(s,t);let i=et.lerp(-3,oi,ui(-7,2.5,e));if(e>6&&!ml(s,t)){const r=(ta(s*.015,t*.015)-.35)*1.15;i+=Math.max(0,r)*ui(6,14,e)}const o=Math.hypot(s-60,t+10);if(o>680){const r=ui(680,1150,o),a=ta(s*.004,t*.004),c=ta(s*.009+17.3,t*.009-9.1);i+=r*(48+112*(a*.72+c*.28))}return i}const Nu=Math.cos(Ma),Fu=Math.sin(Ma);function Po(s,t){const e=s-Fn.x,n=t-Fn.z,i=e*Nu-n*Fu,o=e*Fu+n*Nu;return Math.abs(i)<=2.4&&o>=-2.5&&o<=11.8||Math.abs(i)<=13.4&&o>=-6.6&&o<=-1.8?Fn.y+.24:s>=240&&s<=255&&t>=-38.5&&t<=-33.5?.96:null}function ha(s,t){for(const e of dn)if(Math.abs(s-e)<=5.6){const{zMin:n,zMax:i}=Ii(e);if(t>=n&&t<=i)return Wi(e,t)}return null}function os(s,t,e={}){if(e.allowBridge??!0){const o=ha(s,t);if(o!==null&&(e.currentY===void 0||Math.abs(o-e.currentY)<=2.4))return o}const i=Po(s,t);return i!==null?i:ue(s,t)}function tf(s=1,t=28){const i=document.createElement("canvas");i.width=512,i.height=512;const o=i.getContext("2d");o.fillStyle="#4a5562",o.fillRect(0,0,512,512);for(let a=0;a<16;a++){const c=a*53%512;o.fillStyle=a%2===0?"rgba(255,255,255,0.025)":"rgba(20,28,38,0.03)",o.fillRect(0,c,512,26)}o.fillStyle="#dde2e8",o.fillRect(22,0,8,512),o.fillRect(482,0,8,512),o.fillStyle="#f0bf3e",o.fillRect(512/2-9,0,6,512),o.fillRect(512/2+3,0,6,512),o.fillStyle="rgba(225, 230, 236, 0.9)";for(let a=18;a<512;a+=96)o.fillRect(512*.25-3,a,6,48),o.fillRect(512*.75-3,a,6,48);const r=new nn(i);return r.colorSpace=Te,r.wrapS=Ze,r.wrapT=Ze,r.repeat.set(s,t),r.anisotropy=8,r.needsUpdate=!0,r}function ef(s=12){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.fillStyle="#e2d6bd",n.fillRect(0,0,512,512);const i=6,o=512/i;for(let a=0;a<i;a++)for(let c=0;c<i;c++){const l=(c*17+a*31)%10-5;n.fillStyle=`rgb(${224+l}, ${212+l}, ${186+l})`,n.fillRect(c*o+2,a*o+2,o-4,o-4)}n.strokeStyle="rgba(155, 140, 114, 0.32)",n.lineWidth=2.5;for(let a=0;a<=i;a++)n.beginPath(),n.moveTo(a*o,0),n.lineTo(a*o,512),n.stroke(),n.beginPath(),n.moveTo(0,a*o),n.lineTo(512,a*o),n.stroke();const r=new nn(e);return r.colorSpace=Te,r.wrapS=Ze,r.wrapT=Ze,r.repeat.set(s,s),r.anisotropy=8,r.needsUpdate=!0,r}function xw(){const s=new Pt,t=2600,e=260,n=new Ve(t,t,e,e);n.rotateX(-Math.PI/2),n.translate(60,0,-10);const i=n.attributes.position,o=new Float32Array(i.count*3),r=new K("#7cc648"),a=new K("#4f9a3c"),c=new K("#e3d7a8"),l=new K("#3a8f8a"),h=new K("#2a6f86"),u=new K("#6b96a4"),d=new K;for(let B=0;B<i.count;B++){const z=i.getX(B),U=i.getZ(B),W=ue(z,U);i.setY(B,W);const H=fe(z,U),at=ta(z*.012+3.1,U*.012-5.7);if(H<0){const vt=ui(-2,-14,H);d.copy(l).lerp(h,vt)}else if(H<4.5){const vt=ui(.4,4.5,H);d.copy(c).lerp(r,vt)}else{d.copy(a).lerp(r,ui(.28,.72,at));const vt=Math.hypot(z-60,U+10);vt>620&&d.lerp(u,ui(620,980,vt)*.88)}o[B*3]=d.r,o[B*3+1]=d.g,o[B*3+2]=d.b}n.setAttribute("color",new de(o,3)),n.computeVertexNormals();const f=dt({vertexColors:!0,map:Qd(40),rim:.15,roofMask:!1,snow:!0,seasonLand:!0,meadow:!0,cloudShadow:!0}),g=new V(n,f);g.layers.set(1),g.receiveShadow=!0,s.add(g);const v=tf(1,28),m=dt({color:"#ffffff",map:v,roughness:.78,metalness:.02,rim:.06,roofMask:!1});m.polygonOffset=!0,m.polygonOffsetFactor=-2,m.polygonOffsetUnits=-2;const p=ef(12),w=dt({color:"#ffffff",map:p,bumpMap:gl(10),bumpScale:.03,roughness:.86,metalness:.02,rim:.12,roofMask:!1});w.polygonOffset=!0,w.polygonOffsetFactor=-1,w.polygonOffsetUnits=-1;const x=bn,y=new V(new Ve(16,920),m);y.rotation.x=-Math.PI/2,y.rotation.z=Math.PI/2,y.position.set(10,x,-148),y.receiveShadow=!0,s.add(y);const _=new V(new Ve(10.6,840),m);_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI/2,_.position.set(35,x,102),_.receiveShadow=!0;const b=new V(new Ve(10.6,840),m);b.rotation.x=-Math.PI/2,b.rotation.z=Math.PI/2,b.position.set(35,x,118),b.receiveShadow=!0;const M=dt({color:"#58a842",rim:.25,roofMask:!1}),C=new V(new he(840,.26,3),M);C.position.set(35,oi+.13,110),C.receiveShadow=!0,s.add(_,b,C);for(const B of dn){const{zMin:z,zMax:U}=Ii(B);if(102>U){const W=102-U+.8,H=new V(new Ve(10.6,W),m);H.rotation.x=-Math.PI/2,H.position.set(B,x+.004,U-.4+W*.5),H.receiveShadow=!0,s.add(H)}if(z>-148){const W=z- -148+.8,H=new V(new Ve(10.6,W),m);H.rotation.x=-Math.PI/2,H.position.set(B,x+.004,-148+W*.5-.4),H.receiveShadow=!0,s.add(H)}}const A=new V(new he(146,.28,96),w);A.position.set(-36,oi+.14,-196),A.receiveShadow=!0,s.add(A);const S=new V(new Zt(14.5,15,.24,48),w);S.position.set(Pn.x,oi+.12,Pn.z),S.receiveShadow=!0,s.add(S);const P=new K("#ffffff"),k=new K("#a4b4c6"),T=new K("#74cc54"),I=new K("#58a842"),L=new K("#d6a23e"),N=new K("#e6f1fc");return{group:s,roadMat:m,plazaMat:w,roadTex:v,setRainFactor(B){m.color.copy(P).lerp(k,B)},setSeason(B){cs(M.color,T,I,L,N,B.weights)}}}function ww(s){const t=s.segments??200,e=new Ve(s.width,s.depth,t,t);e.rotateX(-Math.PI/2);const n=iw(),i=[];for(let b=0;b<16;b++)i.push(s.pierPositions?.[b]?.clone()??new mt(9999,9999));const o=[];for(let b=0;b<6;b++)o.push(new E(0,-100,0));const r=[];for(let b=0;b<12;b++)r.push(new E(0,-100,0));const a=[];for(let b=0;b<8;b++)a.push(new be(0,0,0,0));let c=512,l=1,h=0,u=new En(c,c,{type:Yn,minFilter:Je,magFilter:Je,depthBuffer:!0});const d=new yn,f=[new Ci(new E(0,1,0),.08)],g=new ae,v=new E,m=new E,p={uTime:{value:0},uSunDir:{value:new E(-.7,.35,.6).normalize()},uSunColor:{value:new K("#fff0d2")},uSkyColor:{value:new K("#80c8f8")},uFogColor:{value:new K("#bcdff5")},uFogDensity:{value:85e-5},uNightFactor:{value:0},uSunsetFactor:{value:0},uRainFactor:{value:0},uWinterFactor:{value:0},uAutumnFactor:{value:0},uShoreMap:{value:n},uShoreBounds:{value:new be(Ir.xMin,Ir.xMax,Ir.zMin,Ir.zMax)},uPiers:{value:i},uFountainLights:{value:o},uDragonLights:{value:r},uBoatWakes:{value:a},uReflectionMap:{value:u.texture},uHasReflection:{value:0},uReflViewProj:{value:g}},w=`
    uniform float uTime;
    varying vec3 vWorldPos;

    float waveFunc(vec2 p, float t) {
      float w = 0.0;
      w += sin(p.x * 0.22 + t * 1.1) * 0.025;
      w += sin(p.y * 0.28 - t * 0.9 + p.x * 0.12) * 0.020;
      return w;
    }

    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      wp.y += waveFunc(wp.xz, uTime);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,x=`
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uSkyColor;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uNightFactor;
    uniform float uSunsetFactor;
    uniform float uRainFactor;
    uniform float uWinterFactor;
    uniform float uAutumnFactor;
    uniform sampler2D uShoreMap;
    uniform vec4 uShoreBounds;
    uniform vec2 uPiers[16];
    uniform vec3 uFountainLights[6];
    uniform vec3 uDragonLights[12];
    uniform vec4 uBoatWakes[8];
    uniform sampler2D uReflectionMap;
    uniform float uHasReflection;
    uniform mat4 uReflViewProj;

    varying vec3 vWorldPos;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 3; i++) {
        v += amp * noise(p);
        p *= 2.04;
        amp *= 0.5;
      }
      return v;
    }

    float sampleShoreDist(vec2 xz) {
      vec2 suv = vec2(
        (xz.x - uShoreBounds.x) / (uShoreBounds.y - uShoreBounds.x),
        (xz.y - uShoreBounds.z) / (uShoreBounds.w - uShoreBounds.z)
      );
      float r = texture2D(uShoreMap, clamp(suv, 0.001, 0.999)).r;
      float signedDist = (r - 0.5) * 64.0;
      return max(0.0, -signedDist);
    }

    vec3 computeWaterNormal(vec2 p, float t) {
      float eps = 0.22;
      float n0 = fbm(p * 0.22 + vec2(t * 0.14, -t * 0.10));
      float nx = fbm((p + vec2(eps, 0.0)) * 0.22 + vec2(t * 0.14, -t * 0.10));
      float nz = fbm((p + vec2(0.0, eps)) * 0.22 + vec2(t * 0.14, -t * 0.10));
      return normalize(vec3((n0 - nx) * 0.36, 1.0, (n0 - nz) * 0.36));
    }

    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 normal = computeWaterNormal(vWorldPos.xz, uTime);
      float shoreDist = sampleShoreDist(vWorldPos.xz);

      // 有机偏移让分档色块边界自然弯曲
      float bandWarp = (fbm(vWorldPos.xz * 0.06 + vec2(uTime * 0.02, -uTime * 0.015)) - 0.5) * 2.2;
      float dBand = shoreDist + bandWarp;

      vec3 colShallow = vec3(0.498, 0.878, 0.812); // #7fe0cf
      vec3 colMid     = vec3(0.184, 0.706, 0.769); // #2fb4c4
      vec3 colDeep    = vec3(0.122, 0.498, 0.722); // #1f7fb8

      // 秋季微深澄澈青、冬季冰青清透调色
      colShallow = mix(colShallow, vec3(0.44, 0.80, 0.78), uAutumnFactor * 0.45);
      colShallow = mix(colShallow, vec3(0.70, 0.92, 0.96), uWinterFactor * 0.75);
      colMid     = mix(colMid,     vec3(0.32, 0.70, 0.84), uWinterFactor * 0.65);
      colDeep    = mix(colDeep,    vec3(0.16, 0.44, 0.66), uWinterFactor * 0.55);

      float tMid = smoothstep(3.6, 4.2, dBand);
      float tDeep = smoothstep(13.5, 14.3, dBand);
      vec3 dayWater = mix(mix(colShallow, colMid, tMid), colDeep, tDeep);

      // 黄昏柔化色调 & 夜晚蓝调映射 (#163a6e -> #0c2246)
      vec3 sunsetTint = mix(vec3(0.36, 0.62, 0.68), vec3(0.18, 0.38, 0.58), tDeep);
      dayWater = mix(dayWater, sunsetTint, uSunsetFactor * 0.55);

      vec3 nightWater = mix(vec3(0.086, 0.227, 0.431), vec3(0.047, 0.133, 0.275), tDeep);
      vec3 waterBody = mix(dayWater, nightWater, uNightFactor);

      // 平面倒影（柔和水波微颤混合，最高 0.24，保持水体清透）
      float cosTheta = clamp(dot(viewDir, normal), 0.0, 1.0);
      float fresnel = 0.06 + 0.58 * pow(1.0 - cosTheta, 3.0);
      vec3 envRefl = mix(uFogColor, uSkyColor, 0.5);
      if (uHasReflection > 0.5) {
        vec4 reflClip = uReflViewProj * vec4(vWorldPos.x, 0.0, vWorldPos.z, 1.0);
        if (reflClip.w > 0.0) {
          vec2 reflUv = reflClip.xy / reflClip.w * 0.5 + 0.5 + normal.xz * 0.026;
          float edgeFade = smoothstep(0.0, 0.08, reflUv.x) * smoothstep(1.0, 0.92, reflUv.x)
                         * smoothstep(0.0, 0.08, reflUv.y) * smoothstep(1.0, 0.92, reflUv.y);
          vec3 planar = texture2D(uReflectionMap, clamp(reflUv, 0.002, 0.998)).rgb;
          envRefl = mix(envRefl, planar, edgeFade * 0.85);
        }
      }
      float reflWeight = min(0.24, fresnel * 0.34);
      vec3 color = mix(waterBody, envRefl, reflWeight);

      float camDist = length(cameraPosition - vWorldPos);

      // 浅水阳光焦散微光（岸边浅水区随波轻晃的晶莹亮纹，衬托 PBR 通透水感）
      float shallowVis = (1.0 - smoothstep(1.0, 10.5, shoreDist)) * (1.0 - smoothstep(90.0, 260.0, camDist));
      if (shallowVis > 0.01) {
        float c1 = noise(vWorldPos.xz * 1.15 + vec2(uTime * 0.28, -uTime * 0.22));
        float c2 = noise(vWorldPos.xz * 1.42 - vec2(uTime * 0.24, uTime * 0.30));
        float caustics = pow(max(0.0, 1.0 - abs(c1 - c2) * 5.2), 3.0);
        color += vec3(0.45, 0.92, 0.98) * caustics * shallowVis * 0.14 * (1.0 - uNightFactor * 0.9) * (1.0 - uRainFactor * 0.85);
      }

      // 岸边柔和泡沫 + 碎裂微澜 + 16 个桥墩柔化水环（无生硬实心正圆环）
      float nFoam = noise(vWorldPos.xz * 0.55 + vec2(uTime * 0.18, -uTime * 0.14));
      float shoreSolid = (1.0 - smoothstep(0.55, 1.0, shoreDist + (nFoam - 0.5) * 0.55)) * 0.72;
      float ringPhase = fract(shoreDist * 0.52 - uTime * 0.40);
      float ringLine = 1.0 - smoothstep(0.08, 0.20, abs(ringPhase - 0.5));
      float ringBreak = smoothstep(0.42, 0.64, noise(vWorldPos.xz * 0.48 + uTime * 0.1));
      float shoreDashed = ringLine * ringBreak * smoothstep(1.0, 1.35, shoreDist) * (1.0 - smoothstep(2.3, 2.9, shoreDist)) * 0.65;

      float pierFoam = 0.0;
      for (int i = 0; i < 16; i++) {
        float pd = length(vWorldPos.xz - uPiers[i]);
        float pWarp = (nFoam - 0.5) * 0.95;
        float pSolid = (1.0 - smoothstep(1.65, 2.45, pd + pWarp)) * 0.45;
        float pRing = (1.0 - smoothstep(0.12, 0.34, abs(pd + pWarp * 0.45 - (2.6 + fract(uTime * 0.36) * 0.6)))) * ringBreak * 0.4;
        pierFoam = max(pierFoam, max(pSolid, pRing) * 0.36);
      }

      // 太阳镜面收窄走廊：细腻零星闪烁波光（告别大面积硬白斑块）
      vec3 sunDir = normalize(uSunDir);
      vec3 halfVec = normalize(sunDir + viewDir);
      float ndh = max(dot(normal, halfVec), 0.0);
      float corridor = pow(ndh, 58.0);
      float glints = noise(vWorldPos.xz * 3.8 + vec2(uTime * 0.85, -uTime * 0.65))
                   * noise(vWorldPos.xz * 5.2 - vec2(uTime * 0.6, uTime * 0.95));
      float sparkle = smoothstep(0.42, 0.60, glints) * corridor * 0.95 * (1.0 - uNightFactor * 0.9) * (1.0 - uRainFactor * 0.92);
      color += uSunColor * sparkle;

      // 飘动白云在湖面投下的淡淡移动云影（与草地云影同频同向）
      float cloudFbm = fbm(vWorldPos.xz * 0.0052 - vec2(uTime * 0.022, uTime * 0.009));
      float cloudShadow = smoothstep(0.50, 0.70, cloudFbm) * (1.0 - uNightFactor) * (1.0 - uRainFactor * 0.85) * (1.0 - uSunsetFactor * 0.45);
      color *= mix(vec3(1.0), vec3(0.76, 0.86, 0.98), cloudShadow * 0.36);

      // 夜间：喷泉水下彩光 + 11 截游龙竹筏暖金碎光倒影
      if (uNightFactor > 0.05) {
        float waterBreakup = fbm(vWorldPos.xz * 0.7 + vec2(uTime * 0.22, -uTime * 0.34));
        float spk = mix(0.65, 1.25, smoothstep(0.28, 0.76, waterBreakup));
        for (int i = 0; i < 6; i++) {
          vec3 lp = uFountainLights[i];
          if (lp.y < -50.0) continue;
          float dist = length(vWorldPos.xz - lp.xz);
          float glow = exp(-dist * 0.15) * spk * uNightFactor;
          vec3 glowCol = (i < 3) ? vec3(1.0, 0.72, 0.28) : (i == 4 ? vec3(0.92, 0.32, 0.58) : vec3(0.26, 0.78, 1.0));
          color += glowCol * glow * 0.32;
        }
        vec2 toCam = normalize(cameraPosition.xz - vWorldPos.xz + vec2(0.0001));
        for (int j = 0; j < 12; j++) {
          vec3 dp = uDragonLights[j];
          if (dp.y < -50.0) continue;
          vec2 diff = vWorldPos.xz - dp.xz;
          float alongCam = dot(diff, toCam);
          float perpCam = length(diff - toCam * alongCam);
          float alongScale = alongCam > 0.0 ? 0.14 : 0.42;
          float localFade = exp(-perpCam * 0.60 - abs(alongCam) * alongScale);
          color += vec3(1.0, 0.68, 0.22) * localFade * spk * uNightFactor * 0.30;
        }
      }

      // 船头劈波向斜后方扩散的自然流动泡沫尾迹（双层 FBM 噪声打散 + 船尾淡拖痕，告别生硬直线白杠）
      float wakeFoam = 0.0;
      for (int k = 0; k < 8; k++) {
        vec4 bw = uBoatWakes[k];
        if (dot(bw.zw, bw.zw) < 0.1) continue;
        vec2 fwd = normalize(bw.zw);
        vec2 right = vec2(-fwd.y, fwd.x);
        vec2 rel = vWorldPos.xz - bw.xy;
        float behind = -dot(rel, fwd);
        float side = abs(dot(rel, right));
        if (behind > -0.4 && behind < 22.0 && side < 11.0) {
          float armSide = 0.35 + max(behind, 0.0) * 0.34;
          float armWidth = 0.28 + max(behind, 0.0) * 0.15;
          float distFromArm = abs(side - armSide);
          float bowFade = smoothstep(-0.4, 0.9, behind);
          float tailFade = exp(-max(behind, 0.0) * 0.115);
          float wNoise = fbm(vec2(side * 1.15 - uTime * 1.35, behind * 0.52 - uTime * 1.85));
          float armMask = exp(-(distFromArm * distFromArm) / max(0.08, armWidth * armWidth));
          float vFoam = armMask * smoothstep(0.26, 0.82, wNoise) * bowFade * tailFade * 0.52;
          float sternWash = exp(-side * 1.7) * bowFade * tailFade * smoothstep(0.32, 0.85, wNoise) * 0.22;
          wakeFoam = max(wakeFoam, min(0.46, max(vFoam, sternWash)));
        }
      }

      // 雨滴稀疏自然涟漪（仅约 22% 门控触发，冬季飘雪不触发雨圈）
      float rainRipple = 0.0;
      float activeRain = uRainFactor * (1.0 - uWinterFactor);
      if (activeRain > 0.02) {
        for (int layer = 0; layer < 2; layer++) {
          float scale = (layer == 0) ? 0.14 : 0.095;
          vec2 offset = (layer == 0) ? vec2(0.0, 0.0) : vec2(7.3, 13.9);
          vec2 rainGrid = vWorldPos.xz * scale + offset;
          vec2 cell = floor(rainGrid);
          vec2 f = fract(rainGrid) - 0.5;
          float h0 = hash21(cell);
          float tSlot = uTime * (layer == 0 ? 0.95 : 0.78) + h0 * 11.3;
          float cycleId = floor(tSlot);
          float phase = fract(tSlot);
          float dropGate = step(0.78, hash21(cell + cycleId * 17.31));
          if (dropGate > 0.5) {
            vec2 jitter = vec2(hash21(cell + cycleId * 3.7 + 13.7), hash21(cell + cycleId * 5.1 + 29.1)) - 0.5;
            float d = length(f - jitter * 0.42);
            float ringR = phase * 0.36;
            float ring = exp(-abs(d - ringR) * 30.0) * pow(1.0 - phase, 1.35);
            rainRipple += ring * activeRain * 0.55;
          }
        }
      }

      // 冬季岸边薄霜冰边效果
      float winterFrost = uWinterFactor * (1.0 - smoothstep(1.6, 3.8, shoreDist + (nFoam - 0.5) * 0.8)) * 0.38;

      float totalWhite = clamp(
        max(max(shoreSolid, shoreDashed), max(pierFoam, wakeFoam)) + rainRipple + winterFrost,
        0.0,
        0.86
      );
      vec3 foamCol = mix(vec3(0.95, 0.98, 0.99), vec3(0.58, 0.75, 0.92), uNightFactor);
      color = mix(color, foamCol, totalWhite);

      // 空气透视雾融合
      float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
      color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

      // 浅至中浅水域保持清透，可隐约透视水下游鱼
      float alpha = mix(0.62, 0.91, clamp(smoothstep(0.0, 9.5, shoreDist) * 0.72 + fresnel * 0.32, 0.0, 1.0));
      gl_FragColor = vec4(color, alpha);
    }
  `,y=new Ye({uniforms:p,vertexShader:w,fragmentShader:x,transparent:!0,depthWrite:!0}),_=new V(e,y);return _.layers.set(1),_.receiveShadow=!0,{mesh:_,material:y,setReflectionResolution(b,M=1){if(l=Math.max(1,M),b===c)return;c=b;const C=u;u=new En(b,b,{type:Yn,minFilter:Je,magFilter:Je,depthBuffer:!0}),p.uReflectionMap.value=u.texture,C.dispose()},update(b,M,C,A,S,P=0,k){if(p.uTime.value=b,p.uSunDir.value.copy(M.sunDirection),p.uSunColor.value.copy(M.sunColor),p.uSkyColor.value.copy(M.skyTintColor),p.uFogColor.value.copy(M.fogColor),p.uFogDensity.value=M.fogDensity,p.uNightFactor.value=M.nightFactor,p.uSunsetFactor.value=M.sunsetFactor,p.uRainFactor.value=P,k&&(p.uWinterFactor.value=k.weights.winter,p.uAutumnFactor.value=k.weights.autumn),C)for(let T=0;T<6;T++)T<C.length?p.uFountainLights.value[T].copy(C[T]):p.uFountainLights.value[T].set(0,-100,0);if(A)for(let T=0;T<12;T++)T<A.length?p.uDragonLights.value[T].copy(A[T]):p.uDragonLights.value[T].set(0,-100,0);if(S)for(let T=0;T<8;T++)T<S.length?p.uBoatWakes.value[T].copy(S[T]):p.uBoatWakes.value[T].set(0,0,0,0)},renderPlanarReflection(b,M,C,A=[]){if(C.position.y<=.2||(h++,l>1&&h%l!==1))return;d.fov=C.fov,d.aspect=C.aspect,d.near=C.near,d.far=C.far,d.layers.enableAll(),d.position.set(C.position.x,-C.position.y,C.position.z),C.getWorldDirection(v),v.y=-v.y,m.copy(d.position).addScaledVector(v,50),d.up.set(0,1,0),d.lookAt(m),d.updateMatrixWorld(),d.updateProjectionMatrix(),g.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),p.uHasReflection.value=1;const S=_.visible;_.visible=!1;const P=A.map(L=>{const N=L.visible;return L.visible=!1,N}),k=b.getRenderTarget(),T=b.toneMapping,I=b.clippingPlanes;b.toneMapping=Li,b.clippingPlanes=f,b.setRenderTarget(u),b.clear(),b.render(M,d),b.clippingPlanes=I,b.toneMapping=T,b.setRenderTarget(k),_.visible=S,A.forEach((L,N)=>{L.visible=P[N]})},dispose(){e.dispose(),y.dispose(),n.dispose(),u.dispose()}}}class _w extends ro{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ew(e)}),this.register(function(e){return new Aw(e)}),this.register(function(e){return new Uw(e)}),this.register(function(e){return new zw(e)}),this.register(function(e){return new Bw(e)}),this.register(function(e){return new Rw(e)}),this.register(function(e){return new Pw(e)}),this.register(function(e){return new Lw(e)}),this.register(function(e){return new Dw(e)}),this.register(function(e){return new Tw(e)}),this.register(function(e){return new Iw(e)}),this.register(function(e){return new Cw(e)}),this.register(function(e){return new Fw(e)}),this.register(function(e){return new Nw(e)}),this.register(function(e){return new bw(e)}),this.register(function(e){return new kw(e)}),this.register(function(e){return new Ow(e)})}load(t,e,n,i){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Uo.extractUrlBase(t);r=Uo.resolveURL(l,this.path)}else r=Uo.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),o.manager.itemError(t),o.manager.itemEnd(t)},c=new kd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{o.parse(l,r,function(h){e(h),o.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let o;const r={},a={},c=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===nf){try{r[we.KHR_BINARY_GLTF]=new Gw(t)}catch(u){i&&i(u);return}o=JSON.parse(r[we.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new t_(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case we.KHR_MATERIALS_UNLIT:r[u]=new Sw;break;case we.KHR_DRACO_MESH_COMPRESSION:r[u]=new Hw(o,this.dracoLoader);break;case we.KHR_TEXTURE_TRANSFORM:r[u]=new Vw;break;case we.KHR_MESH_QUANTIZATION:r[u]=new Ww;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,o){n.parse(t,e,i,o)})}}function Mw(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const we={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bw{constructor(t){this.parser=t,this.name=we.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const o=e[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const o=e.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let l;const h=new K(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],An);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ll(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ya(h),l.distance=u;break;case"spot":l=new Gd(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,o=n.json.nodes[t],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class Sw{constructor(){this.name=we.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(t,e,n){const i=[];t.color=new K(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],An),t.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",o.baseColorTexture,Te))}return Promise.all(i)}}class Tw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class Ew{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new mt(a,a)}return Promise.all(o)}}class Aw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class Cw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class Rw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new K(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],An)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(e,"sheenColorMap",r.sheenColorTexture,Te)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class Pw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class Lw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return e.attenuationColor=new K().setRGB(a[0],a[1],a[2],An),Promise.all(o)}}class Dw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class Iw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(e,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return e.specularColor=new K().setRGB(a[0],a[1],a[2],An),r.specularColorTexture!==void 0&&o.push(n.assignTexture(e,"specularColorMap",r.specularColorTexture,Te)),Promise.all(o)}}class Nw{constructor(t){this.parser=t,this.name=we.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(o)}}class Fw{constructor(t){this.parser=t,this.name=we.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yi}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class Uw{constructor(t){this.parser=t,this.name=we.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,r)}}class zw{constructor(t){this.parser=t,this.name=we.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=i.images[r.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Bw{constructor(t){this.parser=t,this.name=we.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,o=i.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=i.images[r.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class kw{constructor(t){this.name=we.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Ow{constructor(t){this.name=we.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],c={};for(const l in r)a.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const v=new ae,m=new E,p=new ri,w=new E(1,1,1),x=new Be(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&w.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(m,p,w));for(const y in c)if(y==="_COLOR_0"){const _=c[y];x.instanceColor=new oa(_.array,_.itemSize,_.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Ee.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const nf="glTF",wo=12,Uu={JSON:1313821514,BIN:5130562};class Gw{constructor(t){this.name=we.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-wo,o=new DataView(t,wo);let r=0;for(;r<i;){const a=o.getUint32(r,!0);r+=4;const c=o.getUint32(r,!0);if(r+=4,c===Uu.JSON){const l=new Uint8Array(t,wo+r,a);this.content=n.decode(l)}else if(c===Uu.BIN){const l=wo+r;this.body=t.slice(l,l+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Hw{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=we.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,o=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,a={},c={},l={};for(const h in r){const u=vl[h]||h.toLowerCase();a[u]=r[h]}for(const h in t.attributes){const u=vl[h]||h.toLowerCase();if(r[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Hs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},a,l,An,d)})})}}class Vw{constructor(){this.name=we.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Ww{constructor(){this.name=we.KHR_MESH_QUANTIZATION}}class sf extends $o{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=t*i*3+i;for(let r=0;r!==i;r++)e[r]=n[o+r];return e}interpolate_(t,e,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*l,v=g-l,m=-2*f+3*d,p=f-d,w=1-m,x=p-d+u;for(let y=0;y!==a;y++){const _=r[v+y+a],b=r[v+y+c]*h,M=r[g+y+a],C=r[g+y]*h;o[y]=w*_+x*b+m*M+p*C}return o}}const Xw=new ri;class Yw extends sf{interpolate_(t,e,n,i){const o=super.interpolate_(t,e,n,i);return Xw.fromArray(o).normalize().toArray(o),o}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zu={9728:rn,9729:Je,9984:sd,9985:Yr,9986:Ao,9987:Ri},Bu={33071:zn,33648:na,10497:Ze},lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jw={CUBICSPLINE:void 0,LINEAR:Go,STEP:Oo},hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Kw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),s.DefaultMaterial}function rs(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ai(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Zw(s,t,e){let n=!1,i=!1,o=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);const r=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(o){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function qw(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $w(s){let t;const e=s.extensions&&s.extensions[we.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+uc(e.attributes):t=s.indices+":"+uc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+uc(s.targets[n]);return t}function uc(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function yl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Qw=new ae;class t_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Mw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?this.textureLoader=new Od(this.options.manager):this.textureLoader=new Gm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return rs(o,a,i),Ai(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=e.length;i<o;i++){const r=e[i].joints;for(let a=0,c=r.length;a<c;a++)t[r[a]].isBone=!0}for(let i=0,o=t.length;i<o;i++){const r=t[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),o=(r,a)=>{const c=this.associations.get(r);c!=null&&this.associations.set(a,c);for(const[l,h]of r.children.entries())o(h,a.children[l])};return o(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const o=t(e[i]);o&&n.push(o)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(o,r){return n.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[we.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,r){n.load(Uo.resolveURL(e.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,o=e.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const r=lc[i.type],a=Hs[i.componentType],c=i.normalized===!0,l=new a(i.count*r);return Promise.resolve(new de(l,r,c))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],c=lc[i.type],l=Hs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,m;if(f&&f!==u){const p=Math.floor(d/f),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(w);x||(v=new l(a,p*f,i.count*f/h),x=new Up(v,f/h),e.cache.add(w,x)),m=new Nl(x,c,d%f/h,g)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),m=new de(v,c,g);if(i.sparse!==void 0){const p=lc.SCALAR,w=Hs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,_=new w(r[1],x,i.sparse.count*p),b=new l(r[2],y,i.sparse.count*c);a!==null&&(m=new de(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,C=_.length;M<C;M++){const A=_[M];if(m.setX(A,b[M*c]),c>=2&&m.setY(A,b[M*c+1]),c>=3&&m.setZ(A,b[M*c+2]),c>=4&&m.setW(A,b[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,o=e.textures[t].source,r=e.images[o];let a=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(a=c)}return this.loadTextureImage(t,o,a)}loadTextureImage(t,e,n){const i=this,o=this.json,r=o.textures[t],a=o.images[e],c=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(o.samplers||{})[r.sampler]||{};return h.magFilter=zu[d.magFilter]||Je,h.minFilter=zu[d.minFilter]||Ri,h.wrapS=Bu[d.wrapS]||Ze,h.wrapT=Bu[d.wrapT]||Ze,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==Je,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const r=i.images[t],a=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:r.mimeType});return c=a.createObjectURL(d),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){const m=new an(v);m.needsUpdate=!0,d(m)}),e.load(Uo.resolveURL(u,o.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ai(u,r),u.userData.mimeType=r.mimeType||Jw(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[we.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[we.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=o.associations.get(r);r=o.extensions[we.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ms,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new io,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),o&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Sn}loadMaterial(t){const e=this,n=this.json,i=this.extensions,o=n.materials[t];let r;const a={},c=o.extensions||{},l=[];if(c[we.KHR_MATERIALS_UNLIT]){const u=i[we.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(a,o,e))}else{const u=o.pbrMetallicRoughness||{};if(a.color=new K(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],An),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Te)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}o.doubleSided===!0&&(a.side=Re);const h=o.alphaMode||hc.OPAQUE;if(h===hc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hc.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==je&&(l.push(e.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new mt(1,1),o.normalTexture.scale!==void 0)){const u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==je&&(l.push(e.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==je){const u=o.emissiveFactor;a.emissive=new K().setRGB(u[0],u[1],u[2],An)}return o.emissiveTexture!==void 0&&r!==je&&l.push(e.assignTexture(a,"emissiveMap",o.emissiveTexture,Te)),Promise.all(l).then(function(){const u=new r(a);return o.name&&(u.name=o.name),Ai(u,o),e.associations.set(u,{materials:t}),o.extensions&&rs(i,u,o),u})}createUniqueName(t){const e=Ue.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[we.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return ku(c,a,e)})}const r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=$w(l),u=i[h];if(u)r.push(u.promise);else{let d;l.extensions&&l.extensions[we.KHR_DRACO_MESH_COMPRESSION]?d=o(l):d=ku(new Ae,l,e),i[h]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(t){const e=this,n=this.json,i=this.extensions,o=n.meshes[t],r=o.primitives,a=[];for(let c=0,l=r.length;c<l;c++){const h=r[c].material===void 0?Kw(this.cache):this.getDependency("material",r[c].material);a.push(h)}return a.push(e.loadGeometries(r)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=r[f];let p;const w=l[f];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)p=o.isSkinnedMesh===!0?new Bp(v,w):new V(v,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?p.geometry=bu(p.geometry,pd):m.mode===Xn.TRIANGLE_FAN&&(p.geometry=bu(p.geometry,il));else if(m.mode===Xn.LINES)p=new pa(v,w);else if(m.mode===Xn.LINE_STRIP)p=new qs(v,w);else if(m.mode===Xn.LINE_LOOP)p=new Vp(v,w);else if(m.mode===Xn.POINTS)p=new qi(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&qw(p,o),p.name=e.createUniqueName(o.name||"mesh_"+t),Ai(p,o),m.extensions&&rs(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return o.extensions&&rs(i,u[0],o),u[0];const d=new Pt;o.extensions&&rs(i,d,o),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new yn(et.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new xa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ai(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,o=e.joints.length;i<o;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const o=i.pop(),r=i,a=[],c=[];for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u){a.push(u);const d=new ae;o!==null&&d.fromArray(o.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ul(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],o=i.name?i.name:"animation_"+t,r=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,w=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",w)),l.push(g),h.push(v))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let w=0,x=d.length;w<x;w++){const y=d[w],_=f[w],b=g[w],M=v[w],C=m[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const A=n._createAnimationTracks(y,_,b,M,C);if(A)for(let S=0;S<A.length;S++)p.push(A[S])}return new Pm(o,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],o=n._loadNodeShallow(t),r=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)r.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Qw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],r=o.name?i.createUniqueName(o.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(l){return i._getNodeRef(i.cameraCache,o.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(o.isBone===!0?h=new Ad:l.length>1?h=new Pt:l.length===1?h=l[0]:h=new Ee,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Ai(h,o),o.extensions&&rs(n,h,o),o.matrix!==void 0){const u=new ae;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,o=new Pt;n.name&&(o.name=i.createUniqueName(n.name)),Ai(o,n),n.extensions&&rs(e,o,n);const r=n.nodes||[],a=[];for(let c=0,l=r.length;c<l;c++)a.push(i.getDependency("node",r[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)o.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Kn||d instanceof an)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(o),o})}_createAnimationTracks(t,e,n,i,o){const r=[],a=t.name?t.name:t.uuid,c=[];Hi[o.path]===Hi.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Hi[o.path]){case Hi.weights:l=$s;break;case Hi.rotation:l=Js;break;case Hi.position:case Hi.scale:l=Qs;break;default:switch(n.itemSize){case 1:l=$s;break;case 2:case 3:default:l=Qs;break}break}const h=i.interpolation!==void 0?jw[i.interpolation]:Go,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Hi[o.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=yl(e.constructor),i=new Float32Array(e.length);for(let o=0,r=e.length;o<r;o++)i[o]=e[o]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Js?Yw:sf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function e_(s,t,e){const n=t.attributes,i=new ai;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new E(c[0],c[1],c[2]),new E(l[0],l[1],l[2])),a.normalized){const h=yl(Hs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const a=new E,c=new E;for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=yl(Hs[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const r=new gi;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function ku(s,t,e){const n=t.attributes,i=[];function o(r,a){return e.getDependency("accessor",r).then(function(c){s.setAttribute(a,c)})}for(const r in n){const a=vl[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(t.indices!==void 0&&!s.index){const r=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(r)}return Me.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Me.workingColorSpace}" not supported.`),Ai(s,t),e_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Zw(s,t.targets,e):s})}const of=new _w,n_=new Od;let kr=null;function i_(){if(kr)return kr;const s=1024,t=16,e=16,n=s/t,i=document.createElement("canvas");i.width=s,i.height=s;const o=i.getContext("2d"),r=document.createElement("canvas");r.width=s,r.height=s;const a=r.getContext("2d");o.fillStyle="#e8dfd0",o.fillRect(0,0,s,s),a.fillStyle="#000000",a.fillRect(0,0,s,s);const c=(u,d,f,g,v,m)=>{u.beginPath(),u.moveTo(d+m,f),u.arcTo(d+g,f,d+g,f+v,m),u.arcTo(d+g,f+v,d,f+v,m),u.arcTo(d,f+v,d,f,m),u.arcTo(d,f,d+g,f,m),u.closePath()};for(let u=0;u<e;u++){const d=new Uint8Array(t);let f=0;for(;f<t;){const g=2+(u*5+f*3)%3,v=Math.sin((u+1.3)*23.7+(f+.7)*61.9)*43758.5453,m=v-Math.floor(v);if(m>.6){const p=Math.min(t,f+g);for(let w=f;w<p;w++)d[w]=m>.8?2:1}f+=g+1}for(let g=0;g<t;g++){const v=g*n+8,m=u*n+9,p=n-16,w=n-18;c(o,v-2,m-2,p+4,w+4,8),o.fillStyle="#b4aa9a",o.fill(),c(o,v,m,p,w,6);const x=o.createLinearGradient(v,m,v,m+w);if(x.addColorStop(0,"#58a4d4"),x.addColorStop(.55,"#3b7da8"),x.addColorStop(1,"#2a5a7c"),o.fillStyle=x,o.fill(),o.save(),o.clip(),o.fillStyle="rgba(220, 246, 255, 0.34)",o.beginPath(),o.moveTo(v+p*.15,m),o.lineTo(v+p*.42,m),o.lineTo(v+p*.12,m+w),o.lineTo(v-p*.15,m+w),o.closePath(),o.fill(),o.restore(),o.fillStyle="#dcd4c4",o.fillRect(v+1,m+w*.48,p-2,3),d[g]>0){c(a,v+2,m+2,p-4,w-4,5);const y=a.createLinearGradient(v,m,v,m+w);d[g]===2?(y.addColorStop(0,"#ffe4a8"),y.addColorStop(.6,"#f2b862"),y.addColorStop(1,"#9c662e")):(y.addColorStop(0,"#ffd48c"),y.addColorStop(.6,"#df9c4e"),y.addColorStop(1,"#7c4e24")),a.fillStyle=y,a.fill()}}}const l=new nn(i);l.colorSpace=Te,l.wrapS=Ze,l.wrapT=Ze,l.anisotropy=8,l.needsUpdate=!0;const h=new nn(r);return h.colorSpace=Te,h.wrapS=Ze,h.wrapT=Ze,h.anisotropy=8,h.needsUpdate=!0,kr={map:l,emissiveMap:h},kr}function rf(s,t,e,n={}){const i="./".endsWith("/")?"./":".//",o=`${i}models/zelda/${s}.glb`,r=`${i}models/zelda/${s}_ao.png`,a=new Promise(c=>{n_.load(r,l=>{l.colorSpace=hi,l.channel=1,l.flipY=!1,l.needsUpdate=!0,c(l)},void 0,()=>c(null))});Promise.all([of.loadAsync(o),a]).then(([c,l])=>{const h=c.scene,u=new ai().setFromObject(h),d=new E;u.getCenter(d);const f=new Pt;f.add(h),s==="admin_center"?h.position.set(0,-u.min.y,0):h.position.set(-d.x,-u.min.y,-d.z),n.rotY&&(f.rotation.y=n.rotY);const g=i_(),v=[];f.traverse(m=>{if(s==="admin_center"&&m.layers.set(1),!(m instanceof V))return;m.castShadow=!0,m.receiveShadow=!0;const w=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const y=(x?.name??"").toLowerCase(),_=x instanceof Sn||x instanceof je?x.color.clone():new K("#f1ebdc");if(y.includes("glass")){const S=dt({color:"#ffffff",map:g.map,emissive:"#ffd288",emissiveMap:g.emissiveMap,emissiveIntensity:0,aoMap:l,aoMapIntensity:.72,rim:.85,roofMask:!0,warmCool:!0});return v.push(S),S}if(y.includes("eyedark"))return dt({color:"#181412",aoMap:l,rim:0,roofMask:!1,warmCool:!1});const b=s==="dragon_raft_head",M=b&&(y.includes("gold")||y.includes("red")||y.includes("jade")||y.includes("lantern")||y.includes("pearl")),C=y.includes("pearl")?"#70d0ff":y.includes("red")?"#ff6038":y.includes("jade")?"#3cd070":"#ffbe48",A=dt({color:_,aoMap:l,aoMapIntensity:.78,emissive:M?C:"#000000",emissiveIntensity:0,rim:b?1.1:.72,roofMask:!b,warmCool:!0});return M&&v.push(A),A});m.material=Array.isArray(m.material)?w:w[0]}),e.visible=!1,t.add(f),n.onLoaded?.(f,v)}).catch(c=>{console.warn(`[ZeldaAssets] Fallback active for ${s}:`,c)})}const Ou=new Map;function af(s,t={}){const e=`${s}|${t.warmTint?String(t.warmTint):"default"}`,n=Ou.get(e);if(n)return n;const o=`${"./".endsWith("/")?"./":".//"}assets/${s.replace(/^\/+/,"")}`,r=t.warmTint?new K(t.warmTint):new K("#f4e8d2"),a=of.loadAsync(o).then(c=>{const l=c.scene,h=new ai().setFromObject(l),u=new E;h.getCenter(u);const d=new Pt;return l.position.set(-u.x,-h.min.y,-u.z),d.add(l),d.traverse(f=>{if(f.layers.set(1),!(f instanceof V))return;f.castShadow=!0,f.receiveShadow=!0;const v=(Array.isArray(f.material)?f.material:[f.material]).map(m=>{const p=m,w=(m?.name??"").toLowerCase(),x=p?.color?p.color.clone():new K("#efe4cf");if(s.startsWith("city/")){const b=w.includes("glass")||w.includes("window");x.lerp(b?new K("#7ab0db"):r,b?.32:.38)}const y=p&&"map"in p?p.map??null:null,_=!!f.geometry.attributes.color;return dt({color:x,map:y,vertexColors:_,rim:.45,roofMask:!1,snow:!0,warmCool:!0})});f.material=Array.isArray(f.material)?v:v[0]}),d}).catch(c=>(console.warn(`[CC0Assets] Failed to load ${s}:`,c),null));return Ou.set(e,a),a}function mi(s){const t=s.index?s.toNonIndexed():s;if(!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new de(new Float32Array(e*2),2))}return t.computeVertexNormals(),t}function dc(s){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512);const i=512*.5,o=512*.5;if(s==="willow")for(let a=0;a<16;a++){const c=i+(a-7.5)*22+Math.sin(a*2.1)*8,l=36+Math.abs(a-7.5)*8,h=360-Math.abs(a-7.5)*16;n.strokeStyle="#eef6df",n.lineWidth=4.5,n.beginPath(),n.moveTo(c,l),n.quadraticCurveTo(c+Math.sin(a)*16,l+h*.55,c+Math.sin(a*1.4)*10,l+h),n.stroke();for(let u=0;u<18;u++){const d=u/17,f=c+Math.sin(a+d*2.2)*10+(u%2===0?-11:11),g=l+d*h;n.save(),n.translate(f,g),n.rotate((u%2===0?.32:-.32)+Math.sin(a+u)*.14),n.fillStyle=u%3===0?"#ffffff":u%3===1?"#f1f8e5":"#e0f0ce",n.beginPath(),n.ellipse(0,0,10,24,0,0,Math.PI*2),n.fill(),n.restore()}}else if(s==="pine"){for(let a=0;a<48;a++){const c=a/48*Math.PI*2+a%3*.14,l=36+a*37%138,h=i+Math.cos(c)*l,u=o+Math.sin(c)*l*.85;n.save(),n.translate(h,u),n.rotate(c+Math.PI*.5),n.fillStyle=a%3===0?"#ffffff":a%3===1?"#e8f2df":"#d2e4c8",n.beginPath(),n.moveTo(0,-36),n.lineTo(20,18),n.lineTo(0,10),n.lineTo(-20,18),n.closePath(),n.fill(),n.restore()}n.fillStyle="#edf3e6",n.beginPath(),n.arc(i,o,98,0,Math.PI*2),n.fill()}else{n.fillStyle="#edf4e2",n.beginPath(),n.arc(i,o,128,0,Math.PI*2),n.fill();for(let a=0;a<84;a++){const c=a<24?.34:a<54?.64:.9,l=a*2.39996,h=c*175+a*19%24,u=i+Math.cos(l)*h,d=o+Math.sin(l)*h*.92,f=28+a*13%22,g=40+a*17%24;n.save(),n.translate(u,d),n.rotate(l+(a%2===0?.42:-.42)),n.fillStyle=a%4===0?"#ffffff":a%4===1?"#f6faf0":a%4===2?"#e8f1dc":"#dae8ce",n.beginPath(),n.moveTo(0,-g),n.quadraticCurveTo(f*1.15,-g*.2,f*.78,g*.68),n.quadraticCurveTo(0,g*1.05,-f*.78,g*.68),n.quadraticCurveTo(-f*1.15,-g*.2,0,-g),n.fill(),n.restore()}}const r=new nn(e);return r.colorSpace=Te,r.needsUpdate=!0,r}function s_(){const s=[],t=new Zt(.14,.36,3.65,8);t.translate(0,1.8,0),s.push(mi(t));const e=[[.6,3.25,-.28,.96],[2.7,3.32,.26,.94],[4.6,3.18,-.25,.9]];for(const[n,i,o,r]of e){const a=new Zt(.06,.12,r,6);a.rotateZ(o),a.rotateY(n),a.translate(Math.cos(n)*.2,i,Math.sin(n)*.2),s.push(mi(a))}return Tn(s,!1)}function Gu(s,t,e){const i=[[0,s,0,1],[t*.45,s-e*.18,t*.25,.68],[-t*.45,s-e*.15,t*.28,.68],[.05,s-e*.12,-t*.42,.66],[0,s+e*.38,0,.65]].map(([v,m,p,w])=>{const x=new Zo(1,1);return x.scale(t*w,e*w,t*w),x.translate(v,m,p),mi(x)}),o=Tn(i,!1),r=o.attributes.position,a=o.attributes.normal,c=new Float32Array(r.count*3),l=new E(0,s,0),h=new E,u=new E,d=new K("#488a68"),f=new K("#80c658"),g=new K;for(let v=0;v<r.count;v++){h.fromBufferAttribute(r,v),u.subVectors(h,l),u.y+=.45,u.normalize(),a.setXYZ(v,u.x,u.y,u.z);const m=et.clamp((h.y-(s-e))/(e*2),0,1);g.copy(d).lerp(f,m),c[v*3]=g.r,c[v*3+1]=g.g,c[v*3+2]=g.b}return o.setAttribute("color",new de(c,3)),o}function o_(){const s=[],t=new E(0,4.85,0),e=44;for(let f=0;f<e;f++){const g=f/e,v=Math.acos(1-2*((f+.5)/e)),m=f*2.39996,p=1.25+f%4*.36,w=Math.sin(v)*Math.cos(m)*p*1.15,x=t.y+Math.cos(v)*p*.9+(g<.25?.45:0),y=Math.sin(v)*Math.sin(m)*p*1.15,_=2.15+f%3*.35,b=new Ve(_,_);b.rotateX((f%5-2)*.3),b.rotateY(m+.4),b.rotateZ((f%3-1)*.25),b.translate(w,x,y),s.push(mi(b))}const n=Tn(s,!1),i=n.attributes.position,o=n.attributes.normal,r=new Float32Array(i.count*3),a=new E,c=new E,l=new K("#ffffff"),h=new K("#cbeec8"),u=new K("#547e88"),d=new K;for(let f=0;f<i.count;f++){a.fromBufferAttribute(i,f),c.subVectors(a,t),c.y+=.55,c.normalize(),o.setXYZ(f,c.x,c.y,c.z);const g=et.clamp((a.y-2.6)/4.5,0,1);g<.5?d.copy(u).lerp(h,g*2):d.copy(h).lerp(l,(g-.5)*2),r[f*3]=d.r,r[f*3+1]=d.g,r[f*3+2]=d.b}return n.setAttribute("color",new de(r,3)),n}function r_(){const s=[],t=new E(0,4.2,0);for(let u=0;u<34;u++){const d=u/34*Math.PI*2,f=u<10?.72:1.48+u%3*.28,g=u<10?2.55:3.75,v=u<10?2.3:2.1,m=new Ve(v,g);m.rotateY(d+(u%2===0?.22:-.22)),m.rotateX(u<10?.42:.14),m.translate(Math.cos(d)*f,u<10?5.15:3.45,Math.sin(d)*f),s.push(mi(m))}const e=Tn(s,!1),n=e.attributes.position,i=e.attributes.normal,o=new Float32Array(n.count*3),r=new K("#ffffff"),a=new K("#648d8e"),c=new K,l=new E,h=new E;for(let u=0;u<n.count;u++)l.fromBufferAttribute(n,u),h.subVectors(l,t),h.y+=.5,h.normalize(),i.setXYZ(u,h.x,h.y,h.z),c.copy(a).lerp(r,et.clamp((l.y-1.9)/4.2,0,1)),o[u*3]=c.r,o[u*3+1]=c.g,o[u*3+2]=c.b;return e.setAttribute("color",new de(o,3)),e}function a_(){const s=[];for(let t=0;t<3;t++){const e=2.6-t*.55,n=2.6+t*2.05;for(let i=0;i<4;i++){const o=i/4*Math.PI+t*.4,r=new Ve(e*2.1,e*1.4);r.rotateY(o),r.rotateX(.32),r.translate(0,n,0),s.push(mi(r))}}return Tn(s,!1)}function c_(){const s=[];for(let c=0;c<14;c++){const l=c/14*Math.PI*2,h=c<4?.16:.44,u=c<4?1.22:.96,d=new Ve(u,u);d.rotateX((c%3-1)*.42),d.rotateY(l),d.translate(Math.cos(l)*h,.48+c%2*.12,Math.sin(l)*h),s.push(mi(d))}const t=Tn(s,!1),e=t.attributes.position,n=t.attributes.normal,i=new Float32Array(e.count*3),o=new E(0,.35,0),r=new E,a=new E;for(let c=0;c<e.count;c++){r.fromBufferAttribute(e,c),a.subVectors(r,o),a.y+=.35,a.normalize(),n.setXYZ(c,a.x,a.y,a.z);const l=et.clamp(r.y/1.15,0,1);i[c*3]=.56+l*.44,i[c*3+1]=.68+l*.32,i[c*3+2]=.66+l*.34}return t.setAttribute("color",new de(i,3)),t}function l_(){const s=new Zo(.95,3);s.scale(1.42,.64,1.12);const t=s.attributes.position;for(let l=0;l<t.count;l++){const h=t.getX(l),u=t.getY(l),d=t.getZ(l),f=1+Math.sin(h*1.9+d*1.4)*.08+Math.cos(d*2.1-h*1.3)*.06,g=u<-.1?-.1+(u+.1)*.25:u;t.setXYZ(l,h*f,g,d*f)}s.computeVertexNormals();const e=s.attributes.normal,n=new Float32Array(t.count*3),i=new K("#9c9b8f"),o=new K("#6a727a"),r=new K("#56983e"),a=new K("#7ec24e"),c=new K;for(let l=0;l<t.count;l++){const h=t.getX(l),u=t.getY(l),d=t.getZ(l),f=e.getY(l),g=Math.sin(h*3.8+d*4.3)*.5+.5,v=et.smoothstep(f,.32,.78)*et.smoothstep(g,.25,.72),m=et.clamp((u+.2)/.85,0,1);if(c.copy(o).lerp(i,m),v>.01){const p=r.clone().lerp(a,g);c.lerp(p,v*.88)}n[l*3]=c.r,n[l*3+1]=c.g,n[l*3+2]=c.b}return s.setAttribute("color",new de(n,3)),s}function h_(){const s=[];for(let n=0;n<7;n++){const i=n/7*Math.PI*2+.35,o=Math.cos(i)*.14,r=Math.sin(i)*.14,a=.058,c=.28+n%3*.045,l=.12+n%2*.05,h=[],u=[],d=[],f=Math.cos(i),g=Math.sin(i);for(let m=0;m<=3;m++){const p=m/3,w=a*(1-p*.92),x=p*c,y=p*p*l,_=o+f*y,b=r+g*y,M=-g*w*.5,C=f*w*.5;h.push(_-M,x,b-C,_+M,x,b+C),d.push(0,1,0,0,1,0)}for(let m=0;m<3;m++){const p=m*2;u.push(p,p+1,p+2,p+1,p+3,p+2)}const v=new Ae;v.setAttribute("position",new ve(h,3)),v.setAttribute("normal",new ve(d,3)),v.setIndex(u),s.push(mi(v))}return Tn(s,!1)}function u_(){const s=[];for(let t=-255;t<=360;t+=7.4){if(dn.some(a=>Math.abs(t-a)<9.5))continue;const e=pn(t),n=Math.sin(t*.37)*1.4,i=Math.cos(t*.53)*1.3,o=.94+Math.abs(Math.round(t*3))%5*.11;Math.abs(t-76)>16&&s.push({x:t+n,z:e+4.8+i*.6,scale:1.08*o,kind:"willow"});const r=92-e;if(r>12){const a=e+4.8+r*(.45+.18*Math.sin(t*.29));Math.abs(t-78)<17&&a<90||s.push({x:t+2.5-n*.8,z:a,scale:1.06*o+Math.abs(Math.round(t))%3*.1,kind:Math.abs(Math.round(t))%7===0?"autumn":"broadleaf"})}}for(let t=-250;t<=350;t+=14){if(dn.some(n=>Math.abs(t-n)<10))continue;const e=Math.sin(t*.41)*.9;s.push({x:t+e,z:94.5,scale:.96+Math.abs(t)%3*.08}),s.push({x:t+6-e,z:126.5,scale:.98+Math.abs(t)%4*.06})}for(let t=-250;t<=320;t+=11){if(dn.some(i=>Math.abs(t-i)<10))continue;const e=kn(t),n=Math.sin(t*.31)*1.4;!(t>-62&&t<-14)&&!(t>64&&t<146)&&s.push({x:t+n,z:e-5.2-Math.abs(n)*.4,scale:1.04+Math.abs(t)%4*.1,kind:"willow"}),s.push({x:t+4-n*.5,z:-142.5,scale:1.05+Math.abs(t)%3*.08})}for(let t=-112;t<=38;t+=14)s.push({x:t+Math.sin(t*.5)*1.2,z:-144,scale:1.08}),s.push({x:t-Math.cos(t*.4)*1.4,z:-248,scale:1.18});for(let t=0;t<28;t++){const e=t/28*Math.PI*2,n=11+t%4*6.5,i=285+Math.cos(e)*n*1.45,o=-46+Math.sin(e)*n*.65;Math.hypot(i-274,o+44)<11.5||i<260&&Math.abs(o+36)<5.5||s.push({x:i,z:o,scale:1.18+t%3*.16,kind:t%4===0?"willow":t%9===0?"autumn":"broadleaf"})}for(let t=-230;t<=240;t+=15){const e=Math.sin(t*.27)*9,n=Math.cos(t*.33)*3.5;s.push({x:494+e,z:t+n,scale:1.55+Math.abs(t)%4*.22,kind:Math.abs(t)%9===0?"autumn":"broadleaf"}),s.push({x:516-e*.7,z:t+7-n,scale:1.72}),s.push({x:-365+e*.6,z:t+4+n,scale:1.52})}return s}function d_(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,1,64/2,64/2,64/2);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.42,"rgba(255, 255, 255, 0.78)"),n.addColorStop(1,"rgba(255, 255, 255, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new nn(t);return i.colorSpace=Te,i}function f_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="#62a83e",e.lineWidth=4;for(const[i,o,r]of[[64,34,48],[64,64,30],[64,94,52]]){e.beginPath(),e.moveTo(i,122),e.quadraticCurveTo((i+o)*.5,86,o,r),e.stroke(),e.fillStyle="#ffffff";for(let a=0;a<5;a++){const c=a/5*Math.PI*2;e.beginPath(),e.arc(o+Math.cos(c)*10,r+Math.sin(c)*10,8.5,0,Math.PI*2),e.fill()}e.fillStyle="#ffe252",e.beginPath(),e.arc(o,r,5.5,0,Math.PI*2),e.fill()}const n=new nn(t);return n.colorSpace=Te,n}function p_(){const s=new Pt,t=u_(),e=t.filter(rt=>rt.kind!=="willow"),n=t.filter(rt=>rt.kind==="willow"),i=dc("broadleaf"),o=dc("willow"),r=dc("pine"),a=dt({color:"#7a5438",rim:.45,roofMask:!1}),c=dt({vertexColors:!0,rim:.25,roofMask:!1,wind:"tree"}),l=dt({map:i,alphaTest:.4,side:Re,vertexColors:!0,foliageSSS:!0,rim:.9,wind:"tree",roofMask:!1}),h=dt({map:o,alphaTest:.36,side:Re,vertexColors:!0,foliageSSS:!0,rim:.85,wind:"tree",roofMask:!1}),u=s_(),d=Gu(4.85,1.15,1.05),f=Gu(4.45,.98,1.05),g=o_(),v=r_(),m=new Ee,p=new K,w=[new K("#9ce456"),new K("#88d84c"),new K("#b0ec68")],x=[new K("#ffb8d2"),new K("#ffd0e2"),new K("#ffa4c4")],y=[new K("#9ce046"),new K("#78ca3c"),new K("#a8e854"),new K("#66ba3c")],_=[new K("#f4a644"),new K("#ea8e3e"),new K("#f4bd4a")],b=[new K("#f8c23c"),new K("#ee8832"),new K("#e25634"),new K("#ffd04e")],M=[new K("#7ea296"),new K("#8aa8b4"),new K("#74948c")],C=new K("#a4ea66"),A=new K("#aee45c"),S=new K("#edc04c"),P=new K("#8ca8b8"),k=new K("#397a54"),T=new K("#448c58"),I=new K("#587646"),L=new K("#5a7a7e"),N=new K("#64c444"),B=new K("#84de54"),z=new K("#d89c3e"),U=new K("#9cb4c2"),W=new K("#9ab858"),H=new K("#8ec852"),at=new K("#d6b25c"),vt=new K("#b8c4ce"),j=new Be(u,a,t.length);j.layers.set(1),j.castShadow=!0,j.receiveShadow=!1;const st=new Be(d,c,Math.max(1,e.length));st.layers.set(1),st.castShadow=!1,st.receiveShadow=!1;const ct=new Be(f,c,Math.max(1,n.length));ct.layers.set(1),ct.castShadow=!1,ct.receiveShadow=!1;const J=new Be(g,l,Math.max(1,e.length));J.layers.set(1),J.castShadow=!0,J.receiveShadow=!1;const wt=new Be(v,h,Math.max(1,n.length));wt.layers.set(1),wt.castShadow=!0,wt.receiveShadow=!1;const yt=[];let Dt=0,kt=0,ot=0;for(let rt=0;rt<t.length;rt++){const Ct=t[rt],Yt=ue(Ct.x,Ct.z),Lt=Ct.scale??1,R=rt*137.5%360*(Math.PI/180);if(m.position.set(Ct.x,Yt,Ct.z),m.rotation.set(0,R,0),m.scale.set(Lt,Lt,Lt),m.updateMatrix(),j.setMatrixAt(Dt++,m.matrix),Ct.kind==="willow")ct.setMatrixAt(ot,m.matrix),wt.setMatrixAt(ot,m.matrix),wt.setColorAt(ot,A),ot++;else{st.setMatrixAt(kt,m.matrix),J.setMatrixAt(kt,m.matrix);const Y=Ct.kind==="autumn"||kt%4===1;yt.push(Y?"accent":"normal");const $=Ct.kind==="autumn"?_:y;J.setColorAt(kt,$[kt%$.length]),kt++}}j.instanceMatrix.needsUpdate=!0,st.instanceMatrix.needsUpdate=!0,ct.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,wt.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),s.add(j,st,ct,J,wt);const ht=460,F=a_(),Rt=dt({color:"#397a54",map:r,alphaTest:.4,side:Re,foliageSSS:!0,rim:.4,roofMask:!1}),ut=new Be(F,Rt,ht);ut.layers.set(1),ut.receiveShadow=!1;let Et=0;for(let rt=0;rt<ht*2&&Et<ht;rt++){const Ct=rt*2.39996%(Math.PI*2),Yt=520+rt*37.7%480,Lt=60+Math.cos(Ct)*Yt,R=-10+Math.sin(Ct)*Yt;if(fe(Lt,R)<30)continue;const Y=ue(Lt,R),$=2.2+rt%5*.45;m.position.set(Lt,Y-.3,R),m.rotation.set(0,Ct,0),m.scale.setScalar($),m.updateMatrix(),ut.setMatrixAt(Et++,m.matrix)}ut.count=Et,ut.instanceMatrix.needsUpdate=!0,s.add(ut);const Mt=c_(),Wt=dt({color:"#64c444",map:i,alphaTest:.4,side:Re,vertexColors:!0,foliageSSS:!0,rim:.85,wind:"bush",roofMask:!1}),bt=[[Pn.x-12,Pn.z,1.4],[Pn.x+12,Pn.z,1.4],[Pn.x,Pn.z+11,1.4]];for(let rt=-220;rt<=320;rt+=16)dn.some(Ct=>Math.abs(rt-Ct)<10)||(bt.push([rt,pn(rt)+2.8,.98+Math.abs(rt)%3*.16]),bt.push([rt+7,kn(rt)-3.2,.95+Math.abs(rt)%3*.14]));const O=ql();for(let rt=0;rt<O.length;rt++){const Ct=O[rt],Yt=Ct.w*.5+3.6,Lt=Ct.d*.5+3.4;bt.push([Ct.x-Yt,Ct.z+Lt,1.25]),bt.push([Ct.x+Yt,Ct.z+Lt,1.25]),bt.push([Ct.x-Yt,Ct.z-Lt,1.25]),bt.push([Ct.x+Yt,Ct.z-Lt,1.25]),bt.push([Ct.x,Ct.z+Lt+.6,1.3]),bt.push([Ct.x,Ct.z-Lt-.6,1.3])}for(const rt of Jo){const Ct=kn(rt.x)-16;bt.push([rt.x-rt.w*.45,Ct+rt.d*.5+2.6,1.25]),bt.push([rt.x+rt.w*.45,Ct+rt.d*.5+2.6,1.25])}for(const rt of Qo){const Ct=pi.x+rt.lx,Yt=pi.z+rt.lz;bt.push([Ct-rt.w*.45,Yt+rt.d*.5+2.6,1.2]),bt.push([Ct+rt.w*.45,Yt+rt.d*.5+2.6,1.2])}for(const rt of[-102,-72,2,30])bt.push([rt,ii.z+50,1.45]);const D=new Be(Mt,Wt,bt.length);D.layers.set(1),D.castShadow=!0,D.receiveShadow=!1,bt.forEach(([rt,Ct,Yt],Lt)=>{const R=ue(rt,Ct);m.position.set(rt,R,Ct),m.rotation.set(0,Lt*1.1,0),m.scale.setScalar(Yt),m.updateMatrix(),D.setMatrixAt(Lt,m.matrix)}),D.instanceMatrix.needsUpdate=!0,s.add(D);const Q=l_(),nt=dt({vertexColors:!0,rim:.4,roofMask:!1,snow:!0}),gt=[];for(let rt=-240;rt<=340;rt+=22)dn.some(Ct=>Math.abs(rt-Ct)<10)||(gt.push([rt+3,pn(rt)+1.5,.72+Math.abs(rt)%3*.34]),gt.push([rt+8,pn(rt)+2.1,.52+Math.abs(rt)%2*.25]),gt.push([rt-5,kn(rt)-1.7,.78+Math.abs(rt)%4*.28]));for(let rt=0;rt<14;rt++){const Ct=rt/14*Math.PI*2;gt.push([285+Math.cos(Ct)*38,-46+Math.sin(Ct)*18,.92+rt%3*.32])}const it=new Be(Q,nt,gt.length);it.layers.set(1),it.castShadow=!0,it.receiveShadow=!0,gt.forEach(([rt,Ct,Yt],Lt)=>{m.position.set(rt,Math.max(.14,ue(rt,Ct)),Ct),m.rotation.set(0,Lt*1.7,0),m.scale.setScalar(Yt),m.updateMatrix(),it.setMatrixAt(Lt,m.matrix)}),it.instanceMatrix.needsUpdate=!0,s.add(it);const Xt=[{asset:"nature/plant_bushDetailed.glb",x:68,z:68,scale:1.8,rotY:.3},{asset:"nature/plant_bushDetailed.glb",x:88,z:68,scale:1.8,rotY:1.9},{asset:"nature/flower_redA.glb",x:70,z:64,scale:2.3,rotY:.2},{asset:"nature/flower_yellowA.glb",x:84,z:65,scale:2.3,rotY:1.1},{asset:"nature/flower_purpleA.glb",x:75,z:84,scale:2.3,rotY:2.3},{asset:"nature/flower_redA.glb",x:58,z:61,scale:2.3,rotY:1.4},{asset:"nature/flower_yellowA.glb",x:62,z:64,scale:2.3,rotY:.6}];for(const rt of Xt)af(rt.asset).then(Ct=>{if(!Ct)return;const Yt=Ct.clone();Yt.traverse(Lt=>{Lt instanceof V&&(Lt.receiveShadow=!1)}),Yt.position.set(rt.x,ue(rt.x,rt.z),rt.z),Yt.rotation.y=rt.rotY,Yt.scale.setScalar(rt.scale),s.add(Yt)});const Ft=22e4,Ot=h_(),qt=us.merge([Bt.fog,{uTime:{value:0},uSunColor:{value:new K("#fff5e0")},uSkyColor:{value:new K("#88ccff")},uNight:{value:0},uCloudShadowStrength:{value:1},uGrassRoot:{value:new K("#34963c")},uGrassTip:{value:new K("#a8de42")},uGrassHeightScale:{value:1},uPlayerPos:{value:new E(0,-100,0)},uPlayerActive:{value:0}}]),At=new Ye({uniforms:qt,side:Re,fog:!0,vertexShader:`
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uGrassHeightScale;
      uniform vec3 uPlayerPos;
      uniform float uPlayerActive;
      varying float vTip;
      varying float vWaveLight;
      varying vec2 vWorldXZ;

      void main() {
        vTip = clamp(position.y / 0.36, 0.0, 1.0);
        vec4 worldBase = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vWorldXZ = worldBase.xz;

        vec2 windDir = normalize(vec2(0.85, 0.52));
        float waveArg = dot(worldBase.xz, windDir) * 0.055 - uTime * 1.45;
        float gust = sin(waveArg) * 0.55 + sin(waveArg * 2.1 + worldBase.x * 0.06) * 0.25 + 0.25;
        vWaveLight = clamp(gust, 0.0, 1.0);

        vec3 p = position;
        p.y *= uGrassHeightScale;
        float bend = vTip * vTip * gust * 0.24 * uGrassHeightScale;
        p.x += windDir.x * bend;
        p.z += windDir.y * bend;
        p.y -= abs(bend) * 0.14;

        if (uPlayerActive > 0.5) {
          vec2 toGrass = worldBase.xz - uPlayerPos.xz;
          float d = length(toGrass);
          if (d < 1.85 && abs(worldBase.y - uPlayerPos.y) < 2.2) {
            float push = (1.0 - smoothstep(0.25, 1.85, d)) * vTip;
            vec2 dirOut = d > 0.01 ? toGrass / d : vec2(1.0, 0.0);
            p.x += dirOut.x * push * 0.72;
            p.z += dirOut.y * push * 0.72;
            p.y *= (1.0 - push * 0.52);
          }
        }

        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float uTime;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform float uNight;
      uniform float uCloudShadowStrength;
      uniform vec3 uGrassRoot;
      uniform vec3 uGrassTip;
      varying float vTip;
      varying float vWaveLight;
      varying vec2 vWorldXZ;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm2(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise2(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // 与脚下草地 100% 同源的世界 FBM 色块，确保草根与地面无缝融为一体
        float n1 = fbm2(vWorldXZ * 0.016 + vec2(3.1, -5.7));
        float n2 = fbm2(vWorldXZ * 0.058 - vec2(11.3, 7.9));
        vec3 groundBright = vec3(0.659, 0.871, 0.259);
        vec3 groundFresh  = vec3(0.369, 0.761, 0.251);
        vec3 groundDeep   = vec3(0.204, 0.588, 0.235);
        vec3 groundCol = mix(groundDeep, groundFresh, smoothstep(0.28, 0.62, n1));
        groundCol = mix(groundCol, groundBright, smoothstep(0.50, 0.82, n1 * 0.65 + n2 * 0.35));

        vec3 seasonMix = mix(uGrassRoot, uGrassTip, smoothstep(0.08, 0.95, vTip));
        vec3 baseCol = mix(groundCol, seasonMix, smoothstep(0.05, 0.88, vTip));

        vec3 litTint = mix(uSkyColor * 0.45 + vec3(0.55), uSunColor, 0.55);
        vec3 col = baseCol * mix(0.95, 1.08, vTip) * litTint;
        col += vec3(0.11, 0.15, 0.03) * vWaveLight * vTip * (1.0 - uNight * 0.85);

        float cf = fbm2(vWorldXZ * 0.0052 - vec2(uTime * 0.022, uTime * 0.009));
        float cMask = smoothstep(0.50, 0.70, cf) * uCloudShadowStrength;
        col *= mix(vec3(1.0), vec3(0.66, 0.78, 0.94), cMask * 0.48);

        vec3 nightCol = baseCol * vec3(0.24, 0.36, 0.54);
        col = mix(col, nightCol, uNight);

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `}),G=new Be(Ot,At,Ft);G.layers.set(1),G.frustumCulled=!1;let ft=0;const xt=Ft*10;for(let rt=0;rt<xt&&ft<Ft;rt++){const Ct=rt*.7548776662%1,Yt=rt*.569840291%1,Lt=-285+Ct*680,R=-235+Yt*375,Y=fe(Lt,R);if(Y<.75||Y>48||ml(Lt,R))continue;const $=ue(Lt,R),tt=.88+rt%5*.08;m.position.set(Lt,$-.03,R),m.rotation.set(0,rt%628*.01,0),m.scale.set(tt,tt*(.9+rt%3*.12),tt),m.updateMatrix(),G.setMatrixAt(ft++,m.matrix)}G.count=ft,G.instanceMatrix.needsUpdate=!0,s.add(G);const pt=new Oe(.06,1.45,4);pt.translate(0,.72,0);const Qt=dt({color:"#9ab858",rim:.75,wind:"bush",roofMask:!1}),$t=[];for(let rt=-300;rt<=440;rt+=3.2)if(!dn.some(Ct=>Math.abs(rt-Ct)<7))for(const Ct of[kn(rt)+.6,pn(rt)-.6]){const Yt=fe(rt,Ct);Yt>=-1.5&&Yt<=1.2&&Math.abs(Math.round(rt*7))%3!==0&&$t.push([rt+Math.sin(rt)*.8,Ct,.85+Math.abs(rt)%4*.15])}const ee=new Be(pt,Qt,Math.max(1,$t.length));ee.layers.set(1),ee.receiveShadow=!1,$t.forEach(([rt,Ct,Yt],Lt)=>{m.position.set(rt,Math.max(-.2,ue(rt,Ct)),Ct),m.rotation.set(.08*Math.sin(Lt),Lt*.7,.06*Math.cos(Lt)),m.scale.setScalar(Yt),m.updateMatrix(),ee.setMatrixAt(Lt,m.matrix)}),ee.instanceMatrix.needsUpdate=!0,s.add(ee);const q=3200,zt=new Ve(.32,.32);zt.translate(0,.15,0);const lt=new Ve(.32,.32);lt.rotateY(Math.PI*.5),lt.translate(0,.15,0);const _t=Tn([mi(zt),mi(lt)],!1),Gt=dt({color:"#ffffff",map:f_(),alphaTest:.42,side:Re,foliageSSS:!0,rim:.3,wind:"bush",roofMask:!1,snow:!1}),It=new Be(_t,Gt,q);It.layers.set(1),It.receiveShadow=!1;const re=["#fffef5","#faea9e","#e8d7ff","#f5c2d0","#ffe4ad","#f4f7ea"];let _e=0;for(let rt=0;rt<q*18&&_e<q;rt++){const Ct=rt*.754877%1,Yt=(rt*.56984+.3)%1,Lt=-280+Ct*660,R=-225+Yt*355,Y=fe(Lt,R);Y<1.3||Y>48||ml(Lt,R)||Math.sin(Lt*.082+1.1)*Math.cos(R*.078-.6)+.55*Math.sin(Lt*.13-R*.11)<.52||(m.position.set(Lt,ue(Lt,R),R),m.rotation.set(0,rt*.9,0),m.scale.setScalar(.8+rt%4*.09),m.updateMatrix(),It.setMatrixAt(_e,m.matrix),p.set(re[_e%re.length]),It.setColorAt(_e,p),_e++)}It.count=_e,It.instanceMatrix.needsUpdate=!0,It.instanceColor&&(It.instanceColor.needsUpdate=!0),s.add(It);const Ge=360,xe=new Float32Array(Ge*3),Qe=new Float32Array(Ge*3);for(let rt=0;rt<Ge;rt++){const Ct=((rt*73.13%1+1)%1-.5)*180,Yt=1.5+(rt*191.37%1+1)%1*18,Lt=((rt*317.71%1+1)%1-.5)*180;Qe[rt*3]=Ct,Qe[rt*3+1]=Yt,Qe[rt*3+2]=Lt,xe[rt*3]=Ct,xe[rt*3+1]=Yt,xe[rt*3+2]=Lt}const X=new Ae;X.setAttribute("position",new de(xe,3));const St=new ms({map:d_(),color:"#ffe694",size:.9,transparent:!0,opacity:.6,depthWrite:!1,blending:mn}),Nt=new qi(X,St);Nt.layers.set(1),Nt.frustumCulled=!1,s.add(Nt);const Vt=new K("#ffe89a"),me=new K("#b8ff88"),ne=new K("#ffb4cf"),Jt=new K("#f49844"),jt=new K("#e8f4ff"),ke=new K,Ie=new K,We=new K;let He=-1,sn=1;function $e(rt){const Ct=rt.weights;for(let Yt=0;Yt<kt;Yt++){const Lt=yt[Yt]==="accent"?x[Yt%x.length]:w[Yt%w.length],R=yt[Yt]==="accent"&&Yt%7===0?_[Yt%_.length]:y[Yt%y.length],Y=b[Yt%b.length],$=M[Yt%M.length];cs(p,Lt,R,Y,$,Ct),J.setColorAt(Yt,p)}J.instanceColor&&(J.instanceColor.needsUpdate=!0),cs(ke,C,A,S,P,Ct);for(let Yt=0;Yt<ot;Yt++)wt.setColorAt(Yt,ke);wt.instanceColor&&(wt.instanceColor.needsUpdate=!0),cs(Rt.color,T,k,I,L,Ct),cs(Wt.color,B,N,z,U,Ct),cs(Qt.color,H,W,at,vt,Ct),It.visible=Ct.winter<.72}return{group:s,aoSkipObjects:[J,wt,ut,D,G,It,Nt],treeSpecs:t,setDensity(rt){sn=et.clamp(rt,.35,1),G.count=Math.floor(ft*sn),It.count=Math.floor(_e*sn)},update(rt,Ct,Yt,Lt,R){if(qt.uTime.value=rt,qt.uSunColor.value.copy(Ct.sunColor),qt.uSkyColor.value.copy(Ct.skyTintColor),qt.uNight.value=Ct.nightFactor,qt.uCloudShadowStrength.value=(1-Ct.nightFactor)*(1-Ct.sunsetFactor*.45),R?(qt.uPlayerPos.value.copy(R),qt.uPlayerActive.value=1):qt.uPlayerActive.value=0,Lt){qt.uGrassRoot.value.copy(Lt.grassRootCol),qt.uGrassTip.value.copy(Lt.grassTipCol),qt.uGrassHeightScale.value=Lt.grassHeightScale;const tt=Math.round(Lt.value*40);tt!==He&&(He=tt,$e(Lt));const Z=Lt.weights;cs(Ie,ne,Vt,Jt,jt,Z),We.copy(Ie).lerp(me,Ct.nightFactor*(1-Z.winter*.75)),St.color.copy(We),St.size=et.lerp(.58,.92,Math.max(Z.spring,Math.max(Z.autumn,Z.winter)))}else St.color.copy(Vt).lerp(me,Ct.nightFactor);St.opacity=et.lerp(.48,.85,Ct.nightFactor);const Y=Lt?Lt.weights.spring*.4+Lt.weights.autumn*1.1+Lt.weights.winter*.8:0,$=X.attributes.position;for(let tt=0;tt<Ge;tt++){const Z=Yt.x+Qe[tt*3],Tt=Qe[tt*3+1],Ut=Y>.1?1.5+((Tt-rt*(.9+tt%4*.35)*Y)%18+18)%18:Tt+Math.sin(rt*.9+tt)*.9,Ht=Yt.z+Qe[tt*3+2];$.setXYZ(tt,Z+Math.sin(rt*.6+tt*.7)*1.6,Ut,Ht+Math.cos(rt*.5+tt)*1.6)}$.needsUpdate=!0}}}const _o=new E;function Wn(s,t,e,n,i,o){const r=2*Math.PI*i/4,a=Math.max(o-2*i,0),c=Math.PI/4;_o.copy(t),_o[n]=0,_o.normalize();const l=.5*r/(r+a),h=1-_o.angleTo(s)/c;return Math.sign(_o[e])===1?h*l:a/(r+a)+l+l*(1-h)}class se extends he{constructor(t=1,e=1,n=1,i=2,o=.1){if(i=i*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,i,i,i),i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new E,c=new E,l=new E(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new E,v=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Wn(g,c,"z","y",o,n),d[p+1]=1-Wn(g,c,"y","z",o,e);break;case 1:g.set(-1,0,0),d[p+0]=1-Wn(g,c,"z","y",o,n),d[p+1]=1-Wn(g,c,"y","z",o,e);break;case 2:g.set(0,1,0),d[p+0]=1-Wn(g,c,"x","z",o,t),d[p+1]=Wn(g,c,"z","x",o,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Wn(g,c,"x","z",o,t),d[p+1]=1-Wn(g,c,"z","x",o,n);break;case 4:g.set(0,0,1),d[p+0]=1-Wn(g,c,"x","y",o,t),d[p+1]=1-Wn(g,c,"y","x",o,e);break;case 5:g.set(0,0,-1),d[p+0]=Wn(g,c,"x","y",o,t),d[p+1]=1-Wn(g,c,"y","x",o,e);break}}}const Hu=dt({color:"#f4f0e6",rim:.9,roofMask:!1}),m_=dt({color:"#b48b5e",rim:.5,roofMask:!1}),g_=dt({color:"#385c78",rim:.7,roofMask:!1}),fc=dt({color:"#ffd43b",rim:.9,roofMask:!1}),Vu=dt({color:"#f6bc24",rim:.85,roofMask:!1}),v_=dt({color:"#ff7b24",rim:.7,roofMask:!1}),xl=dt({color:"#1b2230",rim:.1,roofMask:!1,warmCool:!1}),y_=dt({color:"#ffffff",rim:0,roofMask:!1,warmCool:!1,snow:!1}),Mo=dt({color:"#fafcff",rim:.95,roofMask:!1}),x_=dt({color:"#edf3fa",rim:.9,roofMask:!1}),w_=dt({color:"#f47b26",rim:.65,roofMask:!1});function cf(s){const t=new Pt,e=new V(new te(1.45,14,12),fc);e.scale.set(.95,.56,1.85),e.position.set(0,.42,-.15),e.castShadow=!0,t.add(e);const n=new V(new Oe(.55,1.15,8),Vu);n.rotation.x=-Math.PI*.34,n.position.set(0,.96,-2.55),n.castShadow=!0,t.add(n);for(const l of[-1,1]){const h=new V(new te(.65,10,8),Vu);h.scale.set(.32,.55,1.45),h.rotation.z=l*.22,h.position.set(l*1.28,.72,-.25),h.castShadow=!0,t.add(h)}const i=new V(new Zt(.46,.62,1.05,12),fc);i.rotation.x=.16,i.position.set(0,1.28,1.55),i.castShadow=!0,t.add(i);const o=new V(new te(.66,14,12),fc);o.scale.set(1.02,.96,1.06),o.position.set(0,2.02,1.72),o.castShadow=!0,t.add(o);const r=new V(new se(.66,.24,.62,2,.1),v_);r.position.set(0,1.88,2.38),r.castShadow=!0,t.add(r);for(const l of[-1,1]){const h=new V(new te(.11,8,8),xl);h.position.set(l*.36,2.15,2.18);const u=new V(new te(.04,6,6),y_);u.position.set(l*.39,2.2,2.26),t.add(h,u)}const a=new V(new se(1.18,.45,1.75,2,.1),s);a.position.set(0,.95,-.45),t.add(a);const c=new V(new te(.14,8,8),s);return c.position.set(0,.72,2.48),t.add(c),t.traverse(l=>l.layers.set(1)),t}function lf(s){const t=new Pt,e=new V(new te(1.42,14,12),Mo);e.scale.set(.88,.52,2.02),e.position.set(0,.42,-.1),e.castShadow=!0,t.add(e);const n=new Fi([new E(0,.75,1.85),new E(0,1.48,2.32),new E(0,2.25,1.98),new E(0,2.68,2.38)]),i=new V(new fs(n,14,.25,10,!1),Mo);i.castShadow=!0,t.add(i);const o=new V(new te(.36,12,10),Mo);o.scale.set(.88,.9,1.18),o.position.set(0,2.72,2.52),o.castShadow=!0,t.add(o);const r=new V(new Oe(.15,.56,8),w_);r.rotation.x=Math.PI*.54,r.position.set(0,2.62,2.98),t.add(r);const a=new V(new te(.11,8,8),xl);a.position.set(0,2.76,2.82),t.add(a);for(const h of[-1,1]){const u=new V(new te(.065,8,8),xl);u.position.set(h*.24,2.78,2.66),t.add(u);const d=new V(new te(.76,12,8),x_);d.scale.set(.28,.68,1.78),d.rotation.set(-.16,0,h*.18),d.position.set(h*1.18,.96,-.32),d.castShadow=!0;const f=new V(new Oe(.36,1.25,6),Mo);f.rotation.x=-Math.PI*.42,f.rotation.z=h*.14,f.position.set(h*.98,1.32,-2.18),t.add(d,f)}const c=new V(new Oe(.44,1.25,6),Mo);c.rotation.x=-Math.PI*.32,c.position.set(0,1.02,-2.75),t.add(c);const l=new V(new se(1.12,.42,1.85,2,.1),s);return l.position.set(0,.92,-.35),t.add(l),t.traverse(h=>h.layers.set(1)),t}function hf(s,t){const e=new Pt,n=new V(new se(2.15,.72,5.1,2,.28),Hu);n.position.set(0,.34,0),n.castShadow=!0,e.add(n);const i=new V(new Oe(1.1,1.85,8),Hu);i.rotation.x=Math.PI*.5,i.scale.set(1,1,.58),i.position.set(0,.38,3.25),i.castShadow=!0,e.add(i);const o=new V(new se(1.82,.16,4.5,1,.06),m_);o.position.set(0,.72,.02),e.add(o);const r=new V(new se(1.5,.82,2.7,2,.14),t);r.position.set(0,1.15,-.15),r.castShadow=!0,e.add(r);const a=dt({color:s,rim:1,roofMask:!1}),c=new V(new se(1.96,.28,3.55,2,.12),a);c.position.set(0,1.66,-.15),c.castShadow=!0,e.add(c);const l=new V(new se(2.2,.14,4.9,1,.05),g_);l.position.set(0,.58,0),e.add(l);const h=new V(new te(.16,8,8),t);return h.position.set(0,.78,3.85),e.add(h),e}function __(s,t,e,n){const i=new Pt;for(let l=-3;l<=3;l++){const h=new V(new Zt(.13,.13,2.8,8),e);h.rotation.x=Math.PI*.5,h.position.set(l*.28,.14,0),i.add(h)}const o=new Fi([new E(0,.35,-.45),new E(0,1.1,.45),new E(0,2.15,1.45),new E(0,2.65,2.05)]);i.add(new V(new fs(o,14,.48,10,!1),s));const r=new V(new se(1.05,.85,1.35,2,.25),s);r.position.set(0,2.75,2.45);const a=new V(new se(.76,.3,.9,2,.1),t);a.position.set(0,2.25,3),a.rotation.x=.25;const c=new V(new te(.28,12,12),n);return c.position.set(0,2.6,3.4),i.add(r,a,c),i}function M_(s,t,e,n,i,o=!1){const r=new Pt,a=o?2.35:2.45;for(let h=-3;h<=3;h++){const u=new V(new Zt(.13,.13,a,8),s);u.rotation.x=Math.PI*.5,u.position.set(h*.28,.14,0),u.castShadow=!0,r.add(u)}const c=new V(new se(1.9,.11,a*.84,1,.04),s);c.position.set(0,.23,0),r.add(c);const l=new V(new Zt(.035,.035,1.55,6),s);l.rotation.x=Math.PI*.5,l.position.set(0,.19,a*.5+.72),r.add(l);for(const h of[-.94,.94]){const u=new V(new he(.06,.06,a*.8),n);u.position.set(h,.24,0),r.add(u)}if(o){const h=new Fi([new E(0,.3,.8),new E(0,1.05,-.2),new E(0,2.28,-1.45)]),u=new V(new fs(h,14,.26,8,!1),t);u.castShadow=!0,r.add(u);const d=new V(new Oe(1.04,1.28,4),e);d.rotation.x=-Math.PI*.36,d.scale.set(.35,1,1.25),d.position.set(0,2.5,-1.62),r.add(d)}else{const h=new V(new Zt(.06,.06,1.9,8),s);h.position.set(0,1.08,0),r.add(h);const u=new V(new Oe(1.24,.46,8),e);u.position.set(0,2.06,0),u.castShadow=!0,r.add(u);const d=new V(new te(.14,8,8),t);d.position.set(0,2.31,0),r.add(d);const f=new V(new te(.21,10,10),i);f.position.set(0,1.72,0),r.add(f)}return r}function b_(){const s=new Pt,t=dt({color:"#ffe8b8",emissive:"#ffc46b",emissiveIntensity:0,rim:.4,roofMask:!1}),e=cw.map(U=>new Fi(U,!0)),i=[{routeIdx:0,kind:"duck",speed:.0105,phase:.08},{routeIdx:0,kind:"classic",canopyColor:"#e0604c",speed:.0105,phase:.58},{routeIdx:1,kind:"swan",speed:.0115,phase:.18},{routeIdx:1,kind:"duck",speed:.0115,phase:.68},{routeIdx:2,kind:"classic",canopyColor:"#4f8fd0",speed:.0095,phase:.12},{routeIdx:2,kind:"swan",speed:.0095,phase:.62}].map(U=>{const W=U.kind==="duck"?cf(t):U.kind==="swan"?lf(t):hf(U.canopyColor??"#f0c04a",t);return s.add(W),{mesh:W,curve:e[U.routeIdx],speed:U.speed,phase:U.phase}}),o=new Fi(lw,!0,"catmullrom",.45),r=o.getLength(),a=11,l=4.18/r,h=dt({color:"#be9244",rim:.75,roofMask:!1}),u=dt({color:"#f0aa2e",rim:1.1,roofMask:!1}),d=dt({color:"#dd3c26",rim:1,roofMask:!1}),f=dt({color:"#80d4ff",emissive:"#70d0ff",emissiveIntensity:.35,rim:.6,roofMask:!1}),g=dt({color:"#f28c2c",emissive:"#ff9632",emissiveIntensity:0,rim:.95,roofMask:!1}),v=dt({color:"#f5b23c",emissive:"#ffba42",emissiveIntensity:0,rim:.95,roofMask:!1}),m=dt({color:"#ffca4c",emissive:"#ffae38",emissiveIntensity:0,rim:.4,roofMask:!1}),p=dt({color:"#fff2cf",emissive:"#ffdf9a",emissiveIntensity:0,rim:.2,roofMask:!1}),w=[],x=[];let y=[];const _=new Pt,b=__(u,d,h,f);_.add(b),rf("dragon_raft_head",_,b,{rotY:Math.PI,onLoaded(U,W){y=W}}),s.add(_),w.push(_),x.push(new E);for(let U=1;U<a;U++){const W=M_(h,u,U%2===1?g:v,m,p,U===a-1);s.add(W),w.push(W),x.push(new E)}const M=[];for(let U=0;U<2;U++){const W=new ya("#ffb248",0,30,1.7);s.add(W),M.push(W)}const C=Array.from({length:8},()=>new be(0,0,0,0)),A=new E,S=new E,P=new E,k=new E;let T=.36,I=1e9;for(let U=0;U<240;U++){const W=U/240;if(o.getPointAt(W,A),o.getTangentAt(W,S),S.x>0&&A.x>24&&A.x<68&&A.z>4){const H=Math.hypot(A.x-50,A.z-20);H<I&&(I=H,T=W)}}let L=T,N=0;function B(U){let W=1,H=0;for(let at=0;at<a;at++){const vt=((L-at*l)%1+1)%1;if(o.getPointAt(vt,A),o.getTangentAt(vt,S),at===0){const ct=Math.hypot(S.x,S.z)||1;W=S.x/ct,H=S.z/ct}const j=Math.sin(U*2.2-at*.65)*.05,st=w[at];st.position.set(A.x,.08+j,A.z),st.rotation.set(Math.sin(U*1.9-at*.5)*.025,Math.atan2(S.x,S.z),0),x[at].copy(st.position)}C[6].set(x[0].x+W*2.1,x[0].z+H*2.1,W,H)}function z(U,W,H,at){N=U;const vt=et.smoothstep(H,.16,.92),j=Math.max(vt,at*.42),st=x[0],J=st.x>=64&&st.x<=100&&st.z>16?.0068:.0155;L=(L+W*J)%1,B(U),t.emissiveIntensity=vt*1.6,m.emissiveIntensity=j*2.2,p.emissiveIntensity=j*2.6,g.emissiveIntensity=j*.62,v.emissiveIntensity=j*.62;for(const yt of y)yt.emissiveIntensity=j*1.15;const wt=[0,5];for(let yt=0;yt<2;yt++){const Dt=x[wt[yt]];M[yt].position.set(Dt.x,Dt.y+2.6,Dt.z),M[yt].intensity=vt*20}for(let yt=0;yt<i.length;yt++){const Dt=i[yt],kt=(U*Dt.speed+Dt.phase)%1;Dt.curve.getPointAt(kt,P),Dt.curve.getTangentAt(kt,k),Dt.mesh.position.set(P.x,.06+Math.sin(U*2+yt)*.04,P.z),Dt.mesh.rotation.y=Math.atan2(k.x,k.z);const ot=Math.hypot(k.x,k.z)||1,ht=k.x/ot,F=k.z/ot;C[yt].set(P.x+ht*3.1,P.z+F*3.1,ht,F)}}return B(0),z(0,0,0,0),{group:s,raftWorldPositions:x,boatWakes:C,raftSegmentCount:a,boatCount:i.length,getDragonRaftCameraPose(U,W){const H=x[0],at=x[2],vt=H.x-at.x,j=H.z-at.z,st=Math.hypot(vt,j)||1,ct=vt/st,J=j/st;W.set(H.x-ct*3.5,2,H.z-J*3.5),U.set(H.x+ct*13-J*11.5,6.6,H.z+J*13+ct*11.5)},getDragonRaftRiderPose(U){const W=w[2];return U.set(W.position.x,W.position.y+.32,W.position.z),W.rotation.y},getNearestRaftSegmentDistance(U,W){let H=9999;for(let at=0;at<=9&&at<x.length;at++){const vt=x[at],j=Math.hypot(U-vt.x,W-vt.z);j<H&&(H=j)}return H},summonRaftApproachPier(){const U=x[0];o.getTangentAt(L,S),S.x>.2&&U.z>6&&U.x>=34&&U.x<=84||(L=T,B(N))},update:z}}function bo(s){const t=s.index?s.toNonIndexed():s;if(!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new de(new Float32Array(e*2),2))}return t.computeVertexNormals(),t}function Or(s,t){const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let o=0;o<n;o++)i[o*3]=e.r,i[o*3+1]=e.g,i[o*3+2]=e.b;return s.setAttribute("color",new de(i,3)),s}function S_(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d"),o=e.createLinearGradient(0,0,0,512);o.addColorStop(0,"#ffffff"),o.addColorStop(.5,"#e8f2fa"),o.addColorStop(1,"#cde0ee"),e.fillStyle=o,e.fillRect(0,0,512,512),e.fillStyle="rgba(255, 255, 255, 0.28)",e.beginPath(),e.moveTo(512*.12,0),e.lineTo(512*.42,0),e.lineTo(512*.14,512),e.lineTo(-512*.16,512),e.closePath(),e.fill(),i.fillStyle="#000000",i.fillRect(0,0,512,512);const r=8,a=512/r;for(let h=0;h<r;h++){const u=h*a;e.fillStyle="rgba(255, 255, 255, 0.45)",e.fillRect(0,u,512,5);const d=6,f=512/d;for(let g=0;g<d;g++){e.fillStyle="rgba(60, 82, 108, 0.22)",e.fillRect(g*f,u,3,a);const v=Math.sin((h+1.1)*31.7+(g+.3)*57.3)*43758.5453;if(v-Math.floor(v)>.56){const m=i.createLinearGradient(0,u+6,0,u+a-4);m.addColorStop(0,"#ffe4a8"),m.addColorStop(1,"#d99648"),i.fillStyle=m,i.fillRect(g*f+4,u+7,f-8,a-12)}}}const c=new nn(t);c.colorSpace=Te,c.wrapS=Ze,c.wrapT=Ze,c.anisotropy=8,c.needsUpdate=!0;const l=new nn(n);return l.colorSpace=Te,l.wrapS=Ze,l.wrapT=Ze,l.anisotropy=8,l.needsUpdate=!0,{map:c,emissiveMap:l}}function T_(s){const t=s.width??1280,e=s.height??220,n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d");i.clearRect(0,0,t,e);const o=s.fontSize??110;i.font=`800 ${o}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "SimHei", sans-serif`,i.textAlign="center",i.textBaseline="middle";const r=e*.52;s.glowColor&&(i.shadowColor=s.glowColor,i.shadowBlur=14);const a=Array.from(s.text),c=s.letterSpacing,l=a.map(f=>i.measureText(f).width),h=l.reduce((f,g)=>f+g,0)+c*Math.max(0,a.length-1);let u=(t-h)*.5;for(let f=0;f<a.length;f++){const g=u+l[f]*.5;s.strokeColor&&(i.lineWidth=8,i.strokeStyle=s.strokeColor,i.strokeText(a[f],g,r)),i.fillStyle=s.color,i.fillText(a[f],g,r),u+=l[f]+c}const d=new nn(n);return d.colorSpace=Te,d.wrapS=zn,d.wrapT=zn,d.anisotropy=8,d.needsUpdate=!0,d}function E_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);n.addColorStop(0,"rgba(255, 232, 178, 0.96)"),n.addColorStop(.32,"rgba(255, 192, 98, 0.65)"),n.addColorStop(.7,"rgba(255, 152, 58, 0.24)"),n.addColorStop(1,"rgba(255, 130, 40, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new nn(t);return i.colorSpace=Te,i}function A_(s,t,e,n,i=40){const o=t*.5,r=[],a=[],c=[],l=n-e;for(let u=0;u<=i;u++){const d=u/i,f=et.lerp(e,n,d),g=Wi(s,f)+.015,v=d*l/8;r.push(s-o,g,f,s+o,g,f),a.push(0,v,1,v)}for(let u=0;u<i;u++){const d=u*2;c.push(d,d+2,d+1,d+1,d+2,d+3)}const h=new Ae;return h.setAttribute("position",new ve(r,3)),h.setAttribute("uv",new ve(a,2)),h.setIndex(c),h.computeVertexNormals(),h}function C_(){const s=new Pt,t=S_(),e=gl(4),n=dt({vertexColors:!0,map:Qd(1),bumpMap:e,bumpScale:.035,roughness:.85,metalness:.02,envMapIntensity:.55,rim:.45,roofMask:!1}),i=dt({color:"#ffffff",vertexColors:!0,map:t.map,emissive:"#ffd286",emissiveMap:t.emissiveMap,emissiveIntensity:0,roughness:.14,metalness:.28,envMapIntensity:1.55,rim:.35,roofMask:!0,snow:!1}),o=dt({vertexColors:!0,bumpMap:e,bumpScale:.025,roughness:.82,metalness:.04,rim:.4,roofMask:!1}),r=dt({vertexColors:!0,bumpMap:e,bumpScale:.03,roughness:.8,metalness:.03,rim:.45,roofMask:!1}),a=dt({color:"#ebe3d3",map:ef(3),bumpMap:gl(6),bumpScale:.03,roughness:.88,metalness:.02,rim:.18,roofMask:!1}),c=[],l=[],h=[],u=[],d=[],f=new ae,g=new ri,v=new E,m=new E(1,1,1),p=(X,St,Nt,Vt,me,ne,Jt)=>{const jt=bo(St);jt.translate(Nt,Vt,me),jt.applyMatrix4(ne),Jt?Or(jt,Jt):X!==d&&!jt.attributes.color&&Or(jt,"#f6f0e4"),X.push(jt)},w={"ocean-office":{wall:"#f6f9fc",accent:"#dce5f0",trim:"#e8eff6",glass:"#72b2e6",roofHex:"#7aa3c8",roof:"crown",baySpacing:4.8},"chinese-slate":{wall:"#fbf8f2",accent:"#7c8691",trim:"#6b7580",glass:"#799bb4",roofHex:"#5e6a77",roof:"pitched",baySpacing:5.8},"terracotta-apt":{wall:"#e8b29b",accent:"#d4927a",trim:"#fbf3e8",glass:"#7ea2b3",roofHex:"#876862",roof:"pitched",baySpacing:5.2},"pearl-azure":{wall:"#f5f7fa",accent:"#d6e2ec",trim:"#edf2f7",glass:"#64a4d6",roofHex:"#8cb0cc",roof:"pergola",baySpacing:4.7},"slate-modern":{wall:"#dce4ea",accent:"#aebdc8",trim:"#f4f7f9",glass:"#6f99bc",roofHex:"#92a4b2",roof:"parapet",baySpacing:5.5},"ivory-mint":{wall:"#f7f4ea",accent:"#cfd9cf",trim:"#fcfbf7",glass:"#72aab6",roofHex:"#9ab0a8",roof:"pergola",baySpacing:6}},x=(X,St,Nt)=>{const Vt=X*.5+1.1,me=St*.5+1.1,ne=new rl;ne.moveTo(-me,0),ne.lineTo(0,Nt),ne.lineTo(me,0),ne.closePath();const Jt=new la(ne,{depth:Vt*2,bevelEnabled:!1}),jt=Jt.attributes.position;for(let ke=0;ke<jt.count;ke++){const Ie=jt.getX(ke),We=jt.getY(ke),He=jt.getZ(ke);jt.setXYZ(ke,-Vt+He,We,Ie)}return Jt.computeVertexNormals(),bo(Jt)},y=(X,St,Nt,Vt,me,ne,Jt,jt,ke,Ie,We=!0)=>{const He=bo(new he(Math.max(2,X-.55),Math.max(2,St-.6),Math.max(2,Nt-.55))),sn=He.attributes.uv;for(let Y=0;Y<sn.count;Y++)sn.setXY(Y,sn.getX(Y)*Math.max(1,X/9),sn.getY(Y)*Math.max(1,St/14));Or(He,jt.glass),He.translate(Vt,me+St*.5,ne),He.applyMatrix4(Jt),l.push(He);const $e=Math.min(2.6,X*.16),rt=Math.min(2.6,Nt*.16);for(const Y of[-1,1])for(const $ of[-1,1])p(c,new he($e,St,rt),Vt+Y*(X*.5-$e*.42),me+St*.5,ne+$*(Nt*.5-rt*.42),Jt,jt.wall);const Ct=Math.max(2,Math.round(X/jt.baySpacing));for(let Y=1;Y<Ct;Y++){const $=Vt-X*.5+Y/Ct*X,tt=ke?.44:1.02;p(c,new he(tt,St,Nt+.18),$,me+St*.5,ne,Jt,jt.wall)}const Yt=3.5,Lt=Math.max(2,Math.floor(St/Yt));for(let Y=1;Y<=Lt;Y++){const $=me+Y*Yt;if($>me+St+.1)break;const Z=Y%2===0||ke?.56:.28;if(p(h,new he(X+Z,.34,Nt+Z),Vt,$,ne,Jt,jt.trim),Ie&&!ke&&Y<Lt&&Y%2===1){const Tt=Math.min(X*.34,6.2);for(const Ut of[-1,1]){const Ht=Vt+(Y%4===1?1:-1)*X*.16,Kt=ne+Ut*(Nt*.5+.55);p(h,new he(Tt,.24,1.15),Ht,$-.12,Kt,Jt,jt.trim),p(u,new he(Tt-.1,.85,.16),Ht,$+.42,ne+Ut*(Nt*.5+1.05),Jt,jt.accent)}}}if(!We)return;const R=me+St;if(p(h,new he(X+.85,.52,Nt+.85),Vt,R+.26,ne,Jt,jt.trim),jt.roof==="pitched"){const Y=Math.min(4.2,Math.max(2.3,Math.min(X,Nt)*.22));p(u,x(X,Nt,Y),Vt,R+.5,ne,Jt,jt.roofHex),p(h,new he(X+2.2,.22,.45),Vt,R+Y+.5,ne,Jt,jt.trim)}else if(jt.roof==="crown"){const $=bo(new he(X*.72,3.8,Nt*.72));Or($,jt.glass),$.translate(Vt,R+.5+3.8*.5,ne),$.applyMatrix4(Jt),l.push($),p(h,new he(X*.82,.48,Nt*.82),Vt,R+.5+3.8+.24,ne,Jt,jt.trim)}else if(jt.roof==="pergola"){p(c,new he(X+.35,1,.5),Vt,R+.8,ne+Nt*.5-.1,Jt,jt.wall),p(c,new he(X+.35,1,.5),Vt,R+.8,ne-Nt*.5+.1,Jt,jt.wall),p(u,new he(X*.42,2,Nt*.44),Vt,R+1.2,ne,Jt,jt.accent);const Y=4;for(let $=0;$<Y;$++){const tt=Vt-X*.28+$/(Y-1)*(X*.56);p(h,new he(.32,.32,Nt*.74),tt,R+2.45,ne,Jt,jt.roofHex)}}else p(c,new he(X+.4,1.25,.6),Vt,R+.9,ne+Nt*.5-.1,Jt,jt.wall),p(c,new he(X+.4,1.25,.6),Vt,R+.9,ne-Nt*.5+.1,Jt,jt.wall),p(c,new he(.6,1.25,Nt),Vt+X*.5-.1,R+.9,ne,Jt,jt.wall),p(c,new he(.6,1.25,Nt),Vt-X*.5+.1,R+.9,ne,Jt,jt.wall),p(u,new he(X*.44,2.2,Nt*.48),Vt,R+1.3,ne,Jt,jt.accent),p(h,new he(X*.48,.36,Nt*.52),Vt,R+2.48,ne,Jt,jt.trim)},_=ql(),b=["ocean-office","pearl-azure","slate-modern"],M=["chinese-slate","terracotta-apt","pearl-azure","slate-modern","ivory-mint"];_.forEach((X,St)=>{const Nt=ue(X.x,X.z);v.set(X.x,Nt,X.z),g.setFromEuler(new On(0,X.rotY??0,0)),f.compose(v,g,m);const Vt=X.style==="glass-office",me=Math.abs(Math.round(X.x*13+X.z*7+St*5)),ne=Vt?b[me%b.length]:M[me%M.length],Jt=w[ne],jt=X.w+8.6,ke=X.d+8.2;p(d,new he(jt,.38,ke),0,.19,0,f),p(h,new he(jt+.4,.22,ke+.4),0,.11,0,f,Jt.trim);const Ie=Math.min(6.8,Math.max(5.2,X.h*.13)),We=X.w+3.8,He=X.d+3.4,sn={...Jt,wall:Jt.accent,accent:Jt.wall};y(We,Ie,He,0,.38,0,f,sn,!0,!1,!1),p(h,new he(We+1.4,.45,He+1.4),0,Ie+.55,0,f,Jt.trim);const $e=X.h-Ie;if(X.variant==="twin-crown"){const rt=X.w,Ct=X.d*.58;y(rt,$e,Ct,0,Ie+.38,-X.d*.18,f,Jt,Vt,!0,!0);const Yt=X.w*.48,Lt=X.d*.56,R={...Jt,wall:Jt.accent,accent:Jt.wall};y(Yt,$e*.82,Lt,0,Ie+.38,X.d*.28,f,R,Vt,!0,!0)}else if(X.variant==="l-wing"){y(X.w*.72,$e,X.d*.62,-X.w*.12,Ie+.38,-X.d*.16,f,Jt,Vt,!0,!0);const rt={...Jt,wall:Jt.accent,accent:Jt.wall};y(X.w*.52,$e*.74,X.d*.58,X.w*.24,Ie+.38,X.d*.18,f,rt,Vt,!0,!0)}else if(X.variant==="stepped-tower"){const rt=$e*.66,Ct=$e-rt;y(X.w,rt,X.d,0,Ie+.38,0,f,Jt,Vt,!0,!1),y(X.w*.72,Ct,X.d*.86,-X.w*.1,Ie+.38+rt,0,f,Jt,Vt,!0,!0)}else y(X.w,$e,X.d,0,Ie+.38,0,f,Jt,Vt,!0,!0)});const C=dt({color:"#ffe0a2",emissive:"#ffb84d",emissiveIntensity:0,rim:.45,roofMask:!1,snow:!1}),A=[w["chinese-slate"],w["pearl-azure"],w["slate-modern"],w["ivory-mint"]],S=(X,St,Nt,Vt,me,ne,Jt)=>{const jt=ue(X,St);v.set(X,jt,St),g.setFromEuler(new On(0,Nt,0)),f.compose(v,g,m);const ke=A[Jt%A.length];p(d,new he(Vt+6.4,.38,me+6.2),0,.19,0,f);for(let We=0;We<ne;We++){const He=Vt-We*4.2,sn=me-We*2.2,$e=3.9,rt=-We*1.1,Ct=.38+We*$e;y(He,$e,sn,0,Ct,rt,f,ke,!0,!1,We===ne-1),p(h,new he(He+1.8,.38,sn+1.8),0,Ct+$e,rt,f,ke.trim)}const Ie=new V(new se(Vt-.8,.36,.38,1,.1),C);Ie.position.set(X,jt+3.9,St+me*.5+.3),Ie.rotation.y=Nt,s.add(Ie)};Jo.forEach((X,St)=>{const Nt=Ii(X.x).nShore-16;S(X.x,Nt,X.yaw,X.w,X.d,X.tiers,St)}),Qo.forEach((X,St)=>{S(pi.x+X.lx,pi.z+X.lz,X.yaw,X.w,X.d,X.tiers,St+1)}),v.set(52,ue(52,-72),-72),g.identity(),f.compose(v,g,m),p(d,new Zt(16.5,17,.38,32),0,.19,0,f);const P=bo(new Zt(12.6,13,56,32)),k=P.attributes.uv;for(let X=0;X<k.count;X++)k.setXY(X,k.getX(X)*2.4,k.getY(X)*1.6);p(l,P,0,28.3,0,f,"#6eb0e4");for(let X=1;X<=16;X++)p(h,new Zt(13.45,13.45,.42,32),0,X*3.45,0,f,"#eaf1f8");if(p(c,new Zt(13.2,13.2,1.4,32),0,56.6,0,f,"#f7f9fc"),d.length>0){const X=new V(Tn(d,!1),a);X.receiveShadow=!0,s.add(X)}if(c.length>0){const X=new V(Tn(c,!1),n);X.castShadow=!0,X.receiveShadow=!0,s.add(X)}if(l.length>0){const X=new V(Tn(l,!1),i);X.castShadow=!0,X.receiveShadow=!0,s.add(X)}if(u.length>0){const X=new V(Tn(u,!1),r);X.castShadow=!0,X.receiveShadow=!0,s.add(X)}if(h.length>0){const X=new V(Tn(h,!1),o);X.castShadow=!0,X.receiveShadow=!0,s.add(X)}for(const X of Jd){const St=ue(X.x,X.z),Nt=new V(new he(X.plinthW,.38,X.plinthD),a);Nt.position.set(X.x,St+.19,X.z),Nt.rotation.y=X.rotY,Nt.receiveShadow=!0,Nt.layers.set(1),s.add(Nt),af(X.asset,{warmTint:X.tint}).then(Vt=>{if(!Vt)return;const me=Vt.clone();me.position.set(X.x,St+.38,X.z),me.rotation.y=X.rotY,me.scale.setScalar(X.scale),s.add(me)})}const T=new Pt;T.position.copy(ii),T.scale.setScalar(1.28),s.add(T);const I=new Pt;T.add(I);const L=dt({color:"#f6f2e8",rim:.72,roofMask:!1}),N=dt({color:"#88bde4",map:t.map,emissive:"#ffd286",emissiveMap:t.emissiveMap,emissiveIntensity:0,roughness:.14,metalness:.28,envMapIntensity:1.55,rim:.35,roofMask:!0,snow:!1}),B=new V(new Zt(15.6,15.8,13.2,36),N);B.position.set(-26,6.6,12),B.castShadow=!0,I.add(B);for(let X=0;X<4;X++){const St=new V(new Zt(17.5-X*.2,17.5,1,36),L);St.position.set(-26,3+X*3.35,12),I.add(St)}const z=new V(new Zt(7.2,12.6,58,28),N);z.position.set(14,39,-6),z.castShadow=!0,I.add(z);const U=new V(new se(17.2,44,15.6,2,.6),N);U.position.set(36,22,-8),U.castShadow=!0,I.add(U);let W=[];rf("admin_center",T,I,{onLoaded(X,St){W=St}});const H=T_({text:"濮阳市政服务中心",width:1280,height:220,color:"#d42a2a",strokeColor:"#fff8ec",glowColor:"#ff524a",fontSize:106,letterSpacing:16}),at=dt({color:"#ffffff",map:H,emissive:"#ff423c",emissiveMap:H,emissiveIntensity:0,transparent:!0,side:Re,rim:.2,roofMask:!1,snow:!1});at.alphaTest=.08;const vt=new Zt(17.95,17.95,2.5,32,1,!0,-Math.PI*.42,Math.PI*.68),j=new V(vt,at);j.position.set(-26,14.3,12),T.add(j);const st=dt({color:"#f3ede0",bumpMap:e,bumpScale:.035,roughness:.84,metalness:.02,rim:.52,roofMask:!1}),ct=tf(1,1),J=dt({color:"#ffffff",map:ct,rim:.08,roofMask:!1});J.polygonOffset=!0,J.polygonOffsetFactor=-2,J.polygonOffsetUnits=-2;const wt=dt({color:"#ffe09c",emissive:"#ffbe55",emissiveIntensity:0,rim:.4,roofMask:!1,snow:!1}),yt=[];for(const X of dn){const{zMin:St,zMax:Nt,nShore:Vt,sShore:me}=Ii(X),ne=me-Vt,Jt=(Vt+me)*.5,jt=new rl,ke=44;jt.moveTo(St,-2.2);for(let Lt=0;Lt<=ke;Lt++){const R=et.lerp(St,Nt,Lt/ke);jt.lineTo(R,Wi(X,R)-.14)}jt.lineTo(Nt,-2.2);const Ie=[{u0:-.45,u1:-.35,h:2.2},{u0:-.3,u1:-.175,h:3.3},{u0:-.13,u1:.13,h:4.7},{u0:.175,u1:.3,h:3.3},{u0:.35,u1:.45,h:2.2}];for(let Lt=Ie.length-1;Lt>=0;Lt--){const R=Ie[Lt],Y=Jt+R.u0*ne,$=Jt+R.u1*ne;jt.lineTo($,-2.2);const tt=14;for(let Z=0;Z<=tt;Z++){const Tt=Z/tt,Ut=et.lerp($,Y,Tt),Ht=Math.sin(Tt*Math.PI)*R.h;jt.lineTo(Ut,Math.max(-2.2,Ht))}jt.lineTo(Y,-2.2)}jt.closePath();const We=new la(jt,{depth:11.4,bevelEnabled:!1}),He=We.attributes.position;for(let Lt=0;Lt<He.count;Lt++){const R=He.getX(Lt),Y=He.getY(Lt),$=He.getZ(Lt);He.setXYZ(Lt,X-5.7+$,Y,R)}We.computeVertexNormals();const sn=new V(We,st);sn.castShadow=!0,sn.receiveShadow=!0,s.add(sn);const $e=new V(A_(X,10.6,St,Nt,42),J);$e.receiveShadow=!0,s.add($e);const rt=28,Yt=(Nt-St)/rt;for(let Lt=0;Lt<rt;Lt++){const R=St+(Lt+.5)*Yt,Y=Wi(X,R-Yt*.5),$=Wi(X,R+Yt*.5),tt=(Y+$)*.5,Z=Math.atan2($-Y,Yt);for(const Tt of[-5.78,5.78]){const Ut=new V(new he(.2,.2,Yt+.18),wt);Ut.position.set(X+Tt,tt-.38,R),Ut.rotation.x=-Z,s.add(Ut)}}for(let Lt=St+4;Lt<=Nt-4;Lt+=5){const R=Wi(X,Lt);yt.push({x:X-5.45,y:R+.42,z:Lt}),yt.push({x:X+5.45,y:R+.42,z:Lt})}}const Dt=new se(.34,.88,.34,1,.08),kt=new Be(Dt,st,Math.max(1,yt.length)),ot=new Ee;yt.forEach((X,St)=>{ot.position.set(X.x,X.y,X.z),ot.updateMatrix(),kt.setMatrixAt(St,ot.matrix)}),kt.castShadow=!0,s.add(kt);const ht=dt({color:"#b8452f",roughness:.68,rim:.55,roofMask:!1}),F=dt({color:"#d04632",roughness:.52,metalness:.05,envMapIntensity:.9,rim:.6,roofMask:!1}),Rt=dt({color:"#efc048",roughness:.26,metalness:.72,envMapIntensity:1.25,rim:.7,roofMask:!1}),ut=dt({color:"#ebe3d3",bumpMap:e,bumpScale:.03,roughness:.86,rim:.45,roofMask:!1}),Et=new Pt;Et.position.set(zs.x,ue(zs.x,zs.z),zs.z);const Mt=new V(new Zt(3.6,3.9,.52,6),ut);Mt.position.y=.26,Mt.receiveShadow=!0,Et.add(Mt);for(let X=0;X<6;X++){const St=X/6*Math.PI*2,Nt=new V(new Zt(.16,.18,2.85,8),ht);Nt.position.set(Math.cos(St)*2.55,1.82,Math.sin(St)*2.55),Nt.castShadow=!0,Et.add(Nt)}const Wt=new V(new Zt(2.1,2.1,1.75,6),ut);Wt.position.y=1.32,Wt.castShadow=!0,Et.add(Wt);const bt=(X,St,Nt)=>{const Vt=new Pt;Vt.position.y=Nt;const me=new V(new Oe(X,St,6),F);me.castShadow=!0,Vt.add(me);for(let ne=0;ne<6;ne++){const Jt=ne/6*Math.PI*2+Math.PI/6,jt=new V(new Oe(.32,.72,4),F);jt.position.set(Math.cos(Jt)*(X*.92),-St*.36,Math.sin(Jt)*(X*.92)),jt.rotation.order="YXZ",jt.rotation.y=-Jt+Math.PI*.5,jt.rotation.x=Math.PI*.36,Vt.add(jt)}return Vt};Et.add(bt(4,1.2,3.55)),Et.add(bt(2.55,1.1,4.48));const O=new V(new te(.24,10,10),Rt);O.position.y=5.15,Et.add(O),s.add(Et);const D=dt({color:"#b0875a",rim:.6,roofMask:!1}),Q=dt({color:"#fff2cf",emissive:"#ffbe5c",emissiveIntensity:0,rim:.4,roofMask:!1,snow:!1}),nt=new Pt;nt.position.copy(Fn),nt.rotation.y=Ma;const gt=new V(new se(4.4,.38,13.5,1,.1),D);gt.position.set(0,0,4.5),gt.castShadow=!0,gt.receiveShadow=!0;const it=new V(new se(26,.44,4.4,1,.1),D);it.position.set(0,0,-4.2),it.castShadow=!0,it.receiveShadow=!0,nt.add(gt,it);for(const X of[-2.05,2.05]){const St=new V(new Zt(.18,.21,3.6,8),ht);St.position.set(X,1.85,8.8),St.castShadow=!0,nt.add(St)}const Xt=new V(new se(5.2,.38,.5,1,.08),ht);Xt.position.set(0,3.45,8.8);const Ft=new V(new se(5.8,.3,1.2,1,.08),F);Ft.position.set(0,3.85,8.8),nt.add(Xt,Ft);for(const X of[-11.5,-4,4,11.5]){const St=new V(new Zt(.22,.25,2.3,8),D);St.position.set(X,.3,-6.2);const Nt=new V(new te(.25,10,10),Q);Nt.position.set(X,1.5,-6.2),nt.add(St,Nt)}const Ot=dt({color:"#ffe8b8",emissive:"#ffc46b",emissiveIntensity:0,rim:.4,roofMask:!1,snow:!1});for(let X=0;X<4;X++){const St=hf("#f0c04a",Ot);St.scale.setScalar(.95),St.position.set(-9.5+X*6.4,-.5,-8.5),St.rotation.y=Math.PI*.5,nt.add(St)}s.add(nt);const qt=new Pt;qt.position.set(247.5,.72,-36);const At=new V(new se(15,.44,4.6,1,.12),D);At.castShadow=!0,At.receiveShadow=!0,qt.add(At);for(const X of[-6.4,1.5])for(const St of[-2,2]){const Nt=new V(new Zt(.18,.22,2.1,8),D);if(Nt.position.set(X,.35,St),qt.add(Nt),X<0){const Vt=new V(new te(.24,10,10),Q);Vt.position.set(X,1.52,St),qt.add(Vt)}}s.add(qt);const G=new Pt,ft=ue(274,-44);G.position.set(274,ft,-44);const xt=new V(new Zt(7.5,8,.36,32),ut);xt.position.y=.18,xt.receiveShadow=!0,G.add(xt);const pt=new V(new Ln(7.2,.14,8,36),ut);pt.rotation.x=Math.PI*.5,pt.position.y=.36,G.add(pt);for(let X=0;X<4;X++){const St=X/4*Math.PI*2+Math.PI*.25,Nt=Math.cos(St)*6.5,Vt=Math.sin(St)*6.5,me=new V(new Zt(.16,.22,1.45,6),ut);me.position.set(Nt,.9,Vt);const ne=new V(new te(.26,10,10),Q);ne.position.set(Nt,1.75,Vt);const Jt=new V(new Oe(.45,.34,6),F);Jt.position.set(Nt,2.08,Vt),G.add(me,ne,Jt)}const Qt=new Pt;Qt.position.set(0,.36,0);const $t=new V(new se(1.5,.72,1.5,2,.1),ht);$t.position.y=.36,$t.castShadow=!0,Qt.add($t);for(const X of[-.36,.36])for(const St of[-.36,.36]){const Nt=new V(new Zt(.16,.16,.85,8),Rt);Nt.position.set(X,.82,St),Qt.add(Nt)}G.add(Qt),s.add(G);const ee=[];for(let X=-250;X<=340;X+=26){ee.push({x:X,y:ue(X,95.5),z:95.5,h:7.4,pool:30}),ee.push({x:X,y:ue(X,110),z:110,h:7.8,pool:36}),ee.push({x:X,y:ue(X,124.5),z:124.5,h:7.4,pool:30});const St=Ii(X);ee.push({x:X,y:ue(X,St.sShore+3.2),z:St.sShore+3.2,h:4.8,pool:18}),ee.push({x:X,y:ue(X,St.nShore-3.6),z:St.nShore-3.6,h:5,pool:22}),ee.push({x:X,y:ue(X,-143),z:-143,h:7.2,pool:28})}for(const X of dn)for(const St of[-36,-12,12,36]){const Nt=Wi(X,St);ee.push({x:X-5.45,y:Nt+.4,z:St,h:5.6,pool:16}),ee.push({x:X+5.45,y:Nt+.4,z:St,h:5.6,pool:16})}const q=dt({color:"#cfd8e2",roughness:.34,metalness:.55,envMapIntensity:1.05,rim:.45,roofMask:!1}),zt=dt({color:"#fff3d2",emissive:"#ffca6e",emissiveIntensity:0,rim:.2,roofMask:!1,snow:!1}),lt=new Be(new Zt(.1,.14,1,8),q,ee.length),_t=new Be(new te(.28,10,10),zt,ee.length),Gt=E_(),It=new Ve(1,1);It.rotateX(-Math.PI/2);const re=new je({map:Gt,transparent:!0,opacity:0,depthWrite:!1,blending:mn,polygonOffset:!0,polygonOffsetFactor:-2}),_e=new Be(It,re,ee.length);_e.visible=!1,ee.forEach((X,St)=>{ot.position.set(X.x,X.y+X.h*.5,X.z),ot.rotation.set(0,0,0),ot.scale.set(1,X.h,1),ot.updateMatrix(),lt.setMatrixAt(St,ot.matrix),ot.position.set(X.x,X.y+X.h+.14,X.z),ot.scale.setScalar(1),ot.updateMatrix(),_t.setMatrixAt(St,ot.matrix),ot.position.set(X.x,X.y+.18,X.z),ot.scale.set(X.pool,1,X.pool),ot.updateMatrix(),_e.setMatrixAt(St,ot.matrix)}),lt.instanceMatrix.needsUpdate=!0,_t.instanceMatrix.needsUpdate=!0,_e.instanceMatrix.needsUpdate=!0,s.add(lt,_t,_e);const Ge=[],xe=[[ii.x-26,oi+18,ii.z+32,"#ffe0a8",75,55],[ii.x+14,oi+32,ii.z+18,"#dcecff",95,65],[152,6,34,"#ffca78",75,45],[Fn.x,5,Fn.z,"#ffc472",55,42],[-70,9,0,"#ffd488",65,45],[32,9,0,"#ffd488",65,45]],Qe=xe.map(X=>X[5]);for(const[X,St,Nt,Vt,me]of xe){const ne=new ya(Vt,0,me,1.5);ne.position.set(X,St,Nt),s.add(ne),Ge.push(ne)}return s.traverse(X=>{X.layers.set(1)}),{group:s,setNightFactor(X){const St=et.smoothstep(X,.16,.92);i.emissiveIntensity=St*1.15,C.emissiveIntensity=St*1.4,at.emissiveIntensity=St*1.5,wt.emissiveIntensity=St*2,Q.emissiveIntensity=St*2.2,Ot.emissiveIntensity=St*1.6,zt.emissiveIntensity=St*2.4,re.opacity=St*.9,_e.visible=St>.01;for(const Nt of W)Nt.emissiveIntensity=St*1;for(let Nt=0;Nt<Ge.length;Nt++)Ge[Nt].intensity=St*Qe[Nt]}}}function R_(){const s=new Pt,t=["#f3efe4","#4f8fd0","#e0604c","#5cb39a","#f0c04a","#36506e"],e=dt({color:"#fff8de",emissive:"#ffefbd",emissiveIntensity:0,rim:.2,roofMask:!1}),n=dt({color:"#9c2222",emissive:"#ff2b2b",emissiveIntensity:0,rim:.2,roofMask:!1}),i=dt({color:"#2b4a64",roughness:.16,metalness:.22,envMapIntensity:1.35,rim:.5,roofMask:!1}),o=dt({color:"#22262e",roughness:.86,metalness:.04,rim:.15,roofMask:!1}),r=new se(1.66,.58,3.6,2,.16),a=new se(1.36,.52,1.95,2,.18),c=new Zt(.32,.32,.22,10);c.rotateZ(Math.PI*.5);const l=dn.flatMap(v=>[{start:new E(v-2.35,bn+.03,-142),end:new E(v-2.35,bn+.03,96),count:4,speed:10.2,getY:(m,p)=>Du(v,p)+.03},{start:new E(v+2.35,bn+.03,96),end:new E(v+2.35,bn+.03,-142),count:4,speed:9.8,getY:(m,p)=>Du(v,p)+.03}]),h=[{start:new E(380,bn+.03,99.45),end:new E(-340,bn+.03,99.45),count:10,speed:14.5},{start:new E(-340,bn+.03,104.55),end:new E(380,bn+.03,104.55),count:8,speed:13},{start:new E(380,bn+.03,115.45),end:new E(-340,bn+.03,115.45),count:8,speed:13.5},{start:new E(-340,bn+.03,120.55),end:new E(380,bn+.03,120.55),count:10,speed:14},...l],u=t.map(v=>dt({color:v,roughness:.24,metalness:.32,envMapIntensity:1.25,rim:.55,roofMask:!1})),d=[];let f=0;for(const v of h){const m=new E().subVectors(v.end,v.start),p=Math.atan2(m.x,m.z);for(let w=0;w<v.count;w++){const x=new Pt,y=u[f++%u.length],_=new V(r,y);_.position.y=.54,_.castShadow=!0;const b=new V(a,i);b.position.set(0,1,-.1),b.castShadow=!0,x.add(_,b);for(const P of[-.78,.78])for(const k of[-1.08,1.08]){const T=new V(c,o);T.position.set(P,.32,k),x.add(T)}const M=new V(new he(.32,.16,.08),e);M.position.set(-.5,.56,1.82);const C=M.clone();C.position.x=.5;const A=new V(new he(.34,.16,.08),n);A.position.set(-.5,.58,-1.82);const S=A.clone();S.position.x=.5,x.add(M,C,A,S),x.rotation.order="YXZ",x.rotation.y=p,x.traverse(P=>P.layers.set(1)),s.add(x),d.push({mesh:x,track:v,offset:w/v.count+f%7*.03})}}const g=new E;return{group:s,update(v,m){const p=et.smoothstep(m,.15,.9);e.emissiveIntensity=p*3,n.emissiveIntensity=p*2.5;for(const w of d){const x=w.track.start.distanceTo(w.track.end),y=(v*w.track.speed/Math.max(1,x)+w.offset)%1;if(w.mesh.position.lerpVectors(w.track.start,w.track.end,y),w.track.getY){const _=w.track.getY(w.mesh.position.x,w.mesh.position.z);w.mesh.position.y=_;const b=Math.min(1,y+1.8/Math.max(1,x));g.lerpVectors(w.track.start,w.track.end,b);const M=w.track.getY(g.x,g.z),C=Math.hypot(g.x-w.mesh.position.x,g.z-w.mesh.position.z);w.mesh.rotation.x=C>.01?-Math.atan2(M-_,C):0}}}}}function P_(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");e.clearRect(0,0,64,64);const n=e.createRadialGradient(64/2,64/2,.5,64/2,64/2,64*.34);n.addColorStop(0,"rgba(255,255,255,1.0)"),n.addColorStop(.35,"rgba(235,248,255,0.95)"),n.addColorStop(.68,"rgba(195,232,252,0.22)"),n.addColorStop(1,"rgba(180,220,248,0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new nn(t);return i.colorSpace=Te,i}function L_(){const s=new Pt;s.position.copy(fl);const t=new Fi(hw),e=dt({color:"#c8bea8",emissive:"#ffba4d",emissiveIntensity:0,rim:.6,roofMask:!1}),n=new V(new fs(t,80,.34,8,!1),e);n.layers.set(1),s.add(n);const i=[[new E(-25,.2,0),new E(-28,.2,6),new E(-23,.2,8)],[new E(-8,.2,5),new E(-10,.2,11),new E(-5,.2,13)],[new E(16,.2,4),new E(18,.2,10),new E(23,.2,11)],[new E(41,.22,0),new E(47,.22,-4),new E(48,.22,4)]];for(const T of i){const I=new V(new fs(new Fi(T),14,.22,6,!1),e);I.layers.set(1),s.add(I)}const o=dt({color:"#dce2e8",emissive:"#3ca4ff",emissiveIntensity:0,rim:.4,roofMask:!1});for(let T=0;T<18;T++){const I=T/17,L=new V(new he(.95,.42,.95),o);L.position.set(et.lerp(-44,44,I),.22,-13.5),L.layers.set(1),s.add(L)}const r=[];for(const T of Nr){const I=dt({color:"#cfd6de",emissive:T.color,emissiveIntensity:0,rim:.5,roofMask:!1});r.push(I);const L=new V(new Ln(T.r,.24,8,36),I);L.rotation.x=Math.PI*.5,L.position.copy(T.pos),L.layers.set(1),s.add(L)}const a=P_(),c=36,l=18,h=Nr.length*c*l+416,u=new Float32Array(h*3),d=new Float32Array(h*3),f=[];for(const T of Nr){const I=new K(T.color);for(let L=0;L<c;L++){const N=L/c*Math.PI*2,B=T.pos.x+Math.cos(N)*T.r,z=T.pos.z+Math.sin(N)*T.r,U=-Math.cos(N)*(T.r*.42),W=-Math.sin(N)*(T.r*.42);for(let H=0;H<l;H++)f.push({ox:B,oz:z,vx:U,vz:W,maxH:T.height*(.86+L%3*.11),phase:H/l+L%5*.04,nightColor:I})}}const g=new K("#ffd074");for(let T=0;T<26;T++){const I=t.getPointAt(T/25);for(let L=0;L<16;L++)f.push({ox:I.x,oz:I.z,vx:(T%2===0?1:-1)*.7,vz:T%3===0?-.6:.6,maxH:7.8+Math.sin(T*.75)*2.4,phase:L/16+T*.05,nightColor:g})}const v=new Ae;v.setAttribute("position",new de(u,3)),v.setAttribute("color",new de(d,3));const m=new ms({size:.56,map:a,vertexColors:!0,transparent:!0,opacity:.94,depthWrite:!1,blending:ji}),p=new qi(v,m);p.layers.set(1),s.add(p);const w=[];for(const T of Nr){const I=new K(T.color);for(let L=0;L<40;L++){const N=L/40*Math.PI*2;w.push({ox:T.pos.x+Math.cos(N)*T.r,oz:T.pos.z+Math.sin(N)*T.r,vx:-Math.cos(N)*(T.r*.44),vz:-Math.sin(N)*(T.r*.44),maxH:T.height*1.18*(.9+L%3*.09),phase:L%5*.18,nightColor:I})}}for(let T=0;T<48;T++){const I=t.getPointAt(T/47);w.push({ox:I.x,oz:I.z,vx:(T%2===0?1:-1)*.72,vz:T%3===0?-.6:.6,maxH:11.5+Math.sin(T*.65)*3.8,phase:T*.06,nightColor:g})}const x=12,y=w.length*x*2,_=new Float32Array(y*3),b=new Float32Array(y*3),M=new Ae;M.setAttribute("position",new de(_,3)),M.setAttribute("color",new de(b,3));const C=new io({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1,blending:ji}),A=new pa(M,C);A.layers.set(1),s.add(A);let S=1;const P=new K("#f4fbff"),k=new K;return{group:s,setParticleRatio(T){S=et.clamp(T,.4,1)},update(T,I){const L=et.smoothstep(I,.16,.92);e.emissiveIntensity=L*2.1,o.emissiveIntensity=L*1.8;for(const vt of r)vt.emissiveIntensity=L*2;const N=v.attributes.position,B=v.attributes.color,z=.78+.25*Math.sin(T*1.6),U=Math.floor(f.length*S);for(let vt=0;vt<f.length;vt++){if(vt>=U){N.setXYZ(vt,0,-50,0);continue}const j=f[vt],st=(T*.74+j.phase)%1,ct=j.maxH*z*4*st*(1-st);N.setXYZ(vt,j.ox+j.vx*st,.35+ct,j.oz+j.vz*st),k.copy(P).lerp(j.nightColor,L*.9),B.setXYZ(vt,k.r,k.g,k.b)}N.needsUpdate=!0,B.needsUpdate=!0,m.opacity=et.lerp(.84,.96,L);const W=M.attributes.position,H=M.attributes.color;let at=0;for(let vt=0;vt<w.length;vt++){const j=w[vt],st=z*(.9+.1*Math.sin(T*2.2+j.phase*6));k.copy(P).lerp(j.nightColor,L*.92);for(let ct=0;ct<x;ct++){const J=ct/x,wt=(ct+1)/x,yt=.35+j.maxH*st*4*J*(1-J),Dt=.35+j.maxH*st*4*wt*(1-wt);W.setXYZ(at,j.ox+j.vx*J,yt,j.oz+j.vz*J),H.setXYZ(at,k.r,k.g,k.b),at++,W.setXYZ(at,j.ox+j.vx*wt,Dt,j.oz+j.vz*wt),H.setXYZ(at,k.r,k.g,k.b),at++}}W.needsUpdate=!0,H.needsUpdate=!0,C.opacity=et.lerp(.76,.96,L)}}}function Gr(s){const t=s.index?s.toNonIndexed():s;return t.deleteAttribute("color"),t.attributes.normal||t.computeVertexNormals(),t}function D_(){const s=[],t=new te(.16,8,6);t.scale(.55,.72,2.2),t.translate(0,0,-.06),s.push(Gr(t));const e=new Oe(.085,.28,4);e.scale(.32,1,1),e.rotateX(Math.PI*.5+.34),e.translate(0,.045,.36),s.push(Gr(e));const n=new Oe(.075,.24,4);n.scale(.32,1,1),n.rotateX(Math.PI*.5-.34),n.translate(0,-.04,.35),s.push(Gr(n));for(const i of[-1,1]){const o=new Oe(.055,.16,4);o.scale(.28,1,.85),o.rotateZ(i*1.15),o.rotateY(i*.35),o.translate(i*.1,-.03,-.06),s.push(Gr(o))}return Tn(s,!1)}function I_(){const s=new Pt,t=D_(),e=[{cx:74,cz:42,rx:14,rz:7.5,count:22,baseDepth:-.52},{cx:22,cz:34,rx:11,rz:9,count:16,baseDepth:-.64},{cx:43,cz:26,rx:10,rz:8.5,count:14,baseDepth:-.68},{cx:-60,cz:34,rx:12,rz:8,count:14,baseDepth:-.62},{cx:-4,cz:40,rx:16,rz:6.5,count:16,baseDepth:-.5},{cx:160,cz:26,rx:16,rz:10,count:14,baseDepth:-.72},{cx:102,cz:-26,rx:13,rz:8,count:14,baseDepth:-.65}],n=[];for(let g=0;g<e.length;g++){const v=e[g];for(let m=0;m<v.count;m++){const p=g*37+m*13.7;n.push({cx:v.cx+Math.sin(p*1.9)*2.5,cz:v.cz+Math.cos(p*2.3)*2,rx:v.rx*(.55+m*7%5*.12),rz:v.rz*(.55+m*5%5*.12),baseDepth:v.baseDepth-m%4*.14,speed:.22+m%6*.045,phase:m/v.count*Math.PI*2+g*.9,figureEight:m%3===0,scale:.78+m%5*.14,x:v.cx,z:v.cz,y:v.baseDepth,yaw:0})}}const i=new Float32Array(n.length);for(let g=0;g<n.length;g++)i[g]=n[g].phase*2.3;t.setAttribute("aPhase",new oa(i,1));const o={value:0},r=new Mm({color:"#ffffff"});r.onBeforeCompile=g=>{g.uniforms.uFishTime=o,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
        uniform float uFishTime;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float tailMask = clamp((transformed.z + 0.25) * 1.15, 0.0, 1.0);
        transformed.x += sin(uFishTime * 6.8 + aPhase + transformed.z * 5.2) * 0.095 * tailMask * tailMask;`)},r.customProgramCacheKey=()=>"longhu-underwater-fish-v1";const a=new Be(t,r,n.length);a.layers.set(1),a.frustumCulled=!1;const c=["#3b6172","#4d7584","#587e8c","#3f6878","#dd7042","#466c7a","#e8a248","#e8dfd1"],l=new K,h=new Ee;for(let g=0;g<n.length;g++)l.set(c[g%c.length]),a.setColorAt(g,l);a.instanceColor&&(a.instanceColor.needsUpdate=!0),s.add(a);let u=null;const d=(g,v)=>{const m=g.cx+Math.cos(v)*g.rx,p=g.figureEight?g.cz+Math.sin(v*2)*g.rz*.68:g.cz+Math.sin(v)*g.rz;return[m,p]},f=(g,v=0,m=.016)=>{o.value=g;const p=et.lerp(1,.55,v);r.color.setRGB(p,p,p);const w=Math.min(.05,Math.max(.001,m)),x=Math.min(1,w*3.8),y=Math.min(1,w*4.5);for(let _=0;_<n.length;_++){const b=n[_],M=g*b.speed+b.phase;let[C,A]=d(b,M),S=b.baseDepth+Math.sin(g*1.4+b.phase)*.08;if(u&&u.strength>.02){const B=Math.hypot(b.cx-u.x,b.cz-u.z);if(B<72&&_%3!==2){const z=g*(1.25+_%4*.2)+b.phase*1.9,U=1.15+_%6*.55,W=u.x+Math.cos(z)*U,H=u.z+Math.sin(z)*U,at=u.strength*et.clamp(1.1-B/80,.45,1);C=et.lerp(C,W,at),A=et.lerp(A,H,at),S=et.lerp(S,-.26-_%3*.06,at)}}const P=C-b.x,k=A-b.z;g>0?(b.x+=P*x,b.z+=k*x):(b.x=C,b.z=A);const T=fe(b.x,b.z),I=ue(b.x,b.z)+.24,L=Math.min(-.24,Math.max(I,S)),N=T>-1.4?I-.55:L;if(b.y=g>0?et.lerp(b.y,N,y):N,Math.hypot(P,k)>.015){let z=Math.atan2(-P,-k)-b.yaw;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;b.yaw+=z*Math.min(1,w*7.5)}h.position.set(b.x,b.y,b.z),h.rotation.set(0,b.yaw,Math.sin(g*2.2+b.phase)*.07),h.scale.setScalar(b.scale),h.updateMatrix(),a.setMatrixAt(_,h.matrix)}a.instanceMatrix.needsUpdate=!0};return f(0,0,.016),{group:s,setFeedHotspot(g){u=g},update:f}}function N_(){const s=new Pt,t=dt({color:"#fbfdff",rim:.7,roofMask:!1,snow:!1}),e=dt({color:"#4c5e72",rim:.3,roofMask:!1,snow:!1}),n=dt({color:"#f48628",rim:.4,roofMask:!1,snow:!1}),i=new te(.24,8,6);i.scale(.62,.54,2.05);const o=new Oe(.18,.56,4);o.scale(1.1,1,.28),o.rotateX(-Math.PI*.5);const r=new Oe(.06,.26,4);r.rotateX(Math.PI*.5);const a=new he(.86,.055,.38),c=new Oe(.19,.72,4);c.scale(.32,1,.9),c.rotateZ(-Math.PI*.5);const h=[{cx:285,cz:-46,rx:32,rz:22,y:17.5,speed:.22,phase:0,dir:1,scale:1.12},{cx:282,cz:-44,rx:36,rz:24,y:19.2,speed:.21,phase:.45,dir:1,scale:1.05},{cx:289,cz:-48,rx:28,rz:19,y:15.8,speed:.24,phase:1.35,dir:1,scale:1},{cx:278,cz:-42,rx:48,rz:30,y:23,speed:.17,phase:2.2,dir:-1,scale:1.18},{cx:292,cz:-50,rx:44,rz:28,y:24.8,speed:.18,phase:2.75,dir:-1,scale:1.08},{cx:285,cz:-46,rx:58,rz:34,y:27.5,speed:.15,phase:3.9,dir:1,scale:1.22},{cx:274,cz:-38,rx:24,rz:17,y:14,speed:.26,phase:4.8,dir:1,scale:.96},{cx:296,cz:-52,rx:38,rz:25,y:21.4,speed:.19,phase:5.5,dir:-1,scale:1.1}].map(f=>{const g=new Pt,v=new V(i,t),m=new V(o,e);m.position.set(0,.02,-.56);const p=new V(r,n);p.position.set(0,.01,.54),g.add(v,m,p);const w=new Pt;w.position.set(.11,.04,.04);const x=new V(a,t);x.position.set(.42,0,0);const y=new V(c,e);y.position.set(1.12,0,-.05),w.add(x,y);const _=new Pt;_.position.set(-.11,.04,.04);const b=new V(a,t);b.position.set(-.42,0,0);const M=new V(c,e);return M.rotation.z=Math.PI*.5,M.position.set(-1.12,0,-.05),_.add(b,M),g.add(w,_),g.scale.setScalar(f.scale),g.traverse(C=>C.layers.set(1)),s.add(g),{group:g,leftWing:w,rightWing:_,cx:f.cx,cz:f.cz,rx:f.rx,rz:f.rz,baseY:f.y,speed:f.speed,phase:f.phase,direction:f.dir,px:f.cx+Math.cos(f.phase)*f.rx,py:f.y,pz:f.cz+Math.sin(f.phase)*f.rz,yaw:0}});let u=null;function d(f,g=0,v=.016){const m=g<.78;if(s.visible=m,!m)return;const p=Math.min(.05,Math.max(.001,v)),w=Math.min(1,p*2.4);for(let x=0;x<h.length;x++){const y=h[x],_=!!(u&&u.strength>.05&&x%2===0);let b,M,C;if(_&&u){const B=f*(.95+x%3*.14)+y.phase,z=5.5+x%3*2.2;b=et.lerp(y.cx+Math.cos(y.phase)*y.rx,u.x+Math.cos(B)*z,u.strength),C=et.lerp(y.cz+Math.sin(y.phase)*y.rz,u.z+Math.sin(B)*z,u.strength),M=et.lerp(y.baseY,2.8+x%4*.65+Math.sin(f*2.8+y.phase)*.55,u.strength)}else{const B=f*y.speed*y.direction+y.phase;b=y.cx+Math.cos(B)*y.rx,C=y.cz+Math.sin(B)*y.rz,M=y.baseY+Math.sin(f*1.1+y.phase*2)*1.1}const A=y.px,S=y.pz;f>0?(y.px=et.lerp(y.px,b,w),y.py=et.lerp(y.py,M,w),y.pz=et.lerp(y.pz,C,w)):(y.px=b,y.py=M,y.pz=C);const P=y.px-A,k=y.pz-S;if(Math.hypot(P,k)>.004){let z=Math.atan2(P,k)-y.yaw;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;y.yaw+=z*Math.min(1,p*6.5)}const T=(f*.35+y.phase*.4)%2.4,I=_||T<1.15,L=_?.92:I?Math.sin(T/1.15*Math.PI):.06,N=I?Math.sin(f*(_?14.5:11.5)+y.phase*3)*.58*L:.14+Math.sin(f*2+y.phase)*.04;y.leftWing.rotation.z=N,y.rightWing.rotation.z=-N,y.group.position.set(y.px,y.py+(I?.25:-.1),y.pz),y.group.rotation.y=y.yaw,y.group.rotation.z=-(_?1:y.direction)*.2,y.group.rotation.x=I?-.06:.04}}return d(0,0,.016),{group:s,setFeedHotspot(f){u=f},update:d}}function F_(){const s=new Pt,t=new Ee,e=dt({color:"#c4864b",roughness:.68,metalness:.02,rim:.4,roofMask:!1}),n=dt({color:"#c8cdd4",roughness:.84,metalness:.04,rim:.35,roofMask:!1}),i=new se(1.9,.14,.56,1,.04),o=new se(1.9,.42,.1,1,.03),r=new he(.14,.42,.48),a=[];for(let U=-225;U<=325;U+=28)dn.some(W=>Math.abs(U-W)<11)||Math.abs(U-Pn.x)<18||a.push({x:U,z:pn(U)+3.6,rotY:Math.PI});for(let U=0;U<6;U++){const W=U/6*Math.PI*1.15-Math.PI*.58;a.push({x:Pn.x+Math.cos(W)*12.2,z:Pn.z+Math.sin(W)*12.2,rotY:-W-Math.PI*.5})}const c=new Be(i,e,a.length),l=new Be(o,e,a.length),h=new Be(r,n,a.length*2);c.castShadow=!0,c.receiveShadow=!0,l.castShadow=!0,a.forEach((U,W)=>{const H=ue(U.x,U.z),at=Math.cos(U.rotY),vt=Math.sin(U.rotY);t.position.set(U.x,H+.46,U.z),t.rotation.set(0,U.rotY,0),t.scale.setScalar(1),t.updateMatrix(),c.setMatrixAt(W,t.matrix),t.position.set(U.x-vt*.24,H+.72,U.z-at*.24),t.rotation.set(-.14,U.rotY,0),t.updateMatrix(),l.setMatrixAt(W,t.matrix);for(let j=0;j<2;j++){const st=j===0?-.74:.74;t.position.set(U.x+at*st,H+.21,U.z-vt*st),t.rotation.set(0,U.rotY,0),t.updateMatrix(),h.setMatrixAt(W*2+j,t.matrix)}}),c.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,s.add(c,l,h);const u=new Oe(1.55,.62,8),d=new Zt(.045,.045,2.25,6),f=new Zt(.62,.62,.08,12),g=dt({roughness:.72,metalness:.02,rim:.45,roofMask:!1}),v=dt({color:"#e6eaef",roughness:.35,metalness:.55,envMapIntensity:1,rim:.3,roofMask:!1}),m=dt({color:"#f7f3ea",roughness:.58,metalness:.05,rim:.3,roofMask:!1}),p=[];for(let U=0;U<6;U++){const W=U/6*Math.PI*2+.35,H=Pn.x+Math.cos(W)*8.4,at=Pn.z+Math.sin(W)*8.4;p.push({x:H,y:ue(H,at),z:at})}for(const U of Jo){const H=Ii(U.x).nShore-16+U.d*.5+1.45,at=ue(U.x,H)+.38;p.push({x:U.x-U.w*.24,y:at,z:H}),p.push({x:U.x+U.w*.24,y:at,z:H})}for(const U of Qo){const W=pi.x+U.lx,H=pi.z+U.lz+U.d*.5+1.45;p.push({x:W,y:ue(W,H)+.38,z:H})}const w=["#f07868","#f5f0e2","#64b29c","#5ca2db","#f2b852"],x=new Be(u,g,p.length),y=new Be(d,v,p.length),_=new Be(f,m,p.length);x.castShadow=!0,_.castShadow=!0;const b=new K;p.forEach((U,W)=>{t.position.set(U.x,U.y+2.28,U.z),t.rotation.set(0,W*.65,0),t.scale.setScalar(1),t.updateMatrix(),x.setMatrixAt(W,t.matrix),b.set(w[W%w.length]),x.setColorAt(W,b),t.position.set(U.x,U.y+1.12,U.z),t.updateMatrix(),y.setMatrixAt(W,t.matrix),t.position.set(U.x,U.y+.72,U.z),t.updateMatrix(),_.setMatrixAt(W,t.matrix)}),x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),y.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,s.add(x,y,_);const M=dt({color:"#7e8690",roughness:.78,metalness:.12,rim:.35,roofMask:!1}),C=dt({color:"#fff1cc",emissive:"#ffbd58",emissiveIntensity:0,roughness:.3,rim:.2,roofMask:!1,snow:!1}),A=new se(.24,.72,.24,1,.04),S=new he(.2,.18,.2),P=[];for(let U=-236;U<=332;U+=22)dn.some(W=>Math.abs(U-W)<9.5)||(P.push([U,pn(U)+1.85]),P.push([U+6,kn(U)-2.05]));const k=new Be(A,M,P.length),T=new Be(S,C,P.length);k.castShadow=!0,P.forEach(([U,W],H)=>{const at=ue(U,W);t.position.set(U,at+.36,W),t.rotation.set(0,0,0),t.scale.setScalar(1),t.updateMatrix(),k.setMatrixAt(H,t.matrix),t.position.set(U,at+.8,W),t.updateMatrix(),T.setMatrixAt(H,t.matrix)}),k.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,s.add(k,T);const I=dt({color:"#e6523e",roughness:.48,metalness:.04,rim:.5,roofMask:!1}),L=dt({color:"#39414a",roughness:.42,metalness:.65,envMapIntensity:1.1,rim:.35,roofMask:!1}),N=new Ln(.32,.09,8,16),B=new Zt(.11,.14,.42,8),z=new Pt;z.position.copy(Fn),z.rotation.y=Ma;for(const U of[-10.5,-3.5,3.5,10.5]){const W=new V(B,L);W.position.set(U,.38,-2.3),z.add(W)}for(const U of[-8,8]){const W=new V(N,I);W.rotation.x=Math.PI*.5,W.position.set(U,.28,-5.8),z.add(W)}return s.add(z),s.traverse(U=>U.layers.set(1)),{group:s,setNightFactor(U){C.emissiveIntensity=et.smoothstep(U,.18,.88)*1.9}}}const pc=4,U_=9;function z_(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255, 255, 255, 0.92)"),e.addColorStop(.22,"rgba(220, 240, 255, 0.52)"),e.addColorStop(.65,"rgba(180, 225, 255, 0.16)"),e.addColorStop(1,"rgba(160, 215, 255, 0.0)"),t.fillStyle=e,t.fillRect(0,0,64,256),t.globalCompositeOperation="destination-in";const n=t.createLinearGradient(0,0,64,0);n.addColorStop(0,"rgba(255,255,255,0.65)"),n.addColorStop(.5,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0.65)"),t.fillStyle=n,t.fillRect(0,0,64,256);const i=new nn(s);return i.needsUpdate=!0,i}function B_(){const s=new Pt;s.position.copy(ii),s.scale.setScalar(1.28);const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=new nn(t);n.colorSpace=Te,n.wrapS=Ze,n.wrapT=zn;const i=new je({map:n,transparent:!0,opacity:0,blending:mn,depthWrite:!1,side:Re}),o=new V(new Zt(8.2,13.5,42,32,1,!0,-Math.PI*.36,Math.PI*.72),i);o.position.set(14,37,-6);const r=new V(new Ve(16.6,36),i);r.position.set(36,23,.75);const a=new V(new Zt(18.15,18.15,2.4,32,1,!0,-Math.PI*.42,Math.PI*.68),i);a.position.set(-26,10.6,12),s.add(o,r,a);const c=new je({color:"#ffd478",transparent:!0,opacity:0,blending:mn,depthWrite:!1}),l=new V(new Ln(18,.22,8,40),c);l.rotation.x=Math.PI*.5,l.position.set(-26,13.5,12);const h=new V(new he(17.8,.32,16.2),c);h.position.set(36,44.1,-8);const u=new V(new Ln(7.9,.24,8,32),c);u.rotation.x=Math.PI*.5,u.position.set(14,67.6,-6),s.add(l,h,u);const d=new Zt(4.2,.55,78,16,1,!0);d.translate(0,39,0);const f=z_(),v=[{pos:[-26,15,12],color:"#78d5ff",phase:0,baseTiltZ:.24,baseTiltX:.16},{pos:[14,67,-6],color:"#ffd67a",phase:1.7,baseTiltZ:-.22,baseTiltX:.18},{pos:[14,67,-6],color:"#9ee4ff",phase:3.4,baseTiltZ:.22,baseTiltX:.14},{pos:[36,44,-8],color:"#ff96c8",phase:4.9,baseTiltZ:-.25,baseTiltX:.16}].map(_=>{const b=new je({color:_.color,map:f,transparent:!0,opacity:0,blending:mn,depthWrite:!1,side:Re}),M=new V(d,b);return M.position.set(_.pos[0],_.pos[1],_.pos[2]),s.add(M),{mesh:M,mat:b,spec:_}});s.traverse(_=>{_.layers.set(1),_.frustumCulled=!1});let m=0,p=0,w=-1;function x(_,b){if(e.clearRect(0,0,512,256),_===0){const A=e.createLinearGradient(0,0,0,256);A.addColorStop(0,"#071c3a"),A.addColorStop(.55,"#0b3866"),A.addColorStop(1,"#10507a"),e.fillStyle=A,e.fillRect(0,0,512,256);for(let L=0;L<4;L++){e.beginPath();const N=175+L*18;e.moveTo(0,256);for(let B=0;B<=512;B+=16){const z=N+Math.sin(B*.022+b*(2.1+L*.35)+L*1.4)*14;e.lineTo(B,z)}e.lineTo(512,256),e.closePath(),e.fillStyle=L%2===0?"rgba(64, 214, 255, 0.24)":"rgba(255, 206, 102, 0.22)",e.fill()}const S=b*95%752-120,P=92+Math.sin(b*2.4)*20;for(let L=14;L>=0;L--){const N=S-L*13,B=P+Math.sin(b*4.5-L*.48)*16,z=L===0?15:Math.max(4,13-L*.65),U=e.createRadialGradient(N,B,1,N,B,z*1.6);U.addColorStop(0,L===0?"#fff6c8":"#ffd159"),U.addColorStop(.55,"rgba(255, 168, 42, 0.88)"),U.addColorStop(1,"rgba(255, 140, 20, 0)"),e.fillStyle=U,e.beginPath(),e.arc(N,B,z*1.6,0,Math.PI*2),e.fill()}const k=S+34,T=P-12+Math.cos(b*3.8)*6,I=e.createRadialGradient(k,T,1,k,T,20);I.addColorStop(0,"#ffffff"),I.addColorStop(.4,"#7cf0ff"),I.addColorStop(1,"rgba(100, 220, 255, 0)"),e.fillStyle=I,e.beginPath(),e.arc(k,T,20,0,Math.PI*2),e.fill()}else if(_===1){const A=e.createLinearGradient(0,0,512,256);A.addColorStop(0,"#1c1248"),A.addColorStop(.5,"#4b1644"),A.addColorStop(1,"#1a275c"),e.fillStyle=A,e.fillRect(0,0,512,256),e.strokeStyle="rgba(255, 210, 112, 0.24)",e.lineWidth=2;for(let k=0;k<10;k++){const T=(k*64+b*42)%576-32;e.beginPath(),e.moveTo(T,0),e.lineTo(T-44,256),e.stroke()}e.save(),e.font='bold 34px "Microsoft YaHei", "PingFang SC", sans-serif',e.textAlign="left",e.textBaseline="middle",e.shadowColor="#ffaa2b",e.shadowBlur=16,e.fillStyle="#ffe596";const S="中华龙都 · 河南濮阳 · 龙湖欢迎您   ",P=512-b*115%1032;e.fillText(S,P,256*.46),e.fillText(S,P+520,256*.46),e.restore();for(let k=0;k<16;k++){const T=k*32+6,I=18+Math.abs(Math.sin(b*4.2+k*.5))*42;e.fillStyle=k%2===0?"rgba(255, 198, 92, 0.65)":"rgba(255, 108, 148, 0.6)",e.fillRect(T,256-I,20,I)}}else if(_===2){const A=e.createLinearGradient(0,0,0,256);A.addColorStop(0,"#0a1438"),A.addColorStop(1,"#1c1042"),e.fillStyle=A,e.fillRect(0,0,512,256);const S=["rgba(86, 224, 255, 0.48)","rgba(176, 118, 255, 0.42)","rgba(255, 208, 102, 0.45)"];for(let P=0;P<3;P++){e.beginPath();for(let k=0;k<=512;k+=12){const T=78+P*30+Math.sin(k*.018+b*(1.8+P*.5)+P*2.1)*28;k===0?e.moveTo(k,T):e.lineTo(k,T)}e.lineWidth=18,e.strokeStyle=S[P],e.stroke()}for(let P=0;P<24;P++){const k=16+Math.abs(Math.sin(b*5.2+P*.45))*70,T=e.createLinearGradient(0,256-k,0,256);T.addColorStop(0,"#8ce8ff"),T.addColorStop(1,"#7c5cff"),e.fillStyle=T,e.fillRect(P*21+3,256-k,14,k)}}else{e.fillStyle="#091229",e.fillRect(0,0,512,256);for(let A=0;A<4;A++){const S=(b*.55+A*.25)%1,P=80+A*116,k=64+A%2*52,T=S*74,I=Math.max(0,1-S),L=14;for(let N=0;N<L;N++){const B=N/L*Math.PI*2+A*.4,z=P+Math.cos(B)*T,U=k+Math.sin(B)*T;e.fillStyle=N%2===0?`rgba(255, 224, 128, ${I.toFixed(2)})`:`rgba(116, 226, 255, ${I.toFixed(2)})`,e.beginPath(),e.arc(z,U,3.6,0,Math.PI*2),e.fill()}}e.fillStyle="rgba(255, 232, 168, 0.35)";for(let A=16;A<512;A+=32)for(let S=18;S<256;S+=32){const P=.5+.5*Math.sin(b*3.2+A*.1+S*.2);e.globalAlpha=.2+P*.65,e.fillRect(A-2,S-2,4,4)}e.globalAlpha=1}n.needsUpdate=!0}function y(_,b){const M=et.smoothstep(b,.14,.85),C=M>.01;if(s.visible=C,!C)return;p=(Math.floor(_/U_)+m)%pc,(_-w>=.06||w<0)&&(x(p,_),w=_),i.opacity=M*.92;const S=.68+.32*Math.sin(_*2.8);c.opacity=M*.85*S;const P=(p*.16+_*.03)%1;c.color.setHSL(.08+Math.sin(P*Math.PI*2)*.07,.9,.68);for(let k=0;k<v.length;k++){const T=v[k];T.mat.opacity=M*(.28+.08*Math.sin(_*1.9+T.spec.phase)),T.mesh.rotation.z=T.spec.baseTiltZ*Math.sin(_*.55+T.spec.phase),T.mesh.rotation.x=T.spec.baseTiltX*Math.cos(_*.42+T.spec.phase)}}return{group:s,aoSkipObjects:[s],update:y,cycleProgram(){return m=(m+1)%pc,w=-1,p=(p+1)%pc,p},getProgramIndex(){return p}}}const Wu=24,Xu=16,Hr=.55,So=9;function k_(){const s=new Pt,t=new Hl(.11,0),e=new Sn({color:"#ffcf6e",emissive:"#ffb238",emissiveIntensity:.25,roughness:.55}),n=[];for(let m=0;m<Wu;m++){const p=new V(t,e);p.visible=!1,p.layers.set(1),s.add(p),n.push({mesh:p,active:!1,startX:0,startY:1,startZ:0,endX:0,endZ:0,age:0,life:Hr+So,flightTime:Hr,phase:m*.7,splashed:!1})}const i=new qo(.22,.36,20);i.rotateX(-Math.PI*.5);const o=[];for(let m=0;m<Xu;m++){const p=new je({color:"#f2fbff",transparent:!0,opacity:0,depthWrite:!1,side:Re}),w=new V(i,p);w.visible=!1,w.layers.set(1),s.add(w),o.push({mesh:w,mat:p,active:!1,age:0,life:1.3})}let r=0,a=0,c=0,l=0,h=0,u=0;function d(m,p){const w=o[a%Xu];a++,w.active=!0,w.age=0,w.life=1.25,w.mesh.position.set(m,Se+.04,p),w.mesh.scale.setScalar(.5),w.mat.opacity=.72,w.mesh.visible=!0}function f(m,p){let w=m.x+Math.sin(p)*6.5,x=m.z+Math.cos(p)*6.5;if(fe(w,x)<=-1.4)return{x:w,z:x};const y=m.x,_=m.z,b=fe(y+1.5,_)-fe(y-1.5,_),M=fe(y,_+1.5)-fe(y,_-1.5),C=Math.hypot(b,M);if(C>.01){const A=-b/C,S=-M/C;for(let P=4;P<=26;P+=2){const k=y+A*P,T=_+S*P;if(fe(k,T)<=-2)return{x:k,z:T}}}return fe(y,_-10)<=-2?{x:y,z:_-10}:{x:76,z:36}}function g(m,p,w){const x=f(m,p);c=x.x,l=x.z,h=So+Hr,u=0;for(let y=0;y<12;y++){const _=n[r%Wu];r++;const b=y/12*Math.PI*2+Math.random()*.5,M=.4+Math.random()*2.2;_.active=!0,_.startX=m.x+Math.sin(p)*.45,_.startY=Math.max(Se+.9,m.y+1.25),_.startZ=m.z+Math.cos(p)*.45,_.endX=x.x+Math.cos(b)*M,_.endZ=x.z+Math.sin(b)*M,_.age=-y*.025,_.flightTime=Hr+Math.random()*.14,_.life=_.flightTime+So,_.phase=Math.random()*Math.PI*2,_.splashed=!1,_.mesh.position.set(_.startX,_.startY,_.startZ),_.mesh.scale.setScalar(.85+Math.random()*.45),_.mesh.visible=!0}return w?.playFeedSplash(),x}function v(m,p){h>0&&(h=Math.max(0,h-m),u+=m);for(let w=0;w<n.length;w++){const x=n[w];if(x.active&&(x.age+=m,!(x.age<0))){if(x.age>=x.life){x.active=!1,x.mesh.visible=!1;continue}if(x.age<x.flightTime){const y=x.age/x.flightTime,_=et.lerp(x.startX,x.endX,y),b=et.lerp(x.startZ,x.endZ,y),M=Math.sin(y*Math.PI)*2.35,C=et.lerp(x.startY,Se+.04,y)+M;x.mesh.position.set(_,C,b),x.mesh.rotation.set(p*5+x.phase,p*4,0)}else{x.splashed||(x.splashed=!0,d(x.endX,x.endZ));const y=x.age-x.flightTime,_=y>So-1.2?Math.max(0,(So-y)/1.2):1;x.mesh.position.set(x.endX+Math.sin(p*1.4+x.phase)*.14,Se+.04+Math.sin(p*3.4+x.phase)*.035,x.endZ+Math.cos(p*1.2+x.phase)*.14),x.mesh.scale.setScalar(_)}}}for(let w=0;w<o.length;w++){const x=o[w];if(!x.active)continue;if(x.age+=m,x.age>=x.life){x.active=!1,x.mesh.visible=!1;continue}const y=x.age/x.life;x.mesh.scale.setScalar(.55+y*5.2),x.mat.opacity=(1-y)*.65}}return{group:s,aoSkipObjects:[s],throwFood:g,getActiveHotspot(){if(h<=0)return null;const m=et.clamp(u/.8,0,1),p=et.clamp(h/1.4,0,1);return{x:c,z:l,strength:m*p}},update:v}}const O_=["粉荷花","金莲灯","青玉莲"],G_=["暖橘金","胭脂红","天青金"],H_=["#ff8db8","#ffd15c","#6be8d4"],V_=["#ff9e44","#ff5c6c","#7ad6ff"];function eo(s,t){return s.replace(/[\r\n\t]+/g," ").trim().slice(0,t)}function W_(s){try{const t=s.slice(-3).map(o=>({k:o.k==="sky"?"sky":"river",s:o.s===1||o.s===2?o.s:0,m:eo(o.m||"愿岁岁平安，龙湖晚风温柔",36),...o.a?{a:eo(o.a,12)}:{},x:Math.round(o.x*10)/10,z:Math.round(o.z*10)/10,h:Math.round(et.clamp(o.h,0,24)*10)/10})),e=JSON.stringify(t),n=new TextEncoder().encode(e);let i="";for(let o=0;o<n.length;o++)i+=String.fromCharCode(n[o]);return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}catch{return""}}function X_(s){if(!s||s.length>2048)return[];try{let t=s.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4!==0;)t+="=";const e=atob(t),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);const i=JSON.parse(new TextDecoder().decode(n));if(!Array.isArray(i))return[];const o=[];for(const r of i.slice(0,3)){if(!r||typeof r!="object")continue;const a=r,c=a.k==="sky"?"sky":"river",l=Number(a.s),h=l===1?1:l===2?2:0,u=eo(typeof a.m=="string"?a.m:"",36);if(!u)continue;const d=typeof a.a=="string"?eo(a.a,12):void 0,f=Number.isFinite(Number(a.x))?et.clamp(Number(a.x),-320,440):76,g=Number.isFinite(Number(a.z))?et.clamp(Number(a.z),-160,120):26,v=Number.isFinite(Number(a.h))?et.clamp(Number(a.h),0,24):21;o.push({k:c,s:h,m:u,...d?{a:d}:{},x:f,z:g,h:v})}return o}catch{return[]}}function Y_(){const s=document.createElement("canvas");s.width=64,s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(255, 244, 200, 0.95)"),e.addColorStop(.35,"rgba(255, 198, 108, 0.45)"),e.addColorStop(1,"rgba(255, 160, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new nn(s);return n.needsUpdate=!0,n}function j_(){const s=new Pt,t=new Pt,e=new Pt,n=new Pt;s.add(t,e,n);const i=Y_(),o=new Sn({color:"#2e7d52",roughness:.72,metalness:.02}),r=new Sn({color:"#fff6d6",emissive:"#ffbe55",emissiveIntensity:1.85,roughness:.35}),a=new Sn({color:"#3a2b1c",roughness:.85}),c=new Zt(.46,.44,.04,14),l=new te(.16,8,6);l.scale(.65,1.35,.32);const h=new Zt(.06,.07,.14,8),u=new Ve(1.75,1.75);u.rotateX(-Math.PI*.5);const d=new Zt(.46,.28,.88,8,1,!0),f=new Ko(.46,8);f.rotateX(-Math.PI*.5);const g=new Ln(.28,.022,6,8);g.rotateX(Math.PI*.5);const v=new te(.09,8,8),m=new Ve(1.85,1.85);function p(L,N=1){const B=new Pt,z=H_[L],U=new Sn({color:z,emissive:z,emissiveIntensity:.52,roughness:.45,side:Re}),W=new V(c,o);W.position.y=.02,B.add(W);for(let j=0;j<2;j++){const ct=j===0?.88:.48,J=j===0?.25:.16,wt=j===0?.12:.17;for(let yt=0;yt<6;yt++){const Dt=yt/6*Math.PI*2+j*.52,kt=new Pt;kt.rotation.y=Dt;const ot=new V(l,U);ot.position.set(0,wt,J),ot.rotation.x=ct,kt.add(ot),B.add(kt)}}const H=new V(h,r);H.position.y=.16,B.add(H);const at=new je({map:i,color:"#ffcf70",transparent:!0,opacity:.55,blending:mn,depthWrite:!1,side:Re}),vt=new V(u,at);return vt.position.y=.035,B.add(vt),B.scale.setScalar(N),B.traverse(j=>j.layers.set(1)),{mesh:B,haloMat:at}}function w(L,N=1){const B=new Pt,z=V_[L],U=new Sn({color:z,emissive:z,emissiveIntensity:1.35,roughness:.62,transparent:!0,opacity:.94,side:Re}),W=new V(d,U);W.position.y=.46;const H=new V(f,U);H.position.y=.9;const at=new V(g,a);at.position.y=.02;const vt=new V(v,r);vt.position.y=.14;const j=new je({map:i,color:"#ffbe62",transparent:!0,opacity:.42,blending:mn,depthWrite:!1,side:Re}),st=new V(m,j);st.position.y=.36;const ct=new V(m,j);return ct.rotation.y=Math.PI*.5,ct.position.y=.36,B.add(W,H,at,vt,st,ct),B.scale.setScalar(N),B.traverse(J=>J.layers.set(1)),{mesh:B,shellMat:U,haloMat:j}}const x=[],y=[],_=[];let b=1;[[62,18],[94,12],[116,-6],[48,-14],[-24,12],[138,16],[176,-12],[208,-22]].forEach(([L,N],B)=>{const z=p(B%3,1.05);z.mesh.position.set(L,Se+.04,N),t.add(z.mesh),x.push({id:`amb-r-${B}`,mesh:z.mesh,haloMat:z.haloMat,x:L,z:N,vx:Math.cos(B*1.4)*.22,vz:Math.sin(B*1.4)*.22,phase:B*.85,scale:1.05,featured:!1,isShared:!1,message:""})}),[[45,-18],[88,4],[122,-26],[168,-32],[218,-38],[-16,-24],[12,22],[104,-52],[254,-46],[68,-68]].forEach(([L,N],B)=>{const z=w(B%3,1.15),U=8+B*7.5%62;z.mesh.position.set(L,U,N),e.add(z.mesh),y.push({id:`amb-s-${B}`,mesh:z.mesh,shellMat:z.shellMat,haloMat:z.haloMat,x:L,y:U,z:N,spawnX:L,spawnZ:N,vy:1.35+B%4*.22,maxY:78+B%4*8,phase:B*1.1,scale:1.15,featured:!1,isShared:!1,message:""})});function A(L,N){const B=L.x+Math.sin(N)*4.5,z=L.z+Math.cos(N)*4.5;if(fe(B,z)<=-1.8)return{x:B,z};const U=L.x,W=L.z,H=fe(U+2,W)-fe(U-2,W),at=fe(U,W+2)-fe(U,W-2),vt=Math.hypot(H,at);if(vt>.01){const j=-H/vt,st=-at/vt;for(let ct=4;ct<=34;ct+=2){const J=U+j*ct,wt=W+st*ct;if(fe(J,wt)<=-2.2)return{x:J,z:wt}}}return{x:76,z:34}}function S(){const L=`${window.location.origin}${window.location.pathname}`,N=W_(_);return N?`${L}?lantern=${N}`:L}function P(L){const N=eo(L.message||"愿岁岁平安，龙湖晚风温柔",36),B=L.author?eo(L.author,12):void 0,z=`wish-${b++}`;if(L.kind==="river"){const ct=L.exactPos?{x:L.exactPos.x,z:L.exactPos.z}:A(L.originPos,L.yaw),J=p(L.style,1.38);J.mesh.position.set(ct.x,Se+.05,ct.z),n.add(J.mesh);const wt=fe(ct.x+2,ct.z)-fe(ct.x-2,ct.z),yt=fe(ct.x,ct.z+2)-fe(ct.x,ct.z-2),Dt=Math.hypot(wt,yt)||1,kt={id:z,mesh:J.mesh,haloMat:J.haloMat,x:ct.x,z:ct.z,vx:-wt/Dt*.42,vz:-yt/Dt*.42,phase:Math.random()*Math.PI*2,scale:1.38,featured:!0,isShared:!!L.isShared,message:N,author:B};x.push(kt);const ot={k:"river",s:L.style,m:N,...B?{a:B}:{},x:ct.x,z:ct.z,h:L.hours};return _.push(ot),_.length>3&&_.shift(),{lanternId:z,worldPos:J.mesh.position.clone(),shareUrl:S(),payload:ot}}const U=L.exactPos?L.exactPos.x:L.originPos.x+Math.sin(L.yaw)*2.2,W=L.exactPos?L.exactPos.z:L.originPos.z+Math.cos(L.yaw)*2.2,H=Math.max(Se+.6,ue(U,W)),at=L.exactPos?H+4.5:H+1.5,vt=w(L.style,1.48);vt.mesh.position.set(U,at,W),e.add(vt.mesh);const j={id:z,mesh:vt.mesh,shellMat:vt.shellMat,haloMat:vt.haloMat,x:U,y:at,z:W,spawnX:U,spawnZ:W,vy:1.65,maxY:88,phase:Math.random()*Math.PI*2,scale:1.48,featured:!0,isShared:!!L.isShared,message:N,author:B};y.push(j);const st={k:"sky",s:L.style,m:N,...B?{a:B}:{},x:U,z:W,h:L.hours};return _.push(st),_.length>3&&_.shift(),{lanternId:z,worldPos:vt.mesh.position.clone(),shareUrl:S(),payload:st}}function k(L,N,B){const z=et.smoothstep(B,.22,.72);t.visible=z>.02;const U=z>.02||y.some(W=>W.featured);e.visible=U,r.emissiveIntensity=1.45+Math.sin(L*9.5)*.25+z*.9;for(let W=0;W<x.length;W++){const H=x[W];if(!H.featured&&z<=.02)continue;const at=H.x+(H.vx+Math.sin(L*.35+H.phase)*.14)*N,vt=H.z+(H.vz+Math.cos(L*.28+H.phase)*.14)*N;if(fe(at,vt)<-1.4)H.x=at,H.z=vt;else{const J=fe(H.x+2,H.z)-fe(H.x-2,H.z),wt=fe(H.x,H.z+2)-fe(H.x,H.z-2),yt=Math.hypot(J,wt)||1;H.vx=-J/yt*.35,H.vz=-wt/yt*.35}Math.hypot(H.vx,H.vz)>.28&&(H.vx*=1-Math.min(.4,N*.18),H.vz*=1-Math.min(.4,N*.18)),H.mesh.position.set(H.x,Se+.045+Math.sin(L*2.1+H.phase)*.03,H.z),H.mesh.rotation.y=L*.18+H.phase,H.mesh.rotation.z=Math.sin(L*1.6+H.phase)*.045;const ct=H.featured?Math.max(.65,z):z;H.haloMat.opacity=ct*(.5+.14*Math.sin(L*4.5+H.phase))}for(let W=0;W<y.length;W++){const H=y[W],at=H.featured||z>.02;if(H.mesh.visible=at,!at)continue;H.y<H.maxY?(H.y+=H.vy*N,H.x+=Math.sin(L*.45+H.phase)*.65*N+.22*N,H.z+=Math.cos(L*.38+H.phase)*.52*N):H.featured?(H.x+=Math.sin(L*.4+H.phase)*.45*N,H.z+=Math.cos(L*.35+H.phase)*.45*N):(H.x=H.spawnX,H.z=H.spawnZ,H.y=4.5),H.mesh.position.set(H.x,H.y+Math.sin(L*1.7+H.phase)*.12,H.z),H.mesh.rotation.y=L*.16+H.phase,H.mesh.rotation.z=Math.sin(L*1.4+H.phase)*.05;const vt=.88+.14*Math.sin(L*8+H.phase*2),j=(H.featured?Math.max(.75,z):z)*vt;H.shellMat.emissiveIntensity=1.15*j+.35,H.haloMat.opacity=.42*j}}function T(){const L=[];for(const N of x)N.featured&&L.push({id:N.id,kind:"river",message:N.message,author:N.author,worldPos:N.mesh.position,isShared:N.isShared});for(const N of y)N.featured&&L.push({id:N.id,kind:"sky",message:N.message,author:N.author,worldPos:N.mesh.position,isShared:N.isShared});return L}function I(L,N,B){const z=T().find(H=>H.id===L);if(!z)return!1;const U=z.worldPos;B.set(U.x,U.y+.65,U.z);let W=1;for(const H of dn)if(Math.abs(U.x-H)<16){W=U.x>=H?1:-1;break}return z.kind==="river"?N.set(U.x+W*6.5,U.y+4.2,U.z+9.2):N.set(U.x+W*8.5,Math.max(4.5,U.y+1.8),U.z+11.5),!0}return{group:s,aoSkipObjects:[e,t,n],releaseLantern:P,getFeaturedLanterns:T,getLanternCameraPose:I,getShareUrl:S,update:k}}function K_(){const s=document.createElement("canvas");s.width=32,s.height=32;const t=s.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,16);e.addColorStop(0,"rgba(255, 255, 210, 1)"),e.addColorStop(.35,"rgba(210, 255, 110, 0.72)"),e.addColorStop(1,"rgba(160, 240, 80, 0)"),t.fillStyle=e,t.fillRect(0,0,32,32);const n=new nn(s);return n.needsUpdate=!0,n}function Z_(){const s=new Pt,t=new Ee,e=260,n=new Ve(.24,.16),i=new je({color:"#ffffff",transparent:!0,opacity:.9,side:Re,depthWrite:!1}),o=new Be(n,i,e);o.frustumCulled=!1;const r=["#ffc4d8","#ffd9e6","#ffadc8","#fff0f5"],a=new K,c=[];for(let I=0;I<e;I++){const L=I>215,N=L?285+Math.sin(I*2.1)*32:-220+I*23.7%520,B=L?-46+Math.cos(I*1.9)*16:I%2===0?pn(N)+6+I%19:kn(N)-6-I%17,z=1.6+I*3.7%13;c.push({x:N,y:z,z:B,baseX:N,baseZ:B,fallSpeed:.85+I%5*.16,swaySpeed:1.2+I%4*.35,swayAmp:1.4+I%3*.55,phase:I*.61,scale:.8+I%4*.18}),a.set(r[I%r.length]),o.setColorAt(I,a)}o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.visible=!1,s.add(o);const l=180,h=new Ae,u=new Float32Array(l*3),d=[];for(let I=0;I<l;I++){const L=I>=150,N=L?285+Math.sin(I*1.7)*28:-210+I*19.3%490,B=L?-46+Math.cos(I*2.3)*14:pn(N)+2.5+I*7.1%16,z=ue(N,B)+.55+I%5*.42;d.push({x:N,y:z,z:B,phase:I*.93,speed:.9+I%4*.25}),u[I*3]=N,u[I*3+1]=z,u[I*3+2]=B}h.setAttribute("position",new de(u,3));const f=new ms({size:1.1,map:K_(),color:"#dfff7e",transparent:!0,opacity:0,blending:mn,depthWrite:!1,sizeAttenuation:!0}),g=new qi(h,f);g.frustumCulled=!1,g.visible=!1,s.add(g);const v=240,m=new Ve(.28,.2),p=new je({color:"#ffffff",transparent:!0,opacity:.92,side:Re,depthWrite:!1}),w=new Be(m,p,v);w.frustumCulled=!1;const x=["#f0a832","#e46a34","#d94c2c","#f5c446"],y=[];for(let I=0;I<v;I++){const L=I>198,N=L?285+Math.cos(I*1.9)*32:-225+I*25.1%530,B=L?-46+Math.sin(I*2.1)*16:I%2===0?pn(N)+4+I%20:kn(N)-5-I%18,z=1.6+I*4.3%14;y.push({x:N,y:z,z:B,baseX:N,baseZ:B,fallSpeed:1.05+I%5*.18,swaySpeed:1.5+I%4*.4,swayAmp:1.8+I%3*.65,phase:I*.77,scale:.85+I%4*.2}),a.set(x[I%x.length]),w.setColorAt(I,a)}w.instanceColor&&(w.instanceColor.needsUpdate=!0),w.visible=!1,s.add(w);const _=dt({color:"#f8fbff",roughness:.82,rim:.7,roofMask:!1,snow:!1}),b=dt({color:"#ff7b24",roughness:.55,rim:.5,roofMask:!1,snow:!1}),M=dt({color:"#1e2430",roughness:.7,rim:.1,roofMask:!1,snow:!1}),C=["#e04f46","#2b4f82","#f2a23c","#c84b68","#3c689c","#e68c32"],A=new Pt,S=[[72,74,.3],[82.5,79.2,-.45],[-28,62,.15],[135,74,-.25],[-15,-62,3],[280,-44,-.8]],P=[];S.forEach(([I,L,N],B)=>{const z=new Pt,U=Math.max(Se+.5,ue(I,L));z.position.set(I,U,L),z.rotation.y=N;const W=dt({color:C[B%C.length],roughness:.65,rim:.55,roofMask:!1,snow:!1}),H=new V(new te(.56,12,10),_);H.position.y=.48,H.castShadow=!0;const at=new V(new te(.38,12,10),_);at.position.y=1.24,at.castShadow=!0;const vt=new V(new Ln(.35,.08,8,16),W);vt.rotation.x=Math.PI*.5,vt.position.y=.94;const j=new V(new he(.14,.42,.08),W);j.position.set(.18,.72,.28),j.rotation.set(.18,0,-.2);const st=new V(new Oe(.06,.28,6),b);st.rotation.x=Math.PI*.5,st.position.set(0,1.24,.44);for(const yt of[-.14,.14]){const Dt=new V(new te(.045,6,6),M);Dt.position.set(yt,1.32,.34),z.add(Dt)}const ct=new V(new Zt(.42,.42,.06,12),W);ct.position.y=1.54;const J=new V(new Zt(.24,.28,.32,12),W);J.position.y=1.72;const wt=new V(new te(.1,8,8),_);wt.position.y=1.9,z.add(H,at,vt,j,st,ct,J,wt),z.scale.setScalar(.001),A.add(z),P.push(z)}),A.visible=!1,s.add(A),s.traverse(I=>I.layers.set(1));function k(I,L,N,B,z){for(let U=0;U<L.length;U++){const W=L[U];W.y-=W.fallSpeed*B,W.y<Se+.15&&(W.y=13.5+U%5,W.x=W.baseX,W.z=W.baseZ);const H=W.x+Math.sin(N*W.swaySpeed+W.phase)*W.swayAmp,at=W.z+Math.cos(N*(W.swaySpeed*.85)+W.phase)*W.swayAmp*.75;t.position.set(H,W.y,at),t.rotation.set(N*1.8+W.phase,N*1.3+W.phase*.7,N*2.1+W.phase),t.scale.setScalar(W.scale*z),t.updateMatrix(),I.setMatrixAt(U,t.matrix)}I.instanceMatrix.needsUpdate=!0}function T(I,L,N,B){const z=B?.weights.spring??0,U=B?.weights.summer??1,W=B?.weights.autumn??0,H=B?.weights.winter??0,at=z>.04;o.visible=at,at&&(i.opacity=Math.min(.92,z*1.15),k(o,c,I,L,Math.min(1,z*1.4)));const vt=U>.04&&N.nightFactor>.22;if(g.visible=vt,vt){const ct=et.smoothstep(N.nightFactor,.22,.75),J=.72+.28*Math.sin(I*2.2);f.opacity=U*ct*.92*J;for(let wt=0;wt<l;wt++){const yt=d[wt];u[wt*3]=yt.x+Math.sin(I*yt.speed+yt.phase)*2.2,u[wt*3+1]=yt.y+Math.sin(I*yt.speed*1.4+yt.phase)*.65,u[wt*3+2]=yt.z+Math.cos(I*yt.speed*.9+yt.phase)*2.2}h.attributes.position.needsUpdate=!0}const j=W>.04;w.visible=j,j&&(p.opacity=Math.min(.94,W*1.15),k(w,y,I,L,Math.min(1,W*1.4)));const st=et.smoothstep(H,.3,.78);if(A.visible=st>.02,A.visible)for(let ct=0;ct<P.length;ct++){const J=1+Math.sin(I*2+ct)*.015;P[ct].scale.set(st*J,st,st*J)}}return{group:s,aoSkipObjects:[o,g,w],update:T}}function Vr(s,t,e,n,i=!1){const o=new Pt,r=dt({color:s,roughness:.72,rim:.55,roofMask:!1,snow:!1}),a=new V(new se(.42,.54,.26,2,.08),r);a.position.y=i?.62:.88,a.castShadow=!0;const c=new V(new te(.19,10,8),t);c.position.y=i?1.08:1.34,c.castShadow=!0;const l=new V(new te(.198,10,8,0,Math.PI*2,0,Math.PI*.58),e);l.position.set(0,.03,-.02),c.add(l);const h=new se(.12,.42,.12,1,.04);h.translate(0,-.18,0);const u=new V(h,r),d=new V(h,r);u.position.set(.28,i?.84:1.1,0),d.position.set(-.28,i?.84:1.1,0);const f=new se(.15,.52,.15,1,.04);f.translate(0,-.24,0);const g=new V(f,n),v=new V(f,n);return g.position.set(.11,i?.42:.62,0),v.position.set(-.11,i?.42:.62,0),i&&(g.rotation.x=-Math.PI*.45,v.rotation.x=-Math.PI*.45),o.add(a,c,u,d,g,v),{root:o,head:c,armL:u,armR:d,legL:g,legR:v}}function q_(){const s=new Pt,t=dt({color:"#ffdfc4",roughness:.72,rim:.4,roofMask:!1,snow:!1}),e=dt({color:"#262b36",roughness:.78,rim:.3,roofMask:!1,snow:!1}),n=dt({color:"#cfd6de",roughness:.78,rim:.35,roofMask:!1,snow:!1}),i=dt({color:"#39465a",roughness:.78,rim:.35,roofMask:!1,snow:!1}),o=["#e86f5c","#5a96d4","#f2ebd9","#9d7ad4","#e5a64b","#3e587a"],a=[{shore:"south",minX:-108,maxX:-12,zOffset:3.6,speed:2.3,startFrac:.25},{shore:"south",minX:46,maxX:138,zOffset:4.5,speed:3.1,startFrac:.55},{shore:"south",minX:-52,maxX:26,zOffset:4.8,speed:2,startFrac:.78},{shore:"south",minX:88,maxX:152,zOffset:3.5,speed:2.8,startFrac:.15},{shore:"north",minX:-78,maxX:20,zOffset:-3.6,speed:2.2,startFrac:.42},{shore:"north",minX:-36,maxX:58,zOffset:-3.8,speed:2.7,startFrac:.85}].map((p,w)=>{const x=Vr(o[w%o.length],t,e,i),y=et.lerp(p.minX,p.maxX,p.startFrac);return s.add(x.root),{fig:x,shore:p.shore,minX:p.minX,maxX:p.maxX,zOffset:p.zOffset,x:y,dir:w%2===0?1:-1,speed:p.speed,phase:w*1.4}}),c=dt({color:"#7a5230",roughness:.72,roofMask:!1}),l=dt({color:"#ef5340",emissive:"#ff6448",emissiveIntensity:.3,roofMask:!1,snow:!1}),h=new io({color:"#eaf5ff",transparent:!0,opacity:.65}),u=[];[{x:-26,coat:"#3e587a"},{x:126,coat:"#e5a64b"}].forEach((p,w)=>{const x=pn(p.x)+1.55,y=ue(p.x,x),_=Vr(p.coat,t,n,i,!0);_.root.position.set(p.x,y,x),_.root.rotation.y=Math.PI,_.armR.rotation.x=-.82,_.armL.rotation.x=-.35;const b=new V(new Zt(.018,.032,2.8,6),c);b.rotation.x=Math.PI*.34,b.position.set(0,.32,1.15),_.armR.add(b),s.add(_.root);const M=new V(new te(.11,8,8),l),C=pn(p.x)-3.6;M.position.set(p.x,Se+.04,C),s.add(M);const A=new Float32Array(6),S=new Ae;S.setAttribute("position",new de(A,3));const P=new qs(S,h);s.add(P),u.push({fig:_,bobber:M,line:P,lineArr:A,rodTipWorld:new E(p.x-.28,y+1.9,x-2.3),waterPos:new E(p.x,Se+.04,C),phase:w*2.1})});const d=["#ff6d6d","#58b8ff"],f=[{x:18,z:72,coat:"#e86f5c"},{x:148,z:82,coat:"#9d7ad4"}].map((p,w)=>{const x=ue(p.x,p.z),y=Vr(p.coat,t,e,i,!1);y.root.position.set(p.x,x,p.z),y.root.rotation.y=Math.PI*.92,y.armR.rotation.x=-1.25,s.add(y.root);const _=new Pt,b=dt({color:d[w],roughness:.52,rim:.6,side:Re,roofMask:!1,snow:!1}),M=new V(new Ve(1.15,1.35),b);M.rotation.z=Math.PI*.25,M.rotation.x=-.35;const C=new V(new Oe(.14,1.45,4),b);C.position.set(0,-1.05,.2),_.add(M,C),s.add(_);const A=new Float32Array(6),S=new Ae;S.setAttribute("position",new de(A,3));const P=new qs(S,h);return s.add(P),{fig:y,kiteGroup:_,line:P,lineArr:A,handWorld:new E(p.x-.28,x+1.32,p.z-.35),baseX:p.x,baseZ:p.z,phase:w*2.4}}),g=[];[-141,-85,85,141].forEach((p,w)=>{if(Math.abs(p-Pn.x)<18)return;const x=pn(p)+3.5,y=ue(p,x),_=Vr(o[(w+2)%o.length],t,e,i,!0);_.root.position.set(p,y+.14,x),_.root.rotation.y=Math.PI,s.add(_.root),g.push(_)}),s.traverse(p=>p.layers.set(1));function m(p,w,x,y){const _=x<.65&&y<.4;for(let b=0;b<a.length;b++){const M=a[b];M.x+=M.dir*M.speed*w,M.x>=M.maxX?(M.x=M.maxX,M.dir=-1):M.x<=M.minX&&(M.x=M.minX,M.dir=1);const C=(M.shore==="south"?pn(M.x):kn(M.x))+M.zOffset,A=ue(M.x,C);M.fig.root.position.set(M.x,A,C),M.fig.root.rotation.y=M.dir>0?Math.PI*.5:-Math.PI*.5;const S=Math.sin(p*(M.speed*3.1)+M.phase);M.fig.legL.rotation.x=S*.58,M.fig.legR.rotation.x=-S*.58,M.fig.armL.rotation.x=-S*.45,M.fig.armR.rotation.x=S*.45}for(let b=0;b<u.length;b++){const M=u[b],C=Math.sin(p*2.2+M.phase)>.88?Math.sin(p*18)*.08:0,A=M.waterPos.y+Math.sin(p*2.8+M.phase)*.03+C;M.bobber.position.y=A,M.fig.head.rotation.x=.12+Math.sin(p*.9+M.phase)*.05,M.lineArr[0]=M.rodTipWorld.x,M.lineArr[1]=M.rodTipWorld.y,M.lineArr[2]=M.rodTipWorld.z,M.lineArr[3]=M.waterPos.x,M.lineArr[4]=A+.08,M.lineArr[5]=M.waterPos.z,M.line.geometry.attributes.position.needsUpdate=!0}for(let b=0;b<f.length;b++){const M=f[b];if(M.kiteGroup.visible=_,M.line.visible=_,!_)continue;const C=M.baseX+Math.sin(p*.65+M.phase)*5.2,A=16.5+Math.sin(p*1.15+M.phase)*2.1,S=M.baseZ-14+Math.cos(p*.52+M.phase)*3.5;M.kiteGroup.position.set(C,A,S),M.kiteGroup.rotation.set(Math.sin(p*2.2+M.phase)*.12,Math.cos(p*.8+M.phase)*.25,Math.sin(p*1.6+M.phase)*.18),M.fig.head.rotation.x=-.35,M.fig.armR.rotation.x=-1.25+Math.sin(p*1.8+M.phase)*.12,M.lineArr[0]=M.handWorld.x,M.lineArr[1]=M.handWorld.y,M.lineArr[2]=M.handWorld.z,M.lineArr[3]=C,M.lineArr[4]=A,M.lineArr[5]=S,M.line.geometry.attributes.position.needsUpdate=!0}for(let b=0;b<g.length;b++)g[b].head.rotation.y=Math.sin(p*.7+b*1.5)*.28}return m(0,.016,0,0),{group:s,update:m}}const uf="puyang_longhu_cicada_v1",$_=[{name:"刚出土知了猴",rarity:"常见",bodyColor:"#8d5b32",glowColor:"#ffd27a",wingColor:"#c9a676"},{name:"抱树大金蝉",rarity:"肥美",bodyColor:"#b57b2e",glowColor:"#ffe066",wingColor:"#e5d49c"},{name:"蜕壳玉翅金蝉",rarity:"稀有",bodyColor:"#5ea872",glowColor:"#8effb8",wingColor:"#d9ffea"},{name:"龙湖百年金蝉王",rarity:"传说",bodyColor:"#f5b82e",glowColor:"#fff080",wingColor:"#fff6c2"}];function J_(){try{const s=localStorage.getItem(uf);if(!s)return 0;const t=JSON.parse(s);return typeof t.count=="number"?t.count:0}catch{return 0}}function Q_(s,t){try{localStorage.setItem(uf,JSON.stringify({count:s,lastName:t}))}catch{}}function tM(s){const t=new Pt,e=new Pt;e.visible=!1,t.add(e);const n=new Ee;t.add(n);const i=new Gd("#fff0cc",0,26,.42,.65,1.35);i.castShadow=!1,i.target=n,e.add(i);const o=new Sn({color:"#2b3340",roughness:.45,metalness:.65}),r=new V(new Zt(.055,.045,.24,10),o);r.rotation.x=Math.PI*.5;const a=new V(new Ko(.052,10),new je({color:"#fff8db"}));a.position.z=.125,e.add(r,a);const c=10.5,l=new Oe(1.75,c,28,1,!0);l.rotateX(-Math.PI*.5),l.translate(0,0,c*.5+.14);const h=new Ye({uniforms:{uColor:{value:new K("#ffe9b2")}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewPos);
        // 边缘软羽化：彻底消除三角锥侧边生硬斜线
        float edgeSoft = pow(abs(dot(n, v)), 1.65);
        // 沿光束向前（vUv.y: 1 靠近灯头 -> 0 光锥远端）柔和衰减
        float axialFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
        float alpha = edgeSoft * axialFade * 0.34;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,blending:mn,depthWrite:!1,side:Re}),u=new V(l,h);e.add(u);const d=s.filter(T=>T.x>=-70&&T.x<=155&&T.z>=54&&T.z<=92).sort((T,I)=>{const L=Math.hypot(T.x-62,T.z-64),N=Math.hypot(I.x-62,I.z-64);return L-N}),f=[];for(let T=0;T<d.length&&f.length<20;T++){const I=d[T];f.every(L=>Math.hypot(L.x-I.x,L.z-I.z)>6)&&f.push(I)}for(let T=0;T<d.length&&f.length<20;T++)f.includes(d[T])||f.push(d[T]);const g=new te(.11,10,8);g.scale(.86,.72,1.48);const v=new te(.032,6,6),m=new Oe(.075,.28,4);m.scale(.32,1,.75),m.rotateX(Math.PI*.56);const p=new se(.018,.09,.018,1,.005),w=new Pt,x=new je({color:"#ffe072",transparent:!0,opacity:.85,side:Re,depthWrite:!1,blending:mn}),y=new V(new qo(.24,.34,24),x);w.add(y),w.visible=!1,t.add(w);const _=f.map((T,I)=>{const L=I%10===9?3:I%5===4?2:I%2===1?1:0,N=$_[L],B=new Pt,z=new Sn({color:N.bodyColor,emissive:N.glowColor,emissiveIntensity:.14,roughness:.38,metalness:.35}),U=new Sn({color:N.wingColor,emissive:N.glowColor,emissiveIntensity:.08,transparent:!0,opacity:.82,roughness:.25}),W=new Sn({color:"#1b1410",roughness:.25}),H=new V(g,z);B.add(H);for(const J of[-1,1]){const wt=new V(v,W);wt.position.set(J*.068,.03,.12);const yt=new V(m,U);yt.position.set(J*.062,.068,-.05),yt.rotation.z=J*-.18,B.add(wt,yt);for(const Dt of[-.07,.01,.08]){const kt=new V(p,z);kt.position.set(J*.085,-.035,Dt),kt.rotation.z=J*.55,B.add(kt)}}const at=Math.atan2(66-T.x,72-T.z),vt=I<6?et.clamp(at*.45,-.55,.55):at,j=1.05+I%5*.22,st=T.scale??1;B.scale.setScalar(1.22),B.traverse(J=>J.layers.set(1)),t.add(B);const ct={id:I,treeX:T.x,treeZ:T.z,treeY:ue(T.x,T.z),treeScale:st,angle:vt,localY:j,climbDir:1,tier:N,caught:!1,illuminated:!1,mesh:B,bodyMat:z,worldPos:new E};return b(ct),ct});function b(T){const L=(.36-.22*et.clamp(T.localY/3.65,0,1))*T.treeScale+.045,N=Math.sin(T.angle),B=Math.cos(T.angle),z=T.treeX+N*L,U=T.treeY+T.localY*T.treeScale,W=T.treeZ+B*L;T.worldPos.set(z,U,W),T.mesh.position.copy(T.worldPos),T.mesh.rotation.set(-Math.PI*.5,0,0),T.mesh.rotateOnWorldAxis(Ee.DEFAULT_UP,T.angle)}e.traverse(T=>T.layers.set(1)),w.traverse(T=>T.layers.set(1));let M=!1,C=J_(),A=.8;const S=new E,P=new E;function k(T,I,L,N,B,z){const U=M&&B;e.visible=U,i.intensity=U?52:0;const W=L.x+Math.cos(N)*.32+Math.sin(N)*.42,H=L.y+1.24,at=L.z-Math.sin(N)*.32+Math.cos(N)*.42;U&&(e.position.set(W,H,at),e.rotation.order="YXZ",e.rotation.set(-.075,N,0),n.position.set(W+Math.sin(N)*10.5,H+.85,at+Math.cos(N)*10.5),P.set(Math.sin(N),.075,Math.cos(N)).normalize());let vt=null,j=9999,st=9999;for(let ct=0;ct<_.length;ct++){const J=_[ct];if(J.caught)continue;J.localY+=J.climbDir*T*.055,J.localY>2.35?(J.localY=2.35,J.climbDir=-1):J.localY<.65&&(J.localY=.65,J.climbDir=1),b(J);let wt=!1;if(U){S.subVectors(J.worldPos,e.position);const yt=S.length();yt<st&&(st=yt),yt>.2&&yt<=15&&(S.divideScalar(yt),S.dot(P)>.88&&(wt=!0,yt<j&&(j=yt,vt=J)))}J.illuminated=wt,J.bodyMat.emissiveIntensity=wt?1.65+Math.sin(I*9+ct)*.45:U?.28:.12}if(U&&vt&&j<=14){w.visible=!0,w.position.copy(vt.worldPos),w.position.x+=Math.sin(vt.angle)*.08,w.position.z+=Math.cos(vt.angle)*.08,w.rotation.set(0,vt.angle,0);const ct=.88+Math.sin(I*7.5)*.18;w.scale.setScalar(ct)}else w.visible=!1;U&&st<12.5&&(A-=T,A<=0&&(A=2.2,z?.playCicadaCue(et.clamp(1-st/13,.25,1))))}return{group:t,aoSkipObjects:[u,w],isFlashlightOn:()=>M,setFlashlightOn(T){M=T,T||(e.visible=!1,w.visible=!1,i.intensity=0)},toggleFlashlight(){return M=!M,M||(e.visible=!1,w.visible=!1,i.intensity=0),M},getTotalCaught:()=>C,getRemainingCount:()=>_.filter(T=>!T.caught).length,getNearestCatchable(T,I){let L=null,N=9999;for(let B=0;B<_.length;B++){const z=_[B];if(z.caught)continue;const U=Math.hypot(T.x-z.worldPos.x,T.z-z.worldPos.z),W=z.illuminated?7.5:3.8;if(U<=W){const H=z.illuminated?U*.5:U;H<N&&(N=H,L=z)}}return L?{id:L.id,tier:L.tier,distance:Math.hypot(T.x-L.worldPos.x,T.z-L.worldPos.z),illuminated:L.illuminated}:null},catchCicada(T,I){const L=_.find(B=>B.id===T&&!B.caught);if(!L)return null;L.caught=!0,L.illuminated=!1,L.mesh.visible=!1,C++,Q_(C,L.tier.name),I?.playCatchChime();let N=_.filter(B=>!B.caught).length;return N===0&&(_.forEach((B,z)=>{B.caught=!1,B.localY=.72+z%4*.25,B.mesh.visible=!0,b(B)}),N=_.length),{tier:L.tier,totalCaught:C,remaining:N}},update:k}}const Bs={willow:"金色垂柳",heart:"浪漫爱心",peony:"彩虹牡丹",dragon:"中华金龙"},eM=12,Qn=3600;function nM(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,1,64/2,64/2,64/2);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.28,"rgba(255, 245, 215, 0.92)"),n.addColorStop(.65,"rgba(255, 210, 140, 0.35)"),n.addColorStop(1,"rgba(255, 180, 90, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new nn(t);return i.colorSpace=Te,i}class iM{group=new Pt;rockets=[];sparkPos=new Float32Array(Qn*3);sparkVel=new Float32Array(Qn*3);sparkCol=new Float32Array(Qn*3);sparkBaseCol=new Float32Array(Qn*3);sparkAge=new Float32Array(Qn);sparkLife=new Float32Array(Qn);sparkGravity=new Float32Array(Qn);sparkDrag=new Float32Array(Qn);sparkGeo;sparkPoints;sparkCursor=0;burstLight;burstLightDecay=0;audioRef=null;showActive=!1;showElapsed=0;showNextIndex=0;showOrigin=new E(274,1.8,-44);showSchedule=[{time:0,ox:0,oz:0,style:"willow"},{time:.55,ox:-6,oz:3,style:"peony"},{time:1.15,ox:6,oz:-3,style:"heart"},{time:2,ox:0,oz:0,style:"dragon"},{time:2.85,ox:-8,oz:-2,style:"willow"},{time:3.4,ox:8,oz:2,style:"willow"},{time:4.3,ox:0,oz:2,style:"heart"},{time:5.1,ox:-5,oz:-4,style:"peony"},{time:5.8,ox:5,oz:4,style:"peony"},{time:6.7,ox:0,oz:0,style:"dragon"},{time:7.7,ox:-7,oz:3,style:"heart"},{time:8.4,ox:7,oz:-3,style:"willow"},{time:9.3,ox:-3,oz:0,style:"dragon"},{time:9.65,ox:3,oz:0,style:"peony"}];tmpCol=new K;tmpLaunchPos=new E;constructor(){for(let e=0;e<eM;e++)this.rockets.push({active:!1,pos:new E,vel:new E,age:0,fuse:1.1,style:"peony",color:new K("#ffd86b"),trailAccum:0});for(let e=0;e<Qn;e++)this.sparkAge[e]=999,this.sparkLife[e]=1,this.sparkPos[e*3+1]=-9999;this.sparkGeo=new Ae,this.sparkGeo.setAttribute("position",new de(this.sparkPos,3)),this.sparkGeo.setAttribute("color",new de(this.sparkCol,3));const t=new ms({map:nM(),size:3.15,vertexColors:!0,transparent:!0,opacity:1,depthWrite:!1,blending:mn,sizeAttenuation:!0,fog:!1});this.sparkPoints=new qi(this.sparkGeo,t),this.sparkPoints.layers.set(1),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=32,this.group.add(this.sparkPoints),this.burstLight=new ya("#ffd288",0,180,1.4),this.group.add(this.burstLight)}isShowActive(){return this.showActive}launch(t,e="peony",n){n&&(this.audioRef=n);const i=this.rockets.find(r=>!r.active);if(!i)return;i.active=!0,i.pos.copy(t),i.age=0,i.fuse=e==="dragon"?.72:.66+Math.random()*.1,i.style=e,i.trailAccum=0;const o=17.5+Math.random()*2.5;i.vel.set((Math.random()-.5)*3,o,(Math.random()-.5)*3),e==="willow"?i.color.set("#ffd978"):e==="heart"?i.color.set("#ff5c96"):e==="dragon"?i.color.set("#ffb838"):i.color.setHSL(Math.random(),.92,.65),this.audioRef?.playFireworkLaunch()}startShow(t,e){e&&(this.audioRef=e),this.showOrigin.copy(t),this.showActive=!0,this.showElapsed=0,this.showNextIndex=0}spawnSpark(t,e,n,i,o,r,a,c,l,h,u,d){const f=this.sparkCursor;this.sparkCursor=(this.sparkCursor+1)%Qn;const g=f*3;this.sparkPos[g]=t,this.sparkPos[g+1]=e,this.sparkPos[g+2]=n,this.sparkVel[g]=i,this.sparkVel[g+1]=o,this.sparkVel[g+2]=r,this.sparkBaseCol[g]=a,this.sparkBaseCol[g+1]=c,this.sparkBaseCol[g+2]=l,this.sparkCol[g]=a,this.sparkCol[g+1]=c,this.sparkCol[g+2]=l,this.sparkAge[f]=0,this.sparkLife[f]=h,this.sparkGravity[f]=u,this.sparkDrag[f]=d}burstRocket(t){const e=t.pos.x,n=t.pos.y,i=t.pos.z;if(this.burstLight.position.set(e,n,i),this.burstLight.color.copy(t.color),this.burstLight.intensity=110,this.burstLightDecay=1,this.audioRef?.playFireworkBurst(),t.style==="willow"){for(let l=0;l<175;l++){const h=Math.acos(1-2*(l+.5)/175),u=Math.PI*(1+Math.sqrt(5))*l+Math.random()*.15,d=13+Math.random()*11;this.tmpCol.setHSL(.11+Math.random()*.04,.92,.68+Math.random()*.2),this.spawnSpark(e,n,i,Math.sin(h)*Math.cos(u)*d,Math.cos(h)*d+3,Math.sin(h)*Math.sin(u)*d,this.tmpCol.r,this.tmpCol.g,this.tmpCol.b,2.1+Math.random()*.85,7.8,1.45)}return}if(t.style==="heart"){const l=Math.random()*Math.PI,h=Math.cos(l),u=Math.sin(l);for(let d=0;d<135;d++){const f=d/135*Math.PI*2,g=16*Math.pow(Math.sin(f),3),v=13*Math.cos(f)-5*Math.cos(2*f)-2*Math.cos(3*f)-Math.cos(4*f),m=1.05+d%2*.18,p=g*h*m,w=v*m+3.5,x=g*u*m+(Math.random()-.5)*2.4;this.tmpCol.setHSL(.93+(Math.random()-.5)*.05,.95,.65),this.spawnSpark(e,n,i,p,w,x,this.tmpCol.r,this.tmpCol.g,this.tmpCol.b,1.85+Math.random()*.45,5.2,1.35)}return}if(t.style==="dragon"){const l=Math.random()*Math.PI*2;for(let h=0;h<190;h++){const u=h/190,d=l+u*Math.PI*5,f=6+u*22,g=Math.cos(d)*f,v=Math.sin(d)*f,m=(u-.3)*18+Math.sin(u*Math.PI*4)*5;h%3===0?this.tmpCol.set("#ff4e32"):this.tmpCol.set("#ffd24a"),this.spawnSpark(e,n,i,g,m,v,this.tmpCol.r,this.tmpCol.g,this.tmpCol.b,2+Math.random()*.5,5.6,1.25)}return}const o=Math.random(),r=(o+.42)%1,a=185;for(let c=0;c<a;c++){const l=Math.acos(1-2*(c+.5)/a),h=Math.PI*(1+Math.sqrt(5))*c,u=c%3!==0,d=u?18+Math.random()*6:9.5+Math.random()*4;this.tmpCol.setHSL(u?(o+c%5*.05)%1:r,.95,.66),this.spawnSpark(e,n,i,Math.sin(l)*Math.cos(h)*d,Math.cos(l)*d+2,Math.sin(l)*Math.sin(h)*d,this.tmpCol.r,this.tmpCol.g,this.tmpCol.b,1.65+Math.random()*.55,6.5,1.5)}}update(t){if(this.showActive){for(this.showElapsed+=t;this.showNextIndex<this.showSchedule.length&&this.showElapsed>=this.showSchedule[this.showNextIndex].time;){const n=this.showSchedule[this.showNextIndex++];this.tmpLaunchPos.set(this.showOrigin.x+n.ox,this.showOrigin.y,this.showOrigin.z+n.oz),this.launch(this.tmpLaunchPos,n.style)}this.showNextIndex>=this.showSchedule.length&&this.showElapsed>12.2&&(this.showActive=!1)}for(const n of this.rockets)n.active&&(n.age+=t,n.vel.y-=9.5*t,n.pos.addScaledVector(n.vel,t),n.trailAccum+=t,n.trailAccum>=.022&&(n.trailAccum=0,this.spawnSpark(n.pos.x+(Math.random()-.5)*.25,n.pos.y,n.pos.z+(Math.random()-.5)*.25,(Math.random()-.5)*1.4,-3,(Math.random()-.5)*1.4,1,.84,.48,.38,4,1.2)),n.age>=n.fuse&&(n.active=!1,this.burstRocket(n)));this.burstLightDecay>0&&(this.burstLightDecay=Math.max(0,this.burstLightDecay-t*2.4),this.burstLight.intensity=110*this.burstLightDecay*this.burstLightDecay);let e=!1;for(let n=0;n<Qn;n++){const i=this.sparkAge[n],o=this.sparkLife[n];if(i>=o)continue;e=!0;const r=i+t;this.sparkAge[n]=r;const a=n*3;if(r>=o){this.sparkPos[a+1]=-9999,this.sparkCol[a]=0,this.sparkCol[a+1]=0,this.sparkCol[a+2]=0;continue}const c=Math.exp(-this.sparkDrag[n]*t);this.sparkVel[a]*=c,this.sparkVel[a+1]=this.sparkVel[a+1]*c-this.sparkGravity[n]*t,this.sparkVel[a+2]*=c,this.sparkPos[a]+=this.sparkVel[a]*t,this.sparkPos[a+1]+=this.sparkVel[a+1]*t,this.sparkPos[a+2]+=this.sparkVel[a+2]*t;const l=r/o,h=Math.pow(Math.max(0,1-l),1.45);this.sparkCol[a]=this.sparkBaseCol[a]*h,this.sparkCol[a+1]=this.sparkBaseCol[a+1]*h,this.sparkCol[a+2]=this.sparkBaseCol[a+2]*h}e&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0)}}const wl=new E(0,.36,-.04),zo=.135,ua=new E(0,.84,-.24),ea=new E(0,.82,.34),Bo=new E(.27,.26,-.14),sM=[{x:65,z:65,yaw:1.38,color:"cyan"},{x:91,z:72,yaw:-1.42,color:"yellow"},{x:39,z:62,yaw:.15,color:"cyan"},{x:-62,z:60,yaw:.22,color:"yellow"},{x:136,z:79,yaw:1.65,color:"cyan"},{x:186,z:86,yaw:-1.55,color:"yellow"}];function Yu(s,t,e){const n=new Pt,i=.34,o=new V(new Ln(i,.042,10,24),s);o.rotation.y=Math.PI*.5,o.castShadow=!0;const r=new V(new Ln(i-.036,.016,8,24),t);r.rotation.y=Math.PI*.5;const a=new V(new Zt(.038,.038,.09,10),t);a.rotation.z=Math.PI*.5,n.add(o,r,a);for(let c=0;c<6;c++){const l=new V(new Zt(.008,.008,i*1.85,6),e);l.rotation.x=c/6*Math.PI,n.add(l)}return n}function ti(s,t,e,n,i){const o=new E().subVectors(e,t),r=o.length();if(r<.001)return;const a=new V(new Zt(n,n,r,8),i);a.position.copy(t).addScaledVector(o,.5),a.quaternion.setFromUnitVectors(new E(0,1,0),o.normalize()),a.castShadow=!0,s.add(a)}class oM{group=new Pt;bikes=[];activeIndex=-1;darkTireMat=dt({color:"#202630",rim:.35,roofMask:!1,snow:!1});rimMetalMat=dt({color:"#d8e0ea",rim:.65,roofMask:!1,snow:!1});seatDarkMat=dt({color:"#2b323d",rim:.4,roofMask:!1,snow:!1});basketMat=dt({color:"#394557",rim:.55,roofMask:!1,snow:!1});frameCyanMat=dt({color:"#19b5fe",rim:.85,roofMask:!1,snow:!1});frameYellowMat=dt({color:"#ffd026",rim:.85,roofMask:!1,snow:!1});brassMat=dt({color:"#f2c14e",rim:.8,roofMask:!1,snow:!1});constructor(){sM.forEach(t=>{const e=ue(t.x,t.z),n=this.createBicycle(t.color==="cyan"?this.frameCyanMat:this.frameYellowMat);n.position.set(t.x,e,t.z),n.yaw=t.yaw,n.root.position.copy(n.position),n.root.rotation.y=t.yaw,this.bikes.push(n),this.group.add(n.root)})}createBicycle(t){const e=new Pt,n=new Pt;e.add(n);const i=.34,o=-.54,r=wl,a=new E(0,.74,-.22),c=ea,l=new E(0,.6,.4),h=new E(0,i,o);ti(n,r,a,.032,t),ti(n,r,l,.036,t),ti(n,new E(0,.66,-.18),c,.03,t),ti(n,c,l,.034,t);for(const B of[-.048,.048])ti(n,new E(B*.4,r.y,r.z),new E(B,h.y,h.z),.018,t),ti(n,new E(B*.4,.66,-.18),new E(B,h.y,h.z),.016,t);ti(n,a,ua,.022,this.rimMetalMat);const u=new V(new se(.2,.068,.28,2,.028),this.seatDarkMat);u.position.copy(ua),u.castShadow=!0,n.add(u);const d=Yu(this.darkTireMat,this.rimMetalMat,this.rimMetalMat);d.position.copy(h),n.add(d);const f=new V(new Ln(.39,.024,6,16,Math.PI*.75),t);f.rotation.y=Math.PI*.5,f.rotation.z=Math.PI*.12,f.position.copy(h),n.add(f);const g=new Pt;g.position.copy(r);const v=new V(new Zt(.11,.11,.025,16),this.rimMetalMat);v.rotation.z=Math.PI*.5,g.add(v);const m=B=>{const z=new V(new se(.025,zo+.02,.032,1,.01),this.rimMetalMat);z.position.set(B*.085,B*zo*.5,0),g.add(z);const U=new Pt;U.position.set(B*.145,B*zo,0);const W=new V(new se(.11,.03,.088,1,.01),this.seatDarkMat);return U.add(W),g.add(U),U},p=m(-1),w=m(1);n.add(g);const x=new Pt;x.position.copy(c),n.add(x);const y=new Pt;y.rotation.x=-.24,x.add(y);for(const B of[-.05,.05]){const z=new V(new Zt(.018,.015,.48,8),t);z.position.set(B,-.28,.02),y.add(z)}const _=Yu(this.darkTireMat,this.rimMetalMat,this.rimMetalMat);_.position.set(0,-.49,.04),y.add(_);const b=new E(0,.24,-.06);ti(x,new E(0,0,0),b,.02,this.rimMetalMat);for(const B of[-1,1]){const z=new E(B*.16,.26,-.085),U=new E(B*.22,Bo.y,-.115),W=new E(B*.32,Bo.y,-.165);ti(x,b,z,.015,this.rimMetalMat),ti(x,z,U,.015,this.rimMetalMat),ti(x,U,W,.024,this.seatDarkMat)}const M=new V(new te(.028,10,8),this.brassMat);M.position.set(.15,.28,-.085),x.add(M);const C=new V(new se(.28,.19,.22,2,.03),this.basketMat);C.position.set(0,.07,.18),C.castShadow=!0;const A=new V(new se(.3,.03,.24,1,.01),this.rimMetalMat);A.position.set(0,.16,.18),y.add(C,A);const S=dt({color:"#fff6d6",emissive:"#ffe07d",emissiveIntensity:0,rim:.2,roofMask:!1,snow:!1}),P=new V(new Zt(.038,.044,.08,10),this.seatDarkMat);P.rotation.x=Math.PI*.5,P.position.set(0,-.06,.14);const k=new V(new te(.034,10,8),S);k.position.set(0,-.06,.18);const T=new Oe(.95,3.6,16,1,!0);T.translate(0,-1.8,0),T.rotateX(-Math.PI*.55);const I=new je({color:"#fff2b8",transparent:!0,opacity:0,depthWrite:!1,side:Re,blending:mn}),L=new V(T,I);L.position.set(0,-.06,.2),L.visible=!1,y.add(P,k,L);const N=new V(new Zt(.012,.01,.36,6),this.rimMetalMat);return N.position.set(-.08,.18,-.14),N.rotation.z=.28,n.add(N),e.traverse(B=>{B.layers.set(1)}),{root:e,tiltGroup:n,steerGroup:x,frontWheel:_,rearWheel:d,crankGroup:g,pedalL:p,pedalR:w,kickstand:N,headlightCone:L,headlightBulbMat:S,position:new E,yaw:0,wheelAngle:0,pedalAngle:0,ridden:!1}}isRiding(){return this.activeIndex>=0}findNearestBike(t,e){let n=-1,i=e;for(let o=0;o<this.bikes.length;o++){if(this.bikes[o].ridden)continue;const r=Math.hypot(t.x-this.bikes[o].position.x,t.z-this.bikes[o].position.z);r<i&&(i=r,n=o)}return n<0?null:{index:n,dist:i,position:this.bikes[n].position}}mountBike(t){if(t<0||t>=this.bikes.length)return null;this.activeIndex>=0&&this.activeIndex!==t&&(this.bikes[this.activeIndex].ridden=!1),this.activeIndex=t;const e=this.bikes[t];return e.ridden=!0,e.kickstand.visible=!1,e.position}dismountActiveBike(t,e){if(this.activeIndex<0)return;const n=this.bikes[this.activeIndex];n.ridden=!1,n.position.copy(t),n.yaw=e,n.root.position.copy(t),n.root.rotation.y=e,n.tiltGroup.rotation.z=0,n.tiltGroup.rotation.x=0,n.steerGroup.rotation.y=0,n.kickstand.visible=!0,this.activeIndex=-1}updateActiveBike(t,e,n,i,o,r,a){if(this.activeIndex<0)return 0;const c=this.bikes[this.activeIndex];c.position.copy(t),c.yaw=e,c.root.position.copy(t),c.root.rotation.y=e,c.tiltGroup.rotation.z=o,c.tiltGroup.rotation.x=r,c.steerGroup.rotation.y=i;const h=n*a/.34;return c.wheelAngle+=h,c.frontWheel.rotation.x=c.wheelAngle,c.rearWheel.rotation.x=c.wheelAngle,c.pedalAngle+=h*.72,c.crankGroup.rotation.x=c.pedalAngle,c.pedalL.rotation.x=-c.pedalAngle,c.pedalR.rotation.x=-c.pedalAngle,c.pedalAngle}updateNightLights(t){const e=et.smoothstep(t,.25,.72);for(let n=0;n<this.bikes.length;n++){const i=this.bikes[n];i.headlightBulbMat.emissiveIntensity=e*(i.ridden?2.6:.85);const o=i.ridden&&e>.08;i.headlightCone.visible=o,o&&(i.headlightCone.material.opacity=e*.24)}}}class rM{root=new Pt;bodyPivot=new Pt;headPivot=new Pt;armL=new Pt;armR=new Pt;forearmL=new Pt;forearmR=new Pt;legL=new Pt;legR=new Pt;shinL=new Pt;shinR=new Pt;rodGroup=new Pt;controllerGroup=new Pt;controllerChestGroup=new Pt;constructor(){const t=dt({color:"#ffdfc4",rim:.48,roofMask:!1,snow:!1}),e=dt({color:"#262a34",rim:.45,roofMask:!1,snow:!1}),n=dt({color:"#f4f1e8",rim:.65,roofMask:!1,snow:!1}),i=dt({color:"#26436e",rim:.72,roofMask:!1,snow:!1}),o=dt({color:"#f4f3ef",rim:.72,roofMask:!1,snow:!1}),r=dt({color:"#457db8",rim:.78,roofMask:!1,snow:!1}),a=dt({color:"#eb6e4b",rim:.75,roofMask:!1,snow:!1}),c=dt({color:"#37475e",rim:.55,roofMask:!1,snow:!1}),l=dt({color:"#f7f8fa",rim:.6,roofMask:!1,snow:!1}),h=dt({color:"#3b6cb5",rim:.55,roofMask:!1,snow:!1}),u=dt({color:"#2b3648",rim:.65,roofMask:!1,snow:!1}),d=dt({color:"#c48954",rim:.6,roofMask:!1,snow:!1}),f=dt({color:"#1a202c",rim:0,roofMask:!1,snow:!1}),g=dt({color:"#ffffff",rim:0,roofMask:!1,snow:!1}),v=dt({color:"#ff9e9e",rim:0,roofMask:!1,snow:!1}),m=dt({color:"#262d3a",rim:.5,roofMask:!1,snow:!1}),p=dt({color:"#5ce1ff",emissive:"#38c8f5",emissiveIntensity:.9,rim:.2,roofMask:!1,snow:!1});this.root.add(this.bodyPivot);const w=[new mt(0,0),new mt(.24,.02),new mt(.27,.22),new mt(.25,.42),new mt(.28,.64),new mt(.21,.78),new mt(.11,.83),new mt(0,.83)],x=new Gl(w,20);x.scale(1.06,1,.76);const y=new V(x,o);y.position.y=.68,y.castShadow=!0,this.bodyPivot.add(y);const _=new te(.295,20,14,0,Math.PI*2,.12,Math.PI*.42);_.scale(1.04,.82,.76);const b=new V(_,r);b.position.y=1.25,b.castShadow=!0,this.bodyPivot.add(b);const M=new V(new Ln(.145,.052,10,20),r);M.rotation.x=Math.PI*.5,M.position.set(0,1.46,.01),this.bodyPivot.add(M);const C=new V(new te(.19,14,12),r);C.scale.set(1.15,.65,.72),C.position.set(0,1.42,-.17),this.bodyPivot.add(C);const A=new V(new se(.045,.56,.04,1,.015),a);A.position.set(0,1.06,.215),this.bodyPivot.add(A);const S=new Pt;S.position.set(0,1.08,-.25);const P=new V(new se(.38,.46,.2,3,.075),u);P.castShadow=!0;const k=new V(new se(.37,.12,.195,2,.04),d);k.position.y=-.18;const T=new V(new se(.28,.2,.08,2,.035),u);T.position.set(0,-.07,-.1),S.add(P,k,T);for(const ht of[-.14,.14]){const F=new V(new se(.07,.46,.04,1,.015),u);F.position.set(ht,.06,.34),F.rotation.x=.12,S.add(F)}this.bodyPivot.add(S),this.headPivot.position.set(0,1.5,.01),this.bodyPivot.add(this.headPivot);const I=new V(new Zt(.085,.1,.14,12),t);I.position.y=.02,this.headPivot.add(I);const L=new V(new te(.28,24,20),t);L.scale.set(1,1.04,.96),L.position.y=.25,L.castShadow=!0,this.headPivot.add(L);for(const ht of[-.27,.27]){const F=new V(new te(.055,10,10),t);F.scale.set(.55,.85,.7),F.position.set(ht,.23,-.01),this.headPivot.add(F)}const N=new V(new te(.032,10,10),t);N.position.set(0,.22,.275),this.headPivot.add(N);for(const ht of[-.095,.095]){const F=new V(new te(.036,12,10),f);F.scale.set(.9,1.15,.65),F.position.set(ht,.25,.25);const Rt=new V(new te(.012,8,8),g);Rt.position.set(ht+.012,.264,.268);const ut=new V(new se(.078,.018,.02,1,.008),e);ut.position.set(ht,.315,.245),ut.rotation.z=ht<0?.08:-.08;const Et=new V(new te(.042,10,8),v);Et.scale.set(1.25,.58,.38),Et.position.set(ht*1.68,.185,.23),this.headPivot.add(F,Rt,ut,Et)}const B=new V(new te(.292,20,16,0,Math.PI*2,.25,Math.PI*.58),e);B.position.set(0,.26,-.02),B.rotation.x=-.18,this.headPivot.add(B);for(const[ht,F,Rt,ut]of[[-.12,.37,.2,.34],[0,.39,.215,.06],[.12,.37,.2,-.34]]){const Et=new V(new Oe(.065,.14,8),e);Et.position.set(ht,F,Rt),Et.rotation.set(Math.PI*.78,0,ut),this.headPivot.add(Et)}const z=new Pt;z.position.set(0,.345,-.01),z.rotation.x=-.1;const U=new V(new te(.296,22,14,0,Math.PI*2,0,Math.PI*.52),n);U.scale.set(1.02,.9,1.04),U.castShadow=!0;const W=new V(new te(.299,18,12,-Math.PI*.28,Math.PI*.56,.08,Math.PI*.44),i);W.rotation.y=Math.PI*.5,W.scale.set(1.02,.9,1.04);const H=new Zt(.29,.31,.032,20,1,!1,-Math.PI*.34,Math.PI*.68);H.scale(.95,1,1.25);const at=new V(H,i);at.position.set(0,.015,.14),at.rotation.x=.16,at.castShadow=!0;const vt=new V(new te(.032,10,8),i);vt.position.y=.27,z.add(U,W,at,vt),this.headPivot.add(z);const j=new Zt(.072,.064,.28,12);j.translate(0,-.14,0);const st=new Zt(.06,.052,.26,12);st.translate(0,-.13,0);const ct=new te(.058,12,10);ct.translate(0,-.27,0);const J=(ht,F,Rt)=>{ht.position.set(Rt,1.37,.01);const ut=new V(new te(.078,12,10),r),Et=new V(j,o);Et.castShadow=!0,F.position.set(0,-.27,0);const Mt=new V(st,o);Mt.castShadow=!0;const Wt=new V(new Ln(.053,.015,8,14),r);Wt.rotation.x=Math.PI*.5,Wt.position.y=-.24;const bt=new V(ct,t);F.add(Mt,Wt,bt),ht.add(ut,Et,F),this.bodyPivot.add(ht)};J(this.armL,this.forearmL,-.32),J(this.armR,this.forearmR,.32);const wt=ht=>{const F=new V(new se(.24,.048,.14,2,.018),m),Rt=new V(new se(.12,.012,.075,1,.004),p);Rt.position.set(0,.025,.015);for(const ut of[-.08,.08]){const Et=new V(new Zt(.008,.01,.032,8),g);Et.position.set(ut,.036,.01);const Mt=new V(new Zt(.005,.007,.11,6),m);Mt.position.set(ut*.68,.055,-.065),Mt.rotation.x=-.35,ht.add(Et,Mt)}ht.add(F,Rt)};wt(this.controllerChestGroup),this.controllerChestGroup.position.set(0,1.13,.34),this.controllerChestGroup.rotation.x=.28,this.controllerChestGroup.visible=!1,this.bodyPivot.add(this.controllerChestGroup),wt(this.controllerGroup),this.controllerGroup.scale.setScalar(.82),this.controllerGroup.position.set(0,-.28,.06),this.controllerGroup.rotation.set(Math.PI*.48,0,0),this.forearmR.add(this.controllerGroup);const yt=new Zt(.095,.078,.34,12);yt.translate(0,-.17,0);const Dt=new Zt(.076,.064,.34,12);Dt.translate(0,-.17,0);const kt=(ht,F,Rt)=>{ht.position.set(Rt,.7,0);const ut=new V(new te(.095,12,10),c),Et=new V(yt,c);Et.castShadow=!0,F.position.set(0,-.34,0);const Mt=new V(Dt,c);Mt.castShadow=!0;const Wt=new V(new se(.145,.1,.25,2,.04),h);Wt.position.set(0,-.34,.04);const bt=new V(new se(.155,.04,.265,2,.02),l);bt.position.set(0,-.38,.045),F.add(Mt,Wt,bt),ht.add(ut,Et,F),this.bodyPivot.add(ht)};kt(this.legL,this.shinL,-.13),kt(this.legR,this.shinR,.13);const ot=new V(new Zt(.022,.04,2.45,8),dt({color:"#c49648",snow:!1,roofMask:!1}));ot.rotation.x=Math.PI*.36,ot.position.set(0,.28,.96),this.rodGroup.add(ot),this.rodGroup.position.set(0,-.24,.06),this.rodGroup.visible=!1,this.forearmR.add(this.rodGroup),this.root.traverse(ht=>{ht.layers.set(1)})}updatePose(t,e,n){const{elapsed:i,walkPhase:o,sprinting:r,celebrating:a,oarPhase:c,fishBite:l,pedalAngle:h,steerAngle:u,bikeSpeedRatio:d,droneLookPitch:f}=n,g=Math.min(1,e*14);if(this.controllerChestGroup.visible=t==="drone",this.controllerGroup.visible=t==="idle"||t==="run",t==="swim"){this.bodyPivot.rotation.set(Math.PI*.39,0,0),this.bodyPivot.position.set(0,.42,0),this.headPivot.rotation.set(-Math.PI*.26,0,0),this.armL.rotation.set(-Math.PI*.52+Math.sin(i*7.2)*.72,0,-.16),this.armR.rotation.set(-Math.PI*.52-Math.sin(i*7.2)*.72,0,.16),this.forearmL.rotation.set(-.28,0,0),this.forearmR.rotation.set(-.28,0,0),this.legL.rotation.set(Math.sin(i*8.2)*.45,0,0),this.legR.rotation.set(-Math.sin(i*8.2)*.45,0,0),this.shinL.rotation.set(.25,0,0),this.shinR.rotation.set(.25,0,0);return}if(t==="bike"){const w=.26+d*.08,x=Math.sin(h)*.025*d,y=Math.abs(Math.sin(h))*.012*d,_=Math.sin(w),b=Math.cos(w),M=ua.y+.02+y,C=ua.z+.02,A=M-.7*b,S=C-.7*_;this.bodyPivot.rotation.set(w,0,x),this.bodyPivot.position.set(0,A,S),this.headPivot.rotation.set(-w*.78,u*.48,0);const P=.34,k=.36,T=(U,W,H,at)=>{const vt=wl.y+H*zo*Math.cos(at),j=wl.z+H*zo*Math.sin(at),st=vt-M,ct=j-C,J=st*b+ct*_,yt=-st*_+ct*b,Dt=-J,kt=et.clamp(Math.hypot(yt,Dt),Math.abs(P-k)+.02,P+k-.012),ot=Math.atan2(yt,Dt),ht=et.clamp((P*P+kt*kt-k*k)/(2*P*kt),-1,1),F=et.clamp((P*P+k*k-kt*kt)/(2*P*k),-1,1),Rt=Math.acos(ht),ut=Math.PI-Math.acos(F);U.rotation.set(-(ot+Rt),0,H*.04),W.rotation.set(ut,0,0)};T(this.legL,this.shinL,-1,h),T(this.legR,this.shinR,1,h);const I=.27,L=.27,N=Math.cos(u),B=Math.sin(u),z=(U,W,H)=>{const at=H*Bo.x,vt=Bo.y,j=Bo.z,st=ea.x+at*N+j*B,ct=ea.y+vt,J=ea.z-at*B+j*N,wt=H*.32,yt=A+1.37*b-.01*_,Dt=S+1.37*_+.01*b,kt=st-wt,ot=ct-yt,ht=J-Dt,F=kt,Rt=ot*b+ht*_,ut=-ot*_+ht*b,Et=ut,Mt=-Rt,Wt=Math.hypot(Et,Mt),bt=et.clamp(Math.hypot(F,Rt,ut),Math.abs(I-L)+.02,I+L-.012),O=Math.atan2(Et,Mt),D=et.clamp((I*I+bt*bt-L*L)/(2*I*bt),-1,1),Q=et.clamp((I*I+L*L-bt*bt)/(2*I*L),-1,1),nt=Math.acos(D),gt=Math.PI-Math.acos(Q),it=Math.atan2(F,Math.max(.24,Wt));U.rotation.set(-(O-nt),0,it),W.rotation.set(-gt,0,0)};z(this.armL,this.forearmL,-1),z(this.armR,this.forearmR,1);return}if(t==="drone"){this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.set(0,Math.sin(i*2)*.015,0),this.headPivot.rotation.set(et.clamp(f,-.58,.18),0,0),this.armL.rotation.set(-.78,.28,.16),this.armR.rotation.set(-.78,-.28,-.16),this.forearmL.rotation.set(-.85,.22,0),this.forearmR.rotation.set(-.85,-.22,0),this.legL.rotation.set(0,0,0),this.legR.rotation.set(0,0,0),this.shinL.rotation.set(0,0,0),this.shinR.rotation.set(0,0,0);return}if(t==="row"||t==="ferry"||t==="ride_dragon"){this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.set(0,-.16,0),this.headPivot.rotation.set(0,0,0);const w=t==="row"?Math.sin(c)*.34:0;this.armL.rotation.set(-.62+w,0,.08),this.armR.rotation.set(-.62+w,0,-.08),this.forearmL.rotation.set(-.45,0,0),this.forearmR.rotation.set(-.45,0,0),this.legL.rotation.set(-Math.PI*.45,0,0),this.legR.rotation.set(-Math.PI*.45,0,0),this.shinL.rotation.set(Math.PI*.45,0,0),this.shinR.rotation.set(Math.PI*.45,0,0);return}if(t==="fish"){this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.set(0,-.2,0),this.headPivot.rotation.set(l?-.18:.1,0,0),this.armL.rotation.set(-.25,0,.1),this.armR.rotation.set(l?-.95+Math.sin(i*18)*.15:-.68,0,-.08),this.forearmL.rotation.set(-.25,0,0),this.forearmR.rotation.set(-.35,0,0),this.legL.rotation.set(-Math.PI*.45,0,0),this.legR.rotation.set(-Math.PI*.45,0,0),this.shinL.rotation.set(Math.PI*.45,0,0),this.shinR.rotation.set(Math.PI*.45,0,0);return}const v=t==="run",m=v?Math.sin(o)*(r?.85:.68):0,p=v?Math.abs(Math.sin(o))*(r?.095:.065):Math.sin(i*2.2)*.022;this.bodyPivot.rotation.x=et.lerp(this.bodyPivot.rotation.x,v?r?.16:.08:0,g),this.bodyPivot.rotation.z=0,this.bodyPivot.position.set(0,p,0),this.headPivot.rotation.set(a?-.32:0,0,0),this.legL.rotation.set(m,0,0),this.legR.rotation.set(-m,0,0),this.shinL.rotation.set(v?Math.max(0,-Math.sin(o+.5))*.72:.04,0,0),this.shinR.rotation.set(v?Math.max(0,Math.sin(o+.5))*.72:.04,0,0),a?(this.armL.rotation.set(-2.35+Math.sin(i*10)*.25,0,.2),this.armR.rotation.set(-2.35-Math.sin(i*10)*.25,0,-.2),this.forearmL.rotation.set(-.2,0,0),this.forearmR.rotation.set(-.2,0,0)):(this.armL.rotation.set(-m*.78,0,.06),this.armR.rotation.set(v?m*.78:-.12,0,-.06),this.forearmL.rotation.set(v?-.32:-.18,0,0),this.forearmR.rotation.set(v?-.36:-.28,0,0))}}const mc=[{name:"龙湖红锦鲤",rarity:"吉祥",color:"#ff7052",weight:22},{name:"濮阳大鲫鱼",rarity:"肥美",color:"#c8d67a",weight:28},{name:"清波白湖鲢",rarity:"常见",color:"#9ed8f2",weight:24},{name:"翡翠小鳜鱼",rarity:"稀有",color:"#58d8a2",weight:14},{name:"传说金龙鱼",rarity:"传说",color:"#ffd24a",weight:6},{name:"搞怪旧草鞋",rarity:"彩蛋",color:"#c8a678",weight:6}],df="puyang_longhu_fish_v1",aM=[new E(73,.08,38),new E(114,.08,12),new E(178,.08,-14),new E(236.5,.08,-36)],ci=new E(247.5,.96,-36),To=new E(78,.96,48),ju=new E(274,1.85,-44);function cM(){const s=mc.reduce((e,n)=>e+n.weight,0);let t=Math.random()*s;for(const e of mc)if(t-=e.weight,t<=0)return{name:e.name,rarity:e.rarity,color:e.color};return mc[0]}function lM(){try{const s=localStorage.getItem(df);if(!s)return 0;const t=JSON.parse(s);return typeof t.count=="number"?t.count:0}catch{return 0}}function hM(s,t){try{localStorage.setItem(df,JSON.stringify({count:s,lastName:t}))}catch{}}class uM{constructor(t,e,n){this.fireworks=t,this.boats=e,this.cicadaHunt=n,this.heroGroup.visible=!0,this.position.set(68,ue(68,66),66),this.heroGroup.position.copy(this.position),this.heroGroup.rotation.y=this.yaw,this.group.add(this.heroGroup),this.group.add(this.bicycles.group);const i=dt({color:"#eb5846",rim:.7,roofMask:!1,snow:!1}),o=dt({color:"#f4f2eb",rim:.5,roofMask:!1,snow:!1});this.bobberMesh=new Pt;const r=new V(new te(.18,10,10),i);r.position.y=.08;const a=new V(new te(.18,10,10),o);a.position.y=-.06,this.bobberMesh.add(r,a),this.bobberMesh.visible=!1,this.group.add(this.bobberMesh);const c=new Ae;c.setAttribute("position",new de(this.linePosArr,3)),this.fishingLine=new qs(c,new io({color:"#eef7ff",transparent:!0,opacity:.78})),this.fishingLine.layers.set(1),this.fishingLine.visible=!1,this.group.add(this.fishingLine),this.rowboatCabinMat=dt({color:"#ffe8b8",emissive:"#ffbf58",emissiveIntensity:0,rim:.4,roofMask:!1,snow:!1}),this.duckBoatMesh=cf(this.rowboatCabinMat),this.swanBoatMesh=lf(this.rowboatCabinMat),this.rowboatGroup.add(this.duckBoatMesh,this.swanBoatMesh),this.syncBoatVariantVisibility(),this.rowboatGroup.position.copy(this.rowboatPos),this.rowboatGroup.rotation.y=this.rowboatYaw,this.rowboatGroup.traverse(g=>g.layers.set(1)),this.group.add(this.rowboatGroup);const l=dt({color:"#b47844",rim:.75,roofMask:!1}),h=new V(new se(2.5,.78,5.8,2,.3),dt({color:"#f6f2e8",rim:.85,roofMask:!1}));h.position.set(0,.36,0),h.castShadow=!0;const u=new V(new se(2.25,.24,3.8,2,.1),dt({color:"#e66448",rim:.9,roofMask:!1}));u.position.set(0,2.15,-.2),u.castShadow=!0;const d=new V(new se(2.1,.14,5.1,1,.05),l);d.position.set(0,.76,0);for(const g of[-.95,.95])for(const v of[-1.8,1.3]){const m=new V(new Zt(.06,.06,1.4,6),l);m.position.set(g,1.42,v),this.ferryGroup.add(m)}const f=new V(new te(.2,10,10),dt({color:"#fff4cf",emissive:"#ffbd55",emissiveIntensity:1.5,snow:!1,roofMask:!1}));f.position.set(0,1.92,1.72),this.ferryGroup.add(h,d,u,f),this.ferryGroup.traverse(g=>g.layers.set(1)),this.syncFerryPose(),this.group.add(this.ferryGroup),this.onKeyDownBound=g=>{if(!this.playMode||this.dronePiloting||g.target instanceof HTMLInputElement||g.target instanceof HTMLTextAreaElement)return;const v=g.code;v==="KeyW"||v==="KeyA"||v==="KeyS"||v==="KeyD"||v==="ArrowUp"||v==="ArrowDown"||v==="ArrowLeft"||v==="ArrowRight"||v==="ShiftLeft"||v==="ShiftRight"?(this.keys.add(v),this.moveTarget=null):v==="Space"?(g.preventDefault(),this.handleSpaceKey()):v==="KeyF"?this.triggerPrimaryAction():v==="KeyB"?this.ringBikeBell():v==="KeyG"?this.triggerFerry():v==="KeyL"?this.flashlightToggleHandler?.():v==="KeyC"?this.feedHandler?.():v==="KeyE"?this.triggerFirework():v==="KeyR"&&this.triggerFireworkShow()},this.onKeyUpBound=g=>{this.keys.delete(g.code)},this.onBlurBound=()=>{this.keys.clear(),this.joyX=0,this.joyY=0},window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound)}group=new Pt;hero=new rM;heroGroup=this.hero.root;bicycles=new oM;rowboatGroup=new Pt;ferryGroup=new Pt;playMode=!1;dronePiloting=!1;droneLookPitch=-.25;activity="run";fireworkStyle="dragon";position=new E(68,1.3,66);velocityY=0;grounded=!0;onBridge=!1;yaw=Math.PI;walkPhase=0;celebrateTimer=0;bikeSpeed=0;bikeSteer=0;bikeLean=0;bikePitch=0;pedalAngle=0;moveTarget=null;boatKind="duck";rowboatCabinMat;duckBoatMesh;swanBoatMesh;rowboatPos=new E(94,.08,41);rowboatYaw=-.35;rowboatSpeed=0;rowboatTurnLean=0;oarPhase=0;rowSfxCooldown=0;feedHandler=null;ferryCurve=new Fi(aM,!1,"catmullrom",.4);ferryFrac=0;ferryTargetFrac=0;ferryMoving=!1;fishPhase="idle";fishTimer=0;lastCatch=null;totalFishCaught=lM();bobberPos=new E;keys=new Set;joyX=0;joyY=0;bobberMesh;fishingLine;linePosArr=new Float32Array(6);prevTrackPos=new E;camFwd=new E;camRight=new E;moveDir=new E;tmpVec=new E;tmpWake=new be(0,0,0,0);buildingColliders=aw();bridgePiers=qd();audioRef=null;cicadaCatchHandler=null;flashlightToggleHandler=null;onKeyDownBound;onKeyUpBound;onBlurBound;syncBoatVariantVisibility(){this.duckBoatMesh.visible=this.boatKind==="duck",this.swanBoatMesh.visible=this.boatKind==="swan"}setFeedHandler(t){this.feedHandler=t}setCicadaCatchHandler(t){this.cicadaCatchHandler=t}setFlashlightToggleHandler(t){this.flashlightToggleHandler=t}isFlashlightOn(){return this.cicadaHunt.isFlashlightOn()}setFlashlightOn(t){this.cicadaHunt.setFlashlightOn(t)}bindAudio(t){this.audioRef=t}isPlayMode(){return this.playMode}isRidingBike(){return this.activity==="bike"}isDrivingBoat(){return this.activity==="row"}isRidingDragon(){return this.activity==="ride_dragon"}getBoatKind(){return this.boatKind}setBoatKind(t){this.boatKind=t,this.syncBoatVariantVisibility()}toggleBoatFromToolbar(t){return this.activity==="row"&&(!t||t===this.boatKind)?(this.disembarkBoat(),!1):(t&&this.setBoatKind(t),this.activity==="bike"&&this.dismountBike(),(this.activity==="ferry"||this.activity==="ride_dragon")&&this.disembarkBoat(),this.stopFishing(),Math.hypot(this.position.x-this.rowboatPos.x,this.position.z-this.rowboatPos.z)>24&&this.activity!=="swim"&&this.recallRowboat(),this.activity="row",this.onBridge=!1,this.moveTarget=null,this.rowboatSpeed=0,this.rowboatTurnLean=0,this.position.set(this.rowboatPos.x,Se+.86,this.rowboatPos.z),this.yaw=this.rowboatYaw,this.audioRef?.playRowStroke(),!0)}goWaitOrBoardDragonRaft(){return this.activity==="ride_dragon"?(this.disembarkBoat(),"disembarked"):(this.activity==="bike"&&this.dismountBike(),(this.activity==="row"||this.activity==="ferry")&&this.disembarkBoat(),this.stopFishing(),this.moveTarget=null,this.onBridge=!1,this.velocityY=0,this.boats.getNearestRaftSegmentDistance(this.position.x,this.position.z)<24?(this.activity="ride_dragon",this.audioRef?.playSplash(),"boarded"):(this.boats.summonRaftApproachPier(),this.position.set(78,.96,44.5),this.yaw=Math.PI,this.activity="run",this.grounded=!0,this.heroGroup.position.copy(this.position),this.heroGroup.rotation.set(0,this.yaw,0),this.boats.getNearestRaftSegmentDistance(this.position.x,this.position.z)<24?(this.activity="ride_dragon",this.audioRef?.playSplash(),"boarded"):"waiting"))}setDronePiloting(t,e){if(this.dronePiloting=t,t&&(this.keys.clear(),this.joyX=0,this.joyY=0,this.moveTarget=null,e)){const n=e.x-this.position.x,i=e.z-this.position.z,o=Math.hypot(n,i);o>.5&&(this.yaw=Math.atan2(n,i)),this.droneLookPitch=-Math.atan2(Math.max(.5,e.y-(this.position.y+1.6)),Math.max(1.5,o))}}setPlayMode(t){if(this.playMode!==t)if(this.playMode=t,this.keys.clear(),this.joyX=0,this.joyY=0,this.moveTarget=null,!t)this.activity==="bike"&&this.dismountBike(),this.fishPhase="idle",this.bobberMesh.visible=!1,this.fishingLine.visible=!1,this.hero.rodGroup.visible=!1,this.activity==="fish"&&(this.activity="run");else{if(this.activity==="run"){const e=os(this.position.x,this.position.z,{allowBridge:this.onBridge,currentY:this.position.y});this.position.y=Math.max(e,Se-.1),this.grounded=!0}this.prevTrackPos.copy(this.position)}}setJoystick(t,e){this.joyX=et.clamp(t,-1,1),this.joyY=et.clamp(e,-1,1),Math.hypot(t,e)>.1&&(this.moveTarget=null)}setFireworkStyle(t){this.fireworkStyle=t}setMoveTarget(t){!this.playMode||this.dronePiloting||(this.activity==="fish"&&this.stopFishing(),(this.activity==="run"||this.activity==="swim"||this.activity==="bike")&&(this.moveTarget=t.clone()))}teleportTo(t){this.activity==="bike"&&this.dismountBike(),this.activity="run",this.onBridge=!1,this.fishPhase="idle",this.bobberMesh.visible=!1,this.fishingLine.visible=!1,this.hero.rodGroup.visible=!1,this.moveTarget=null,this.velocityY=0,this.grounded=!0,t==="island"?(this.position.set(270,ue(270,-40),-40),this.yaw=-Math.PI*.65):t==="dock"?(this.position.copy(To),this.yaw=Math.PI+.25):(this.position.set(68,ue(68,66),66),this.yaw=Math.PI),this.heroGroup.position.copy(this.position),this.heroGroup.rotation.y=this.yaw}setPositionForTest(t,e,n="run"){if(this.activity==="bike"&&n!=="bike"&&this.dismountBike(),this.moveTarget=null,this.velocityY=0,n==="swim")this.activity="swim",this.onBridge=!1,this.grounded=!1,this.position.set(t,Se-.58,e);else if(n==="bike"){const i=this.bicycles.findNearestBike(new E(t,ue(t,e),e),999);i&&this.bicycles.mountBike(i.index),this.activity="bike",this.onBridge=!1,this.grounded=!0,this.bikeSpeed=0,this.position.set(t,os(t,e,{allowBridge:!1}),e)}else this.activity="run",this.onBridge=!1,this.grounded=!0,this.position.set(t,os(t,e,{allowBridge:!0}),e);this.heroGroup.position.copy(this.position)}toggleBikeFromToolbar(){if(this.activity==="bike")return this.dismountBike(),!1;(this.activity==="row"||this.activity==="ferry"||this.activity==="ride_dragon")&&this.disembarkBoat(),this.stopFishing();const t=this.bicycles.findNearestBike(this.position,22);if(t&&this.activity!=="swim")return this.mountBikeByIndex(t.index),!0;const e=this.bicycles.findNearestBike(new E(65,1.3,65),999);return e?(this.mountBikeByIndex(e.index),!0):!1}mountBikeByIndex(t){const e=this.bicycles.mountBike(t);e&&(this.position.copy(e),this.activity="bike",this.onBridge=!1,this.grounded=!0,this.velocityY=0,this.bikeSpeed=0,this.bikeSteer=0,this.bikeLean=0,this.moveTarget=null,this.audioRef?.playBikeBell())}dismountBike(){this.activity==="bike"&&(this.bicycles.dismountActiveBike(this.position,this.yaw),this.activity="run",this.bikeSpeed=0,this.bikeSteer=0,this.bikeLean=0,this.position.x-=Math.cos(this.yaw)*.85,this.position.z+=Math.sin(this.yaw)*.85,this.grounded=!0)}ringBikeBell(){this.activity==="bike"&&this.audioRef?.playBikeBell()}recallRowboat(){this.activity!=="row"&&(Ro(this.position.x,this.position.z)||this.position.x>220?(this.rowboatPos.set(238,.08,-44),this.rowboatYaw=-Math.PI*.5):(this.rowboatPos.set(94,.08,41),this.rowboatYaw=-.35),this.rowboatSpeed=0,this.rowboatGroup.position.copy(this.rowboatPos),this.rowboatGroup.rotation.y=this.rowboatYaw)}jump(){this.handleSpaceKey()}handleSpaceKey(){if(this.activity==="fish"){this.pullFishingRod();return}if(this.activity==="bike"){this.ringBikeBell();return}this.activity==="run"&&this.grounded?(this.velocityY=8.4,this.grounded=!1):this.activity==="swim"&&this.audioRef?.playSplash()}triggerPrimaryAction(){if(!(!this.playMode||this.dronePiloting)){if(this.activity==="fish"){this.pullFishingRod();return}if(this.activity==="bike"){this.dismountBike();return}if(this.activity==="row"||this.activity==="ride_dragon"||this.activity==="ferry"){this.disembarkBoat();return}if(this.activity==="run"){const t=this.cicadaHunt.getNearestCatchable(this.position,this.yaw);if(t&&(t.illuminated||t.distance<=3.8)){const n=this.cicadaHunt.catchCicada(t.id,this.audioRef);if(n){this.celebrateTimer=1.25,this.cicadaCatchHandler?.(n);return}}const e=this.bicycles.findNearestBike(this.position,5.2);if(e){this.mountBikeByIndex(e.index);return}}if(this.boats.getNearestRaftSegmentDistance(this.position.x,this.position.z)<24){this.activity="ride_dragon",this.onBridge=!1,this.moveTarget=null,this.audioRef?.playSplash();return}if(Math.hypot(this.position.x-this.rowboatPos.x,this.position.z-this.rowboatPos.z)<12.5){this.activity="row",this.onBridge=!1,this.moveTarget=null,this.rowboatSpeed=0,this.audioRef?.playRowStroke();return}this.activity==="run"&&this.canFishHere()&&this.startFishing()}}triggerFerry(){if(!this.playMode||this.dronePiloting)return;if(this.activity==="ferry"){this.disembarkBoat();return}this.activity==="bike"&&this.dismountBike();const t=Math.hypot(this.position.x-Fn.x,this.position.z-Fn.z)<28,e=Math.hypot(this.position.x-ci.x,this.position.z-ci.z)<28;!t&&!e||(this.stopFishing(),this.moveTarget=null,this.onBridge=!1,this.activity="ferry",t?(this.ferryFrac=0,this.ferryTargetFrac=1):(this.ferryFrac=1,this.ferryTargetFrac=0),this.ferryMoving=!0,this.syncFerryPose(),this.audioRef?.playRowStroke())}triggerFirework(t){const e=t??this.fireworkStyle,i=Ro(this.position.x,this.position.z)||Math.hypot(this.position.x-274,this.position.z+44)<35?ju.clone():new E(this.position.x+Math.sin(this.yaw)*26,Math.max(Se+.5,this.position.y+.8),this.position.z+Math.cos(this.yaw)*26);this.fireworks.launch(i,e,this.audioRef??void 0),this.celebrateTimer=1.1}triggerFireworkShow(){const e=Ro(this.position.x,this.position.z)||Math.hypot(this.position.x-274,this.position.z+44)<35?ju.clone():new E(this.position.x+Math.sin(this.yaw)*26,Math.max(Se+.5,this.position.y+.8),this.position.z+Math.cos(this.yaw)*26);this.fireworks.startShow(e,this.audioRef??void 0),this.celebrateTimer=1.6}disembarkBoat(){if(this.onBridge=!1,this.activity==="row"){if(fe(this.rowboatPos.x,this.rowboatPos.z)>-9){let e=this.rowboatPos.x,n=this.rowboatPos.z,i=-999;for(let o=2;o<=9.5;o+=2.5)for(let r=0;r<8;r++){const a=r/8*Math.PI*2,c=this.rowboatPos.x+Math.cos(a)*o,l=this.rowboatPos.z+Math.sin(a)*o,h=fe(c,l);h>i&&(i=h,e=c,n=l)}if(i>-.5){this.position.set(e,os(e,n,{allowBridge:!1}),n),this.activity="run",this.grounded=!0,this.velocityY=0;return}}this.position.set(this.rowboatPos.x+2.2,Se-.58,this.rowboatPos.z),this.activity="swim",this.audioRef?.playSplash();return}if(this.activity==="ferry"){this.ferryMoving=!1,this.ferryFrac>.78?(this.position.copy(ci),this.activity="run"):this.ferryFrac<.22?(this.position.copy(To),this.activity="run"):(this.position.set(this.ferryGroup.position.x,Se-.58,this.ferryGroup.position.z+2.5),this.activity="swim",this.audioRef?.playSplash()),this.grounded=!0;return}this.activity==="ride_dragon"&&(Math.hypot(this.position.x-To.x,this.position.z-To.z)<28?(this.position.copy(To),this.activity="run",this.grounded=!0):Math.hypot(this.position.x-ci.x,this.position.z-ci.z)<28?(this.position.copy(ci),this.activity="run",this.grounded=!0):(this.position.set(this.position.x,Se-.58,this.position.z+2.6),this.activity="swim",this.audioRef?.playSplash()))}canFishHere(){if(this.activity!=="run"||this.position.y>2.6)return!1;const t=fe(this.position.x,this.position.z);if(t>=-1.2&&t<=8.5)return!0;const e=Math.hypot(this.position.x-Fn.x,this.position.z-Fn.z)<16,n=Math.hypot(this.position.x-ci.x,this.position.z-ci.z)<12;return e||n}startFishing(){const t=this.position.x,e=this.position.z,n=fe(t+1,e)-fe(t-1,e),i=fe(t,e+1)-fe(t,e-1);Math.hypot(n,i)>.05&&(this.yaw=Math.atan2(-n,-i)),this.activity="fish",this.fishPhase="waiting",this.fishTimer=2.4+Math.random()*2.6,this.bobberPos.set(t+Math.sin(this.yaw)*6,Se+.02,e+Math.cos(this.yaw)*6),this.bobberMesh.position.copy(this.bobberPos),this.bobberMesh.visible=!0,this.fishingLine.visible=!0,this.hero.rodGroup.visible=!0,this.audioRef?.playSplash()}stopFishing(){this.fishPhase="idle",this.bobberMesh.visible=!1,this.fishingLine.visible=!1,this.hero.rodGroup.visible=!1,this.activity==="fish"&&(this.activity="run")}pullFishingRod(){if(this.fishPhase==="bite"){const t=cM();this.lastCatch=t,this.totalFishCaught++,hM(this.totalFishCaught,t.name),this.fishPhase="caught",this.fishTimer=2.6,this.celebrateTimer=1.4,this.audioRef?.playCatchChime(),this.bobberMesh.visible=!1,this.fishingLine.visible=!1,this.hero.rodGroup.visible=!1,this.activity="run"}else this.stopFishing()}syncFerryPose(){const t=this.ferryCurve.getPointAt(this.ferryFrac),e=this.ferryCurve.getTangentAt(this.ferryFrac);this.ferryGroup.position.set(t.x,Se+.06,t.z),this.ferryGroup.rotation.y=Math.atan2(e.x,e.z)}resolveBuildingCollision(t,e){let n=et.clamp(t,-340,460),i=et.clamp(e,-245,175);for(let o=0;o<2;o++)for(let r=0;r<this.buildingColliders.length;r++){const a=this.buildingColliders[r];if(a.kind==="circle"){const h=n-a.x,u=i-a.z,d=h*h+u*u;if(d<a.r*a.r){const f=Math.sqrt(d)||.001,g=a.r-f;n+=h/f*g,i+=u/f*g}continue}const c=n-a.x,l=i-a.z;if(a.rotY){const h=Math.cos(a.rotY),u=Math.sin(a.rotY),d=c*h-l*u,f=c*u+l*h;if(Math.abs(d)<a.hw&&Math.abs(f)<a.hd){const g=a.hw-Math.abs(d),v=a.hd-Math.abs(f),m=g<v?d>=0?g:-g:0,p=g<v?0:f>=0?v:-v;n+=m*h+p*u,i+=-m*u+p*h}}else if(Math.abs(c)<a.hw&&Math.abs(l)<a.hd){const h=a.hw-Math.abs(c),u=a.hd-Math.abs(l);h<u?n+=c>=0?h:-h:i+=l>=0?u:-u}}return{x:n,z:i}}resolveBridgePierCollision(t,e){let n=t,i=e;const o=6,r=2.4;for(let a=0;a<this.bridgePiers.length;a++){const c=this.bridgePiers[a],l=n-c.x,h=i-c.y;if(Math.abs(l)<o&&Math.abs(h)<r){const u=o-Math.abs(l),d=r-Math.abs(h);u<d?n+=l>=0?u:-u:i+=h>=0?d:-d}}return{x:n,z:i}}update(t,e,n,i,o=0){if(this.tmpWake.set(0,0,0,0),this.bicycles.updateNightLights(o),this.rowboatCabinMat.emissiveIntensity=et.smoothstep(o,.16,.92)*1.6,this.activity!=="ferry"&&(this.ferryGroup.position.y=Se+.06+Math.sin(e*1.9)*.04),this.cicadaHunt.update(t,e,this.position,this.yaw,this.playMode&&this.activity==="run"&&!this.dronePiloting,this.audioRef),!this.playMode||this.dronePiloting){const g=this.dronePiloting?"drone":"idle";return this.heroGroup.position.copy(this.position),this.heroGroup.rotation.y=this.yaw,this.hero.updatePose(g,t,{elapsed:e,walkPhase:0,sprinting:!1,celebrating:!1,oarPhase:0,fishBite:!1,pedalAngle:0,steerAngle:0,bikeSpeedRatio:0,droneLookPitch:this.droneLookPitch}),this.tmpWake}this.prevTrackPos.copy(this.position),n.getWorldDirection(this.camFwd),this.camFwd.y=0,this.camFwd.lengthSq()>1e-4&&this.camFwd.normalize(),this.camRight.crossVectors(this.camFwd,Ee.DEFAULT_UP).normalize();let r=0,a=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(r+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(r-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(a+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(a-=1),a+=this.joyX,r-=this.joyY;const c=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");let l=!1;if(this.activity==="run"||this.activity==="swim"){if(this.moveDir.set(0,0,0),Math.abs(r)>.05||Math.abs(a)>.05)this.moveDir.addScaledVector(this.camFwd,r).addScaledVector(this.camRight,a);else if(this.moveTarget){const g=this.moveTarget.x-this.position.x,v=this.moveTarget.z-this.position.z;Math.hypot(g,v)>.9?this.moveDir.set(g,0,v):this.moveTarget=null}if(l=this.moveDir.lengthSq()>.001,l){this.moveDir.normalize();let v=Math.atan2(this.moveDir.x,this.moveDir.z)-this.yaw;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.yaw+=v*Math.min(1,t*12);const m=this.activity==="swim"?c?8.8:5.6:c?13.5:7.4;let p=this.resolveBuildingCollision(this.position.x+this.moveDir.x*m*t,this.position.z+this.moveDir.z*m*t);this.activity==="swim"&&(p=this.resolveBridgePierCollision(p.x,p.z)),this.position.x=p.x,this.position.z=p.z,this.walkPhase+=t*(c?14:9.5)}if(this.activity==="run"){const g=ha(this.position.x,this.position.z);g!==null&&(this.onBridge||Math.abs(g-this.position.y)<=2.4)?this.onBridge=!0:this.onBridge=!1;const v=os(this.position.x,this.position.z,{allowBridge:this.onBridge,currentY:this.position.y}),m=Po(this.position.x,this.position.z)!==null;this.grounded?this.position.y=et.lerp(this.position.y,v,Math.min(1,t*18)):(this.velocityY-=24*t,this.position.y+=this.velocityY*t,this.position.y<=v&&(this.position.y=v,this.velocityY=0,this.grounded=!0)),!this.onBridge&&!m&&v<-.35&&this.position.y<=Se-.28&&(this.activity="swim",this.onBridge=!1,this.grounded=!1,this.velocityY=0,this.position.y=Se-.58,this.audioRef?.playSplash())}else{this.onBridge=!1,this.position.y=Se-.58+Math.sin(e*4)*.04,l&&this.tmpWake.set(this.position.x+Math.sin(this.yaw)*.8,this.position.z+Math.cos(this.yaw)*.8,Math.sin(this.yaw),Math.cos(this.yaw));const g=ue(this.position.x,this.position.z),v=Po(this.position.x,this.position.z);(g>.22||v!==null)&&(this.activity="run",this.position.y=v??g,this.grounded=!0,this.audioRef?.playSplash())}}else if(this.activity==="bike"){if(this.moveDir.set(0,0,0),Math.abs(r)>.05||Math.abs(a)>.05)this.moveDir.addScaledVector(this.camFwd,r).addScaledVector(this.camRight,a);else if(this.moveTarget){const b=this.moveTarget.x-this.position.x,M=this.moveTarget.z-this.position.z;Math.hypot(b,M)>1.2?this.moveDir.set(b,0,M):this.moveTarget=null}l=this.moveDir.lengthSq()>.001;const g=c?19.5:14.5;let v=0;if(l){this.moveDir.normalize();let M=Math.atan2(this.moveDir.x,this.moveDir.z)-this.yaw;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;const C=M*Math.min(1,t*6.5);this.yaw+=C,v=et.clamp(M*.65,-.45,.45),this.bikeSpeed=et.lerp(this.bikeSpeed,g,Math.min(1,t*4.5))}else this.bikeSpeed*=Math.exp(-3.4*t);this.bikeSteer=et.lerp(this.bikeSteer,v,Math.min(1,t*10));const m=et.clamp(this.bikeSpeed/19.5,0,1);if(this.bikeLean=et.lerp(this.bikeLean,-this.bikeSteer*m*.48,Math.min(1,t*9)),this.bikeSpeed>.15){const b=Math.sin(this.yaw)*this.bikeSpeed*t,M=Math.cos(this.yaw)*this.bikeSpeed*t,C=this.resolveBuildingCollision(this.position.x+b,this.position.z+M),A=ss(C.x,C.z),S=ha(C.x,C.z),P=A||S!==null&&(this.onBridge||Math.abs(S-this.position.y)<=2.8),k=Po(C.x,C.z)!==null,T=fe(C.x,C.z);if(P||k||T>=.85)this.position.x=C.x,this.position.z=C.z,this.onBridge=P;else{const I=this.resolveBuildingCollision(this.position.x+b,this.position.z),L=this.resolveBuildingCollision(this.position.x,this.position.z+M);ss(I.x,I.z)||fe(I.x,I.z)>=.85?(this.position.x=I.x,this.onBridge=ss(I.x,I.z)):ss(L.x,L.z)||fe(L.x,L.z)>=.85?(this.position.z=L.z,this.onBridge=ss(L.x,L.z)):this.bikeSpeed*=.25}}ss(this.position.x,this.position.z)&&(this.onBridge=!0);const p=os(this.position.x,this.position.z,{allowBridge:this.onBridge,currentY:this.position.y});this.position.y=et.lerp(this.position.y,p,Math.min(1,t*22));const w=this.position.x+Math.sin(this.yaw)*.9,x=this.position.z+Math.cos(this.yaw)*.9,y=os(w,x,{allowBridge:this.onBridge||ss(w,x),currentY:this.position.y}),_=et.clamp(Math.atan2(this.position.y-y,.9),-.32,.32);this.bikePitch=et.lerp(this.bikePitch,_,Math.min(1,t*12)),this.pedalAngle=this.bicycles.updateActiveBike(this.position,this.yaw,this.bikeSpeed,this.bikeSteer,this.bikeLean,this.bikePitch,t)}else if(this.activity==="row"){const g=-a;if(this.rowboatYaw+=g*2*t,Math.abs(r)>.05){const y=r*(c?15:10.6);this.rowboatSpeed=et.lerp(this.rowboatSpeed,y,Math.min(1,t*3.2)),this.oarPhase+=t*(r>0?7.5:-6),this.rowSfxCooldown-=t,this.rowSfxCooldown<=0&&(this.rowSfxCooldown=.72,this.audioRef?.playRowStroke())}else this.rowboatSpeed*=Math.exp(-2.6*t);const v=Math.sin(this.rowboatYaw),m=Math.cos(this.rowboatYaw),p=this.rowboatPos.x+v*this.rowboatSpeed*t,w=this.rowboatPos.z+m*this.rowboatSpeed*t;if(fe(p,w)<=-1.2&&Po(p,w)===null){const y=this.resolveBridgePierCollision(p,w);this.rowboatPos.x=y.x,this.rowboatPos.z=y.z}else this.rowboatSpeed*=.2;const x=et.clamp(Math.abs(this.rowboatSpeed)/14,0,1);this.rowboatTurnLean=et.lerp(this.rowboatTurnLean,g*x*.14,Math.min(1,t*6)),this.rowboatGroup.position.set(this.rowboatPos.x,Se+.08+Math.sin(e*2.2)*.04,this.rowboatPos.z),this.rowboatGroup.rotation.set(0,this.rowboatYaw,this.rowboatTurnLean),this.position.set(this.rowboatPos.x,Se+.86,this.rowboatPos.z),this.yaw=this.rowboatYaw,Math.abs(this.rowboatSpeed)>.6&&this.tmpWake.set(this.rowboatPos.x+v*2.7,this.rowboatPos.z+m*2.7,v,m)}else if(this.activity==="ferry"){if(this.ferryMoving){const g=this.ferryTargetFrac>this.ferryFrac?1:-1;this.ferryFrac=et.clamp(this.ferryFrac+g*t*.082,0,1),this.syncFerryPose();const v=this.ferryCurve.getTangentAt(this.ferryFrac),m=Math.hypot(v.x,v.z)||1;this.tmpWake.set(this.ferryGroup.position.x+v.x/m*2.9*g,this.ferryGroup.position.z+v.z/m*2.9*g,v.x/m*g,v.z/m*g),this.position.set(this.ferryGroup.position.x,Se+.85,this.ferryGroup.position.z),this.yaw=Math.atan2(v.x/m*g,v.z/m*g),(g>0&&this.ferryFrac>=.999||g<0&&this.ferryFrac<=.001)&&(this.ferryMoving=!1,this.disembarkBoat())}}else if(this.activity==="ride_dragon"){const g=this.boats.getDragonRaftRiderPose(this.tmpVec);this.position.copy(this.tmpVec),this.yaw=g}else this.activity==="fish"&&(this.fishTimer-=t,this.fishPhase==="waiting"?(this.bobberMesh.position.set(this.bobberPos.x,Se+Math.sin(e*3.5)*.04,this.bobberPos.z),this.fishTimer<=0&&(this.fishPhase="bite",this.fishTimer=2.1,this.audioRef?.playBiteAlert(),this.audioRef?.playSplash())):this.fishPhase==="bite"&&(this.bobberMesh.position.set(this.bobberPos.x+Math.sin(e*28)*.08,Se-.16+Math.sin(e*24)*.07,this.bobberPos.z),this.fishTimer<=0&&(this.fishPhase="waiting",this.fishTimer=2.6+Math.random()*2.4)));this.fishPhase==="caught"&&(this.fishTimer-=t,this.fishTimer<=0&&(this.fishPhase="idle")),this.celebrateTimer>0&&(this.celebrateTimer=Math.max(0,this.celebrateTimer-t)),this.activity==="bike"?(this.heroGroup.rotation.order="YXZ",this.heroGroup.position.copy(this.position),this.heroGroup.rotation.set(this.bikePitch,this.yaw,this.bikeLean)):(this.heroGroup.rotation.order="XYZ",this.heroGroup.position.copy(this.position),this.heroGroup.rotation.set(0,this.yaw,0));const h=this.activity==="run"?l?"run":"idle":this.activity;if(this.hero.updatePose(h,t,{elapsed:e,walkPhase:this.walkPhase,sprinting:c,celebrating:this.celebrateTimer>0,oarPhase:this.oarPhase,fishBite:this.fishPhase==="bite",pedalAngle:this.pedalAngle,steerAngle:this.bikeSteer,bikeSpeedRatio:et.clamp(this.bikeSpeed/19.5,0,1),droneLookPitch:this.droneLookPitch}),this.activity==="fish"){const g=this.position.x+Math.sin(this.yaw)*2.15,v=this.position.y+1.95,m=this.position.z+Math.cos(this.yaw)*2.15;this.linePosArr[0]=g,this.linePosArr[1]=v,this.linePosArr[2]=m,this.linePosArr[3]=this.bobberMesh.position.x,this.linePosArr[4]=this.bobberMesh.position.y+.15,this.linePosArr[5]=this.bobberMesh.position.z,this.fishingLine.geometry.attributes.position.needsUpdate=!0}const u=this.position.x-this.prevTrackPos.x,d=this.position.y-this.prevTrackPos.y,f=this.position.z-this.prevTrackPos.z;return n.position.x+=u,n.position.y+=d,n.position.z+=f,i.set(this.position.x,this.position.y+1.75,this.position.z),this.tmpWake}getSnapshot(){const t=this.position.x,e=this.position.z,n=Ro(t,e)||Math.hypot(t-274,e+44)<35,i=Math.hypot(t-Fn.x,e-Fn.z)<28,o=Math.hypot(t-ci.x,e-ci.z)<28,r=i?"south":o?"island":null,a=this.canFishHere(),l=!!(this.activity==="run"?this.bicycles.findNearestBike(this.position,5.2):null);let h="龙湖南岸绿道";this.activity==="swim"||this.activity==="row"||this.activity==="ferry"||this.activity==="ride_dragon"?h="龙湖水域":n?h="生态湖心岛":i?h="南岸游船码头":e<-52?h="龙湖北岸风景区":Math.abs(e)<55&&Math.abs(t)<100&&(h="跨湖拱桥");const u=[];if(this.activity==="bike")u.push({id:"dismount_bike",keyHint:"F",label:"下车停好共享单车",highlight:!0});else if(this.activity==="fish")this.fishPhase==="bite"?u.push({id:"pull_fish",keyHint:"Space / F",label:"⚡ 咬钩了！立即提竿！",highlight:!0}):u.push({id:"pull_fish",keyHint:"F",label:"收竿结束钓鱼"});else if(this.activity==="row"||this.activity==="ferry"||this.activity==="ride_dragon")u.push({id:"disembark",keyHint:"F",label:fe(t,e)>-9?"靠岸下船":"跳入湖中"});else{if(this.activity==="run"){const f=this.cicadaHunt.getNearestCatchable(this.position,this.yaw);f&&(f.illuminated||f.distance<=3.8)&&u.push({id:"catch_cicada",keyHint:"F",label:f.illuminated?`🔦 照到了！捉住【${f.tier.name}】`:`🪲 发现【${f.tier.name}】，按 F 捉住`,highlight:!0})}l&&u.push({id:"mount_bike",keyHint:"F",label:"骑上共享单车兜风",highlight:!0});const d=this.boats.getNearestRaftSegmentDistance(t,e);if(d<24?u.push({id:"board_dragon",keyHint:"F",label:"登上 11 截游龙竹筏",highlight:!0}):r==="south"&&u.push({id:"wait_dragon",keyHint:"候船",label:`游龙竹筏正驶来（距码头 ${Math.round(d)}m），靠近按 F 上船`}),Math.hypot(t-this.rowboatPos.x,e-this.rowboatPos.z)<12.5){const f=this.boatKind==="duck"?"上船开小黄鸭":"上船开白天鹅";u.push({id:"board_rowboat",keyHint:"F",label:f,highlight:!0})}r&&u.push({id:"ferry",keyHint:"G",label:r==="south"?"乘摆渡游船去湖心岛":"乘摆渡游船回南岸",highlight:!0}),a&&u.push({id:"fish",keyHint:"F",label:"湖边坐下钓鱼"})}return{playMode:this.playMode,activity:this.activity,locationName:h,onIsland:n,nearDock:r,nearWater:a,nearBike:l,fishPhase:this.fishPhase,lastCatch:this.lastCatch,totalFishCaught:this.totalFishCaught,cicadaCount:this.cicadaHunt.getTotalCaught(),flashlightOn:this.cicadaHunt.isFlashlightOn(),fireworkStyle:this.fireworkStyle,boatKind:this.boatKind,showActive:this.fireworks.isShowActive(),actions:u,pos:{x:t,y:this.position.y,z:e}}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound)}}function dM(){const s=new Pt,t=xw();s.add(t.group);const e=ww({width:1600,depth:700,segments:200,pierPositions:qd()});e.mesh.position.set(65,0,-25),s.add(e.mesh);const n=p_();s.add(n.group);const i=C_();s.add(i.group);const o=R_();s.add(o.group);const r=b_();s.add(r.group);const a=L_();s.add(a.group);const c=I_();s.add(c.group);const l=N_();s.add(l.group);const h=F_();s.add(h.group);const u=B_();s.add(u.group);const d=k_();s.add(d.group);const f=j_();s.add(f.group);const g=Z_();s.add(g.group);const v=q_();s.add(v.group);const m=tM(n.treeSpecs);s.add(m.group);const p=new iM;s.add(p.group);const w=new uM(p,r,m);s.add(w.group);const x=Fr[0].pos.clone(),y=ql().filter(_=>_.z>132).length;return{id:0,key:"longhu-zelda",name:"Puyang · 河南濮阳龙湖《塞尔达》开放世界",shortName:"濮阳龙湖",subtitle:"龙湖 · 塞尔达风格化开放世界",root:s,waterMesh:e.mesh,aoSkipObjects:[e.mesh,...n.aoSkipObjects,a.group,...u.aoSkipObjects,...d.aoSkipObjects,...f.aoSkipObjects,...g.aoSkipObjects,...m.aoSkipObjects],presets:Fr,defaultCameraPos:Fr[0].pos.clone(),defaultTarget:Fr[0].target.clone(),focusCenter:new E(60,10,-10),fireworks:p,player:w,adminLightShow:u,feeding:d,lanterns:f,cicadaHunt:m,cinemaArc:{startPos:new E(-290,80,22),endPos:new E(340,82,24),startTarget:new E(40,10,-16),endTarget:new E(50,10,-24)},setWaterQuality(_,b,M){e.setReflectionResolution(_,b),n.setDensity(M?1:.4),a.setParticleRatio(M?1:.6)},setPlayerWake(_){r.boatWakes[7].copy(_)},getDragonRaftCameraPose(_,b){r.getDragonRaftCameraPose(_,b)},getStats(){return{raftSegments:r.raftSegmentCount,boatCount:r.boatCount,bridgeCount:dn.length,southResidentialCount:y}},update(_,b,M,C=0,A){gw(M,_,A,C),t.setRainFactor(C),A&&t.setSeason(A),r.update(_,b,M.nightFactor,M.sunsetFactor),w.bicycles.updateNightLights(M.nightFactor),p.update(b),e.update(_,M,uw,r.raftWorldPositions,r.boatWakes,C,A),n.update(_,M,x,A,w.isPlayMode()?w.position:null),i.setNightFactor(M.nightFactor),h.setNightFactor(M.nightFactor),u.update(_,M.nightFactor),d.update(b,_);const S=d.getActiveHotspot();c.setFeedHotspot(S),l.setFeedHotspot(S),o.update(_,M.nightFactor),a.update(_,M.nightFactor),c.update(_,M.nightFactor,b),l.update(_,M.nightFactor,b),f.update(_,b,M.nightFactor),g.update(_,b,M,A),v.update(_,b,M.nightFactor,C)},preRender(_,b,M){x.copy(M.position),e.renderPlanarReflection(_,b,M)}}}const fM={run:"步行探索",swim:"湖中游泳",bike:"骑行兜风",row:"开船游湖",ferry:"摆渡游湖",ride_dragon:"乘游龙竹筏",fish:"湖边垂钓"},pM={duck:"驾驶小黄鸭船",swan:"驾驶白天鹅船"},mM=["willow","heart","peony","dragon"];class gM{constructor(t,e){this.callbacks=e,this.root=document.createElement("div"),this.root.id="play-hud";const n=document.createElement("div");n.className="play-top-card";const i=document.createElement("div");i.className="play-status-line",this.statusText=document.createElement("span"),this.statusText.className="play-status-text",this.fishCountText=document.createElement("span"),this.fishCountText.className="play-fish-badge",this.cicadaCountText=document.createElement("span"),this.cicadaCountText.className="play-cicada-badge",i.append(this.statusText,this.fishCountText,this.cicadaCountText);const o=document.createElement("div");o.className="play-quick-row";const r=(_,b,M)=>{const C=document.createElement("button");return C.type="button",C.className="play-chip-btn",C.textContent=_,C.title=b,C.addEventListener("click",M),C};o.append(r("南岸码头","传送至南岸游船码头",()=>e.onTeleport("dock")),r("湖心岛","传送至生态湖心岛烟花台",()=>e.onTeleport("island")),r("召小船","将游船召回岸边水域",()=>e.onRecallBoat()),r("蓝调夜景","切换至 21:00 蓝调夜景赏烟花与灯光秀",()=>e.onSetNightTime()),r("切灯光秀","切换市政服务中心夜景幕墙节目",()=>e.onCycleLightShow()),r("赏景机位","切到对岸全景看湖心岛烟花",()=>e.onNightFireworkView())),n.append(i,o),this.root.appendChild(n);const a=document.createElement("div");a.className="play-action-wrap",this.contextRow=document.createElement("div"),this.contextRow.className="play-context-row";const c=document.createElement("div");c.className="play-fw-row";const l=document.createElement("button");l.type="button",l.className="play-action-btn feed-btn",l.textContent="🍞 喂鱼喂鸟 [C]",l.title="向湖中抛洒鱼食，吸引浅水鱼群与湖心岛白鸟聚拢",l.addEventListener("click",()=>e.onFeedFishBirds());const h=document.createElement("button");h.type="button",h.className="play-action-btn fw-btn",h.textContent="[E] 放烟花",h.addEventListener("click",()=>e.onFireworkSingle()),this.showBtn=document.createElement("button"),this.showBtn.type="button",this.showBtn.className="play-action-btn fw-show-btn",this.showBtn.textContent="[R] 烟花连发秀",this.showBtn.addEventListener("click",()=>e.onFireworkShow());const u=document.createElement("span");u.className="play-fw-label",u.textContent="🎆 烟花造型：",c.append(l,h,this.showBtn,u);for(const _ of mM){const b=document.createElement("button");b.type="button",b.className="play-style-chip",b.textContent=Bs[_],b.title=`点击立刻燃放「${Bs[_]}」造型烟花`,b.addEventListener("click",()=>e.onSelectFireworkStyle(_)),this.styleButtons.set(_,b),c.appendChild(b)}const d=document.createElement("div");d.className="play-hint-line",d.textContent="WASD 移动 · Space 跳 · F 互动(单车/船/游龙/捉金蝉/钓鱼) · L 手电筒 · C 喂鱼鸟 · 点烟花立刻燃放",a.append(this.contextRow,c,d),this.root.appendChild(a),this.fishToast=document.createElement("div"),this.fishToast.className="play-fish-toast",this.fishToast.hidden=!0,this.root.appendChild(this.fishToast),this.noticeToast=document.createElement("div"),this.noticeToast.className="play-notice-toast",this.noticeToast.hidden=!0,this.root.appendChild(this.noticeToast);const f=document.createElement("div");f.className="play-touch-controls";const g=document.createElement("div");g.className="joy-base";const v=document.createElement("div");v.className="joy-knob",g.appendChild(v);let m=null;const p=()=>{m=null,v.style.transform="translate(0px, 0px)",e.onJoystickMove(0,0)},w=(_,b)=>{const M=g.getBoundingClientRect(),C=M.left+M.width*.5,A=M.top+M.height*.5,S=M.width*.38;let P=_-C,k=b-A;const T=Math.hypot(P,k);T>S&&T>0&&(P=P/T*S,k=k/T*S),v.style.transform=`translate(${P.toFixed(1)}px, ${k.toFixed(1)}px)`,e.onJoystickMove(P/S,k/S)};g.addEventListener("pointerdown",_=>{m=_.pointerId,g.setPointerCapture(_.pointerId),w(_.clientX,_.clientY)}),g.addEventListener("pointermove",_=>{_.pointerId===m&&w(_.clientX,_.clientY)}),g.addEventListener("pointerup",_=>{_.pointerId===m&&p()}),g.addEventListener("pointercancel",p);const x=document.createElement("button");x.type="button",x.className="touch-jump-btn",x.textContent="跳 / 提竿",x.addEventListener("click",()=>e.onJump());const y=document.createElement("button");y.type="button",y.className="touch-bell-btn",y.textContent="🔔 车铃",y.addEventListener("click",()=>e.onBikeBell()),f.append(g,x,y),this.root.appendChild(f),t.appendChild(this.root)}root;statusText;fishCountText;cicadaCountText;contextRow;styleButtons=new Map;showBtn;fishToast;noticeToast;noticeTimer=null;lastActionSig="";lastCatchShownName="";lastCatchCount=-1;showNotice(t){this.noticeToast.textContent=t,this.noticeToast.hidden=!1,this.noticeTimer!==null&&window.clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.noticeToast.hidden=!0},2400)}sync(t){if(document.body.classList.toggle("play-mode-active",t.playMode),document.body.classList.toggle("bike-mode-active",t.playMode&&t.activity==="bike"),!t.playMode)return;const e=t.activity==="row"?pM[t.boatKind]:fM[t.activity];this.statusText.textContent=`${t.locationName} · ${e}`,this.fishCountText.textContent=`🐟 ${t.totalFishCaught}`,this.cicadaCountText.textContent=`🪲 ${t.cicadaCount}`,this.styleButtons.forEach((i,o)=>{i.classList.toggle("active",o===t.fireworkStyle)}),this.showBtn.classList.toggle("active",t.showActive);const n=t.actions.map(i=>`${i.id}:${i.label}:${!!i.highlight}`).join("|");if(n!==this.lastActionSig){this.lastActionSig=n,this.contextRow.innerHTML="";for(const i of t.actions){const o=document.createElement("button");o.type="button",o.className=`play-action-btn${i.highlight?" highlight":""}`,o.textContent=`[${i.keyHint}] ${i.label}`,o.addEventListener("click",()=>this.callbacks.onExecuteAction(i.id)),this.contextRow.appendChild(o)}}t.fishPhase==="caught"&&t.lastCatch?((t.totalFishCaught!==this.lastCatchCount||t.lastCatch.name!==this.lastCatchShownName)&&(this.lastCatchCount=t.totalFishCaught,this.lastCatchShownName=t.lastCatch.name,this.fishToast.innerHTML=`<span class="fish-tag" style="color:${t.lastCatch.color}">【${t.lastCatch.rarity}】</span> 钓到了 <strong>${t.lastCatch.name}</strong>！（累计 ${t.totalFishCaught} 条）`),this.fishToast.hidden=!1):this.fishToast.hidden=!0}}class vM{constructor(t){this.domElement=t,this.group.visible=!1,this.group.add(this.craftPivot);const e=dt({color:"#f7f9fc",rim:.72,roofMask:!1,snow:!1}),n=dt({color:"#232934",rim:.45,roofMask:!1,snow:!1}),i=dt({color:"#38bdf8",rim:.75,roofMask:!1,snow:!1}),o=dt({color:"#111824",emissive:"#38bdf8",emissiveIntensity:.35,rim:.2,roofMask:!1,snow:!1}),r=new V(new se(.32,.14,.48,2,.055),e);r.castShadow=!0;const a=new V(new se(.24,.05,.34,2,.02),i);a.position.y=.085,this.craftPivot.add(r,a),this.gimbalPivot.position.set(0,-.05,.27);const c=new V(new se(.11,.09,.1,2,.02),n),l=new V(new Zt(.036,.036,.04,12),o);l.rotation.x=Math.PI*.5,l.position.z=.05,this.gimbalPivot.add(c,l),this.craftPivot.add(this.gimbalPivot);const h=[{x:-.34,z:.3,front:!0,ledCol:"#ffffff"},{x:.34,z:.3,front:!0,ledCol:"#ffffff"},{x:-.34,z:-.3,front:!1,ledCol:"#ff3b3b"},{x:.34,z:-.3,front:!1,ledCol:"#24e068"}],u=new Ko(.23,20);u.rotateX(-Math.PI*.5),h.forEach((d,f)=>{const g=new E(d.x,.02,d.z),v=g.length(),m=new V(new Zt(.022,.026,v,8),n);m.position.copy(g).multiplyScalar(.5),m.quaternion.setFromUnitVectors(new E(0,1,0),g.clone().normalize()),m.castShadow=!0,this.craftPivot.add(m);const p=new V(new Zt(.045,.045,.065,12),n);p.position.set(d.x,.045,d.z),this.craftPivot.add(p);const w=new je({color:d.ledCol});this.navLedMats.push(w);const x=new V(new te(.026,8,8),w);x.position.set(d.x,.01,d.z),this.craftPivot.add(x);const y=new Pt;y.position.set(d.x,.088,d.z);const _=new V(new se(.42,.012,.042,1,.004),e),b=new V(new se(.042,.012,.42,1,.004),e);y.add(_,b),this.craftPivot.add(y),this.rotors.push(y);const M=new je({color:"#dceeff",transparent:!0,opacity:.24,depthWrite:!1,side:Re}),C=new V(u,M);C.position.set(d.x,.09,d.z),C.rotation.y=f*.4,this.craftPivot.add(C),this.rotorDiscs.push(C)}),this.group.traverse(d=>{d.layers.set(1)}),this.domElement.addEventListener("pointerdown",d=>{!this.active||d.button!==0||(this.draggingLook=!0,this.dragStartX=d.clientX,this.dragStartY=d.clientY)}),window.addEventListener("pointermove",d=>{if(!this.active||!this.draggingLook)return;const f=d.clientX-this.dragStartX,g=d.clientY-this.dragStartY;this.dragStartX=d.clientX,this.dragStartY=d.clientY,this.yaw-=f*.0055,this.gimbalPitch=et.clamp(this.gimbalPitch-g*.0045,-1.25,.35)}),window.addEventListener("pointerup",()=>{this.draggingLook=!1}),this.onKeyDownBound=d=>{if(!this.active||d.target instanceof HTMLInputElement||d.target instanceof HTMLTextAreaElement)return;const f=d.code;f==="KeyW"||f==="KeyA"||f==="KeyS"||f==="KeyD"||f==="ArrowUp"||f==="ArrowDown"||f==="ArrowLeft"||f==="ArrowRight"||f==="KeyE"||f==="KeyQ"||f==="ShiftLeft"||f==="ShiftRight"?(this.keys.add(f),this.returning=!1):f==="Space"?(d.preventDefault(),this.keys.add(f),this.returning=!1):f==="KeyV"?this.toggleCameraMode():f==="KeyR"&&this.startReturnHome()},this.onKeyUpBound=d=>{this.keys.delete(d.code)},this.onBlurBound=()=>{this.keys.clear(),this.joyX=0,this.joyY=0,this.mobileVert=0,this.draggingLook=!1},window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound)}group=new Pt;craftPivot=new Pt;gimbalPivot=new Pt;rotors=[];rotorDiscs=[];navLedMats=[];active=!1;cameraMode="chase";returning=!1;takeoffTimer=0;position=new E(68,6.5,64);velocity=new E;yaw=Math.PI;gimbalPitch=-.22;bodyPitch=0;bodyRoll=0;keys=new Set;joyX=0;joyY=0;mobileVert=0;draggingLook=!1;dragStartX=0;dragStartY=0;homePos=new E(68,1.3,66);desiredCamPos=new E;desiredLook=new E;fwd=new E;right=new E;accel=new E;audioRef=null;onExitCallback=null;onKeyDownBound;onKeyUpBound;onBlurBound;bindAudio(t){this.audioRef=t}setOnExit(t){this.onExitCallback=t}isActive(){return this.active}getCameraMode(){return this.cameraMode}setCameraMode(t){this.cameraMode=t,this.craftPivot.visible=t!=="fpv"}toggleCameraMode(){const t=this.cameraMode==="chase"?"fpv":"chase";return this.setCameraMode(t),t}setJoystick(t,e){this.joyX=et.clamp(t,-1,1),this.joyY=et.clamp(e,-1,1),Math.hypot(t,e)>.1&&(this.returning=!1)}setVerticalInput(t){this.mobileVert=et.clamp(t,-1,1),Math.abs(t)>.05&&(this.returning=!1)}launchFrom(t,e){this.active=!0,this.returning=!1,this.takeoffTimer=.85,this.cameraMode="chase",this.craftPivot.visible=!0,this.group.visible=!0,this.homePos.copy(t),this.yaw=e,this.gimbalPitch=-.24,this.bodyPitch=0,this.bodyRoll=0,this.velocity.set(0,7.5,0),this.position.set(t.x+Math.cos(e)*1.4,Math.max(Se+1.2,t.y+.6),t.z-Math.sin(e)*1.4),this.group.position.copy(this.position),this.audioRef?.playDroneChime(!0)}landAndExit(){this.active&&(this.active=!1,this.returning=!1,this.keys.clear(),this.joyX=0,this.joyY=0,this.mobileVert=0,this.group.visible=!1,this.audioRef?.playDroneChime(!1))}startReturnHome(){this.active&&(this.returning=!0,this.audioRef?.playDroneChime(!1))}update(t,e,n,i,o){if(!this.active)return;this.homePos.copy(o);const r=38;for(let _=0;_<this.rotors.length;_++){const b=_===0||_===3?1:-1;this.rotors[_].rotation.y+=b*r*t,this.rotorDiscs[_].rotation.y-=b*12*t}this.fwd.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).normalize(),this.right.set(-this.fwd.z,0,this.fwd.x).normalize();let a=0,c=0,l=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(a+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(a-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(c+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(c-=1),(this.keys.has("Space")||this.keys.has("KeyE"))&&(l+=1),(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyQ"))&&(l-=1),c+=this.joyX,a-=this.joyY,l+=this.mobileVert,this.takeoffTimer>0&&(this.takeoffTimer-=t,l=Math.max(l,.72)),this.returning){const _=Math.max(o.y+6.5,16),b=this.homePos.x-this.position.x,M=this.homePos.z-this.position.z,C=Math.hypot(b,M);if(C>3.5){const A=b/C,S=M/C;this.velocity.x=et.lerp(this.velocity.x,A*26,Math.min(1,t*3)),this.velocity.z=et.lerp(this.velocity.z,S*26,Math.min(1,t*3));const P=Math.max(_,this.position.y);this.velocity.y=et.lerp(this.velocity.y,(P-this.position.y)*1.8,Math.min(1,t*4));let T=Math.atan2(A,S)-this.yaw;for(;T>Math.PI;)T-=Math.PI*2;for(;T<-Math.PI;)T+=Math.PI*2;this.yaw+=T*Math.min(1,t*4)}else if(this.velocity.x*=Math.exp(-6*t),this.velocity.z*=Math.exp(-6*t),this.velocity.y=-6.5,this.position.y<=o.y+2.2){this.landAndExit(),this.onExitCallback?.();return}}else{this.accel.set(0,0,0),this.accel.addScaledVector(this.fwd,a),this.accel.addScaledVector(this.right,c),this.accel.lengthSq()>1&&this.accel.normalize();const M=this.accel.x*28,C=this.accel.z*28,A=et.clamp(l,-1,1)*14.5,S=Math.min(1,t*4.2),P=Math.min(1,t*5.2);this.velocity.x=et.lerp(this.velocity.x,M,S),this.velocity.z=et.lerp(this.velocity.z,C,S),this.velocity.y=et.lerp(this.velocity.y,A,P)}this.position.addScaledVector(this.velocity,t),this.position.x=et.clamp(this.position.x,-420,520),this.position.z=et.clamp(this.position.z,-300,260);const h=ue(this.position.x,this.position.z),u=ha(this.position.x,this.position.z)??0,d=Math.max(Se,h,u)+1.85;this.position.y<d&&(this.position.y=d,this.velocity.y<0&&(this.velocity.y=0)),this.position.y>185&&(this.position.y=185,this.velocity.y>0&&(this.velocity.y=0));const f=Math.sin(e*4.2)*.04,g=this.velocity.x*this.fwd.x+this.velocity.z*this.fwd.z,v=this.velocity.x*this.right.x+this.velocity.z*this.right.z;this.bodyPitch=et.lerp(this.bodyPitch,et.clamp(g*.013,-.34,.34),Math.min(1,t*8)),this.bodyRoll=et.lerp(this.bodyRoll,et.clamp(v*.015,-.36,.36),Math.min(1,t*8)),this.group.position.set(this.position.x,this.position.y+f,this.position.z),this.group.rotation.y=this.yaw,this.craftPivot.rotation.set(this.bodyPitch,0,this.bodyRoll),this.gimbalPivot.rotation.x=-this.gimbalPitch*.65;const m=Math.cos(this.gimbalPitch),p=Math.sin(this.gimbalPitch),w=Math.sin(this.yaw)*m,x=p,y=Math.cos(this.yaw)*m;this.cameraMode==="fpv"?(this.desiredCamPos.set(this.position.x+Math.sin(this.yaw)*.35,this.position.y+f-.04,this.position.z+Math.cos(this.yaw)*.35),this.desiredLook.set(this.desiredCamPos.x+w*36,this.desiredCamPos.y+x*36,this.desiredCamPos.z+y*36),n.position.lerp(this.desiredCamPos,Math.min(1,t*16)),i.lerp(this.desiredLook,Math.min(1,t*16)),n.lookAt(i)):(this.desiredCamPos.set(this.position.x-Math.sin(this.yaw)*4.6,Math.max(d+.4,this.position.y+1.65-p*2.2),this.position.z-Math.cos(this.yaw)*4.6),this.desiredLook.set(this.position.x+w*26,this.position.y+x*26,this.position.z+y*26),n.position.lerp(this.desiredCamPos,Math.min(1,t*8.5)),i.lerp(this.desiredLook,Math.min(1,t*10.5)),n.lookAt(i))}getSnapshot(){const t=Math.max(Se,ue(this.position.x,this.position.z));return{active:this.active,cameraMode:this.cameraMode,returning:this.returning,altitude:Math.max(0,this.position.y-t),speed:this.velocity.length(),distanceToPlayer:this.position.distanceTo(this.homePos),pos:{x:this.position.x,y:this.position.y,z:this.position.z}}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound)}}class yM{root;telemetryEl;camModeBtn;rthBtn;constructor(t,e){this.root=document.createElement("div"),this.root.id="drone-hud";const n=document.createElement("div");n.className="drone-viewfinder";for(const x of["tl","tr","bl","br"]){const y=document.createElement("span");y.className=`vf-corner ${x}`,n.appendChild(y)}const i=document.createElement("span");i.className="vf-crosshair",n.appendChild(i),this.root.appendChild(n);const o=document.createElement("div");o.className="drone-telemetry-pill";const r=document.createElement("span");r.className="drone-rec-dot",this.telemetryEl=document.createElement("span"),this.telemetryEl.textContent="ALT 0.0m · SPD 0.0m/s · DIST 0m · REC",o.append(r,this.telemetryEl),this.root.appendChild(o);const a=document.createElement("div");a.className="drone-bottom-wrap";const c=document.createElement("div");c.className="drone-btn-row",this.camModeBtn=document.createElement("button"),this.camModeBtn.type="button",this.camModeBtn.className="play-action-btn highlight",this.camModeBtn.textContent="[V] 切换 FPV 航拍",this.camModeBtn.addEventListener("click",()=>e.onToggleCameraMode()),this.rthBtn=document.createElement("button"),this.rthBtn.type="button",this.rthBtn.className="play-action-btn",this.rthBtn.textContent="[R] 一键返航",this.rthBtn.addEventListener("click",()=>e.onReturnHome());const l=document.createElement("button");l.type="button",l.className="play-action-btn",l.textContent="收起无人机",l.addEventListener("click",()=>e.onExitDrone()),c.append(this.camModeBtn,this.rthBtn,l);const h=document.createElement("div");h.className="play-hint-line",h.textContent="WASD 飞行 · Space/E 上升 · Shift/Q 下降 · 拖拽调云台 · V 切视角 · R 返航 · H 隐UI",a.append(c,h),this.root.appendChild(a);const u=document.createElement("div");u.className="drone-touch-controls";const d=document.createElement("div");d.className="joy-base drone-joy";const f=document.createElement("div");f.className="joy-knob",d.appendChild(f);let g=null;const v=()=>{g=null,f.style.transform="translate(0px, 0px)",e.onJoystickMove(0,0)},m=(x,y)=>{const _=d.getBoundingClientRect(),b=_.left+_.width*.5,M=_.top+_.height*.5,C=_.width*.38;let A=x-b,S=y-M;const P=Math.hypot(A,S);P>C&&P>0&&(A=A/P*C,S=S/P*C),f.style.transform=`translate(${A.toFixed(1)}px, ${S.toFixed(1)}px)`,e.onJoystickMove(A/C,S/C)};d.addEventListener("pointerdown",x=>{g=x.pointerId,d.setPointerCapture(x.pointerId),m(x.clientX,x.clientY)}),d.addEventListener("pointermove",x=>{x.pointerId===g&&m(x.clientX,x.clientY)}),d.addEventListener("pointerup",x=>{x.pointerId===g&&v()}),d.addEventListener("pointercancel",v);const p=document.createElement("div");p.className="drone-elev-col";const w=(x,y)=>{const _=document.createElement("button");return _.type="button",_.className="drone-elev-btn",_.textContent=x,_.addEventListener("pointerdown",()=>e.onVerticalInput(y)),_.addEventListener("pointerup",()=>e.onVerticalInput(0)),_.addEventListener("pointercancel",()=>e.onVerticalInput(0)),_.addEventListener("pointerleave",()=>e.onVerticalInput(0)),_};p.append(w("▲ 升",1),w("▼ 降",-1)),u.append(d,p),this.root.appendChild(u),t.appendChild(this.root)}sync(t){if(document.body.classList.toggle("drone-mode-active",t.active),!t.active)return;this.telemetryEl.textContent=`ALT ${t.altitude.toFixed(1)}m · SPD ${t.speed.toFixed(1)}m/s · DIST ${Math.round(t.distanceToPlayer)}m · REC`;const e={chase:"[V] 切换 FPV 航拍",fpv:"[V] 切回第三人称跟飞"};this.camModeBtn.textContent=e[t.cameraMode],this.rthBtn.classList.toggle("active",t.returning),this.rthBtn.textContent=t.returning?"正在自动返航...":"[R] 一键返航"}}const Ku={type:"change"},$l={type:"start"},ff={type:"end"},Wr=new no,Zu=new Ci,xM=Math.cos(70*et.DEG2RAD),on=new E,Rn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gc=1e-6;class wM extends Qm{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ks.ROTATE,MIDDLE:ks.DOLLY,RIGHT:ks.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new ri,this._lastTargetPosition=new E,this._quat=new ri().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $h,this._sphericalDelta=new $h,this._scale=1,this._panOffset=new E,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new E,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=MM.bind(this),this._onPointerDown=_M.bind(this),this._onPointerUp=bM.bind(this),this._onContextMenu=PM.bind(this),this._onMouseWheel=EM.bind(this),this._onKeyDown=AM.bind(this),this._onTouchStart=CM.bind(this),this._onTouchMove=RM.bind(this),this._onMouseDown=SM.bind(this),this._onMouseMove=TM.bind(this),this._interceptControlDown=LM.bind(this),this._interceptControlUp=DM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ku),this.update(),this.state=ze.NONE}update(t=null){const e=this.object.position;on.copy(e).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),e.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=on.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new E(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Wr.origin.copy(this.object.position),Wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wr.direction))<xM?this.object.lookAt(this.target):(Zu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wr.intersectPlane(Zu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>gc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gc||this._lastTargetPosition.distanceToSquared(this.target)>gc?(this.dispatchEvent(Ku),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){on.setFromMatrixColumn(e,0),on.multiplyScalar(-t),this._panOffset.add(on)}_panUp(t,e){this.screenSpacePanning===!0?on.setFromMatrixColumn(e,1):(on.setFromMatrixColumn(e,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(t),this._panOffset.add(on)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;on.copy(i).sub(this.target);let o=on.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function _M(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function MM(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function bM(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ff),this.state=ze.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function SM(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ks.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ze.DOLLY;break;case ks.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ze.ROTATE}break;case ks.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent($l)}function TM(s){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function EM(s){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(s.preventDefault(),this.dispatchEvent($l),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ff))}function AM(s){this.enabled!==!1&&this._handleKeyDown(s)}function CM(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ze.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ze.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent($l)}function RM(s){switch(this._trackPointer(s),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ze.NONE}}function PM(s){this.enabled!==!1&&s.preventDefault()}function LM(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function DM(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class IM{constructor(t,e){this.camera=t,this.controls=new wM(t,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minPolarAngle=.04,this.controls.minDistance=6,this.controls.maxDistance=760,this.controls.panSpeed=1.15,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=1.15,this.controls.screenSpacePanning=!0,this.controls.addEventListener("start",()=>{this.autoCinema=!1,this.followRaft=!1,this.flyActive=!1}),this.onKeyDownBound=n=>{if(this.playMode||this.droneMode||n.target instanceof HTMLInputElement||n.target instanceof HTMLTextAreaElement)return;const i=n.code;(i==="KeyW"||i==="KeyA"||i==="KeyS"||i==="KeyD"||i==="KeyQ"||i==="KeyE"||i==="ShiftLeft"||i==="ShiftRight"||i==="ArrowUp"||i==="ArrowDown"||i==="ArrowLeft"||i==="ArrowRight")&&(this.pressedKeys.add(i),this.autoCinema=!1,this.followRaft=!1,this.flyActive=!1)},this.onKeyUpBound=n=>{this.pressedKeys.delete(n.code)},this.onBlurBound=()=>{this.pressedKeys.clear()},window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound)}controls;autoCinema=!1;followRaft=!1;playMode=!1;droneMode=!1;cinemaClock=0;flyActive=!1;flyElapsed=0;flyDuration=.85;flyFromPos=new E;flyToPos=new E;flyFromTarget=new E;flyToTarget=new E;pressedKeys=new Set;onKeyDownBound;onKeyUpBound;onBlurBound;tmpPos=new E;tmpTarget=new E;raftPos=new E;raftTarget=new E;moveForward=new E;moveRight=new E;moveDelta=new E;focusOffset=new E;snapToPose(t,e){this.flyActive=!1,this.camera.position.copy(t),this.controls.target.copy(e),this.controls.update()}flyToPose(t,e,n=.85){this.flyFromPos.copy(this.camera.position),this.flyFromTarget.copy(this.controls.target),this.flyToPos.copy(t),this.flyToTarget.copy(e),this.flyDuration=n,this.flyElapsed=0,this.flyActive=!0}focusOnPoint(t,e=!1){this.autoCinema=!1,this.followRaft=!1;const n=this.tmpTarget.set(et.clamp(t.x,-380,480),et.clamp(t.y,.5,95),et.clamp(t.z,-280,260));this.focusOffset.subVectors(this.camera.position,this.controls.target);const i=Math.max(8,this.focusOffset.length()),o=this.focusOffset.normalize();let r;e?(r=36,o.y=et.clamp(o.y,.28,.52),o.normalize()):r=i>135?Math.max(95,i*.62):Math.max(22,i),this.tmpPos.copy(n).addScaledVector(o,r);const a=Math.max(4.5,n.y+3.5);this.tmpPos.y<a&&(this.tmpPos.y=a),this.flyToPose(this.tmpPos,n,e?.85:.68)}setFollowRaft(t){this.followRaft=t,t&&(this.autoCinema=!1,this.flyActive=!1)}isFollowRaft(){return this.followRaft}setAutoCinema(t){this.autoCinema=t,t&&(this.followRaft=!1,this.flyActive=!1,this.cinemaClock=0)}setPlayMode(t){this.playMode=t,this.pressedKeys.clear(),t?(this.autoCinema=!1,this.followRaft=!1,this.flyActive=!1,this.controls.minDistance=5.5,this.controls.maxDistance=68,this.controls.maxPolarAngle=Math.PI*.475):(this.controls.minDistance=6,this.controls.maxDistance=760,this.controls.maxPolarAngle=Math.PI*.495)}setDroneMode(t){this.droneMode=t,this.pressedKeys.clear(),this.controls.enabled=!t,t&&(this.autoCinema=!1,this.followRaft=!1,this.flyActive=!1)}isPlayMode(){return this.playMode}isAutoCinema(){return this.autoCinema}update(t,e){if(!this.droneMode){if(!this.playMode&&this.pressedKeys.size>0&&(this.camera.getWorldDirection(this.moveForward),this.moveForward.y=0,this.moveForward.lengthSq()>1e-4&&this.moveForward.normalize(),this.moveRight.crossVectors(this.moveForward,Ee.DEFAULT_UP).normalize(),this.moveDelta.set(0,0,0),(this.pressedKeys.has("KeyW")||this.pressedKeys.has("ArrowUp"))&&this.moveDelta.add(this.moveForward),(this.pressedKeys.has("KeyS")||this.pressedKeys.has("ArrowDown"))&&this.moveDelta.sub(this.moveForward),(this.pressedKeys.has("KeyD")||this.pressedKeys.has("ArrowRight"))&&this.moveDelta.add(this.moveRight),(this.pressedKeys.has("KeyA")||this.pressedKeys.has("ArrowLeft"))&&this.moveDelta.sub(this.moveRight),this.pressedKeys.has("KeyE")&&(this.moveDelta.y+=.75),this.pressedKeys.has("KeyQ")&&(this.moveDelta.y-=.75),this.moveDelta.lengthSq()>1e-4)){const n=this.pressedKeys.has("ShiftLeft")||this.pressedKeys.has("ShiftRight")?2.2:1,i=et.clamp(this.camera.position.y*.85,28,120)*n;if(this.moveDelta.normalize().multiplyScalar(i*t),this.camera.position.add(this.moveDelta),this.controls.target.add(this.moveDelta),this.camera.position.y<3){const o=3-this.camera.position.y;this.camera.position.y=3,this.controls.target.y+=o}}if(this.flyActive){this.flyElapsed+=t;const n=Math.min(1,this.flyElapsed/this.flyDuration),i=n*n*(3-2*n);this.camera.position.lerpVectors(this.flyFromPos,this.flyToPos,i),this.controls.target.lerpVectors(this.flyFromTarget,this.flyToTarget,i),n>=1&&(this.flyActive=!1),this.controls.update();return}if(this.followRaft){e.getDragonRaftCameraPose(this.raftPos,this.raftTarget);const n=Math.min(1,t*3.2);this.camera.position.lerp(this.raftPos,n),this.controls.target.lerp(this.raftTarget,n),this.controls.update();return}if(this.autoCinema){this.cinemaClock+=t;const n=.5-.5*Math.cos(this.cinemaClock*.24);this.tmpPos.lerpVectors(e.cinemaArc.startPos,e.cinemaArc.endPos,n),this.tmpTarget.lerpVectors(e.cinemaArc.startTarget,e.cinemaArc.endTarget,n),this.camera.position.lerp(this.tmpPos,Math.min(1,t*2.2)),this.controls.target.lerp(this.tmpTarget,Math.min(1,t*2.2))}this.controls.update()}}dispose(){window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),this.controls.dispose()}}function NM(s){const t=Math.floor(s/60),e=s%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function Xr(s,t,e,n,i,o){const r=Math.min(o,n*.5,i*.5);s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function FM(s){const t=s.querySelectorAll(".label-desktop, .label-mobile");if(t.length>0){for(const e of t)if(e.getBoundingClientRect().width>0)return(e.textContent??"").trim()}return(s.innerText||s.textContent||"").trim()}class UM{constructor(t,e){this.webglCanvas=t,this.host=e,this.compCanvas=document.createElement("canvas"),this.compCanvas.width=1920,this.compCanvas.height=1080,this.compCtx=this.compCanvas.getContext("2d"),window.addEventListener("pointermove",n=>{this.pointerX=n.clientX,this.pointerY=n.clientY},{passive:!0}),window.addEventListener("pointerdown",n=>{this.pointerX=n.clientX,this.pointerY=n.clientY,this.pointerDown=!0,this.isRecording&&(this.clickRipples.push({x:n.clientX,y:n.clientY,ts:performance.now()}),this.clickRipples.length>6&&this.clickRipples.shift())},{passive:!0}),window.addEventListener("pointerup",()=>{this.pointerDown=!1},{passive:!0})}compCanvas;compCtx;recorder=null;chunks=[];isRecording=!1;elapsedTimer=null;startTs=0;pointerX=-999;pointerY=-999;pointerDown=!1;clickRipples=[];get active(){return this.isRecording}pickMimeType(){const t=[{mimeType:"video/mp4;codecs=avc1.42E01E",ext:"mp4"},{mimeType:"video/mp4",ext:"mp4"},{mimeType:"video/webm;codecs=vp9",ext:"webm"},{mimeType:"video/webm;codecs=vp8",ext:"webm"},{mimeType:"video/webm",ext:"webm"}];for(const e of t)if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(e.mimeType))return e;return{mimeType:"",ext:"webm"}}toggle(){this.isRecording?this.stop():this.start()}start(){if(this.isRecording)return;if(typeof MediaRecorder>"u"||typeof this.compCanvas.captureStream!="function"){this.host.onStatusChange(!1,"当前浏览器不支持录屏");return}const t=Math.max(320,window.innerWidth),e=Math.max(180,window.innerHeight),n=1920,i=t>=e?Math.round(n*e/t):1080,o=Math.max(720,Math.min(1200,Math.floor(i/2)*2));this.compCanvas.width=n,this.compCanvas.height=o,this.isRecording=!0,this.chunks=[],this.clickRipples=[],this.captureFrame();const{mimeType:r,ext:a}=this.pickMimeType(),c=this.compCanvas.captureStream(60);try{this.recorder=r?new MediaRecorder(c,{mimeType:r,videoBitsPerSecond:12e6}):new MediaRecorder(c)}catch{this.recorder=new MediaRecorder(c)}this.recorder.ondataavailable=l=>{l.data&&l.data.size>0&&this.chunks.push(l.data)},this.recorder.onstop=()=>{if(this.chunks.length>0){const l=new Blob(this.chunks,{type:r||"video/webm"}),h=URL.createObjectURL(l),u=document.createElement("a");u.href=h,u.download=`Puyang_Longhu_UI_${Date.now()}.${a}`,document.body.appendChild(u),u.click(),document.body.removeChild(u),setTimeout(()=>URL.revokeObjectURL(h),1e4)}this.cleanup()},this.recorder.start(250),this.startTs=performance.now(),this.host.onStatusChange(!0,"整页录屏(含标题与按钮) 00:00（点击停止保存）"),this.elapsedTimer=window.setInterval(()=>{const l=Math.max(0,Math.floor((performance.now()-this.startTs)/1e3));this.host.onStatusChange(!0,`整页录屏(含标题与按钮) ${NM(l)}（点击停止保存）`)},500)}captureFrame(){if(!this.isRecording)return;const t=this.compCtx,e=this.compCanvas.width,n=this.compCanvas.height,i=Math.max(1,window.innerWidth),o=Math.max(1,window.innerHeight);t.clearRect(0,0,e,n),t.drawImage(this.webglCanvas,0,0,e,n);const r=e/i,a=n/o,c=Math.min(r,a);document.body.classList.contains("ui-hidden")||(this.drawBrandHeader(t,r,a,c),this.drawRightDock(t,r,a,c)),this.drawPointerAndRipples(t,r,a,c)}drawBrandHeader(t,e,n,i){const o=document.getElementById("brand-header");if(!o)return;const r=o.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const a=o.querySelector(".brand-title"),c=a&&parseFloat(getComputedStyle(a).fontSize)||20,l=Math.round(c*i);t.save(),t.font=`600 ${l}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`,t.textBaseline="top",t.shadowColor="rgba(8, 12, 20, 0.85)",t.shadowBlur=12*i,t.shadowOffsetY=2*i;let h=r.left*e;const u=r.top*n;t.fillStyle="rgba(255, 255, 255, 0.96)";const d="Puyang ";t.fillText(d,h,u),h+=t.measureText(d).width,t.fillStyle="#f0b65a";const f="· ";t.fillText(f,h,u),h+=t.measureText(f).width,t.fillStyle="rgba(255, 255, 255, 0.96)",t.fillText("河南濮阳",h,u),t.restore()}drawRightDock(t,e,n,i){const o=document.querySelector("#right-dock .right-dock-panel");if(!o)return;const r=o.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const a=r.left*e,c=r.top*n,l=r.width*e,h=r.height*n;t.save(),t.shadowColor="rgba(0, 0, 0, 0.42)",t.shadowBlur=24*i,t.shadowOffsetY=8*i,Xr(t,a,c,l,h,18*i),t.fillStyle="rgba(13, 19, 30, 0.78)",t.fill(),t.shadowColor="transparent",t.lineWidth=Math.max(1,1.2*i),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke();const u=o.querySelectorAll(".dock-divider");for(const v of u){const m=v.getBoundingClientRect();m.width<=0||m.height<=0||(t.fillStyle="rgba(255, 255, 255, 0.16)",t.fillRect(m.left*e,m.top*n,Math.max(1,m.width*e),Math.max(1,m.height*n)))}const d=o.querySelectorAll("button");for(const v of d){const m=v.getBoundingClientRect();if(m.width<=0||m.height<=0)continue;const p=m.left*e,w=m.top*n,x=m.width*e,y=m.height*n,_=v.classList.contains("active"),b=v.classList.contains("rec-btn"),M=v.matches(":hover");Xr(t,p,w,x,y,y*.5),b&&_?(t.fillStyle="rgba(229, 77, 77, 0.36)",t.fill(),t.strokeStyle="rgba(255, 118, 118, 0.9)",t.lineWidth=Math.max(1,1.2*i),t.stroke()):_?(t.fillStyle="rgba(240, 182, 90, 0.26)",t.fill(),t.strokeStyle="rgba(240, 182, 90, 0.85)",t.lineWidth=Math.max(1,1.2*i),t.stroke()):M&&(t.fillStyle="rgba(255, 255, 255, 0.14)",t.fill());const C=FM(v);if(C){const A=Math.round(12.2*i);t.font=`${_?600:500} ${A}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`,t.fillStyle=b&&_?"#ffd4d4":_?"#ffe9be":"rgba(235, 240, 248, 0.92)",t.textAlign="center",t.textBaseline="middle",t.fillText(C,p+x*.5,w+y*.52)}}const f=o.querySelectorAll('input[type="range"]');for(const v of f){const m=v.getBoundingClientRect();if(m.width<=0||m.height<=0)continue;const p=parseFloat(v.min||"0"),w=parseFloat(v.max||"100"),x=parseFloat(v.value||"0"),y=w>p?Math.max(0,Math.min(1,(x-p)/(w-p))):0,_=m.left*e,b=(m.top+m.height*.5)*n,M=m.width*e,C=Math.max(3,4*i);Xr(t,_,b-C*.5,M,C,C*.5),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill();const A=Math.max(C,M*y);Xr(t,_,b-C*.5,A,C,C*.5),t.fillStyle="#f0b65a",t.fill();const S=_+M*y,P=6.2*i;t.beginPath(),t.arc(S,b,P,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.lineWidth=Math.max(1,1.5*i),t.strokeStyle="#f0b65a",t.stroke()}const g=o.querySelectorAll(".slider-label");for(const v of g){const m=v.getBoundingClientRect();if(m.width<=0||m.height<=0)continue;const p=(v.textContent??"").trim();if(!p)continue;const w=Math.round(11.5*i);t.font=`500 ${w}px "SF Mono", "Consolas", "PingFang SC", "Microsoft YaHei", sans-serif`,t.fillStyle="rgba(232, 238, 246, 0.9)",t.textAlign="center",t.textBaseline="middle",t.fillText(p,(m.left+m.width*.5)*e,(m.top+m.height*.52)*n)}t.restore()}drawPointerAndRipples(t,e,n,i){const o=performance.now();for(let l=this.clickRipples.length-1;l>=0;l--){const h=this.clickRipples[l],u=(o-h.ts)/420;if(u>=1){this.clickRipples.splice(l,1);continue}t.save(),t.beginPath(),t.arc(h.x*e,h.y*n,(8+u*22)*i,0,Math.PI*2),t.strokeStyle=`rgba(255, 210, 122, ${(1-u)*.92})`,t.lineWidth=Math.max(1.5,2.4*i),t.stroke(),t.restore()}if(this.pointerX<0||this.pointerY<0)return;const r=this.pointerX*e,a=this.pointerY*n,c=(this.pointerDown?.9:1)*i;t.save(),t.translate(r,a),t.scale(c,c),t.shadowColor="rgba(0, 0, 0, 0.5)",t.shadowBlur=4,t.shadowOffsetY=1.5,t.beginPath(),t.moveTo(0,0),t.lineTo(0,18),t.lineTo(4.6,13.8),t.lineTo(8.4,21),t.lineTo(11.2,19.6),t.lineTo(7.4,12.6),t.lineTo(13.2,12.6),t.closePath(),t.fillStyle="#ffffff",t.fill(),t.lineWidth=1.5,t.strokeStyle="#141a24",t.stroke(),t.restore()}stop(){this.isRecording&&(this.recorder&&this.recorder.state!=="inactive"?this.recorder.stop():this.cleanup())}cleanup(){this.isRecording=!1,this.elapsedTimer!==null&&(clearInterval(this.elapsedTimer),this.elapsedTimer=null),this.host.onStatusChange(!1,""),this.recorder=null}}const zM={smooth:{label:"流畅",hint:"流畅档 (DPR <= 1.5 · 1024 阴影)"},standard:{label:"标准",hint:"标准档 (2048 阴影 · 平衡)"},high:{label:"高清",hint:"高清档 (2048 阴影 · 柔和景深)"},ultra:{label:"极致",hint:"极致档 (4096 Shadow Map · 满粒子 · 高清倒影)"}};function vc(s){const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Vi(s,t){s.style.setProperty("--attr-min",s.min||"0"),s.style.setProperty("--attr-max",s.max||"100"),s.style.setProperty("--control-value",s.value),t&&s.setAttribute("aria-valuetext",t)}class BM{constructor(t,e,n,i){this.container=t,this.currentState={...n};const o=document.createElement("div");o.className="mobile-right-rail",this.mobileExpandBtn=document.createElement("button"),this.mobileExpandBtn.type="button",this.mobileExpandBtn.className="rail-btn rail-expand-btn",this.mobileExpandBtn.innerHTML="<span>☰</span><small>控制</small>",this.mobileExpandBtn.setAttribute("aria-expanded","false"),this.mobileExpandBtn.addEventListener("click",()=>{const P=this.container.classList.toggle("mobile-expanded");this.mobileExpandBtn.setAttribute("aria-expanded",String(P)),this.mobileExpandBtn.classList.toggle("active",P)}),this.mobileRailOverviewBtn=document.createElement("button"),this.mobileRailOverviewBtn.type="button",this.mobileRailOverviewBtn.className="rail-btn rail-overview",this.mobileRailOverviewBtn.innerHTML="<span>🗺</span><small>总览</small>",this.mobileRailOverviewBtn.addEventListener("click",()=>i.onSelectSection("overview")),this.mobileRailPlayBtn=document.createElement("button"),this.mobileRailPlayBtn.type="button",this.mobileRailPlayBtn.className="rail-btn rail-play",this.mobileRailPlayBtn.innerHTML="<span>🎮</span><small>游玩</small>",this.mobileRailPlayBtn.addEventListener("click",()=>i.onSelectSection("play"));const r=document.createElement("button");r.type="button",r.className="rail-btn rail-lantern",r.innerHTML="<span>🏮</span><small>放灯</small>",r.addEventListener("click",()=>i.onOpenLanternModal());const a=document.createElement("button");a.type="button",a.className="rail-btn",a.innerHTML="<span>👁</span><small>隐UI</small>",a.addEventListener("click",()=>i.onToggleHideUi()),o.append(this.mobileExpandBtn,this.mobileRailOverviewBtn,this.mobileRailPlayBtn,r,a),this.container.appendChild(o);const c=document.createElement("div");c.className="right-dock-panel";const l=document.createElement("div");l.className="dock-section-tabs",this.tabOverviewBtn=document.createElement("button"),this.tabOverviewBtn.type="button",this.tabOverviewBtn.className="dock-tab-btn",this.tabOverviewBtn.textContent="🗺 区域总览",this.tabOverviewBtn.title="切换至龙湖各景点视角与全景游览",this.tabOverviewBtn.addEventListener("click",()=>i.onSelectSection("overview")),this.tabPlayBtn=document.createElement("button"),this.tabPlayBtn.type="button",this.tabPlayBtn.className="dock-tab-btn",this.tabPlayBtn.textContent="🎮 自由游玩",this.tabPlayBtn.title="进入自由探索：无人机、单车、小黄鸭/白天鹅、放河灯、喂鱼喂鸟",this.tabPlayBtn.addEventListener("click",()=>i.onSelectSection("play")),l.append(this.tabOverviewBtn,this.tabPlayBtn),c.appendChild(l),this.overviewBody=document.createElement("div"),this.overviewBody.className="dock-overview-body";const h=document.createElement("div");h.className="dock-grid-2";for(const P of e){const k=document.createElement("button");k.type="button",k.className="pill-btn",k.innerHTML=`<span class="label-desktop">${P.mobileLabel}</span><span class="label-mobile">${P.mobileLabel}</span>`,k.title=P.label,k.addEventListener("click",()=>i.onSelectPreset(P.key)),h.appendChild(k),this.presetButtons.set(P.key,k)}this.cinemaBtn=document.createElement("button"),this.cinemaBtn.type="button",this.cinemaBtn.className="pill-btn",this.cinemaBtn.textContent="运镜",this.cinemaBtn.addEventListener("click",()=>i.onToggleCinema()),h.appendChild(this.cinemaBtn),this.overviewBody.appendChild(h),c.appendChild(this.overviewBody),this.playBody=document.createElement("div"),this.playBody.className="dock-play-body";const u=document.createElement("div");u.className="dock-modes",this.walkBtn=document.createElement("button"),this.walkBtn.type="button",this.walkBtn.className="pill-btn dock-hero-btn play-mode-btn",this.walkBtn.textContent="🚶 步行探索",this.walkBtn.title="第三人称步行/水中自动游泳/钓鱼/烟花",this.walkBtn.addEventListener("click",()=>i.onWalkMode()),this.droneBtn=document.createElement("button"),this.droneBtn.type="button",this.droneBtn.className="pill-btn dock-hero-btn drone-btn",this.droneBtn.textContent="✈ 放飞无人机",this.droneBtn.title="从身边垂直起飞四旋翼无人机，支持跟飞与 FPV 航拍",this.droneBtn.addEventListener("click",()=>i.onToggleDroneMode()),this.bikeBtn=document.createElement("button"),this.bikeBtn.type="button",this.bikeBtn.className="pill-btn dock-hero-btn bike-btn",this.bikeBtn.textContent="🚲 骑共享单车",this.bikeBtn.title="骑上湖边共享单车沿绿道和拱桥兜风（B 键响铃）",this.bikeBtn.addEventListener("click",()=>i.onToggleBikeMode()),u.append(this.walkBtn,this.droneBtn,this.bikeBtn);const d=document.createElement("div");d.className="dock-sub-title",d.textContent="游船体验";const f=document.createElement("div");f.className="dock-boat-col";const g=[{kind:"duck",text:"🦆 开小黄鸭船"},{kind:"swan",text:"🦢 开白天鹅船"}];for(const P of g){const k=document.createElement("button");k.type="button",k.className="pill-btn dock-sub-btn boat-btn",k.textContent=P.text,k.addEventListener("click",()=>i.onSelectBoatKind(P.kind)),this.boatKindButtons.set(P.kind,k),f.appendChild(k)}this.dragonRideBtn=document.createElement("button"),this.dragonRideBtn.type="button",this.dragonRideBtn.className="pill-btn dock-sub-btn boat-btn",this.dragonRideBtn.textContent="🐉 码头乘游龙",this.dragonRideBtn.title="前往南岸码头等候或直接登上 11 截游龙竹筏游湖",this.dragonRideBtn.addEventListener("click",()=>i.onWaitOrBoardDragon()),f.appendChild(this.dragonRideBtn);const v=document.createElement("div");v.className="dock-modes-row-2";const m=document.createElement("button");m.type="button",m.className="pill-btn dock-sub-btn lantern-btn",m.textContent="🏮 放河灯",m.title="放荷花河灯或孔明灯并生成专属祝福链接分享好友",m.addEventListener("click",()=>i.onOpenLanternModal());const p=document.createElement("button");p.type="button",p.className="pill-btn dock-sub-btn feed-dock-btn",p.textContent="🍞 喂鱼鸟",p.title="向湖中抛洒鱼食，吸引浅水鱼群与湖心岛白鸟聚拢 (快捷键 C)",p.addEventListener("click",()=>i.onFeedFishBirds()),v.append(m,p),this.flashlightBtn=document.createElement("button"),this.flashlightBtn.type="button",this.flashlightBtn.className="pill-btn dock-sub-btn flashlight-btn",this.flashlightBtn.textContent="🔦 夏夜照金蝉",this.flashlightBtn.title="打开手电筒照向湖边树干寻找金蝉（知了猴），按 F 捉住 (快捷键 L)",this.flashlightBtn.addEventListener("click",()=>i.onToggleFlashlight()),this.playBody.append(u,d,f,v,this.flashlightBtn),c.appendChild(this.playBody);const w=document.createElement("div");w.className="dock-divider",c.appendChild(w);const x=document.createElement("div");x.className="dock-sliders";const y=document.createElement("div");y.className="slider-group",this.playBtn=document.createElement("button"),this.playBtn.type="button",this.playBtn.className="pill-btn icon-only",this.playBtn.title="自动播放昼夜流转",this.playBtn.textContent=n.timePlaying?"⏸":"▶",this.playBtn.addEventListener("click",()=>i.onToggleTimePlay()),this.timeSlider=document.createElement("input"),this.timeSlider.type="range",this.timeSlider.id="time-of-day-slider",this.timeSlider.className="capsule-slider",this.timeSlider.min="0",this.timeSlider.max="24",this.timeSlider.step="0.05",this.timeSlider.value=String(n.hours),this.timeSlider.setAttribute("aria-label","24小时日照时间"),this.timeLabel=document.createElement("span"),this.timeLabel.className="slider-label",this.timeLabel.textContent=vc(n.hours),Vi(this.timeSlider,this.timeLabel.textContent),this.timeSlider.addEventListener("input",()=>{const P=parseFloat(this.timeSlider.value),k=vc(P);this.timeLabel.textContent=k,Vi(this.timeSlider,k),i.onTimeChange(P)}),y.append(this.playBtn,this.timeSlider,this.timeLabel);const _=document.createElement("div");_.className="slider-group",this.seasonLabelBtn=document.createElement("button"),this.seasonLabelBtn.type="button",this.seasonLabelBtn.className="pill-btn icon-only season-pill",this.seasonLabelBtn.title="点击切换春夏秋冬四季",this.seasonLabelBtn.addEventListener("click",()=>i.onCycleSeason()),this.seasonSlider=document.createElement("input"),this.seasonSlider.type="range",this.seasonSlider.id="season-slider",this.seasonSlider.className="capsule-slider season-slider",this.seasonSlider.min="0",this.seasonSlider.max="3",this.seasonSlider.step="0.02",this.seasonSlider.value=String(n.seasonValue),this.seasonSlider.setAttribute("aria-label","春夏秋冬四季");const b=Qr[Ki[Math.round(n.seasonValue)]??"summer"];this.seasonLabelBtn.textContent=b,Vi(this.seasonSlider,b),this.seasonSlider.addEventListener("input",()=>{const P=parseFloat(this.seasonSlider.value),k=Qr[Ki[Math.round(P)]??"summer"];this.seasonLabelBtn.textContent=k,Vi(this.seasonSlider,k),this.rainBtn.textContent=P>=2.5?"雪景":"雨景",i.onSeasonChange(P)}),_.append(this.seasonLabelBtn,this.seasonSlider);const M=document.createElement("div");M.className="slider-group";const C=document.createElement("span");C.className="slider-label",C.style.minWidth="24px",C.textContent="雾",this.fogSlider=document.createElement("input"),this.fogSlider.type="range",this.fogSlider.id="fog-density-slider",this.fogSlider.className="capsule-slider fog-slider",this.fogSlider.min="0",this.fogSlider.max="2",this.fogSlider.step="0.05",this.fogSlider.value=String(n.fogScale),this.fogSlider.setAttribute("aria-label","大气雾浓度"),Vi(this.fogSlider,`${Math.round(n.fogScale*100)}%`),this.fogSlider.addEventListener("input",()=>{const P=parseFloat(this.fogSlider.value);Vi(this.fogSlider,`${Math.round(P*100)}%`),i.onFogChange(P)}),M.append(C,this.fogSlider),x.append(y,_,M),c.appendChild(x);const A=document.createElement("div");A.className="dock-divider",c.appendChild(A);const S=document.createElement("div");S.className="dock-grid-2",this.qualityBtn=document.createElement("button"),this.qualityBtn.type="button",this.qualityBtn.className="pill-btn",this.applyQualityVisual(n.qualityTier),this.qualityBtn.addEventListener("click",()=>i.onCycleQuality()),this.dofBtn=document.createElement("button"),this.dofBtn.type="button",this.dofBtn.className="pill-btn",this.dofBtn.textContent="景深",this.dofBtn.addEventListener("click",()=>i.onToggleDof()),this.rainBtn=document.createElement("button"),this.rainBtn.type="button",this.rainBtn.className="pill-btn",this.rainBtn.textContent=n.seasonValue>=2.5?"雪景":"雨景",this.rainBtn.addEventListener("click",()=>i.onToggleRain()),this.bgmBtn=document.createElement("button"),this.bgmBtn.type="button",this.bgmBtn.className="pill-btn",this.bgmBtn.textContent="音乐",this.bgmBtn.addEventListener("click",()=>i.onToggleBgm()),this.hideUiBtn=document.createElement("button"),this.hideUiBtn.type="button",this.hideUiBtn.className="pill-btn",this.hideUiBtn.textContent="隐UI",this.hideUiBtn.title="一键隐藏界面 (快捷键 H)",this.hideUiBtn.addEventListener("click",()=>i.onToggleHideUi()),this.recordBtn=document.createElement("button"),this.recordBtn.type="button",this.recordBtn.className="pill-btn rec-btn",this.recordBtn.textContent="● 录屏",this.recordBtn.addEventListener("click",()=>i.onToggleRecord()),S.append(this.qualityBtn,this.dofBtn,this.rainBtn,this.bgmBtn,this.hideUiBtn,this.recordBtn),c.appendChild(S),this.container.appendChild(c),this.sync(n)}tabOverviewBtn;tabPlayBtn;overviewBody;playBody;presetButtons=new Map;walkBtn;droneBtn;bikeBtn;dragonRideBtn;flashlightBtn;boatKindButtons=new Map;mobileRailOverviewBtn;mobileRailPlayBtn;mobileExpandBtn;timeSlider;timeLabel;playBtn;seasonSlider;seasonLabelBtn;fogSlider;dofBtn;rainBtn;cinemaBtn;qualityBtn;bgmBtn;hideUiBtn;recordBtn;currentState;applyQualityVisual(t){const e=zM[t];this.qualityBtn.textContent=e.label,this.qualityBtn.title=e.hint,this.qualityBtn.classList.toggle("active",t==="high"||t==="ultra")}sync(t){Object.assign(this.currentState,t);const e=this.currentState,n=e.activeSection==="overview";this.tabOverviewBtn.classList.toggle("active",n),this.tabPlayBtn.classList.toggle("active",!n),this.overviewBody.hidden=!n,this.playBody.hidden=n,this.mobileRailOverviewBtn.classList.toggle("active",n),this.mobileRailPlayBtn.classList.toggle("active",!n),this.presetButtons.forEach((r,a)=>{const c=a===e.activePreset&&n;r.classList.toggle("active",c),r.setAttribute("aria-pressed",String(c))});const i=e.playMode&&!e.droneMode&&!e.bikeMode&&!e.boatMode;this.walkBtn.classList.toggle("active",i),this.droneBtn.classList.toggle("active",e.droneMode),this.droneBtn.textContent=e.droneMode?"✈ 收起无人机":"✈ 放飞无人机",this.bikeBtn.classList.toggle("active",e.bikeMode),this.bikeBtn.textContent=e.bikeMode?"🚲 下车停放":"🚲 骑共享单车";const o={duck:"🦆 开小黄鸭船",swan:"🦢 开白天鹅船"};if(this.boatKindButtons.forEach((r,a)=>{const c=e.boatMode&&e.activeBoatKind===a;r.classList.toggle("active",c),r.textContent=c?"⚓ 靠岸下船":o[a]}),this.dragonRideBtn.classList.toggle("active",e.ridingDragon),this.dragonRideBtn.textContent=e.ridingDragon?"⚓ 离开游龙竹筏":"🐉 码头乘游龙",this.flashlightBtn.classList.toggle("active",e.flashlightOn),this.flashlightBtn.textContent=e.flashlightOn?"🔦 收起手电筒":"🔦 夏夜照金蝉",typeof t.hours=="number"){const r=vc(t.hours);this.timeSlider.value=t.hours.toFixed(2),this.timeLabel.textContent=r,Vi(this.timeSlider,r)}if(typeof t.timePlaying=="boolean"&&(this.playBtn.textContent=t.timePlaying?"⏸":"▶",this.playBtn.classList.toggle("active",t.timePlaying)),typeof t.seasonValue=="number"){const r=Qr[Ki[Math.round(t.seasonValue)]??"summer"];this.seasonSlider.value=t.seasonValue.toFixed(2),this.seasonLabelBtn.textContent=r,Vi(this.seasonSlider,r),this.rainBtn.textContent=t.seasonValue>=2.5?"雪景":"雨景"}this.dofBtn.classList.toggle("active",e.dofEnabled),this.rainBtn.classList.toggle("active",e.rainEnabled),this.cinemaBtn.classList.toggle("active",e.cinemaEnabled),t.qualityTier&&this.applyQualityVisual(t.qualityTier),this.bgmBtn.classList.toggle("active",e.bgmEnabled),this.recordBtn.textContent=e.recording?"■ 停止":"● 录屏",this.recordBtn.classList.toggle("active",e.recording)}}const yc=["愿岁岁平安，龙湖晚风温柔","前程似锦，天天开心顺遂","河南濮阳越来越好 ✨","和喜欢的人一起来龙湖散步"];class kM{constructor(t,e){this.callbacks=e,this.bubbleLayer=document.createElement("div"),this.bubbleLayer.className="lantern-bubble-layer",t.appendChild(this.bubbleLayer),this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="lantern-modal-backdrop",this.modalBackdrop.hidden=!0,this.modalBackdrop.addEventListener("click",w=>{w.target===this.modalBackdrop&&this.close()});const n=document.createElement("div");n.className="lantern-modal-card";const i=document.createElement("div");i.className="lantern-modal-header";const o=document.createElement("span");o.textContent="✨ 龙湖祈愿 · 放河灯 / 孔明灯";const r=document.createElement("button");r.type="button",r.className="lantern-close-btn",r.textContent="×",r.addEventListener("click",()=>this.close()),i.append(o,r);const a=document.createElement("div");a.className="lantern-kind-row";const c=document.createElement("button");c.type="button",c.className="lantern-seg-btn active",c.textContent="🪷 荷花河灯",c.addEventListener("click",()=>this.setKind("river"));const l=document.createElement("button");l.type="button",l.className="lantern-seg-btn",l.textContent="🏮 孔明灯",l.addEventListener("click",()=>this.setKind("sky")),a.append(c,l),this.kindButtons={river:c,sky:l};const h=document.createElement("div");h.className="lantern-style-row";for(let w=0;w<3;w++){const x=w,y=document.createElement("button");y.type="button",y.className=`lantern-chip-btn${w===0?" active":""}`,y.addEventListener("click",()=>this.setStyle(x)),this.styleChips.push(y),h.appendChild(y)}this.refreshStyleLabels(),this.messageInput=document.createElement("input"),this.messageInput.type="text",this.messageInput.maxLength=36,this.messageInput.className="lantern-input",this.messageInput.placeholder="写下一句祈愿祝福（最多 36 字）",this.messageInput.value=yc[0];const u=document.createElement("div");u.className="lantern-quick-wishes";for(const w of yc){const x=document.createElement("button");x.type="button",x.className="lantern-wish-pill",x.textContent=w,x.addEventListener("click",()=>{this.messageInput.value=w}),u.appendChild(x)}this.authorInput=document.createElement("input"),this.authorInput.type="text",this.authorInput.maxLength=12,this.authorInput.className="lantern-input",this.authorInput.placeholder="署名（选填，最多 12 字）";const d=document.createElement("label");d.className="lantern-night-opt",this.nightCheck=document.createElement("input"),this.nightCheck.type="checkbox",this.nightCheck.checked=!0;const f=document.createElement("span");f.textContent="自动切至浪漫夜景 (21:00) 点亮灯火",d.append(this.nightCheck,f),this.submitBtn=document.createElement("button"),this.submitBtn.type="button",this.submitBtn.className="lantern-submit-btn",this.submitBtn.textContent="🪷 放入龙湖并生成分享链接",this.submitBtn.addEventListener("click",()=>{const w=this.messageInput.value.trim()||yc[0],x=this.authorInput.value.trim();this.close(),this.callbacks.onSubmit({kind:this.currentKind,style:this.currentStyle,message:w,...x?{author:x}:{},switchToNight:this.nightCheck.checked})}),n.append(i,a,h,this.messageInput,u,this.authorInput,d,this.submitBtn),this.modalBackdrop.appendChild(n),t.appendChild(this.modalBackdrop),this.shareToast=document.createElement("div"),this.shareToast.className="lantern-share-toast",this.shareToast.hidden=!0;const g=document.createElement("div");g.className="lantern-toast-top",this.toastTitle=document.createElement("div"),this.toastTitle.className="lantern-toast-title";const v=document.createElement("button");v.type="button",v.className="lantern-close-btn",v.textContent="×",v.addEventListener("click",()=>{this.shareToast.hidden=!0}),g.append(this.toastTitle,v),this.toastBody=document.createElement("div"),this.toastBody.className="lantern-toast-body";const m=document.createElement("div");m.className="lantern-toast-btns",this.copyBtn=document.createElement("button"),this.copyBtn.type="button",this.copyBtn.className="lantern-action-chip primary",this.copyBtn.textContent="📋 复制专属分享链接",this.copyBtn.addEventListener("click",()=>void this.copyShareUrl()),this.followBtn=document.createElement("button"),this.followBtn.type="button",this.followBtn.className="lantern-action-chip",this.followBtn.textContent="🎯 跟随这盏灯",this.followBtn.addEventListener("click",()=>{this.activeLanternId&&this.callbacks.onFocusLantern(this.activeLanternId)});const p=document.createElement("button");p.type="button",p.className="lantern-action-chip",p.textContent="✨ 我也放一盏",p.addEventListener("click",()=>this.open()),m.append(this.copyBtn,this.followBtn,p),this.shareToast.append(g,this.toastBody,m),t.appendChild(this.shareToast)}modalBackdrop;kindButtons;styleChips=[];messageInput;authorInput;nightCheck;submitBtn;shareToast;toastTitle;toastBody;copyBtn;followBtn;bubbleLayer;bubblePool=[];tmpProj=new E;currentKind="river";currentStyle=0;activeLanternId=null;currentShareUrl="";copyResetTimer=null;setKind(t){this.currentKind=t,this.kindButtons.river.classList.toggle("active",t==="river"),this.kindButtons.sky.classList.toggle("active",t==="sky"),this.refreshStyleLabels(),this.submitBtn.textContent=t==="river"?"🪷 放入龙湖并生成分享链接":"🏮 放飞夜空并生成分享链接"}setStyle(t){this.currentStyle=t,this.styleChips.forEach((e,n)=>e.classList.toggle("active",n===t))}refreshStyleLabels(){const t=this.currentKind==="river"?O_:G_;this.styleChips.forEach((e,n)=>{e.textContent=t[n]})}open(t){t&&this.setKind(t);const e=this.callbacks.getCurrentHours();this.nightCheck.checked=e>=6.5&&e<=17.5,this.modalBackdrop.hidden=!1}close(){this.modalBackdrop.hidden=!0}showShareCard(t){this.activeLanternId=t.lanternId,this.currentShareUrl=t.shareUrl||this.callbacks.onGetShareUrl();const e=t.kind==="river"?"🪷":"🏮";this.toastTitle.textContent=t.fromFriend?`${e} 收到来自龙湖的一盏祈愿灯`:`${e} 已点亮并生成专属分享链接`;const n=t.author?` —— ${t.author}`:"";this.toastBody.textContent=`“${t.message}”${n}`,this.copyBtn.textContent="📋 复制专属分享链接",this.shareToast.hidden=!1}async copyShareUrl(){const t=this.currentShareUrl||this.callbacks.onGetShareUrl();let e=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(t),e=!0)}catch{e=!1}if(!e){const n=document.createElement("textarea");n.value=t,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();try{e=document.execCommand("copy")}catch{e=!1}document.body.removeChild(n)}this.copyBtn.textContent=e?"✅ 已复制链接，快发给朋友":"⚠️ 请复制地址栏链接",this.copyResetTimer!==null&&window.clearTimeout(this.copyResetTimer),this.copyResetTimer=window.setTimeout(()=>{this.copyBtn.textContent="📋 复制专属分享链接"},2800)}updateProjectedLabels(t,e){const n=window.innerWidth,i=window.innerHeight;for(;this.bubblePool.length<e.length;){const o=document.createElement("div");o.className="lantern-world-label",this.bubbleLayer.appendChild(o),this.bubblePool.push(o)}for(let o=0;o<this.bubblePool.length;o++){const r=this.bubblePool[o],a=e[o];if(!a){r.style.display="none";continue}if(this.tmpProj.set(a.worldPos.x,a.worldPos.y+(a.kind==="sky"?1.55:.95),a.worldPos.z),this.tmpProj.project(t),this.tmpProj.z<-1||this.tmpProj.z>1){r.style.display="none";continue}const c=(this.tmpProj.x*.5+.5)*n,l=(-this.tmpProj.y*.5+.5)*i;if(c<-60||c>n+60||l<-40||l>i+40){r.style.display="none";continue}const h=n<=768,u=et.clamp(c,h?96:130,Math.max(120,n-(h?156:310))),d=a.kind==="river"?"🪷":"🏮",f=a.author?` · ${a.author}`:"";r.textContent=`${d} ${a.message}${f}`,r.style.display="block",r.style.transform=`translate(-50%, -100%) translate3d(${u.toFixed(1)}px, ${l.toFixed(1)}px, 0)`}}}const xc={smooth:{maxDpr:1.5,shadowSize:1024,reflRes:256,reflSkip:2,fullParticles:!1,defaultDof:!1},standard:{maxDpr:1.75,shadowSize:2048,reflRes:512,reflSkip:1,fullParticles:!0,defaultDof:!1},high:{maxDpr:2,shadowSize:2048,reflRes:640,reflSkip:1,fullParticles:!0,defaultDof:!0},ultra:{maxDpr:2,shadowSize:4096,reflRes:1024,reflSkip:1,fullParticles:!0,defaultDof:!0}},Eo=["smooth","standard","high","ultra"];function OM(){const s=document.getElementById("canvas-container"),t=document.getElementById("right-dock"),e=document.getElementById("record-indicator"),n=document.getElementById("record-text"),i=document.getElementById("restore-ui-btn"),o=new URLSearchParams(window.location.search),r=o.get("view")??"panorama",a=o.has("time")?parseFloat(o.get("time")):10,c=Gx(o.get("season")),l=o.get("mode")==="play",h=window.innerWidth<768,u=o.get("quality");let d=u&&Eo.includes(u)?u:h?"smooth":"high",f=Number.isFinite(a)?a:10,g=!1,v=1,m=o.get("rain")==="1",p=r,w="overview",x=!1,y=!1;const _=new Hx(c);o.get("ui")==="0"&&document.body.classList.add("ui-hidden");const b=()=>Math.min(window.devicePixelRatio||1,xc[d].maxDpr),M=new Ux({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});M.setPixelRatio(b()),M.setSize(window.innerWidth,window.innerHeight),M.outputColorSpace=Te,M.toneMapping=bl,M.toneMappingExposure=1,M.shadowMap.enabled=!0,M.shadowMap.type=$u,s.appendChild(M.domElement);const C=new Ed,A=new yn(44,window.innerWidth/window.innerHeight,1,3200);A.layers.enable(1);const S=new Bx(M,C);S.setFogDensityScale(v),S.setShadowCoverage(270,15,-10),S.setSeason(_.getState());const P=new Ox(C);P.setEnabled(m),P.setWinterFactor(_.getState().weights.winter),m&&S.setRainFactor(1);const k=new ew(M,C,A,window.innerWidth,window.innerHeight);k.resize(window.innerWidth,window.innerHeight,b());const T=dM();C.add(T.root),k.setAoSkipObjects([S.skyDome,S.cloudRing,S.starField,...T.aoSkipObjects]);const I=new vM(M.domElement);C.add(I.group);const L=new IM(A,M.domElement),N=new dw;T.player.bindAudio(N),I.bindAudio(N);function B(G=15,ft=5){const xt=T.player.position,pt=new E(xt.x+8.5,xt.y+ft,xt.z+G*.85),Qt=new E(xt.x,xt.y+2.6,xt.z);L.snapToPose(pt,Qt)}function z(){it.sync({activeSection:w,droneMode:y,bikeMode:x&&T.player.isRidingBike(),boatMode:x&&T.player.isDrivingBoat(),ridingDragon:x&&T.player.isRidingDragon(),flashlightOn:x&&T.player.isFlashlightOn(),activeBoatKind:T.player.getBoatKind(),playMode:x,cinemaEnabled:L.isAutoCinema()})}function U(G){w=G,G==="overview"?(y&&H(!1),x&&at(!1),yt(p,!1)):x?z():at(!0)}function W(){y&&H(!1),x||(x=!0,L.setPlayMode(!0),T.player.setPlayMode(!0)),T.player.isRidingBike()&&T.player.dismountBike(),T.player.isDrivingBoat()&&T.player.toggleBoatFromToolbar(),T.player.isRidingDragon()&&T.player.goWaitOrBoardDragonRaft(),w="play",B(),z(),nt.sync(T.player.getSnapshot())}function H(G){if(y!==G){if(y=G,L.setDroneMode(G),G)w="play",T.player.isRidingBike()&&T.player.dismountBike(),I.launchFrom(T.player.position,T.player.heroGroup.rotation.y),T.player.setDronePiloting(!0,I.position);else if(I.landAndExit(),T.player.setDronePiloting(!1),x)B();else{const ft=T.presets.find(xt=>xt.key===p)??T.presets[0];L.flyToPose(ft.pos,ft.target,.75)}z(),gt.sync(I.getSnapshot()),nt.sync(T.player.getSnapshot())}}I.setOnExit(()=>{H(!1)});function at(G){G&&y&&H(!1),x=G,w=G?"play":"overview",L.setPlayMode(G),T.player.setPlayMode(G),G&&B(),z(),nt.sync(T.player.getSnapshot())}function vt(){y&&H(!1),w="play",x||(x=!0,L.setPlayMode(!0),T.player.setPlayMode(!0)),T.player.toggleBikeFromToolbar(),B(13.5,5.8),z(),nt.sync(T.player.getSnapshot())}function j(G){y&&H(!1),w="play",x||(x=!0,L.setPlayMode(!0),T.player.setPlayMode(!0)),T.player.toggleBoatFromToolbar(G),B(14.5,6.2),z(),nt.sync(T.player.getSnapshot())}function st(){const G=x?T.player.position:new E(78,1.3,46),ft=x?T.player.heroGroup.rotation.y:Math.PI;T.feeding.throwFood(G,ft,N)}T.player.setFeedHandler(st);function ct(G){if(y&&H(!1),typeof G=="boolean"?G:!T.player.isFlashlightOn()){if(w="play",x||(x=!0,L.setPlayMode(!0),T.player.setPlayMode(!0),B(14,5.4)),T.player.isRidingBike()&&T.player.dismountBike(),T.player.isDrivingBoat()&&T.player.toggleBoatFromToolbar(),T.player.isRidingDragon()&&T.player.goWaitOrBoardDragonRaft(),f>=6&&f<18.5){f=21.5,g=!1;const xt=_.snap("summer");S.setSeason(xt),P.setWinterFactor(xt.weights.winter),S.update(f,!0),it.sync({hours:f,timePlaying:!1,seasonValue:xt.value})}T.player.setFlashlightOn(!0),nt.showNotice("🔦 夏夜手电已开启！照向湖边树干寻找金蝉（知了猴），按 [F] 捉住！")}else T.player.setFlashlightOn(!1),x&&nt.showNotice("🔦 已收起手电筒");z(),nt.sync(T.player.getSnapshot())}T.player.setFlashlightToggleHandler(()=>ct()),T.player.setCicadaCatchHandler(G=>{nt.showNotice(`🪲 【${G.tier.rarity}】捉到一只 ${G.tier.name}！（累计 ${G.totalCaught} 只）`),nt.sync(T.player.getSnapshot())});function J(G,ft=!1){y&&H(!1),x&&at(!1);const xt=new E,pt=new E;T.lanterns.getLanternCameraPose(G,xt,pt)&&(L.setFollowRaft(!1),L.setAutoCinema(!1),ft?L.snapToPose(xt,pt):L.flyToPose(xt,pt,.85),it.sync({cinemaEnabled:!1}))}function wt(G,ft=!0){d=G;const xt=xc[G];S.setShadowMapSize(xt.shadowSize),T.setWaterQuality(xt.reflRes,xt.reflSkip,xt.fullParticles),k.setOutlineScale(G==="smooth"?.5:1),ft&&o.get("dof")!=="0"&&k.setDofEnabled(xt.defaultDof),Dt()}function yt(G,ft=!1){y&&H(!1),x&&at(!1),w="overview";const xt=T.presets.find(pt=>pt.key===G)??T.presets[0];if(p=xt.key,L.setAutoCinema(!1),xt.key==="raft"){const pt=new E,Qt=new E;T.getDragonRaftCameraPose(pt,Qt),ft?L.snapToPose(pt,Qt):L.flyToPose(pt,Qt),L.setFollowRaft(!0)}else L.setFollowRaft(!1),ft?L.snapToPose(xt.pos,xt.target):L.flyToPose(xt.pos,xt.target);it.sync({activeSection:"overview",activePreset:p,cinemaEnabled:!1})}function Dt(){const G=b(),ft=window.innerWidth,xt=window.innerHeight,pt=ft/Math.max(1,xt);A.fov=pt<1?et.clamp(48/Math.pow(pt,.38),48,72):48,A.aspect=pt,A.updateProjectionMatrix(),M.domElement.style.width=`${ft}px`,M.domElement.style.height=`${xt}px`,M.setPixelRatio(G),M.setSize(ft,xt,!1),k.resize(ft,xt,G)}window.addEventListener("resize",Dt);const kt=new UM(M.domElement,{onStatusChange(G,ft){e.hidden=!G,n.textContent=ft,it.sync({recording:G})}});e.addEventListener("click",()=>{kt.active&&kt.stop()});const ot=new Jm;ot.layers.enableAll();const ht=new mt,F=new je({color:"#ffd27a",transparent:!0,opacity:0,side:Re,depthWrite:!1}),Rt=new V(new qo(1.1,1.55,32),F);Rt.rotation.x=-Math.PI/2,Rt.visible=!1,Rt.renderOrder=30,C.add(Rt);let ut=0,Et=0,Mt=0,Wt=0,bt=0;function O(G,ft,xt){if(y)return;const pt=M.domElement.getBoundingClientRect();if(pt.width<=0||pt.height<=0)return;ht.x=(G-pt.left)/pt.width*2-1,ht.y=-((ft-pt.top)/pt.height)*2+1,ot.setFromCamera(ht,A);const $t=ot.intersectObjects(T.root.children,!0).find(ee=>ee.object.visible&&!(ee.object instanceof qi)&&!(ee.object instanceof pa)&&ee.object!==Rt&&ee.distance>2&&ee.distance<1100);$t&&(x?T.player.setMoveTarget($t.point):(L.focusOnPoint($t.point,xt),it.sync({cinemaEnabled:!1})),Rt.position.set($t.point.x,$t.point.y+.18,$t.point.z),Rt.scale.setScalar(.6),Rt.visible=!0,ut=1)}M.domElement.addEventListener("pointerdown",G=>{G.button===0&&(Et=G.clientX,Mt=G.clientY,Wt=performance.now())}),M.domElement.addEventListener("pointerup",G=>{if(G.button!==0)return;const ft=Math.hypot(G.clientX-Et,G.clientY-Mt),xt=performance.now()-Wt;if(ft<5&&xt<320){const pt=performance.now(),Qt=pt-bt<340;bt=pt,O(G.clientX,G.clientY,Qt)}});const D=document.getElementById("app"),Q=new kM(D,{getCurrentHours:()=>f,onSubmit(G){G.switchToNight&&(f=21,g=!1,S.update(f,!0),it.sync({hours:f,timePlaying:!1}));const ft=x?T.player.position:new E(78,1.3,46),xt=x?T.player.heroGroup.rotation.y:Math.PI,pt=T.lanterns.releaseLantern({kind:G.kind,style:G.style,message:G.message,author:G.author,originPos:ft,yaw:xt,hours:f});N.playLanternChime(),J(pt.lanternId,!1),Q.showShareCard({lanternId:pt.lanternId,kind:G.kind,message:pt.payload.m,author:pt.payload.a,shareUrl:pt.shareUrl})},onFocusLantern(G){J(G,!1)},onGetShareUrl:()=>T.lanterns.getShareUrl()}),nt=new gM(D,{onExecuteAction(G){if(G==="wait_dragon"){Math.round((T.player.getSnapshot().actions.find(ft=>ft.id==="wait_dragon"),0)),nt.showNotice("🐉 11 截游龙竹筏正朝南岸码头驶来，靠近时按 [F] 即可登船！");return}G==="ferry"?T.player.triggerFerry():T.player.triggerPrimaryAction(),z(),nt.sync(T.player.getSnapshot())},onFeedFishBirds(){st(),nt.showNotice("🍞 已撒出鱼食，浅水鱼群与水鸟正在聚拢！")},onCycleLightShow(){const G=T.adminLightShow.cycleProgram();nt.showNotice(`✨ 已切换市政服务中心灯光秀（第 ${G+1} 幕）`)},onFireworkSingle(){T.player.triggerFirework();const G=T.player.getSnapshot().fireworkStyle,ft=f<6||f>=18;nt.showNotice(ft?`🎆 已燃放【${Bs[G]}】烟花！`:`🎆 已燃放【${Bs[G]}】烟花（切至蓝调夜景观赏更璀璨）`)},onFireworkShow(){T.player.triggerFireworkShow(),nt.showNotice("🎇 盛大烟花连发秀已开启！")},onSelectFireworkStyle(G){T.player.setFireworkStyle(G),T.player.triggerFirework(G);const ft=f<6||f>=18;nt.showNotice(ft?`🎆 已燃放【${Bs[G]}】烟花！`:`🎆 已燃放【${Bs[G]}】烟花（切至蓝调夜景观赏更璀璨）`),nt.sync(T.player.getSnapshot())},onTeleport(G){T.player.teleportTo(G),B(15,7.2),z(),nt.sync(T.player.getSnapshot())},onRecallBoat(){T.player.recallRowboat()},onSetNightTime(){f=21,g=!1,S.update(f,!0),it.sync({hours:f,timePlaying:!1})},onNightFireworkView(){f=21,g=!1,S.update(f,!0),it.sync({hours:f,timePlaying:!1}),L.flyToPose(new E(156,16,48),new E(268,22,-40),.9)},onJoystickMove(G,ft){T.player.setJoystick(G,ft)},onJump(){T.player.jump()},onBikeBell(){T.player.ringBikeBell()}}),gt=new yM(D,{onToggleCameraMode(){I.toggleCameraMode(),gt.sync(I.getSnapshot())},onReturnHome(){I.startReturnHome(),gt.sync(I.getSnapshot())},onExitDrone(){H(!1)},onJoystickMove(G,ft){I.setJoystick(G,ft)},onVerticalInput(G){I.setVerticalInput(G)}}),it=new BM(t,T.presets.map(G=>({key:G.key,label:G.label,mobileLabel:G.mobileLabel})),{activeSection:w,activePreset:p,droneMode:y,bikeMode:!1,boatMode:!1,ridingDragon:!1,flashlightOn:!1,activeBoatKind:T.player.getBoatKind(),playMode:x,hours:f,timePlaying:g,seasonValue:_.getTargetValue(),fogScale:v,dofEnabled:xc[d].defaultDof,rainEnabled:m,cinemaEnabled:!1,qualityTier:d,bgmEnabled:!1,recording:!1},{onSelectSection(G){U(G)},onSelectPreset(G){yt(G,!1)},onWalkMode(){W()},onToggleDroneMode(){H(!y)},onToggleBikeMode(){vt()},onSelectBoatKind(G){j(G)},onWaitOrBoardDragon(){y&&H(!1),w="play",x||(x=!0,L.setPlayMode(!0),T.player.setPlayMode(!0));const G=T.player.goWaitOrBoardDragonRaft();B(15,6),z(),nt.sync(T.player.getSnapshot()),G==="boarded"?nt.showNotice("🐉 已登上 11 截游龙竹筏，欣赏龙湖风光！（按 F 下船）"):G==="waiting"?nt.showNotice("🐉 已抵达南岸码头，11 截游龙竹筏正从西侧驶来（几秒后靠近按 [F] 上船）"):nt.showNotice("⚓ 已离开游龙竹筏")},onOpenLanternModal(){Q.open()},onFeedFishBirds(){st(),x&&nt.showNotice("🍞 已撒出鱼食，浅水鱼群与水鸟正在聚拢！")},onToggleFlashlight(){ct()},onTimeChange(G){f=G,g&&(g=!1,it.sync({timePlaying:!1}))},onToggleTimePlay(){g=!g,it.sync({timePlaying:g})},onSeasonChange(G){_.snap(G)},onCycleSeason(){const G=(Math.round(_.getTargetValue())+1)%4;_.setTarget(G),it.sync({seasonValue:G})},onFogChange(G){v=G,S.setFogDensityScale(v)},onToggleDof(){const G=!k.isDofEnabled();k.setDofEnabled(G),it.sync({dofEnabled:G})},onToggleRain(){m=!m,P.setEnabled(m),it.sync({rainEnabled:m})},onToggleCinema(){y&&H(!1),x&&at(!1);const G=!L.isAutoCinema();L.setAutoCinema(G),it.sync({cinemaEnabled:G})},onCycleQuality(){const G=Eo.indexOf(d),ft=Eo[(G+1)%Eo.length];wt(ft,!0),it.sync({qualityTier:ft,dofEnabled:k.isDofEnabled()})},onToggleBgm(){const G=N.toggle();it.sync({bgmEnabled:G})},onToggleHideUi(){document.body.classList.toggle("ui-hidden")},onToggleRecord(){kt.toggle()}});if(wt(d,!0),o.get("dof")==="0"&&k.setDofEnabled(!1),it.sync({dofEnabled:k.isDofEnabled()}),yt(r,!0),l){at(!0);const G=o.has("x")?parseFloat(o.get("x")):NaN,ft=o.has("z")?parseFloat(o.get("z")):NaN,xt=o.get("act");if(xt==="boat"){const Qt=o.get("boat")==="swan"?"swan":"duck";j(Qt)}else{const pt=xt==="swim"||xt==="bike"||xt==="run"?xt:"run";Number.isFinite(G)&&Number.isFinite(ft)?(T.player.setPositionForTest(G,ft,pt),B(14,5.8),z(),nt.sync(T.player.getSnapshot())):pt==="bike"&&vt()}o.get("feed")==="1"&&st(),o.get("cicada")==="1"&&ct(!0)}else o.get("mode")==="drone"&&H(!0);const Xt=o.get("lantern");if(Xt){const G=X_(Xt);if(G.length>0){let ft="",xt=G[0];G.forEach((pt,Qt)=>{const $t=T.lanterns.releaseLantern({kind:pt.k,style:pt.s,message:pt.m,author:pt.a,originPos:new E(pt.x,1.3,pt.z),yaw:Math.PI,hours:pt.h,isShared:!0,exactPos:{x:pt.x,z:pt.z}});Qt===0&&(ft=$t.lanternId,xt=$t.payload)}),f=xt.h,g=!1,S.update(f,!0),it.sync({hours:f,timePlaying:!1}),ft&&(J(ft,!0),Q.showShareCard({lanternId:ft,kind:xt.k,message:xt.m,author:xt.a,shareUrl:window.location.href,fromFriend:!0}))}}const Ft=o.get("cam");if(Ft){const G=Ft.split(",").map(ft=>parseFloat(ft));G.length===6&&G.every(Number.isFinite)&&(L.setFollowRaft(!1),L.setAutoCinema(!1),L.snapToPose(new E(G[0],G[1],G[2]),new E(G[3],G[4],G[5])))}window.addEventListener("keydown",G=>{if(!(G.target instanceof HTMLInputElement||G.target instanceof HTMLTextAreaElement)){if(G.key==="h"||G.key==="H")document.body.classList.toggle("ui-hidden");else if(!y&&G.key>="1"&&G.key<="5"){const ft=parseInt(G.key,10)-1,xt=T.presets[ft];xt&&yt(xt.key,!1)}}}),i.addEventListener("click",()=>{document.body.classList.remove("ui-hidden")}),window.__longhuApp={setView:G=>yt(G,!0),setDockSection:G=>U(G),setTime:G=>{f=G,S.update(f,!0),it.sync({hours:f})},setSeason:G=>{const ft=_.snap(G);S.setSeason(ft),P.setWinterFactor(ft.weights.winter),it.sync({seasonValue:ft.value})},setPlayMode:G=>at(!!G),setDroneMode:G=>H(!!G),setDroneCameraMode:G=>{I.setCameraMode(G),gt.sync(I.getSnapshot())},setBikeMode:G=>{G&&!T.player.isRidingBike()?vt():!G&&T.player.isRidingBike()&&(T.player.dismountBike(),z())},setPlayerTestPose:(G,ft,xt="run")=>{x||at(!0),T.player.setPositionForTest(G,ft,xt),B(14,5.8),z(),nt.sync(T.player.getSnapshot())},teleportPlayer:G=>{x||at(!0),T.player.teleportTo(G),B(15,7.2),z()},triggerAction:G=>{G==="ferry"?T.player.triggerFerry():G==="firework"?T.player.triggerFirework():G==="show"?T.player.triggerFireworkShow():T.player.triggerPrimaryAction()},setQuality:G=>{Eo.includes(G)&&(wt(G,!0),it.sync({qualityTier:G,dofEnabled:k.isDofEnabled()}))},setRain:G=>{m=!!G,P.setEnabled(m),it.sync({rainEnabled:m})},setCamera:(G,ft,xt,pt,Qt,$t)=>{L.setFollowRaft(!1),L.setAutoCinema(!1),L.snapToPose(new E(G,ft,xt),new E(pt,Qt,$t))},toggleUi:()=>document.body.classList.toggle("ui-hidden"),boardBoat:(G="duck")=>j(G),setBoatKind:G=>{T.player.setBoatKind(G),z(),nt.sync(T.player.getSnapshot())},feedFishAndBirds:()=>st(),releaseLantern:(G={})=>{G.switchToNight!==!1&&(f=21,g=!1,S.update(f,!0),it.sync({hours:f,timePlaying:!1}));const ft=T.lanterns.releaseLantern({kind:G.kind??"river",style:G.style??0,message:G.message??"龙湖晚风温柔，岁岁皆胜意",author:G.author,originPos:new E(G.x??78,1.3,G.z??44),yaw:Math.PI,hours:f,exactPos:typeof G.x=="number"&&typeof G.z=="number"?{x:G.x,z:G.z}:void 0});return Q.showShareCard({lanternId:ft.lanternId,kind:G.kind??"river",message:ft.payload.m,author:ft.payload.a,shareUrl:ft.shareUrl}),ft},openLanternModal:G=>Q.open(G),cycleLightShow:()=>T.adminLightShow.cycleProgram(),getShareLanternUrl:()=>T.lanterns.getShareUrl(),getFeatureStats:()=>({lightShowProgram:T.adminLightShow.getProgramIndex(),boatKind:T.player.getBoatKind(),drivingBoat:T.player.isDrivingBoat(),featuredLanternCount:T.lanterns.getFeaturedLanterns().length,feedHotspot:T.feeding.getActiveHotspot()}),getPlayState:()=>T.player.getSnapshot(),getDroneState:()=>I.getSnapshot(),getState:()=>({activePreset:p,playMode:x,droneMode:y,season:_.getState().activeId,hours:f,qualityTier:d,rainEnabled:m,shadowSize:S.getShadowMapSize(),exposure:M.toneMappingExposure,stats:T.getStats()})};const Ot=new Hd;let qt=0;S.update(f,!0);function At(){requestAnimationFrame(At);const G=Math.min(Ot.getDelta(),.05);qt+=G,g&&(f=(f+G*.85)%24,it.sync({hours:f}));const ft=_.update(G);if(S.setSeason(ft),P.setWinterFactor(ft.weights.winter),ut>0){ut=Math.max(0,ut-G*1.55);const ee=1-ut;Rt.scale.setScalar(.6+ee*2.4),F.opacity=ut*.85,ut<=0&&(Rt.visible=!1)}const xt=S.update(f,!1,qt,A),pt=P.update(G,A.position,xt.nightFactor);S.setRainFactor(pt),M.toneMappingExposure=xt.recommendedExposure,y&&(T.player.setDronePiloting(!0,I.position),I.update(G,qt,A,L.controls.target,T.player.position),gt.sync(I.getSnapshot()));const Qt=T.player.update(G,qt,A,L.controls.target,xt.nightFactor);T.setPlayerWake(Qt),y||L.update(G,T),T.update(qt,G,xt,pt,ft),N.updateSpatial(A.position,xt.nightFactor,pt,qt),Q.updateProjectedLabels(A,T.lanterns.getFeaturedLanterns()),x&&(nt.sync(T.player.getSnapshot()),z()),T.preRender&&T.preRender(M,C,A);const $t=A.position.distanceTo(L.controls.target);k.update($t,xt.nightFactor),k.render(),kt.captureFrame()}At()}OM();
