import{J as Yu,T as Pr,d as qu,A as Ni,b as Un,$ as Nl}from"./index-CSZRSPtJ.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="187",Ku=0,Fl=1,Zu=2,Ws=1,Nh=2,Gr=3,Ei=0,ln=1,Wn=2,lr=0,Yr=1,Ul=2,Ol=3,Hl=4,$u=5,or=100,Ju=101,Qu=102,ju=103,ed=104,td=200,nd=201,id=202,rd=203,Fh=204,Uh=205,sd=206,od=207,ad=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,ra=0,sa=1,oa=2,Jr=3,aa=4,la=5,ca=6,ha=7,Oh=0,pd=1,md=2,li=0,Hh=1,Bh=2,kh=3,zh=4,Gh=5,Vh=6,Wh=7,Bl="attached",gd="detached",Xh=300,dr=301,Qr=302,xo=303,Mo=304,Ri=1e3,Xn=1001,Qs=1002,Gt=1003,Yh=1004,Vr=1005,$t=1006,Xs=1007,Pn=1008,mn=1009,qh=1010,Kh=1011,jr=1012,Ja=1013,qn=1014,Sn=1015,Kn=1016,Qa=1017,ja=1018,fr=1020,Zh=35902,$h=35899,Jh=1021,Qh=1022,Ln=1023,Pi=1026,Ai=1027,el=1028,tl=1029,Gi=1030,nl=1031,il=1033,Ys=33776,qs=33777,Ks=33778,Zs=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37488,Ma=37489,js=37490,va=37491,Sa=37808,ya=37809,ba=37810,Aa=37811,Ta=37812,wa=37813,Ea=37814,Ra=37815,Pa=37816,La=37817,Ca=37818,Ia=37819,Da=37820,Na=37821,Fa=36492,Ua=36494,Oa=36495,Ha=36283,Ba=36284,eo=36285,ka=36286,es=2300,ts=2301,vo=2302,kl=2303,zl=2400,Gl=2401,Vl=2402,_d=2500,xd=0,jh=1,za=2,Md=3200,Ga=0,vd=1,bi="",zt="srgb",xn="srgb-linear",to="linear",Mt="srgb",So=7680,Sd=519,yd=512,bd=513,Ad=514,eu=515,Td=516,wd=517,tu=518,nu=519,iu=35044,Wl="300 es",Cn=2e3,ns=2001;function Ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){const i=is("canvas");return i.style.display="block",i}const Xl={};function no(...i){const e="THREE."+i.shift();console.log(e,...i)}function ru(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=ru(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=ru(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){const e=i.join(" ");e in Xl||(Xl[e]=!0,Be(...i))}function Ld(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Cd={[ra]:ra,[oa]:ca,[aa]:aa,[Jr]:la,[sa]:sa,[ca]:oa,[ha]:ha,[la]:Jr};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yl=1234567;const qr=Math.PI/180,pr=180/Math.PI;function $n(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function rl(i,e){return(i%e+e)%e}function Id(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Dd(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function Nd(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function Fd(i,e=1){return e-Math.abs(rl(i,e*2)-e)}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Od(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function kd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(Yl=i);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gd(i){return i*qr}function Vd(i){return i*pr}function Wd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,e,t,n,r){const s=Math.cos,o=Math.sin,l=s(t/2),h=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(l*u,h*d,h*f,l*c);break;case"YZY":i.set(h*f,l*u,h*d,l*c);break;case"ZXZ":i.set(h*d,h*f,l*u,l*c);break;case"XZX":i.set(l*u,h*_,h*p,l*c);break;case"YXY":i.set(h*p,l*u,h*_,l*c);break;case"ZYZ":i.set(h*_,h*p,l*u,l*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ho(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sl(i,e){if(e.constructor===Float32Array)return i;const t=ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ol(i,e){if(e.constructor===Float32Array)return i;const t=ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const qd={DEG2RAD:qr,RAD2DEG:pr,generateUUID:$n,clamp:at,euclideanModulo:rl,mapLinear:Id,inverseLerp:Dd,lerp:Kr,damp:Nd,pingpong:Fd,smoothstep:Ud,smootherstep:Od,randInt:Hd,randFloat:Bd,randFloatSpread:kd,seededRandom:zd,degToRad:Gd,radToDeg:Vd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:su,setQuaternionFromProperEuler:Yd,normalize:ol,denormalize:sl},Ml=class Ml{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ml.prototype.isVector2=!0;let rt=Ml;class pt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,l){let h=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],f=s[o+0],p=s[o+1],_=s[o+2],M=s[o+3];if(d!==M||h!==f||c!==p||u!==_){let g=h*f+c*p+u*_+d*M;g<0&&(f=-f,p=-p,_=-_,M=-M,g=-g);let m=1-l;if(g<.9995){const S=Math.acos(g),R=Math.sin(S);m=Math.sin(m*S)/R,l=Math.sin(l*S)/R,h=h*m+f*l,c=c*m+p*l,u=u*m+_*l,d=d*m+M*l}else{h=h*m+f*l,c=c*m+p*l,u=u*m+_*l,d=d*m+M*l;const S=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=S,c*=S,u*=S,d*=S}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const l=n[r],h=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],p=s[o+2],_=s[o+3];return e[t]=l*_+u*d+h*p-c*f,e[t+1]=h*_+u*f+c*d-l*p,e[t+2]=c*_+u*p+l*f-h*d,e[t+3]=u*_-l*d-h*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,h=Math.sin,c=l(n/2),u=l(r/2),d=l(s/2),f=h(n/2),p=h(r/2),_=h(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"YZX":this._x=f*u*d+c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d-f*p*_;break;case"XZY":this._x=f*u*d-c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d+f*p*_;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],l=t[5],h=t[9],c=t[2],u=t[6],d=t[10],f=n+l+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-h)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>l&&n>d){const p=2*Math.sqrt(1+n-l-d);this._w=(u-h)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(l>d){const p=2*Math.sqrt(1+l-n-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(h+u)/p}else{const p=2*Math.sqrt(1+d-n-l);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,l=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+r*c-s*h,this._y=r*u+o*h+s*l-n*c,this._z=s*u+o*c+n*h-r*l,this._w=o*u-n*l-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let h=1-t;if(l<.9995){const c=Math.acos(l),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vl=class vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,l=e.z,h=e.w,c=2*(o*r-l*n),u=2*(l*t-s*r),d=2*(s*n-o*t);return this.x=t+h*c+o*d-l*u,this.y=n+h*u+l*c-s*d,this.z=r+h*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,l=t.y,h=t.z;return this.x=r*h-s*l,this.y=s*o-n*h,this.z=n*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;let U=vl;const yo=new U,ql=new pt,Sl=class Sl{constructor(e,t,n,r,s,o,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,h,c)}set(e,t,n,r,s,o,l,h,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[3],h=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],M=r[0],g=r[3],m=r[6],S=r[1],R=r[4],v=r[7],y=r[2],T=r[5],x=r[8];return s[0]=o*M+l*S+h*y,s[3]=o*g+l*R+h*T,s[6]=o*m+l*v+h*x,s[1]=c*M+u*S+d*y,s[4]=c*g+u*R+d*T,s[7]=c*m+u*v+d*x,s[2]=f*M+p*S+_*y,s[5]=f*g+p*R+_*T,s[8]=f*m+p*v+_*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*s*u+n*l*h+r*s*c-r*o*h}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8],d=u*o-l*c,f=l*h-u*s,p=c*s-o*h,_=t*d+n*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=d*M,e[1]=(r*c-u*n)*M,e[2]=(l*n-r*o)*M,e[3]=f*M,e[4]=(u*t-r*h)*M,e[5]=(r*s-l*t)*M,e[6]=p*M,e[7]=(n*h-c*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,l){const h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*l)+o+e,-r*c,r*h,-r*(-c*o+h*l)+l+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sl.prototype.isMatrix3=!0;let Ze=Sl;const bo=new Ze,Kl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){const i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?to:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:to,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}const ot=Kd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class Zd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=is("canvas")),Yi.width=e.width,Yi.height=e.height;const r=Yi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=is("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $d=0;class al{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Ao(r[o].image)):s.push(Ao(r[o]))}else s=Ao(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let Jd=0;const To=new U;class Vt extends Xi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Xn,r=Xn,s=$t,o=Pn,l=Ln,h=mn,c=Vt.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=$n(),this.name="",this.source=new al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Xh;Vt.DEFAULT_ANISOTROPY=1;const yl=class yl{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const h=e.elements,c=h[0],u=h[4],d=h[8],f=h[1],p=h[5],_=h[9],M=h[2],g=h[6],m=h[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,v=(p+1)/2,y=(m+1)/2,T=(u+f)/4,x=(d+M)/4,b=(_+g)/4;return R>v&&R>y?R<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(R),r=T/n,s=x/n):v>y?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=T/r,s=b/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=x/s,r=b/s),this.set(n,r,s,t),this}let S=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(d-M)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yl.prototype.isVector4=!0;let bt=yl;class Qd extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Vt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new al(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ou extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const co=class co{constructor(e,t,n,r,s,o,l,h,c,u,d,f,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,h,c,u,d,f,p,_,M,g)}set(e,t,n,r,s,o,l,h,c,u,d,f,p,_,M,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=l,m[13]=h,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/qi.setFromMatrixColumn(e,0).length(),s=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*d,_=l*u,M=l*d;t[0]=h*u,t[4]=-h*d,t[8]=c,t[1]=p+_*c,t[5]=f-M*c,t[9]=-l*h,t[2]=M-f*c,t[6]=_+p*c,t[10]=o*h}else if(e.order==="YXZ"){const f=h*u,p=h*d,_=c*u,M=c*d;t[0]=f+M*l,t[4]=_*l-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=p*l-_,t[6]=M+f*l,t[10]=o*h}else if(e.order==="ZXY"){const f=h*u,p=h*d,_=c*u,M=c*d;t[0]=f-M*l,t[4]=-o*d,t[8]=_+p*l,t[1]=p+_*l,t[5]=o*u,t[9]=M-f*l,t[2]=-o*c,t[6]=l,t[10]=o*h}else if(e.order==="ZYX"){const f=o*u,p=o*d,_=l*u,M=l*d;t[0]=h*u,t[4]=_*c-p,t[8]=f*c+M,t[1]=h*d,t[5]=M*c+f,t[9]=p*c-_,t[2]=-c,t[6]=l*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,p=o*c,_=l*h,M=l*c;t[0]=h*u,t[4]=M-f*d,t[8]=_*d+p,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*d+_,t[10]=f-M*d}else if(e.order==="XZY"){const f=o*h,p=o*c,_=l*h,M=l*c;t[0]=h*u,t[4]=-d,t[8]=c*u,t[1]=f*d+M,t[5]=o*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=l*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ef,e,tf)}lookAt(e,t,n){const r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),mi.crossVectors(n,dn),mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),mi.crossVectors(n,dn)),mi.normalize(),us.crossVectors(dn,mi),r[0]=mi.x,r[4]=us.x,r[8]=dn.x,r[1]=mi.y,r[5]=us.y,r[9]=dn.y,r[2]=mi.z,r[6]=us.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[4],h=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],M=n[6],g=n[10],m=n[14],S=n[3],R=n[7],v=n[11],y=n[15],T=r[0],x=r[4],b=r[8],N=r[12],L=r[1],F=r[5],H=r[9],D=r[13],I=r[2],X=r[6],V=r[10],k=r[14],ne=r[3],Y=r[7],Q=r[11],K=r[15];return s[0]=o*T+l*L+h*I+c*ne,s[4]=o*x+l*F+h*X+c*Y,s[8]=o*b+l*H+h*V+c*Q,s[12]=o*N+l*D+h*k+c*K,s[1]=u*T+d*L+f*I+p*ne,s[5]=u*x+d*F+f*X+p*Y,s[9]=u*b+d*H+f*V+p*Q,s[13]=u*N+d*D+f*k+p*K,s[2]=_*T+M*L+g*I+m*ne,s[6]=_*x+M*F+g*X+m*Y,s[10]=_*b+M*H+g*V+m*Q,s[14]=_*N+M*D+g*k+m*K,s[3]=S*T+R*L+v*I+y*ne,s[7]=S*x+R*F+v*X+y*Y,s[11]=S*b+R*H+v*V+y*Q,s[15]=S*N+R*D+v*k+y*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],l=e[5],h=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],M=e[7],g=e[11],m=e[15],S=h*p-c*f,R=l*p-c*d,v=l*f-h*d,y=o*p-c*u,T=o*f-h*u,x=o*d-l*u;return t*(M*S-g*R+m*v)-n*(_*S-g*y+m*T)+r*(_*R-M*y+m*x)-s*(_*v-M*T+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(s*u-l*h)+r*(s*c-o*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],h=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],M=e[13],g=e[14],m=e[15],S=t*l-n*o,R=t*h-r*o,v=t*c-s*o,y=n*h-r*l,T=n*c-s*l,x=r*c-s*h,b=u*M-d*_,N=u*g-f*_,L=u*m-p*_,F=d*g-f*M,H=d*m-p*M,D=f*m-p*g,I=S*D-R*H+v*F+y*L-T*N+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/I;return e[0]=(l*D-h*H+c*F)*X,e[1]=(r*H-n*D-s*F)*X,e[2]=(M*x-g*T+m*y)*X,e[3]=(f*T-d*x-p*y)*X,e[4]=(h*L-o*D-c*N)*X,e[5]=(t*D-r*L+s*N)*X,e[6]=(g*v-_*x-m*R)*X,e[7]=(u*x-f*v+p*R)*X,e[8]=(o*H-l*L+c*b)*X,e[9]=(n*L-t*H-s*b)*X,e[10]=(_*T-M*v+m*S)*X,e[11]=(d*v-u*T-p*S)*X,e[12]=(l*N-o*F-h*b)*X,e[13]=(t*F-n*N+r*b)*X,e[14]=(M*R-_*y-g*S)*X,e[15]=(u*y-d*R+f*S)*X,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,l=e.y,h=e.z,c=s*o,u=s*l;return this.set(c*o+n,c*l-r*h,c*h+r*l,0,c*l+r*h,u*l+n,u*h-r*o,0,c*h-r*l,u*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,l=t._z,h=t._w,c=s+s,u=o+o,d=l+l,f=s*c,p=s*u,_=s*d,M=o*u,g=o*d,m=l*d,S=h*c,R=h*u,v=h*d,y=n.x,T=n.y,x=n.z;return r[0]=(1-(M+m))*y,r[1]=(p+v)*y,r[2]=(_-R)*y,r[3]=0,r[4]=(p-v)*T,r[5]=(1-(f+m))*T,r[6]=(g+S)*T,r[7]=0,r[8]=(_+R)*x,r[9]=(g-S)*x,r[10]=(1-(f+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=qi.set(r[0],r[1],r[2]).length();const l=qi.set(r[4],r[5],r[6]).length(),h=qi.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Tn.copy(this);const c=1/o,u=1/l,d=1/h;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,t.setFromRotationMatrix(Tn),n.x=o,n.y=l,n.z=h,this}makePerspective(e,t,n,r,s,o,l=Cn,h=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r);let _,M;if(h)_=s/(o-s),M=o*s/(o-s);else if(l===Cn)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(l===ns)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,l=Cn,h=!1){const c=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,M;if(h)_=1/(o-s),M=o/(o-s);else if(l===Cn)_=-2/(o-s),M=-(o+s)/(o-s);else if(l===ns)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};co.prototype.isMatrix4=!0;let Qe=co;const qi=new U,Tn=new Qe,ef=new U(0,0,0),tf=new U(1,1,1),mi=new U,us=new U,dn=new U,$l=new Qe,Jl=new pt;class Li{constructor(e=0,t=0,n=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],h=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nf=0;const Ql=new U,Ki=new pt,jn=new Qe,ds=new U,Lr=new U,rf=new U,sf=new pt,jl=new U(1,0,0),ec=new U(0,1,0),tc=new U(0,0,1),nc={type:"added"},of={type:"removed"},Zi={type:"childadded",child:null},wo={type:"childremoved",child:null};class Pt extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new U,t=new Li,n=new pt,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ze}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ds.copy(e):ds.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Lr,ds,this.up):jn.lookAt(ds,Lr,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(jn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(of),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const h=l.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){const d=h[c];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(s(e.materials,this.material[h]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const h=this.animations[l];r.animations.push(s(e.animations,h))}}if(t){const l=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){const h=[];for(const c in l){const u=l[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Pt.DEFAULT_UP=new U(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ut extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const af={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(af)))}return l!==null&&(l.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=rl(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ro(o,s,e+1/3),this.g=Ro(o,s,e),this.b=Ro(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function n(s){s!==void 0&&parseFloat(s)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ot.workingToColorSpace(nn.copy(this),e),Math.round(at(nn.r*255,0,255))*65536+Math.round(at(nn.g*255,0,255))*256+Math.round(at(nn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(nn.copy(this),t);const n=nn.r,r=nn.g,s=nn.b,o=Math.max(n,r,s),l=Math.min(n,r,s);let h,c;const u=(l+o)/2;if(l===o)h=0,c=0;else{const d=o-l;switch(c=u<=.5?d/(o+l):d/(2-o-l),o){case n:h=(r-s)/d+(r<s?6:0);break;case r:h=(s-n)/d+2;break;case s:h=(n-r)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=zt){ot.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,r=nn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(fs);const n=Kr(gi.h,fs.h,t),r=Kr(gi.s,fs.s,t),s=Kr(gi.l,fs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new ue;ue.NAMES=lu;class lf extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new U,ei=new U,Po=new U,ti=new U,$i=new U,Ji=new U,ic=new U,Lo=new U,Co=new U,Io=new U,Do=new bt,No=new bt,Fo=new bt;class Rn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wn.subVectors(r,t),ei.subVectors(n,t),Po.subVectors(e,t);const o=wn.dot(wn),l=wn.dot(ei),h=wn.dot(Po),c=ei.dot(ei),u=ei.dot(Po),d=o*c-l*l;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*h-l*u)*f,_=(o*u-l*h)*f;return s.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,r,s,o,l,h){return this.getBarycoord(e,t,n,r,ti)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ti.x),h.addScaledVector(o,ti.y),h.addScaledVector(l,ti.z),h)}static getInterpolatedAttribute(e,t,n,r,s,o){return Do.setScalar(0),No.setScalar(0),Fo.setScalar(0),Do.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Do,s.x),o.addScaledVector(No,s.y),o.addScaledVector(Fo,s.z),o}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),ei.subVectors(e,t),wn.cross(ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),wn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,l;$i.subVectors(r,n),Ji.subVectors(s,n),Lo.subVectors(e,n);const h=$i.dot(Lo),c=Ji.dot(Lo);if(h<=0&&c<=0)return t.copy(n);Co.subVectors(e,r);const u=$i.dot(Co),d=Ji.dot(Co);if(u>=0&&d<=u)return t.copy(r);const f=h*d-u*c;if(f<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector($i,o);Io.subVectors(e,s);const p=$i.dot(Io),_=Ji.dot(Io);if(_>=0&&p<=_)return t.copy(s);const M=p*c-h*_;if(M<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(Ji,l);const g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return ic.subVectors(s,r),l=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(ic,l);const m=1/(g+M+f);return o=M*m,l=f*m,t.copy(n).addScaledVector($i,o).addScaledVector(Ji,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),ms.subVectors(this.max,Cr),Qi.subVectors(e.a,Cr),ji.subVectors(e.b,Cr),er.subVectors(e.c,Cr),_i.subVectors(ji,Qi),xi.subVectors(er,ji),Fi.subVectors(Qi,er);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return!Uo(t,Qi,ji,er,ms)||(t=[1,0,0,0,1,0,0,0,1],!Uo(t,Qi,ji,er,ms))?!1:(gs.crossVectors(_i,xi),t=[gs.x,gs.y,gs.z],Uo(t,Qi,ji,er,ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,ps=new di,Qi=new U,ji=new U,er=new U,_i=new U,xi=new U,Fi=new U,Cr=new U,ms=new U,gs=new U,Ui=new U;function Uo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ui.fromArray(i,s);const l=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),h=e.dot(Ui),c=t.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>l)return!1}return!0}const kt=new U,_s=new rt;let cf=0;class yn extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?ho(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ol(e,this.array)}}class cu extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hu extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Lt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const hf=new di,Ir=new U,Oo=new U;class Jn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);const t=Ir.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ir,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Oo)),this.expandByPoint(Ir.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let uf=0;const Mn=new Qe,Ho=new Pt,tr=new U,fn=new di,Dr=new di,Zt=new U;class rn extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?hu:cu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ho.lookAt(e),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Dr.setFromBufferAttribute(l),this.morphTargetsRelative?(Zt.addVectors(fn.min,Dr.min),fn.expandByPoint(Zt),Zt.addVectors(fn.max,Dr.max),fn.expandByPoint(Zt)):(fn.expandByPoint(Dr.min),fn.expandByPoint(Dr.max))}fn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zt));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],h=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Zt.fromBufferAttribute(l,c),h&&(tr.fromBufferAttribute(e,c),Zt.add(tr)),r=Math.max(r,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const l=[],h=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)l[N]=new U,h[N]=new U;const u=new U,d=new U,f=new U,p=new rt,_=new rt,M=new rt,g=new U,m=new U;function S(N,L,F){c[N]=c[L]=c[F]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,L),f.fromBufferAttribute(n,F),p.fromBufferAttribute(s,N),_.fromBufferAttribute(s,L),M.fromBufferAttribute(s,F),d.sub(u),f.sub(u),_.sub(p),M.sub(p);const H=1/(_.x*M.y-M.x*_.y);isFinite(H)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(H),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(H),l[N].add(g),l[L].add(g),l[F].add(g),h[N].add(m),h[L].add(m),h[F].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let N=0,L=R.length;N<L;++N){const F=R[N],H=F.start,D=F.count;for(let I=H,X=H+D;I<X;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const v=new U,y=new U,T=new U,x=new U;function b(N){T.fromBufferAttribute(r,N),x.copy(T);const L=l[N];v.copy(L),v.sub(T.multiplyScalar(T.dot(L))).normalize(),y.crossVectors(x,L);const H=y.dot(h[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,H)}for(let N=0,L=n.count;N<L;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,l=new U,h=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),l.add(u),h.add(u),c.add(u),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(l,h){const c=l.array,u=l.itemSize,d=l.normalized,f=new c.constructor(h.length*u);let p=0,_=0;for(let M=0,g=h.length;M<g;M++){l.isInterleavedBufferAttribute?p=h[M]*l.data.stride+l.offset:p=h[M]*u;for(let m=0;m<u;m++)f[_++]=c[p++]}return new yn(f,u,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,r=this.attributes;for(const l in r){const h=r[l],c=e(h,n);t.setAttribute(l,c)}const s=this.morphAttributes;for(const l in s){const h=[],c=s[l];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,n);h.push(p)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,h=o.length;l<h;l++){const c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const c=n[h];e.data.attributes[h]=c.toJSON(e.data)}const r={};let s=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[h]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class df{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function rc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$n()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new U;class ll{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?ho(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ll(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ol(e,this.data.array)}}const Bo=new U,ff=new U,pf=new Ze;class Si{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Bo.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Bo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pf.getNormalMatrix(e),r=this.coplanarPoint(Bo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mf=0;class In extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Yr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Uh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const l in s){const h=s[l];delete h.metadata,o.push(h)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ii=new U,ko=new U,xs=new U,Ms=new U;class uo{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ko.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Ms.copy(this.origin).sub(ko);const s=e.distanceTo(t)*.5,o=-this.direction.dot(xs),l=Ms.dot(this.direction),h=-Ms.dot(xs),c=Ms.lengthSq(),u=Math.abs(1-o*o);let d,f,p,_;if(u>0)if(d=o*h-l,f=o*l-h,_=s*u,d>=0)if(f>=-_)if(f<=_){const M=1/u;d*=M,f*=M,p=d*(d+o*f+2*l)+f*(o*d+f+2*h)+c}else f=s,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*h)+c;else f=-s,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*h)+c;else f<=-_?(d=Math.max(0,-(-o*s+l)),f=d>0?-s:Math.min(Math.max(-s,-h),s),p=-d*d+f*(f+2*h)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-h),s),p=f*(f+2*h)+c):(d=Math.max(0,-(o*s+l)),f=d>0?s:Math.min(Math.max(-s,-h),s),p=-d*d+f*(f+2*h)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ko).addScaledVector(xs,f),p}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,l,h;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(l=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||l>r)||((l>n||n!==n)&&(n=l),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,l=this.direction,h=l.x,c=l.y,u=l.z,d=e.x-o.x,f=e.y-o.y,p=e.z-o.z,_=t.x-o.x,M=t.y-o.y,g=t.z-o.z,m=n.x-o.x,S=n.y-o.y,R=n.z-o.z,v=Math.abs(h),y=Math.abs(c),T=Math.abs(u);let x,b,N,L,F,H,D,I,X,V,k,ne;if(v>=y&&v>=T?(N=h,H=d,X=_,ne=m,h>=0?(x=c,b=u,L=f,F=p,D=M,I=g,V=S,k=R):(x=u,b=c,L=p,F=f,D=g,I=M,V=R,k=S)):y>=T?(N=c,H=f,X=M,ne=S,c>=0?(x=u,b=h,L=p,F=d,D=g,I=_,V=R,k=m):(x=h,b=u,L=d,F=p,D=_,I=g,V=m,k=R)):(N=u,H=p,X=g,ne=R,u>=0?(x=h,b=c,L=d,F=f,D=_,I=M,V=m,k=S):(x=c,b=h,L=f,F=d,D=M,I=_,V=S,k=m)),N===0)return null;const Y=x/N,Q=b/N,K=1/N,ae=L-Y*H,ce=F-Q*H,q=D-Y*X,se=I-Q*X,le=V-Y*ne,ge=k-Q*ne,he=le*se-ge*q,Pe=ae*ge-ce*le,Ve=q*ce-se*ae;if(r){if(he<0||Pe<0||Ve<0)return null}else if((he<0||Pe<0||Ve<0)&&(he>0||Pe>0||Ve>0))return null;const Me=he+Pe+Ve;if(Me===0)return null;const Ye=K*(he*H+Pe*X+Ve*ne);return(Me>0?Ye<0:Ye>0)?null:this.at(Ye/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oi extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sc=new Qe,Oi=new uo,vs=new Jn,oc=new U,Ss=new U,ys=new U,bs=new U,zo=new U,As=new U,ac=new U,Ts=new U;class ke extends Pt{constructor(e=new rn,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){As.set(0,0,0);for(let h=0,c=s.length;h<c;h++){const u=l[h],d=s[h];u!==0&&(zo.fromBufferAttribute(d,e),o?As.addScaledVector(zo,u):As.addScaledVector(zo.sub(t),u))}t.add(As)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),!(vs.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(vs,oc)===null||Oi.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(sc.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(sc),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,l=s.index,h=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],m=o[g.materialIndex],S=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,y=R;v<y;v+=3){const T=l.getX(v),x=l.getX(v+1),b=l.getX(v+2);r=ws(this,m,e,n,c,u,d,T,x,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){const S=l.getX(g),R=l.getX(g+1),v=l.getX(g+2);r=ws(this,o,e,n,c,u,d,S,R,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],m=o[g.materialIndex],S=Math.max(g.start,p.start),R=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,y=R;v<y;v+=3){const T=v,x=v+1,b=v+2;r=ws(this,m,e,n,c,u,d,T,x,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){const S=g,R=g+1,v=g+2;r=ws(this,o,e,n,c,u,d,S,R,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function gf(i,e,t,n,r,s,o,l){let h;if(e.side===ln?h=n.intersectTriangle(o,s,r,!0,l):h=n.intersectTriangle(r,s,o,e.side===Ei,l),h===null)return null;Ts.copy(l),Ts.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ts);return c<t.near||c>t.far?null:{distance:c,point:Ts.clone(),object:i}}function ws(i,e,t,n,r,s,o,l,h,c){i.getVertexPosition(l,Ss),i.getVertexPosition(h,ys),i.getVertexPosition(c,bs);const u=gf(i,e,t,n,Ss,ys,bs,ac);if(u){const d=new U;Rn.getBarycoord(ac,Ss,ys,bs,d),r&&(u.uv=Rn.getInterpolatedAttribute(r,l,h,c,d,new rt)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,l,h,c,d,new rt)),o&&(u.normal=Rn.getInterpolatedAttribute(o,l,h,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:h,c,normal:new U,materialIndex:0};Rn.getNormal(Ss,ys,bs,f.normal),u.face=f,u.barycoord=d}return u}const Nr=new bt,lc=new bt,cc=new bt,_f=new bt,hc=new Qe,Es=new U,Go=new Jn,uc=new Qe,Vo=new uo;class xf extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Es),this.boundingBox.expandByPoint(Es)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Es),this.boundingSphere.expandByPoint(Es)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(r),e.ray.intersectsSphere(Go)!==!1&&(uc.copy(r).invert(),Vo.copy(e.ray).applyMatrix4(uc),!(this.boundingBox!==null&&Vo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),cc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Nr.copy(t),t.set(0,0,0,0)):(Nr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Nr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const o=cc.getComponent(s);if(o!==0){const l=lc.getComponent(s);hc.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(_f.copy(Nr).applyMatrix4(hc),o)}}return t.isVector4&&(t.w=Nr.w),t.applyMatrix4(this.bindMatrixInverse)}}class uu extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class cl extends Vt{constructor(e=null,t=1,n=1,r,s,o,l,h,c=Gt,u=Gt,d,f){super(null,o,l,h,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dc=new Qe,Mf=new Qe;class hl{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const l=e[s]?e[s].matrixWorld:Mf;dc.multiplyMatrices(l,t[s]),dc.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new hl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new cl(t,e,e,Ln,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(Be("Skeleton: No bone found with UUID:",s),o=new uu),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const l=n[r];e.boneInverses.push(l.toArray())}return e}}class io extends yn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nr=new Qe,fc=new Qe,Rs=[],pc=new di,vf=new Qe,Fr=new ke,Ur=new Jn;class du extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,vf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),pc.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Ur.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),fc.multiplyMatrices(n,nr),Fr.matrixWorld=fc,Fr.raycast(e,Rs);for(let o=0,l=Rs.length;o<l;o++){const h=Rs[o];h.instanceId=s,h.object=this,t.push(h)}Rs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cl(new Float32Array(r*this.count),r,this.count,el,Sn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const l=this.geometry.morphTargetsRelative?1:1-o,h=r*e;return s[h]=l,s.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hi=new Jn,Sf=new rt(.5,.5),Ps=new U;class rs{constructor(e=new Si,t=new Si,n=new Si,r=new Si,s=new Si,o=new Si){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const r=this.planes,s=e.elements,o=s[0],l=s[1],h=s[2],c=s[3],u=s[4],d=s[5],f=s[6],p=s[7],_=s[8],M=s[9],g=s[10],m=s[11],S=s[12],R=s[13],v=s[14],y=s[15];if(r[0].setComponents(c-o,p-u,m-_,y-S).normalize(),r[1].setComponents(c+o,p+u,m+_,y+S).normalize(),r[2].setComponents(c+l,p+d,m+M,y+R).normalize(),r[3].setComponents(c-l,p-d,m-M,y-R).normalize(),n)r[4].setComponents(h,f,g,v).normalize(),r[5].setComponents(c-h,p-f,m-g,y-v).normalize();else if(r[4].setComponents(c-h,p-f,m-g,y-v).normalize(),t===Cn)r[5].setComponents(c+h,p+f,m+g,y+v).normalize();else if(t===ns)r[5].setComponents(h,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=Sf.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ps.x=r.normal.x>0?e.max.x:e.min.x,Ps.y=r.normal.y>0?e.max.y:e.min.y,Ps.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new Qe;class ul{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];mc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new rs),n[r].setFromProjectionMatrix(mc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new ul().copy(this)}}class dl extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ro=new U,so=new U,gc=new Qe,Or=new uo,Ls=new Jn,Wo=new U,_c=new U;class fo extends Pt{constructor(e=new rn,t=new dl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ro.fromBufferAttribute(t,r-1),so.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ro.distanceTo(so);e.setAttribute("lineDistance",new Lt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(r),Ls.radius+=s,e.ray.intersectsSphere(Ls)===!1)return;gc.copy(r).invert(),Or.copy(e.ray).applyMatrix4(gc);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=c){const m=u.getX(M),S=u.getX(M+1),R=Cs(this,e,Or,h,m,S,M);R&&t.push(R)}if(this.isLineLoop){const M=u.getX(_-1),g=u.getX(p),m=Cs(this,e,Or,h,M,g,_-1);m&&t.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=c){const m=Cs(this,e,Or,h,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Cs(this,e,Or,h,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Cs(i,e,t,n,r,s,o){const l=i.geometry.attributes.position;if(ro.fromBufferAttribute(l,r),so.fromBufferAttribute(l,s),t.distanceSqToSegment(ro,so,Wo,_c)>n)return;Wo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wo);if(!(c<e.near||c>e.far))return{distance:c,point:_c.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const xc=new U,Mc=new U;class yf extends fo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)xc.fromBufferAttribute(t,r),Mc.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+xc.distanceTo(Mc);e.setAttribute("lineDistance",new Lt(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bf extends fo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class fu extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vc=new Qe,Va=new uo,Is=new Jn,Ds=new U;class Af extends Pt{constructor(e=new rn,t=new fu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(r),Is.radius+=s,e.ray.intersectsSphere(Is)===!1)return;vc.copy(r).invert(),Va.copy(e.ray).applyMatrix4(vc);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=f,M=p;_<M;_++){const g=c.getX(_);Ds.fromBufferAttribute(d,g),Sc(Ds,g,h,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,M=p;_<M;_++)Ds.fromBufferAttribute(d,_),Sc(Ds,_,h,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Sc(i,e,t,n,r,s,o){const l=Va.distanceSqToPoint(i);if(l<t){const h=new U;Va.closestPointToPoint(i,h),h.applyMatrix4(n);const c=r.ray.origin.distanceTo(h);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class pu extends Vt{constructor(e=[],t=dr,n,r,s,o,l,h,c,u){super(e,t,n,r,s,o,l,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mu extends Vt{constructor(e,t,n,r,s,o,l,h,c){super(e,t,n,r,s,o,l,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mr extends Vt{constructor(e,t,n=qn,r,s,o,l=Gt,h=Gt,c,u=Pi,d=1){if(u!==Pi&&u!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,l,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class gu extends mr{constructor(e,t=qn,n=dr,r,s,o=Gt,l=Gt,h,c=Pi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,l,h,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _u extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends rn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const h=[],c=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function _(M,g,m,S,R,v,y,T,x,b,N){const L=v/x,F=y/b,H=v/2,D=y/2,I=T/2,X=x+1,V=b+1;let k=0,ne=0;const Y=new U;for(let Q=0;Q<V;Q++){const K=Q*F-D;for(let ae=0;ae<X;ae++){const ce=ae*L-H;Y[M]=ce*S,Y[g]=K*R,Y[m]=I,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[g]=0,Y[m]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(ae/x),d.push(1-Q/b),k+=1}}for(let Q=0;Q<b;Q++)for(let K=0;K<x;K++){const ae=f+K+X*Q,ce=f+K+X*(Q+1),q=f+(K+1)+X*(Q+1),se=f+(K+1)+X*Q;h.push(ae,ce,se),h.push(ce,q,se),ne+=6}l.addGroup(p,ne,N),p+=ne,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zr extends rn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],l=[],h=[],c=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,_=n*2+s,M=r+1,g=new U,m=new U;for(let S=0;S<=_;S++){let R=0,v=0,y=0,T=0;if(S<=n){const N=S/n,L=N*Math.PI/2;v=-u-e*Math.cos(L),y=e*Math.sin(L),T=-e*Math.cos(L),R=N*d}else if(S<=n+s){const N=(S-n)/s;v=-u+N*t,y=e,T=0,R=d+N*f}else{const N=(S-n-s)/n,L=N*Math.PI/2;v=u+e*Math.sin(L),y=e*Math.cos(L),T=e*Math.sin(L),R=d+f+N*d}const x=Math.max(0,Math.min(1,R/p));let b=0;S===0?b=.5/r:S===_&&(b=-.5/r);for(let N=0;N<=r;N++){const L=N/r,F=L*Math.PI*2,H=Math.sin(F),D=Math.cos(F);m.x=-y*D,m.y=v,m.z=y*H,l.push(m.x,m.y,m.z),g.set(-y*D,T,y*H),g.normalize(),h.push(g.x,g.y,g.z),c.push(L+b,x)}if(S>0){const N=(S-1)*M;for(let L=0;L<r;L++){const F=N+L,H=N+L+1,D=S*M+L,I=S*M+L+1;o.push(F,H,D),o.push(H,I,D)}}}this.setIndex(o),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class gr extends rn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],l=[],h=[],c=new U,u=new rt;o.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,h.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bn extends rn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:h};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],p=[];let _=0;const M=[],g=n/2;let m=0;S(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(p,2));function S(){const v=new U,y=new U;let T=0;const x=(t-e)/n;for(let b=0;b<=s;b++){const N=[],L=b/s,F=L*(t-e)+e;for(let H=0;H<=r;H++){const D=H/r,I=D*h+l,X=Math.sin(I),V=Math.cos(I);y.x=F*X,y.y=-L*n+g,y.z=F*V,d.push(y.x,y.y,y.z),v.set(X,x,V).normalize(),f.push(v.x,v.y,v.z),p.push(D,1-L),N.push(_++)}M.push(N)}for(let b=0;b<r;b++)for(let N=0;N<s;N++){const L=M[N][b],F=M[N+1][b],H=M[N+1][b+1],D=M[N][b+1];(e>0||N!==0)&&(u.push(L,F,D),T+=3),(t>0||N!==s-1)&&(u.push(F,H,D),T+=3)}c.addGroup(m,T,0),m+=T}function R(v){const y=_,T=new rt,x=new U;let b=0;const N=v===!0?e:t,L=v===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,g*L,0),f.push(0,L,0),p.push(.5,.5),_++;const F=_;for(let H=0;H<=r;H++){const I=H/r*h+l,X=Math.cos(I),V=Math.sin(I);x.x=N*V,x.y=g*L,x.z=N*X,d.push(x.x,x.y,x.z),f.push(0,L,0),T.x=X*.5+.5,T.y=V*.5*L+.5,p.push(T.x,T.y),_++}for(let H=0;H<r;H++){const D=y+H,I=F+H;v===!0?u.push(I,I+1,D):u.push(I+1,I,D),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vi extends rn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(n),h=Math.floor(r),c=l+1,u=h+1,d=e/l,f=t/h,p=[],_=[],M=[],g=[];for(let m=0;m<u;m++){const S=m*f-o;for(let R=0;R<c;R++){const v=R*d-s;_.push(v,-S,0),M.push(0,0,1),g.push(R/l),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<l;S++){const R=S+c*m,v=S+c*(m+1),y=S+1+c*(m+1),T=S+1+c*m;p.push(R,v,T),p.push(v,y,T)}this.setIndex(p),this.setAttribute("position",new Lt(_,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class wi extends rn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+l,Math.PI);let c=0;const u=[],d=new U,f=new U,p=[],_=[],M=[],g=[];for(let m=0;m<=n;m++){const S=[],R=m/n,v=o+R*l,y=e*Math.cos(v),T=Math.sqrt(e*e-y*y);let x=0;m===0&&o===0?x=.5/t:m===n&&h===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const N=b/t,L=r+N*s;d.x=-T*Math.cos(L),d.y=y,d.z=T*Math.sin(L),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(N+x,1-R),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const R=u[m][S+1],v=u[m][S],y=u[m+1][S],T=u[m+1][S+1];(m!==0||o>0)&&p.push(R,v,T),(m!==n-1||h<Math.PI)&&p.push(v,y,T)}this.setIndex(p),this.setAttribute("position",new Lt(_,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tf extends In{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function _r(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(yc(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(yc(r[0])){const s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=_r(i[t]);for(const r in n)e[r]=n[r]}return e}function yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Ef={clone:_r,merge:an};var Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(r.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new U().fromArray(r.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lf extends Wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ht extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nn extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cf extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class If extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Df extends dl{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function yi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Nf(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function bc(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const l=t[s]*e;for(let h=0;h!==e;++h)r[o++]=i[l+h]}return r}function Ff(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class vr{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const l=t[1];e<l&&(n=2,s=l);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const l=n+o>>>1;e<t[l]?o=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Uf extends vr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,l=r[s],h=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Gl:s=e,l=2*t-n;break;case Vl:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Gl:o=e,h=2*n-t;break;case Vl:o=1,h=n+r[1]-r[0];break;default:o=e-1,h=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(r-t),M=_*_,g=M*_,m=-f*g+2*f*M-f*_,S=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*_+1,R=(-1-p)*g+(1.5+p)*M+.5*_,v=p*g-p*M;for(let y=0;y!==l;++y)s[y]=m*o[u+y]+S*o[c+y]+R*o[h+y]+v*o[d+y];return s}}class Of extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=(n-t)/(r-t),d=1-u;for(let f=0;f!==l;++f)s[f]=o[c+f]*d+o[h+f]*u;return s}}class Hf extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Bf extends vr{interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this.inTangents,d=this.outTangents;if(!u||!d){const _=(n-t)/(r-t),M=1-_;for(let g=0;g!==l;++g)s[g]=o[c+g]*M+o[h+g]*_;return s}const f=l*2,p=e-1;for(let _=0;_!==l;++_){const M=o[c+_],g=o[h+_],m=p*f+_*2,S=d[m],R=d[m+1],v=e*f+_*2,y=u[v],T=u[v+1],x=zf(n,t,S,y,r);s[_]=Mu(x,M,R,T,g)}return s}}function Mu(i,e,t,n,r){const s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function kf(i,e,t,n,r){const s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function zf(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){const l=Mu(s,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;const h=kf(s,e,t,n,r);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-l/h))}return s}class Fn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yi(t,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yi(e.times,Array),values:yi(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Wr(e.settings)&&(n.settings={inTangents:yi(e.settings.inTangents,Array),outTangents:yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Bf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wr(this.settings)&&(Ac(this.settings.inTangents,e),Ac(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wr(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){const h=n[l];if(typeof h=="number"&&isNaN(h)){Ke("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(o!==null&&o>h){Ke("KeyframeTrack: Out of order keys.",this,l,h,o),e=!1;break}o=h}if(r!==void 0&&Rd(r))for(let l=0,h=r.length;l!==h;++l){const c=r[l];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vo,s=e.length-1;let o=1;for(let l=1;l<s;++l){let h=!1;const c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(r)h=!0;else{const d=l*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){const M=t[d+_];if(M!==t[f+_]||M!==t[p+_]){h=!0;break}}}if(h){if(l!==o){e[o]=e[l];const d=l*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let l=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Wr(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function Ac(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ts;class Sr extends Fn{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=es;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class vu extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}vu.prototype.ValueTypeName="color";class ss extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}ss.prototype.ValueTypeName="number";class Gf extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-t)/(r-t);let c=e*l;for(let u=c+l;c!==u;c+=4)pt.slerpFlat(s,0,o,c-l,o,c,h);return s}}class os extends Fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Gf(this.times,this.values,this.getValueSize(),e)}}os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;class yr extends Fn{constructor(e,t,n){super(e,t,n)}}yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=es;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;class oo extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}oo.prototype.ValueTypeName="vector";class Vf{constructor(e="",t=-1,n=[],r=_d){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(Xf(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let l=0;l<s;l++){let h=[],c=[];h.push((l+s-1)%s,l,(l+1)%s),c.push(0,1,0);const u=Nf(h);h=bc(h,1,u),c=bc(c,1,u),!r&&h[0]===0&&(h.push(s),c.push(c[0])),o.push(new ss(".morphTargetInfluences["+t[l].name+"]",h,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,h=e.length;l<h;l++){const c=e[l],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let f=r[d];f||(r[d]=f=[]),f.push(c)}}const o=[];for(const l in r)o.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Wf(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return oo;case"color":return vu;case"quaternion":return os;case"bool":case"boolean":return Sr;case"string":return yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Wf(i.type);if(i.times===void 0){const n=[],r=[];Ff(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Wr(i.settings)&&(t.settings={inTangents:yi(i.settings.inTangents,Float32Array),outTangents:yi(i.settings.outTangents,Float32Array)}),t}const ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(wc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!wc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Yf{constructor(e,t,n){const r=this;let s=!1,o=0,l=0,h;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const qf=new Yf;class br{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}br.DEFAULT_MATERIAL_NAME="__DEFAULT";const ri={};class Kf extends Error{constructor(e,t){super(e),this.response=t}}class Su extends br{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ai.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ri[e]!==void 0){ri[e].push({onLoad:t,onProgress:n,onError:r});return}ri[e]=[],ri[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,h=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ri[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let M=0;const g=new ReadableStream({start(m){S();function S(){d.read().then(({done:R,value:v})=>{if(R)m.close();else{M+=v.byteLength;const y=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:p});for(let T=0,x=u.length;T<x;T++){const b=u[T];b.onProgress&&b.onProgress(y)}m.enqueue(v),S()}},R=>{m.error(R)})}}});return new Response(g)}else throw new Kf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(h){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(l),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{ai.add(`file:${e}`,c);const u=ri[e];delete ri[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=ri[e];if(u===void 0)throw this.manager.itemError(e),c;delete ri[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ir=new WeakMap;class Zf extends br{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=ir.get(o);d===void 0&&(d=[],ir.set(o,d)),d.push({onLoad:t,onError:r})}return o}const l=is("img");function h(){u(),t&&t(this);const d=ir.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}ir.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),ai.remove(`image:${e}`);const f=ir.get(this)||[];for(let p=0;p<f.length;p++){const _=f[p];_.onError&&_.onError(d)}ir.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",h,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}}class $f extends br{constructor(e){super(e)}load(e,t,n,r){const s=new Vt,o=new Zf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class as extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Jf extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xo=new Qe,Ec=new U,Rc=new U;class fl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),Rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xo,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,h=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ns=new U,Fs=new pt,On=new U;class yu extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ns,Fs,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Fs,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ns,Fs,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Fs,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new U,Pc=new rt,Lc=new rt;class cn extends yu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Pc,Lc),t.subVectors(Lc,Pc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/h,t-=o.offsetY*n/c,r*=o.width/h,n*=o.height/c}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qf extends fl{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=pr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class jf extends as{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Qf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ep extends fl{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class tp extends as{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class pl extends yu{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,l=r+t,h=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,l-=u*this.view.offsetY,h=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class np extends fl{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $s extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ip extends as{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class $r{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Yo=new WeakMap;class rp extends br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Yo.has(o)===!0?(r&&r(Yo.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}const l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const h=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Yo.set(h,c),ai.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,h),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const rr=-90,sr=1;class Wa extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(rr,sr,e,t);r.layers=this.layers,this.add(r);const s=new cn(rr,sr,e,t);s.layers=this.layers,this.add(s);const o=new cn(rr,sr,e,t);o.layers=this.layers,this.add(o);const l=new cn(rr,sr,e,t);l.layers=this.layers,this.add(l);const h=new cn(rr,sr,e,t);h.layers=this.layers,this.add(h);const c=new cn(rr,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,l,h]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,h,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class sp extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ml="\\[\\]\\.:\\/",op=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",ap="[^"+ml.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",gl),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"];class pp{constructor(e,t,n){const r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new St.Composite(e,t,n):new St(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){const t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);fp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const l=s[o];if(l.name===t||l.uuid===t)return l;const h=n(l.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=St.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[r];if(o===void 0){const c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=pp;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Cc(i,e,t,n){const r=mp(n);switch(t){case Jh:return i*e;case el:return i*e/r.components*r.byteLength;case tl:return i*e/r.components*r.byteLength;case Gi:return i*e*2/r.components*r.byteLength;case nl:return i*e*2/r.components*r.byteLength;case Qh:return i*e*3/r.components*r.byteLength;case Ln:return i*e*4/r.components*r.byteLength;case il:return i*e*4/r.components*r.byteLength;case Ys:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ks:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:case pa:return Math.max(i,16)*Math.max(e,8)/4;case ua:case fa:return Math.max(i,8)*Math.max(e,8)/2;case ma:case ga:case xa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case js:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Ua:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ha:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eo:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mp(i){switch(i){case mn:case qh:return{byteLength:1,components:1};case jr:case Kh:case Kn:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case qn:case Ja:case Sn:return{byteLength:4,components:1};case Zh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bu(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function gp(i){const e=new WeakMap;function t(l,h){const c=l.array,u=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){const u=h.array,d=h.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const M=d[p];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:s,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,p0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,tm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Am=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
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
}`,Bm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,km=`#define STANDARD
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
}`,zm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Gm=`#define TOON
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
}`,Vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,qm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Km=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:_p,alphahash_pars_fragment:xp,alphamap_fragment:Mp,alphamap_pars_fragment:vp,alphatest_fragment:Sp,alphatest_pars_fragment:yp,aomap_fragment:bp,aomap_pars_fragment:Ap,batching_pars_vertex:Tp,batching_vertex:wp,begin_vertex:Ep,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Up,color_pars_fragment:Op,color_pars_vertex:Hp,color_vertex:Bp,common:kp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Vp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:Yp,colorspace_pars_fragment:qp,envmap_fragment:Kp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:l0,envmap_vertex:Qp,fog_vertex:jp,fog_pars_vertex:e0,fog_fragment:t0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:r0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:_0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:y0,map_fragment:b0,map_pars_fragment:A0,map_particle_fragment:T0,map_particle_pars_fragment:w0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:R0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:D0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:U0,normal_pars_vertex:O0,normal_vertex:H0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:Y0,project_vertex:q0,dithering_fragment:K0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:j0,shadowmap_vertex:em,shadowmask_pars_fragment:tm,skinbase_vertex:nm,skinning_pars_vertex:im,skinning_vertex:rm,skinnormal_vertex:sm,specularmap_fragment:om,specularmap_pars_fragment:am,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:_m,backgroundCube_vert:xm,backgroundCube_frag:Mm,cube_vert:vm,cube_frag:Sm,depth_vert:ym,depth_frag:bm,distance_vert:Am,distance_frag:Tm,equirect_vert:wm,equirect_frag:Em,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Cm,meshlambert_vert:Im,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:Um,meshnormal_frag:Om,meshphong_vert:Hm,meshphong_frag:Bm,meshphysical_vert:km,meshphysical_frag:zm,meshtoon_vert:Gm,meshtoon_frag:Vm,points_vert:Wm,points_frag:Xm,shadow_vert:Ym,shadow_frag:qm,sprite_vert:Km,sprite_frag:Zm},Ee={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vn={basic:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:an([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:an([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ue(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:an([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:an([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:an([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:an([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:an([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:an([Ee.lights,Ee.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Vn.physical={uniforms:an([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Us={r:0,b:0,g:0},$m=new Qe,Au=new Ze;Au.set(-1,0,0,0,1,0,0,0,1);function Jm(i,e,t,n,r,s){const o=new ue(0);let l=r===!0?0:1,h,c,u=null,d=0,f=null;function p(S){let R=S.isScene===!0?S.background:null;if(R&&R.isTexture){const v=S.backgroundBlurriness>0;R=e.get(R,v)}return R}function _(S){let R=!1;const v=p(S);v===null?g(o,l):v&&v.isColor&&(g(v,1),R=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,R){const v=p(R);v&&v.isCubeTexture?(c===void 0&&(c=new ke(new Ft(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:_r(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Au),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==Mt,(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new ke(new Vi(2,2),new Wi({name:"BackgroundMaterial",uniforms:_r(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=ot.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function g(S,R){S.getRGB(Us,xu(i)),t.buffers.color.setClear(Us.r,Us.g,Us.b,R,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,R=1){o.set(S),l=R,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,g(o,l)},render:_,addToRenderList:M,dispose:m}}function Qm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function l(F,H,D,I,X){let V=!1;const k=d(F,I,D,H);s!==k&&(s=k,c(s.object)),V=p(F,I,D,X),V&&_(F,I,D,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(F,H,D,I),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function h(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,H,D,I){const X=I.wireframe===!0;let V=n[H.id];V===void 0&&(V={},n[H.id]=V);const k=F.isInstancedMesh===!0?F.id:0;let ne=V[k];ne===void 0&&(ne={},V[k]=ne);let Y=ne[D.id];Y===void 0&&(Y={},ne[D.id]=Y);let Q=Y[X];return Q===void 0&&(Q=f(h()),Y[X]=Q),Q}function f(F){const H=[],D=[],I=[];for(let X=0;X<t;X++)H[X]=0,D[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:I,object:F,attributes:{},index:null}}function p(F,H,D,I){const X=s.attributes,V=H.attributes;let k=0;const ne=D.getAttributes();for(const Y in ne)if(ne[Y].location>=0){const K=X[Y];let ae=V[Y];if(ae===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function _(F,H,D,I){const X={},V=H.attributes;let k=0;const ne=D.getAttributes();for(const Y in ne)if(ne[Y].location>=0){let K=V[Y];K===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(K=F.instanceColor));const ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),X[Y]=ae,k++}s.attributes=X,s.attributesNum=k,s.index=I}function M(){const F=s.newAttributes;for(let H=0,D=F.length;H<D;H++)F[H]=0}function g(F){m(F,0)}function m(F,H){const D=s.newAttributes,I=s.enabledAttributes,X=s.attributeDivisors;D[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),X[F]!==H&&(i.vertexAttribDivisor(F,H),X[F]=H)}function S(){const F=s.newAttributes,H=s.enabledAttributes;for(let D=0,I=H.length;D<I;D++)H[D]!==F[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function R(F,H,D,I,X,V,k){k===!0?i.vertexAttribIPointer(F,H,D,X,V):i.vertexAttribPointer(F,H,D,I,X,V)}function v(F,H,D,I){M();const X=I.attributes,V=D.getAttributes(),k=H.defaultAttributeValues;for(const ne in V){const Y=V[ne];if(Y.location>=0){let Q=X[ne];if(Q===void 0&&(ne==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),ne==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){const K=Q.normalized,ae=Q.itemSize,ce=e.get(Q);if(ce===void 0)continue;const q=ce.buffer,se=ce.type,le=ce.bytesPerElement,ge=se===i.INT||se===i.UNSIGNED_INT||Q.gpuType===Ja;if(Q.isInterleavedBufferAttribute){const he=Q.data,Pe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ve=Q.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)m(Y.location+Me,he.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<Y.locationSize;Me++)g(Y.location+Me);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Me=0;Me<Y.locationSize;Me++)R(Y.location+Me,ae/Y.locationSize,se,K,Pe*le,(Ve+ae/Y.locationSize*Me)*le,ge)}else{if(Q.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)m(Y.location+he,Q.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<Y.locationSize;he++)g(Y.location+he);i.bindBuffer(i.ARRAY_BUFFER,q);for(let he=0;he<Y.locationSize;he++)R(Y.location+he,ae/Y.locationSize,se,K,ae*le,ae/Y.locationSize*he*le,ge)}}else if(k!==void 0){const K=k[ne];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(Y.location,K);break;case 3:i.vertexAttrib3fv(Y.location,K);break;case 4:i.vertexAttrib4fv(Y.location,K);break;default:i.vertexAttrib1fv(Y.location,K)}}}}S()}function y(){N();for(const F in n){const H=n[F];for(const D in H){const I=H[D];for(const X in I){const V=I[X];for(const k in V)u(V[k].object),delete V[k];delete I[X]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;const H=n[F.id];for(const D in H){const I=H[D];for(const X in I){const V=I[X];for(const k in V)u(V[k].object),delete V[k];delete I[X]}}delete n[F.id]}function x(F){for(const H in n){const D=n[H];for(const I in D){const X=D[I];if(X[F.id]===void 0)continue;const V=X[F.id];for(const k in V)u(V[k].object),delete V[k];delete X[F.id]}}}function b(F){for(const H in n){const D=n[H],I=F.isInstancedMesh===!0?F.id:0,X=D[I];if(X!==void 0){for(const V in X){const k=X[V];for(const ne in k)u(k[ne].object),delete k[ne];delete X[V]}delete D[I],Object.keys(D).length===0&&delete n[H]}}}function N(){L(),o=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:N,resetDefaultState:L,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function jm(i,e,t){let n;function r(h){n=h}function s(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function l(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function eg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){const b=x===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==mn&&x!==Sn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=h(c);u!==c&&(Be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:v,maxSamples:y,samples:T}}function tg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Si,l=new Ze,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||r;return r=f,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||_===null||_.length===0||s&&!g)s?u(null):c();else{const S=s?0:n,R=S*4;let v=m.clippingState||null;h.value=v,v=u(_,f,R,p);for(let y=0;y!==R;++y)v[y]=t[y];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,_){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=h.value,_!==!0||g===null){const m=p+M*4,S=f.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,v=p;R!==M;++R,v+=4)o.copy(d[R]).applyMatrix4(S,l),o.normal.toArray(g,v),g[v+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class _l extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ft(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:lr});s.uniforms.tEquirect.value=t;const o=new ke(r,s),l=t.minFilter;return t.minFilter===Pn&&(t.minFilter=$t),new Wa(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Ic=256,ng=3,ig=20,Tu=256,wu=16,rg=3,sg=new U,og=new ue;class ao{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new ke(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:l=sg}=s,h=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=h.autoClear,f=h.autoClearColor,p=h.autoClearDepth,_=h.autoClearStencil,M=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(e.background=h.getClearColor(og));const g=new Wa(n,r,u);return g.position.copy(l),g.update(h,e),h.autoClear=d,h.autoClearColor=f,h.autoClearDepth=p,h.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ic,su(e))}_fromTexture(e,t){e.mapping===dr||e.mapping===Qr?this._setSize(e.image.length===0?Ic:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Dc(e,!1,!1),n=Math.log2(e)-ng;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===dr||e.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=lg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wu);for(let o=0;o<=n;o++){const l=ao.lodToRoughness(o,n);if(o>n-rg)s.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const h=l>0?Math.log2(t)+.5*Math.log2(6/(Tu*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cg());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function Dc(i,e,t){return new _l(i,{minFilter:Pn,generateMipmaps:e,type:Kn,colorSpace:xn,depthBuffer:t})}function ls(i,e,t){return new Wi({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:ln,blending:lr,depthTest:!1,depthWrite:!1})}function ag(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lg(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cg(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ig}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nc(){return ls("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fc(){return ls("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===xo||p===Mo)if(e.has(f)){const _=e.get(f).texture;return l(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new _l(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),l(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,_=p===xo||p===Mo,M=p===dr||p===Qr;if(_||M){let g=t.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ao(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const S=f.image;return _&&S&&S.height>0||M&&S&&h(S)?(n===null&&(n=new ao(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function l(f,p){return p===xo?f.mapping=dr:p===Mo&&(f.mapping=Qr),f}function h(f){let p=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&p++;return p===_}function c(f){const p=f.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function ug(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&cr("WebGLRenderer: "+n+" extension not supported."),r}}}function dg(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){h(_.target)}function h(_){_.index!==null&&e.remove(_.index);for(const g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",l),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const g in M)e.update(M[g],i.ARRAY_BUFFER)}function d(_){const M=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const S=M!==null?M.array.length:g.array.length/3-1,R=g.count>=65535?hu:cu,v=new R(Math.ceil(S/3)*6,1),y=v.array;if(M!==null){const x=M.array;m=M.version;for(let b=0,N=0;b<S;b+=3){const L=x[b+0],F=x[b+1],H=x[b+2];y[N++]=L,y[N++]=F,y[N++]=F,y[N++]=H,y[N++]=H,y[N++]=L}}else{m=g.version;for(let x=0,b=0;x<S;x+=3){const N=x+0,L=x+1,F=x+2;y[b++]=N,y[b++]=L,y[b++]=L,y[b++]=F,y[b++]=F,y[b++]=N}}v.version=m;const T=s.get(_);T&&e.remove(T),s.set(_,v)}function f(_){const M=s.get(_);if(M){const g=_.index;g!==null&&M.version<g.version&&d(_)}else d(_);return s.get(_)}function p(){for(const _ in r){const M=r[_].deref();M!==void 0&&h(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function fg(i,e,t){let n;function r(d){n=d}let s,o;function l(d){s=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*o,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=f[g];t.update(M,n,1)}this.setMode=r,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function pg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function mg(i,e,t){const n=new WeakMap,r=new bt;function s(o,l,h){const c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==d){let N=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();const p=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let R=0;p===!0&&(R=1),_===!0&&(R=2),M===!0&&(R=3);let v=l.attributes.position.count*R,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const T=new Float32Array(v*y*4*d),x=new ou(T,v,y,d);x.type=Sn,x.needsUpdate=!0;const b=R*4;for(let L=0;L<d;L++){const F=g[L],H=m[L],D=S[L],I=v*y*4*L;for(let X=0;X<F.count;X++){const V=X*b;p===!0&&(r.fromBufferAttribute(F,X),T[I+V+0]=r.x,T[I+V+1]=r.y,T[I+V+2]=r.z,T[I+V+3]=0),_===!0&&(r.fromBufferAttribute(H,X),T[I+V+4]=r.x,T[I+V+5]=r.y,T[I+V+6]=r.z,T[I+V+7]=0),M===!0&&(r.fromBufferAttribute(D,X),T[I+V+8]=r.x,T[I+V+9]=r.y,T[I+V+10]=r.z,T[I+V+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new rt(v,y)},n.set(l,f),l.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function gg(i,e,t,n,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function l(){s=new WeakMap}function h(c){const u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}const _g={[Hh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function xg(i,e,t,n,r,s){const o=new Yn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,h=null,c=null;const u=new rn;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));const d=new Lf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ke(u,d),p=new pl(-1,1,1,-1,0,1);let _=null,M=null,g=!1,m,S=null,R=[],v=!1;this.setSize=function(y,T){o.setSize(y,T),l!==null&&l.setSize(y,T),h!==null&&h.setSize(y,T);for(let x=0;x<R.length;x++){const b=R[x];b.setSize&&b.setSize(y,T)}},this.setEffects=function(y){R=y,v=R.length>0&&R[0].isRenderPass===!0;const T=o.width,x=o.height;R.length>0&&l===null&&(l=new Yn(T,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),h=new Yn(T,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));const b=r===!0&&R.some(N=>N.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new mr(T,x),s===!0&&(c.format=Ai,c.type=fr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let N=0;N<R.length;N++){const L=R[N];L.setSize&&L.setSize(T,x),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,T){if(g||y.toneMapping===li&&R.length===0)return!1;if(S=T,T!==null){const x=T.width,b=T.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return v===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=li,!0},this.hasRenderPass=function(){return v},this.end=function(y,T){y.toneMapping=m,g=!0;let x=o,b=l;for(let N=0;N<R.length;N++){const L=R[N];L.enabled!==!1&&(L.render(y,b,x,T),L.needsSwap!==!1&&(x=b,b=b===l?h:l))}if(_!==y.outputColorSpace||M!==y.toneMapping){_=y.outputColorSpace,M=y.toneMapping,d.defines={},ot.getTransfer(_)===Mt&&(d.defines.SRGB_TRANSFER="");const N=_g[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(S),y.render(f,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}const Eu=new Vt,Ru=new mr(1,1),Pu=new gu(1),Lu=new ou,Cu=new jd,Iu=new pu,Uc=[],Oc=[],Hc=new Float32Array(16),Bc=new Float32Array(9),kc=new Float32Array(4);function Ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Uc[r];if(s===void 0&&(s=new Float32Array(r),Uc[r]=s),e!==0){n.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(s,l)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Oc[e];t===void 0&&(t=new Int32Array(e),Oc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function bg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;kc.set(n),i.uniformMatrix2fv(this.addr,!1,kc),Xt(t,n)}}function Ag(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Bc.set(n),i.uniformMatrix3fv(this.addr,!1,Bc),Xt(t,n)}}function Tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Hc.set(n),i.uniformMatrix4fv(this.addr,!1,Hc),Xt(t,n)}}function wg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=nu,i.needsUpdate=!0),i}function Ng(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=mo(Ru):s=Eu,t.setTexture2D(e||s,r)}function Fg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cu,r)}function Ug(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=mo(Pu):s=Iu,t.setTextureCube(e||s,r)}function Og(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Lu,r)}function Hg(i){switch(i){case 5126:return Mg;case 35664:return vg;case 35665:return Sg;case 35666:return yg;case 35674:return bg;case 35675:return Ag;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Eg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Cg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Og}}function Bg(i,e){i.uniform1fv(this.addr,e)}function kg(i,e){const t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function zg(i,e){const t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Gg(i,e){const t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function Vg(i,e){const t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){const t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xg(i,e){const t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function qg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Zg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function Jg(i,e){i.uniform2uiv(this.addr,e)}function Qg(i,e){i.uniform3uiv(this.addr,e)}function jg(i,e){i.uniform4uiv(this.addr,e)}function e_(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=mo(Ru):o=Eu;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||o,s[l])}function t_(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Cu,s[o])}function n_(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=mo(Pu):o=Iu;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||o,s[l])}function i_(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Lu,s[o])}function r_(i){switch(i){case 5126:return Bg;case 35664:return kg;case 35665:return zg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Yg;case 35667:case 35671:return qg;case 35668:case 35672:return Kg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return Jg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}class s_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}}class o_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}}class a_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function zc(i,e){i.seq.push(e),i.map[e.id]=e}function l_(i,e,t){const n=i.name,r=n.length;for(qo.lastIndex=0;;){const s=qo.exec(n),o=qo.lastIndex;let l=s[1];const h=s[2]==="]",c=s[3];if(h&&(l=l|0),c===void 0||c==="["&&o+2===r){zc(t,c===void 0?new s_(l,i,e):new o_(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new a_(l),zc(t,d)),t=d}}}class Js{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const l=e.getActiveUniform(t,o),h=e.getUniformLocation(t,l.name);l_(l,h,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Gc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const c_=37297;let h_=0;function u_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}const Vc=new Ze;function d_(i){ot._getMatrix(Vc,ot.workingColorSpace,i);const e=`mat3( ${Vc.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case to:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+u_(i.getShaderSource(e),l)}else return s}function f_(i,e){const t=d_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const p_={[Hh]:"Linear",[Bh]:"Reinhard",[kh]:"Cineon",[zh]:"ACESFilmic",[Vh]:"AgX",[Wh]:"Neutral",[Gh]:"Custom"};function m_(i,e){const t=p_[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Os=new U;function g_(){ot.getLuminanceCoefficients(Os);const i=Os.x.toFixed(4),e=Os.y.toFixed(4),t=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function x_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Xr(i){return i!==""}function Xc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(v_,S_)}function S_(i,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xa(t)}const y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(i){return i.replace(y_,b_)}function b_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const A_={[Ws]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w_={[Qr]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const R_={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function L_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const h=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=E_(t),d=P_(t),f=__(t),p=x_(s),_=r.createProgram();let M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xr).join(`
`),g.length>0&&(g+=`
`)):(M=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),g=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?nt.tonemapping_pars_fragment:"",t.toneMapping!==li?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Xa(o),o=Xc(o,t),o=Yc(o,t),l=Xa(l),l=Xc(l,t),l=Yc(l,t),o=qc(o),l=qc(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+M+o,R=m+g+l,v=Gc(r,r.VERTEX_SHADER,S),y=Gc(r,r.FRAGMENT_SHADER,R);r.attachShader(_,v),r.attachShader(_,y),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(L){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(v)||"",D=r.getShaderInfoLog(y)||"",I=F.trim(),X=H.trim(),V=D.trim();let k=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,v,y);else{const Y=Wc(r,v,"vertex"),Q=Wc(r,y,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+Y+`
`+Q)}else I!==""?Be("WebGLProgram: Program Info Log:",I):(X===""||V==="")&&(ne=!1);ne&&(L.diagnostics={runnable:k,programLog:I,vertexShader:{log:X,prefix:M},fragmentShader:{log:V,prefix:g}})}r.deleteShader(v),r.deleteShader(y),x=new Js(r,_),b=M_(r,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(_,c_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=y,this}let C_=0;class I_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new D_(e),t.set(e,n)),n}}class D_{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}}function N_(i){return i===Gi||i===js||i===eo}function F_(i,e,t,n,r,s){const o=new au,l=new I_,h=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return h.add(x),x===0?"uv":`uv${x}`}function _(x,b,N,L,F,H){const D=L.fog,I=F.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||X,V),ne=f[x.type];let Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=Q!==void 0?Q.length:0;let ae=0;I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3);let ce,q,se,le;if(ne){const we=Vn[ne];ce=we.vertexShader,q=we.fragmentShader}else{ce=x.vertexShader,q=x.fragmentShader;const we=l.getVertexShaderStage(x),xt=l.getFragmentShaderStage(x);l.update(x,we,xt),se=we.id,le=xt.id}const ge=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,Ve=F.isBatchedMesh===!0,Me=!!x.map,Ye=!!x.matcap,qe=!!k,Xe=qe&&k.isPMREMTexture===!0,mt=!!x.aoMap,dt=!!x.lightMap,Ct=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,st=!!x.displacementMap,ut=!!x.emissiveMap,It=!!x.metalnessMap,Et=!!x.roughnessMap,Ht=x.anisotropy>0,z=x.clearcoat>0,Yt=x.diffuseRoughness>0,yt=x.dispersion>0,Oe=x.retroreflectivity>0,fe=x.iridescence>0,gt=x.sheen>0,Ue=x.transmission>0,Ge=Ht&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,A=z&&!!x.clearcoatNormalMap,$=z&&!!x.clearcoatRoughnessMap,de=Yt&&!!x.diffuseRoughnessMap,oe=fe&&!!x.iridescenceMap,_e=fe&&!!x.iridescenceThicknessMap,be=gt&&!!x.sheenColorMap,te=gt&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ve=!!x.specularColorMap,O=!!x.specularIntensityMap,re=Ue&&!!x.transmissionMap,ee=Ue&&!!x.thicknessMap,Se=!!x.gradientMap,me=!!x.alphaMap,xe=x.alphaTest>0,He=!!x.alphaHash,tt=!!x.extensions;let pe=li;x.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(pe=i.toneMapping);const ze=Xe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,et={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:q,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Ve,batchingColor:Ve&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Me,matcap:Ye,envMap:qe,envMapMode:qe&&k.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?ze.length-1:null,envMapSize:Xe?ze[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Ct,normalMap:Te,displacementMap:st,emissiveMap:ut,normalMapObjectSpace:Te&&x.normalMapType===vd,normalMapTangentSpace:Te&&x.normalMapType===Ga,packedNormalMap:Te&&x.normalMapType===Ga&&N_(x.normalMap.format),metalnessMap:It,roughnessMap:Et,anisotropy:Ht,anisotropyMap:Ge,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Yt,diffuseRoughnessMap:de,dispersion:yt,retroreflection:Oe,iridescence:fe,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:gt,sheenColorMap:be,sheenRoughnessMap:te,specularMap:ie,specularColorMap:ve,specularIntensityMap:O,transmission:Ue,transmissionMap:re,thicknessMap:ee,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:xe,alphaHash:He,combine:x.combine,mapUv:Me&&p(x.map.channel),aoMapUv:mt&&p(x.aoMap.channel),lightMapUv:dt&&p(x.lightMap.channel),bumpMapUv:Ct&&p(x.bumpMap.channel),normalMapUv:Te&&p(x.normalMap.channel),displacementMapUv:st&&p(x.displacementMap.channel),emissiveMapUv:ut&&p(x.emissiveMap.channel),metalnessMapUv:It&&p(x.metalnessMap.channel),roughnessMapUv:Et&&p(x.roughnessMap.channel),anisotropyMapUv:Ge&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(x.sheenRoughnessMap.channel),specularMapUv:ie&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:O&&p(x.specularIntensityMap.channel),transmissionMapUv:re&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:me&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||Ht),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Me||me),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Me&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wn,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=h.has(1),et.vertexUv2s=h.has(2),et.vertexUv3s=h.has(3),h.clear(),et}function M(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){const b=f[x.type];let N;if(b){const L=Vn[b];N=Ef.clone(L.uniforms)}else N=x.uniforms;return N}function R(x,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new L_(i,b,x,r),c.push(N),u.set(b,N)),N}function v(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function y(x){l.remove(x)}function T(){l.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:R,releaseProgram:v,releaseShaderCache:y,programs:c,dispose:T}}function U_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,h){i.get(o)[l]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $c(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,_,M,g,m){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:_,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:m},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=_,S.materialVariant=o(f),S.groupOrder=M,S.renderOrder=f.renderOrder,S.z=g,S.group=m),e++,S}function h(f,p,_,M,g,m,S){S.reversedDepth===!0&&(g=-g);const R=l(f,p,_,M,g,m);_.transmission>0?n.push(R):_.transparent===!0?r.push(R):t.push(R)}function c(f,p,_,M,g,m){const S=l(f,p,_,M,g,m);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||O_),n.length>1&&n.sort(p||Zc),r.length>1&&r.sort(p||Zc)}function d(){for(let f=e,p=i.length;f<p;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:h,unshift:c,finish:d,sort:u}}function H_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new $c,i.set(n,[o])):r>=s.length?(o=new $c,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ue};break;case"SpotLight":t={position:new U,direction:new U,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function k_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let z_=0;function G_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V_(i){const e=new B_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const r=new U,s=new Qe,o=new Qe;function l(c){let u=0,d=0,f=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let p=0,_=0,M=0,g=0,m=0,S=0,R=0,v=0,y=0,T=0,x=0,b=0,N=0,L=0;c.sort(G_);for(let H=0,D=c.length;H<D;H++){const I=c[H],X=I.color,V=I.intensity,k=I.distance;let ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gi?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=X.r*V,d+=X.g*V,f+=X.b*V;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],V);L++}else if(I.isSunLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=ne;const ae=Q.getViewportCount();for(let ce=0;ce<ae;ce++)n.sunShadowMatrix[M+ce]=Q.getMatrix(ce),n.sunShadowCascade[M+ce]=Q._cascadeData[ce];M+=ae,_++}n.sun[p]=Y,p++}else if(I.isDirectionalLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=I.shadow.matrix,y++}n.directional[g]=Y,g++}else if(I.isSpotLight){const Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(X).multiplyScalar(V),Y.distance=k,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[S]=Y;const Q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Q.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[S]=Q.matrix,I.castShadow){const K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=ne,x++}S++}else if(I.isRectAreaLight){const Y=e.get(I);Y.color.copy(X).multiplyScalar(V),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=Y,R++}else if(I.isPointLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const Q=I.shadow,K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=I.shadow.matrix,T++}n.point[m]=Y,m++}else if(I.isHemisphereLight){const Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(V),Y.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[v]=Y,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const F=n.hash;(F.sunLength!==p||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==S||F.rectAreaLength!==R||F.hemiLength!==v||F.numSunShadows!==_||F.numDirectionalShadows!==y||F.numPointShadows!==T||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==L)&&(n.sun.length=p,n.directional.length=g,n.spot.length=S,n.rectArea.length=R,n.point.length=m,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,F.sunLength=p,F.directionalLength=g,F.pointLength=m,F.spotLength=S,F.rectAreaLength=R,F.hemiLength=v,F.numSunShadows=_,F.numDirectionalShadows=y,F.numPointShadows=T,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=L,n.version=z_++)}function h(c,u){let d=0,f=0,p=0,_=0,M=0,g=0;const m=u.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){const v=c[S];if(v.isSunLight){const y=n.sun[d];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),d++}else if(v.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(v.isSpotLight){const y=n.spot[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),_++}else if(v.isRectAreaLight){const y=n.rectArea[M];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:l,setupView:h,state:n}}function Jc(i){const e=new V_(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function l(d){n.push(d)}function h(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:l}}function W_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new Jc(i),e.set(r,[l])):s>=o.length?(l=new Jc(i),o.push(l)):l=o[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],K_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Qc=new Qe,Hr=new U,Ko=new U;function Z_(i,e,t){let n=new rs;const r=new rt,s=new rt,o=new bt,l=new Cf,h=new If,c={},u=t.maxTextureSize,d={[Ei]:ln,[ln]:Ei,[Wn]:Wn},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:X_,fragmentShader:Y_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new rn;_.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ke(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let m=this.type;this.render=function(T,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Nh&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);const N=i.getRenderTarget(),L=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),H=i.state;H.setBlending(lr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const D=m!==this.type;D&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=T.length;I<X;I++){const V=T[I],k=V.shadow;if(k===void 0){Be("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const ne=k.getFrameExtents();r.multiply(ne),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,k.mapSize.y=s.y));const Y=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gr){if(V.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Yn(r.x,r.y,{format:Gi,type:Kn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new mr(r.x,r.y,Sn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Gt,k.map.depthTexture.magFilter=Gt}else V.isPointLight?(k.map=new _l(r.x),k.map.depthTexture=new gu(r.x,qn)):(k.map=new Yn(r.x,r.y),k.map.depthTexture=new mr(r.x,r.y,qn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Pi,this.type===Ws?(k.map.depthTexture.compareFunction=Y?tu:eu,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Gt,k.map.depthTexture.magFilter=Gt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,b);const K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ae=0;ae<Q;ae++){const ce=k.getCamera(ae);if(V.isPointLight){const q=k.camera,se=k.matrix,le=V.distance||q.far;le!==q.far&&(q.far=le,q.updateProjectionMatrix()),Hr.setFromMatrixPosition(V.matrixWorld),q.position.copy(Hr),Ko.copy(q.position),Ko.add(q_[ae]),q.up.copy(K_[ae]),q.lookAt(Ko),q.updateMatrixWorld(),se.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Qc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Qc,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(k.map),i.clear());const q=k.getViewport(ae);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),H.viewport(o)}n=k.getFrustum(ae),v(x,b,ce,V,K,this.type)}k.isPointLightShadow!==!0&&this.type===Gr&&S(k,b),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,L,F)};function S(T,x){const b=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Yn(r.x,r.y,{format:Gi,type:Kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,p,M,null)}function R(T,x,b,N){let L=null;const F=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)L=F;else if(L=b.isPointLight===!0?h:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const H=L.uuid,D=x.uuid;let I=c[H];I===void 0&&(I={},c[H]=I);let X=I[D];X===void 0&&(X=L.clone(),I[D]=X,x.addEventListener("dispose",y)),L=X}if(L.visible=x.visible,L.wireframe=x.wireframe,N===Gr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const H=i.properties.get(L);H.light=b}return L}function v(T,x,b,N,L,F){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Gr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const I=e.update(T),X=T.material;if(Array.isArray(X)){const V=I.groups;for(let k=0,ne=V.length;k<ne;k++){const Y=V[k],Q=X[Y.materialIndex];if(Q&&Q.visible){const K=R(T,Q,N,F);T.onBeforeShadow(i,T,x,b,I,K,Y),i.renderBufferDirect(b,null,I,K,T,Y),T.onAfterShadow(i,T,x,b,I,K,Y)}}}else if(X.visible){const V=R(T,X,N,F);T.onBeforeShadow(i,T,x,b,I,V,null),i.renderBufferDirect(b,null,I,V,T,null),T.onAfterShadow(i,T,x,b,I,V,null)}}const D=T.children;for(let I=0,X=D.length;I<X;I++)v(D[I],x,b,N,L,F)}function y(T){T.target.removeEventListener("dispose",y);for(const b in c){const N=c[b],L=T.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function $_(i,e){function t(){let O=!1;const re=new bt;let ee=null;const Se=new bt(0,0,0,0);return{setMask:function(me){ee!==me&&!O&&(i.colorMask(me,me,me,me),ee=me)},setLocked:function(me){O=me},setClear:function(me,xe,He,tt,pe){pe===!0&&(me*=tt,xe*=tt,He*=tt),re.set(me,xe,He,tt),Se.equals(re)===!1&&(i.clearColor(me,xe,He,tt),Se.copy(re))},reset:function(){O=!1,ee=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,re=!1,ee=null,Se=null,me=null;return{setReversed:function(xe){if(re!==xe){const He=e.get("EXT_clip_control");xe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),re=xe;const tt=me;me=null,this.setClear(tt)}},getReversed:function(){return re},setTest:function(xe){xe?he(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!O&&(i.depthMask(xe),ee=xe)},setFunc:function(xe){if(re&&(xe=Cd[xe]),Se!==xe){switch(xe){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=xe}},setLocked:function(xe){O=xe},setClear:function(xe){me!==xe&&(me=xe,re&&(xe=1-xe),i.clearDepth(xe))},reset:function(){O=!1,ee=null,Se=null,me=null,re=!1}}}function r(){let O=!1,re=null,ee=null,Se=null,me=null,xe=null,He=null,tt=null,pe=null;return{setTest:function(ze){O||(ze?he(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ze){re!==ze&&!O&&(i.stencilMask(ze),re=ze)},setFunc:function(ze,et,we){(ee!==ze||Se!==et||me!==we)&&(i.stencilFunc(ze,et,we),ee=ze,Se=et,me=we)},setOp:function(ze,et,we){(xe!==ze||He!==et||tt!==we)&&(i.stencilOp(ze,et,we),xe=ze,He=et,tt=we)},setLocked:function(ze){O=ze},setClear:function(ze){pe!==ze&&(i.clearStencil(ze),pe=ze)},reset:function(){O=!1,re=null,ee=null,Se=null,me=null,xe=null,He=null,tt=null,pe=null}}}const s=new t,o=new n,l=new r;let h={};const c=new WeakMap;let u={},d={},f={},p=new WeakMap,_=[],M=null,g=!1,m=null,S=null,R=null,v=null,y=null,T=null,x=null,b=new ue(0,0,0),N=0,L=!1,F=null,H=null,D=null,I=null,X=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ne=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=ne>=2);let Q=null,K={};const ae=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),q=new bt().fromArray(ae),se=new bt().fromArray(ce);function le(O,re,ee,Se){const me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(O,xe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ee;He++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(re+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return xe}const ge={};ge[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),he(i.DEPTH_TEST),o.setFunc(Jr),Ct(!1),Te(Fl),he(i.CULL_FACE),mt(lr);function he(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Pe(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ve(O,re){return f[O]!==re?(i.bindFramebuffer(O,re),f[O]=re,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=re),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Me(O,re){let ee=_,Se=!1;if(O){ee=p.get(re),ee===void 0&&(ee=[],p.set(re,ee));const me=O.textures;if(ee.length!==me.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,He=me.length;xe<He;xe++)ee[xe]=i.COLOR_ATTACHMENT0+xe;ee.length=me.length,Se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ee)}function Ye(O){return M!==O?(i.useProgram(O),M=O,!0):!1}const qe={[or]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};qe[ju]=i.MIN,qe[ed]=i.MAX;const Xe={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Uh]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(O,re,ee,Se,me,xe,He,tt,pe,ze){if(O===lr){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(he(i.BLEND),g=!0),O!==$u){if(O!==m||ze!==L){if((S!==or||y!==or)&&(i.blendEquation(i.FUNC_ADD),S=or,y=or),ze)switch(O){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",O);break}else switch(O){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",O);break}R=null,v=null,T=null,x=null,b.set(0,0,0),N=0,m=O,L=ze}return}me=me||re,xe=xe||ee,He=He||Se,(re!==S||me!==y)&&(i.blendEquationSeparate(qe[re],qe[me]),S=re,y=me),(ee!==R||Se!==v||xe!==T||He!==x)&&(i.blendFuncSeparate(Xe[ee],Xe[Se],Xe[xe],Xe[He]),R=ee,v=Se,T=xe,x=He),(tt.equals(b)===!1||pe!==N)&&(i.blendColor(tt.r,tt.g,tt.b,pe),b.copy(tt),N=pe),m=O,L=!1}function dt(O,re){O.side===Wn?Pe(i.CULL_FACE):he(i.CULL_FACE);let ee=O.side===ln;re&&(ee=!ee),Ct(ee),O.blending===Yr&&O.transparent===!1?mt(lr):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Se=O.stencilWrite;l.setTest(Se),Se&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(O){F!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),F=O)}function Te(O){O!==Ku?(he(i.CULL_FACE),O!==H&&(O===Fl?i.cullFace(i.BACK):O===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),H=O}function st(O){O!==D&&(k&&i.lineWidth(O),D=O)}function ut(O,re,ee){O?(he(i.POLYGON_OFFSET_FILL),(I!==re||X!==ee)&&(I=re,X=ee,o.getReversed()&&(re=-re,ee=-ee),i.polygonOffset(re,ee))):Pe(i.POLYGON_OFFSET_FILL)}function It(O){O?he(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Et(O){O===void 0&&(O=i.TEXTURE0+V-1),Q!==O&&(i.activeTexture(O),Q=O)}function Ht(O,re,ee){ee===void 0&&(Q===null?ee=i.TEXTURE0+V-1:ee=Q);let Se=K[ee];Se===void 0&&(Se={type:void 0,texture:void 0},K[ee]=Se),(Se.type!==O||Se.texture!==re)&&(Q!==ee&&(i.activeTexture(ee),Q=ee),i.bindTexture(O,re||ge[O]),Se.type=O,Se.texture=re)}function z(){const O=K[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Oe(){try{i.texSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function fe(){try{i.texSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Ge(){try{i.texStorage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function C(){try{i.texStorage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function A(){try{i.texImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function $(){try{i.texImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function de(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function oe(O,re){d[O]!==re&&(i.pixelStorei(O,re),d[O]=re)}function _e(O){q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function be(O){se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function te(O,re){let ee=c.get(re);ee===void 0&&(ee=new WeakMap,c.set(re,ee));let Se=ee.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(re,O.name),i.uniformBlockBinding(re,Se,Se),ee.set(O,Se))}function ie(O,re,ee){const me=c.get(re).get(O);h[me]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ee),h[me]=ee)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,K={},f={},h={},p=new WeakMap,_=[],M=null,g=!1,m=null,S=null,R=null,v=null,y=null,T=null,x=null,b=new ue(0,0,0),N=0,L=!1,F=null,H=null,D=null,I=null,X=null,q.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:he,disable:Pe,bindFramebuffer:Ve,drawBuffers:Me,useProgram:Ye,setBlending:mt,setMaterial:dt,setFlipSided:Ct,setCullFace:Te,setLineWidth:st,setPolygonOffset:ut,setScissorTest:It,activeTexture:Et,bindTexture:Ht,unbindTexture:z,compressedTexImage2D:Yt,compressedTexImage3D:yt,texImage2D:A,texImage3D:$,pixelStorei:oe,getParameter:de,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:Ge,texStorage3D:C,texSubImage2D:Oe,texSubImage3D:fe,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ue,scissor:_e,viewport:be,reset:ve}}function J_(i,e,t,n,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,d=new Set;let f;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(C=>_.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,A){return g?new OffscreenCanvas(C,A):is("canvas")}function S(C,A,$){let de=1;const oe=Ge(C);if((oe.width>$||oe.height>$)&&(de=$/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const _e=Math.floor(de*oe.width),be=Math.floor(de*oe.height);f===void 0&&(f=m(_e,be));const te=A?m(_e,be):f;return te.width=_e,te.height=be,te.getContext("2d").drawImage(C,0,0,_e,be),Be("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+be+")."),te}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function R(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,A,$,de,oe,_e=!1){if(C!==null){if(i[C]!==void 0)return i[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;de&&(be=e.get("EXT_texture_norm16"),be||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=A;if(A===i.RED&&($===i.FLOAT&&(te=i.R32F),$===i.HALF_FLOAT&&(te=i.R16F),$===i.UNSIGNED_BYTE&&(te=i.R8),$===i.UNSIGNED_SHORT&&be&&(te=be.R16_EXT),$===i.SHORT&&be&&(te=be.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.R8UI),$===i.UNSIGNED_SHORT&&(te=i.R16UI),$===i.UNSIGNED_INT&&(te=i.R32UI),$===i.BYTE&&(te=i.R8I),$===i.SHORT&&(te=i.R16I),$===i.INT&&(te=i.R32I)),A===i.RG&&($===i.FLOAT&&(te=i.RG32F),$===i.HALF_FLOAT&&(te=i.RG16F),$===i.UNSIGNED_BYTE&&(te=i.RG8),$===i.UNSIGNED_SHORT&&be&&(te=be.RG16_EXT),$===i.SHORT&&be&&(te=be.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RG8UI),$===i.UNSIGNED_SHORT&&(te=i.RG16UI),$===i.UNSIGNED_INT&&(te=i.RG32UI),$===i.BYTE&&(te=i.RG8I),$===i.SHORT&&(te=i.RG16I),$===i.INT&&(te=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGB8UI),$===i.UNSIGNED_SHORT&&(te=i.RGB16UI),$===i.UNSIGNED_INT&&(te=i.RGB32UI),$===i.BYTE&&(te=i.RGB8I),$===i.SHORT&&(te=i.RGB16I),$===i.INT&&(te=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),$===i.UNSIGNED_INT&&(te=i.RGBA32UI),$===i.BYTE&&(te=i.RGBA8I),$===i.SHORT&&(te=i.RGBA16I),$===i.INT&&(te=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&be&&(te=be.RGB16_EXT),$===i.SHORT&&be&&(te=be.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),A===i.RGBA){const ie=_e?to:ot.getTransfer(oe);$===i.FLOAT&&(te=i.RGBA32F),$===i.HALF_FLOAT&&(te=i.RGBA16F),$===i.UNSIGNED_BYTE&&(te=ie===Mt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&be&&(te=be.RGBA16_EXT),$===i.SHORT&&be&&(te=be.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(C,A){let $;return C?A===null||A===qn||A===fr?$=i.DEPTH24_STENCIL8:A===Sn?$=i.DEPTH32F_STENCIL8:A===jr&&($=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qn||A===fr?$=i.DEPTH_COMPONENT24:A===Sn?$=i.DEPTH_COMPONENT32F:A===jr&&($=i.DEPTH_COMPONENT16),$}function b(C,A){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==$t?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function N(C){const A=new WeakRef(C);n.get(C).__ref=A,_.add(A),M.register(C,A,A)}function L(C){const A=n.get(C).__ref;A!==void 0&&(_.delete(A),M.unregister(A))}function F(C){D(C.target)}function H(C){I(C.target)}function D(C){C.removeEventListener("dispose",F),L(C),V(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",H),L(C),ne(C)}function X(){for(const C of _){const A=C.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):D(A))}_.clear(),d.clear()}function V(C){const A=n.get(C);if(A.__webglInit===void 0)return;const $=C.source,de=p.get($);if(de){const oe=de[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(C),Object.keys(de).length===0&&p.delete($)}n.remove(C)}function k(C){const A=n.get(C);i.deleteTexture(A.__webglTexture);const $=C.source,de=p.get($);delete de[A.__cacheKey],o.memory.textures--}function ne(C){const A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=C.depthTexture;if($&&$.renderTarget===C&&D($),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(A.__webglFramebuffer[oe]))for(let _e=0;_e<A.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(A.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(A.__webglFramebuffer[oe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[oe])}else{if(Array.isArray(A.__webglFramebuffer))for(let oe=0;oe<A.__webglFramebuffer.length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[oe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let oe=0;oe<A.__webglColorRenderbuffer.length;oe++)A.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[oe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const de=C.textures;for(let oe=0,_e=de.length;oe<_e;oe++){const be=n.get(de[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(de[oe])}n.remove(C)}let Y=0;function Q(){Y=0}function K(){return Y}function ae(C){Y=C}function ce(){const C=Y;return C>=r.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,C}function q(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function se(C,A){const $=n.get(C);if(C.isVideoTexture&&gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){const de=C.image;if(de===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{dt($,C,A);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function le(C,A){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){dt($,C,A);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function ge(C,A){const $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){dt($,C,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function he(C,A){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Ct($,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const Pe={[Ri]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Qs]:i.MIRRORED_REPEAT},Ve={[Gt]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Xs]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Me={[yd]:i.NEVER,[nu]:i.ALWAYS,[bd]:i.LESS,[eu]:i.LEQUAL,[Ad]:i.EQUAL,[tu]:i.GEQUAL,[Td]:i.GREATER,[wd]:i.NOTEQUAL};function Ye(C,A){if(A.type===Sn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$t||A.magFilter===Xs||A.magFilter===Vr||A.magFilter===Pn||A.minFilter===$t||A.minFilter===Xs||A.minFilter===Vr||A.minFilter===Pn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Pe[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Pe[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Pe[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ve[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ve[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Me[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gt||A.minFilter!==Vr&&A.minFilter!==Pn||A.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qe(C,A){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",F),N(A));const de=A.source;let oe=p.get(de);oe===void 0&&(oe={},p.set(de,oe));const _e=q(A);if(_e!==C.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),oe[_e].usedTimes++;const be=oe[C.__cacheKey];be!==void 0&&(oe[C.__cacheKey].usedTimes--,be.usedTimes===0&&k(A)),C.__cacheKey=_e,C.__webglTexture=oe[_e].texture}return $}function Xe(C,A,$){return Math.floor(Math.floor(C/$)/A)}function mt(C,A,$,de){const _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,de,A.data);else{_e.sort((O,re)=>O.start-re.start);let be=0;for(let O=1;O<_e.length;O++){const re=_e[be],ee=_e[O],Se=re.start+re.count,me=Xe(ee.start,A.width,4),xe=Xe(re.start,A.width,4);ee.start<=Se+1&&me===xe&&Xe(ee.start+ee.count-1,A.width,4)===me?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++be,_e[be]=ee)}_e.length=be+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let O=0,re=_e.length;O<re;O++){const ee=_e[O],Se=Math.floor(ee.start/4),me=Math.ceil(ee.count/4),xe=Se%A.width,He=Math.floor(Se/A.width),tt=me,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,xe,He,tt,pe,$,de,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function dt(C,A,$){let de=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(de=i.TEXTURE_3D);const oe=qe(C,A),_e=A.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+$);const be=n.get(_e);if(_e.version!==be.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const pe=ot.getPrimaries(ot.workingColorSpace),ze=A.colorSpace===bi?null:ot.getPrimaries(A.colorSpace),et=A.colorSpace===bi||pe===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=S(A.image,!1,r.maxTextureSize);ie=Ue(A,ie);const ve=s.convert(A.format,A.colorSpace),O=s.convert(A.type);let re=T(A.internalFormat,ve,O,A.normalized,A.colorSpace,A.isVideoTexture);Ye(de,A);let ee;const Se=A.mipmaps,me=A.isVideoTexture!==!0,xe=be.__version===void 0||oe===!0,He=_e.dataReady,tt=b(A,ie);if(A.isDepthTexture)re=x(A.format===Ai,A.type),xe&&(me?t.texStorage2D(i.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,O,null));else if(A.isDataTexture)if(Se.length>0){me&&xe&&t.texStorage2D(i.TEXTURE_2D,tt,re,Se[0].width,Se[0].height);for(let pe=0,ze=Se.length;pe<ze;pe++)ee=Se[pe],me?He&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ve,O,ee.data):t.texImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ve,O,ee.data);A.generateMipmaps=!1}else me?(xe&&t.texStorage2D(i.TEXTURE_2D,tt,re,ie.width,ie.height),He&&mt(A,ie,ve,O)):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,O,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,re,Se[0].width,Se[0].height,ie.depth);for(let pe=0,ze=Se.length;pe<ze;pe++)if(ee=Se[pe],A.format!==Ln)if(ve!==null)if(me){if(He)if(A.layerUpdates.size>0){const et=Cc(ee.width,ee.height,A.format,A.type);for(const we of A.layerUpdates){const xt=ee.data.subarray(we*et/ee.data.BYTES_PER_ELEMENT,(we+1)*et/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,we,ee.width,ee.height,1,ve,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,ve,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,re,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,ve,O,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,re,ee.width,ee.height,ie.depth,0,ve,O,ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{me&&xe&&t.texStorage2D(i.TEXTURE_2D,tt,re,Se[0].width,Se[0].height);for(let pe=0,ze=Se.length;pe<ze;pe++)ee=Se[pe],A.format!==Ln?ve!==null?me?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ve,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ee.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?He&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ve,O,ee.data):t.texImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ve,O,ee.data)}else if(A.isDataArrayTexture)if(me){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,re,ie.width,ie.height,ie.depth),He)if(A.layerUpdates.size>0){const pe=Cc(ie.width,ie.height,A.format,A.type);for(const ze of A.layerUpdates){const et=ie.data.subarray(ze*pe/ie.data.BYTES_PER_ELEMENT,(ze+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ie.width,ie.height,1,ve,O,et)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,O,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,ve,O,ie.data);else if(A.isData3DTexture)me?(xe&&t.texStorage3D(i.TEXTURE_3D,tt,re,ie.width,ie.height,ie.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,O,ie.data)):t.texImage3D(i.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,ve,O,ie.data);else if(A.isFramebufferTexture){if(xe)if(me)t.texStorage2D(i.TEXTURE_2D,tt,re,ie.width,ie.height);else{let pe=ie.width,ze=ie.height;for(let et=0;et<tt;et++)t.texImage2D(i.TEXTURE_2D,et,re,pe,ze,0,ve,O,null),pe>>=1,ze>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),d.add(A),pe.onpaint=ze=>{const et=ze.changedElements;for(const we of d)et.includes(we.image)&&(we.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const et=i.RGBA,we=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,we,xt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(me&&xe){const pe=Ge(Se[0]);t.texStorage2D(i.TEXTURE_2D,tt,re,pe.width,pe.height)}for(let pe=0,ze=Se.length;pe<ze;pe++)ee=Se[pe],me?He&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ve,O,ee):t.texImage2D(i.TEXTURE_2D,pe,re,ve,O,ee);A.generateMipmaps=!1}else if(me){if(xe){const pe=Ge(ie);t.texStorage2D(i.TEXTURE_2D,tt,re,pe.width,pe.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,O,ie)}else t.texImage2D(i.TEXTURE_2D,0,re,ve,O,ie);R(A)&&A.mipmapsAutoUpdate===!0&&v(de),be.__version=_e.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Ct(C,A,$){if(A.image.length!==6)return;const de=qe(C,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const _e=n.get(oe);if(oe.version!==_e.__version||de===!0){t.activeTexture(i.TEXTURE0+$);const be=ot.getPrimaries(ot.workingColorSpace),te=A.colorSpace===bi?null:ot.getPrimaries(A.colorSpace),ie=A.colorSpace===bi||be===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ve=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,re=[];for(let we=0;we<6;we++)!ve&&!O?re[we]=S(A.image[we],!0,r.maxCubemapSize):re[we]=O?A.image[we].image:A.image[we],re[we]=Ue(A,re[we]);const ee=re[0],Se=s.convert(A.format,A.colorSpace),me=s.convert(A.type);let xe=T(A.internalFormat,Se,me,A.normalized,A.colorSpace);const He=A.isVideoTexture!==!0,tt=_e.__version===void 0||de===!0,pe=oe.dataReady;let ze=b(A,ee);Ye(i.TEXTURE_CUBE_MAP,A);let et;if(A.isDepthTexture){if(xe=x(A.format===Ai,A.type),tt)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,ee.width,ee.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,ee.width,ee.height,0,Se,me,null)}else if(ve){He&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,ee.width,ee.height);for(let we=0;we<6;we++){et=re[we].mipmaps;for(let xt=0;xt<et.length;xt++){const qt=et[xt];A.format!==Ln?Se!==null?He?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,0,0,qt.width,qt.height,Se,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,xe,qt.width,qt.height,0,qt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,0,0,qt.width,qt.height,Se,me,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt,xe,qt.width,qt.height,0,Se,me,qt.data)}}}else{if(et=A.mipmaps,He&&tt){et.length>0&&ze++;const we=Ge(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,we.width,we.height)}for(let we=0;we<6;we++)if(O){He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re[we].width,re[we].height,Se,me,re[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,re[we].width,re[we].height,0,Se,me,re[we].data);for(let xt=0;xt<et.length;xt++){const fi=et[xt].image[we].image;He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,0,0,fi.width,fi.height,Se,me,fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,xe,fi.width,fi.height,0,Se,me,fi.data)}}else{He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Se,me,re[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,Se,me,re[we]);for(let xt=0;xt<et.length;xt++){const qt=et[xt];He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,0,0,Se,me,qt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,xt+1,xe,Se,me,qt.image[we])}}}R(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_e.__version=oe.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Te(C,A,$,de,oe,_e){const be=s.convert($.format,$.colorSpace),te=s.convert($.type),ie=T($.internalFormat,be,te,$.normalized,$.colorSpace),ve=n.get(A),O=n.get($);if(O.__renderTarget=A,!ve.__hasExternalTextures){const re=Math.max(1,A.width>>_e),ee=Math.max(1,A.height>>_e);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,ie,re,ee,A.depth,0,be,te,null):t.texImage2D(oe,_e,ie,re,ee,0,be,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,O.__webglTexture,0,Oe(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,O.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(C,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){const de=A.depthTexture,oe=de&&de.isDepthTexture?de.type:null,_e=x(A.stencilBuffer,oe),be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(A),_e,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(A),_e,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_e,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{const de=A.textures;for(let oe=0;oe<de.length;oe++){const _e=de[oe],be=s.convert(_e.format,_e.colorSpace),te=s.convert(_e.type),ie=T(_e.internalFormat,be,te,_e.normalized,_e.colorSpace);fe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(A),ie,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,A,$){const de=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(A.depthTexture);oe.__renderTarget=A;const _e=de?A.depthTexture.image[0]:A.depthTexture.image;(!oe.__webglTexture||_e.width!==A.width||_e.height!==A.height)&&(_e.width=A.width,_e.height=A.height,A.depthTexture.needsUpdate=!0),de?he(A.depthTexture,0):se(A.depthTexture,0);const be=oe.__webglTexture,te=Oe(A),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ve=A.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pi)fe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,be,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,be,0);else if(A.depthTexture.format===Ai)fe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,be,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(C){const A=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const de=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),de){const oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=de}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let de=0;de<6;de++)ut(A.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?ut(A.__webglFramebuffer[0],C,0):ut(A.__webglFramebuffer,C,0);else if($){A.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[de]),A.__webglDepthbuffer[de]===void 0)A.__webglDepthbuffer[de]=i.createRenderbuffer(),st(A.__webglDepthbuffer[de],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),st(A.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(C,A,$){const de=n.get(C);A!==void 0&&Te(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&It(C)}function Ht(C){const A=C.texture,$=n.get(C),de=n.get(A);C.addEventListener("dispose",H),N(C);const oe=C.textures,_e=C.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=A.version,o.memory.textures++),_e){$.__webglFramebuffer=[];for(let te=0;te<6;te++)if(A.mipmaps.length>0){$.__webglFramebuffer[te]=[];for(let ie=0;ie<A.mipmaps.length;ie++)$.__webglFramebuffer[te][ie]=i.createFramebuffer()}else $.__webglFramebuffer[te]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let te=0;te<A.mipmaps.length;te++)$.__webglFramebuffer[te]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(be)for(let te=0,ie=oe.length;te<ie;te++){const ve=n.get(oe[te]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&fe(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){const ie=oe[te];$.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[te]);const ve=s.convert(ie.format,ie.colorSpace),O=s.convert(ie.type),re=T(ie.internalFormat,ve,O,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),ee=Oe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,$.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),st($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,A);for(let te=0;te<6;te++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)Te($.__webglFramebuffer[te][ie],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Te($.__webglFramebuffer[te],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);R(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(be){for(let te=0,ie=oe.length;te<ie;te++){const ve=oe[te],O=n.get(ve);let re=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,O.__webglTexture),Ye(re,ve),Te($.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+te,re,0),R(ve)&&v(re)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),Ye(te,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)Te($.__webglFramebuffer[ie],C,A,i.COLOR_ATTACHMENT0,te,ie);else Te($.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,te,0);R(A)?v(te):A.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&It(C)}function z(C){const A=C.textures;for(let $=0,de=A.length;$<de;$++){const oe=A[$];if(R(oe)&&oe.mipmapsAutoUpdate===!0){const _e=y(C),be=n.get(oe).__webglTexture;t.bindTexture(_e,be),v(_e),t.unbindTexture()}}}const Yt=[];function yt(C){if(C.samples>0){if(fe(C)===!1){const A=C.textures,$=C.width,de=C.height;let oe=i.COLOR_BUFFER_BIT;const _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),te=A.length>1;if(te)for(let ve=0;ve<A.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<A.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);const O=n.get(A[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,$,de,0,0,$,de,oe,i.NEAREST),h===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Yt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ve=0;ve<A.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);const O=n.get(A[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&h){const A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Oe(C){return Math.min(r.maxSamples,C.samples)}function fe(C){const A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(C){const A=o.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Ue(C,A){const $=C.colorSpace,de=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==xn&&$!==bi&&(ot.getTransfer($)===Mt?(de!==Ln||oe!==mn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",$)),A}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=Q,this.getTextureUnits=K,this.setTextureUnits=ae,this.setTexture2D=se,this.setTexture2DArray=le,this.setTexture3D=ge,this.setTextureCube=he,this.rebindTextures=Et,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=fe,this.dispose=X}function Q_(i,e){function t(n,r=bi){let s;const o=ot.getTransfer(r);if(n===mn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Ln)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Ys||n===qs||n===Ks||n===Zs)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===xa||n===Ma||n===js||n===va)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ma||n===ga)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_a)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return s.COMPRESSED_R11_EAC;if(n===Ma)return s.COMPRESSED_SIGNED_R11_EAC;if(n===js)return s.COMPRESSED_RG11_EAC;if(n===va)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sa||n===ya||n===ba||n===Aa||n===Ta||n===wa||n===Ea||n===Ra||n===Pa||n===La||n===Ca||n===Ia||n===Da||n===Na)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sa)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Ua||n===Oa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fa)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Ba||n===eo||n===ka)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ha)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`;class tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new _u(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wi({vertexShader:j_,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nx extends Xi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,l="local-floor",h=1,c=null,u=null,d=null,f=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",g=new tx,m={},S=t.getContextAttributes();let R=null,v=null;const y=[],T=[],x=new rt;let b=null,N=null;const L=new cn;L.viewport=new bt;const F=new cn;F.viewport=new bt;const H=[L,F],D=new sp;let I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=y[q];return se===void 0&&(se=new Eo,y[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=y[q];return se===void 0&&(se=new Eo,y[q]=se),se.getGripSpace()},this.getHand=function(q){let se=y[q];return se===void 0&&(se=new Eo,y[q]=se),se.getHandSpace()};function V(q){const se=T.indexOf(q.inputSource);if(se===-1)return;const le=y[se];le!==void 0&&(le.update(q.inputSource,q.frame,c||o),le.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",ne);for(let q=0;q<y.length;q++){const se=T[q];se!==null&&(T[q]=null,y[q].disconnect(se))}I=null,X=null,g.reset();for(const q in m)delete m[q];if(e.setRenderTarget(R),p=null,f=null,d=null,r=null,v=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),N!==null){const q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ge=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=S.stencil?Ai:Pi,ge=S.stencil?fr:qn);const Pe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Yn(f.textureWidth,f.textureHeight,{format:Ln,type:mn,depthTexture:new mr(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Yn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await r.requestReferenceSpace(l),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(q){for(let se=0;se<q.removed.length;se++){const le=q.removed[se],ge=T.indexOf(le);ge>=0&&(T[ge]=null,y[ge].disconnect(le))}for(let se=0;se<q.added.length;se++){const le=q.added[se];let ge=T.indexOf(le);if(ge===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=T.length){T.push(le),ge=Pe;break}else if(T[Pe]===null){T[Pe]=le,ge=Pe;break}if(ge===-1)break}const he=y[ge];he&&he.connect(le)}}function Y(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let se=q.near,le=q.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(le=g.depthFar)),D.near=F.near=L.near=se,D.far=F.far=L.far=le,(I!==D.near||X!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,X=D.far),D.layers.mask=q.layers.mask|6,L.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;const ge=q.parent,he=D.cameras;Y(D,ge);for(let Pe=0;Pe<he.length;Pe++)Y(he[Pe],ge);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,D,ge)};function Q(q,se,le){le===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=pr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return h},this.setFoveation=function(q){h=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return m[q]};let K=null;function ae(q,se){if(u=se.getViewerPose(c||o),_=se,u!==null){const le=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ge=!1;le.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let Me=0;Me<le.length;Me++){const Ye=le[Me];let qe=null;if(p!==null)qe=p.getViewport(Ye);else{const mt=d.getViewSubImage(f,Ye);qe=mt.viewport,Me===0&&(e.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(v))}let Xe=H[Me];Xe===void 0&&(Xe=new cn,Xe.layers.enable(Me),Xe.viewport=new bt,H[Me]=Xe),Xe.matrix.fromArray(Ye.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ye.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(qe.x,qe.y,qe.width,qe.height),Me===0&&(D.matrix.copy(Xe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(Xe)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const Me=d.getDepthInformation(le[0]);Me&&Me.isValid&&Me.texture&&g.init(Me,r.renderState)}if(he&&he.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<le.length;Me++){const Ye=le[Me].camera;if(Ye){let qe=m[Ye];qe||(qe=new _u,m[Ye]=qe);const Xe=d.getCameraImage(Ye);qe.sourceTexture=Xe}}}}for(let le=0;le<y.length;le++){const ge=T[le],he=y[le];ge!==null&&he!==void 0&&he.update(ge,se,c||o)}K&&K(q,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),_=null}const ce=new bu;ce.setAnimationLoop(ae),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const ix=new Qe,Du=new Ze;Du.set(-1,0,0,0,1,0,0,0,1);function rx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,S,R,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),M(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?h(g,m,S,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),R=S.envMap,v=S.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Du),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,S,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function sx(i,e,t,n){let r={},s={};function o(S,R){const v=R.program;n.uniformBlockBinding(S,v,r[S.id])}function l(S,R){let v=r[S.id];v===void 0&&(_(S),v=h(S),r[S.id]=v,S.addEventListener("dispose",g));const y=R.program;n.updateUBOMapping(S,y);const T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function h(S){const R=i.createBuffer(),v=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,y),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){const R=r[S.id],v=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let T=0,x=v.length;T<x;T++){const b=v[T];if(Array.isArray(b))for(let N=0,L=b.length;N<L;N++)u(b[N],T,N,y);else u(b,T,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,R,v,y){if(f(S,R,v,y)===!0){const T=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){const L=x[N],F=M(L,!0);d(L,S.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function d(S,R,v){typeof S=="number"||typeof S=="boolean"?R[v]=S:S.isMatrix3?(R[v]=S.elements[0],R[v+1]=S.elements[1],R[v+2]=S.elements[2],R[v+3]=0,R[v+4]=S.elements[3],R[v+5]=S.elements[4],R[v+6]=S.elements[5],R[v+7]=0,R[v+8]=S.elements[6],R[v+9]=S.elements[7],R[v+10]=S.elements[8],R[v+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-v),v):S.toArray(R,v)}function f(S,R,v,y){const T=S.value,x=R+"_"+v;if(Array.isArray(T)){y[x]===void 0&&(y[x]=[]);const b=y[x];let N=!1;for(let L=0;L<T.length;L++)p(T[L],b,L)===!0&&(N=!0);return N}return p(T,y,x)}function p(S,R,v){if(R[v]===void 0)return typeof S=="number"||typeof S=="boolean"?R[v]=S:ArrayBuffer.isView(S)?R[v]=S.slice():R[v]=S.clone(),!0;{const y=R[v];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return R[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(y.equals(S)===!1)return y.copy(S),!0}}return!1}function _(S){const R=S.uniforms;let v=0;const y=16;for(let x=0,b=R.length;x<b;x++){const N=Array.isArray(R[x])?R[x]:[R[x]];for(let L=0,F=N.length;L<F;L++){const H=N[L],D=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(R[x])||Array.isArray(H.value);let X=v;for(let k=0,ne=D.length;k<ne;k++){const Y=D[k],Q=M(Y,I),K=v%y,ae=K%Q.boundary,ce=K+ae;v+=ae,ce!==0&&y-ce<Q.storage&&(v+=y-ce),k===0&&(X=v),v+=Q.storage}const V=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new V((v-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}const T=v%y;return T>0&&(v+=y-T),S.__size=v,S.__cache={},this}function M(S,R){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){const R=S.target;R.removeEventListener("dispose",g),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function m(){for(const S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:l,dispose:m}}const ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function ax(){return Hn===null&&(Hn=new cl(ox,16,16,Gi,Kn),Hn.name="DFG_LUT",Hn.minFilter=$t,Hn.magFilter=$t,Hn.wrapS=Xn,Hn.wrapT=Xn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class lx{constructor(e={}){const{canvas:t=Pd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=mn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const M=p,g=new Set([il,nl,tl]),m=new Set([mn,qn,jr,fr,Qa,ja]),S=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let y=null,T=null;const x=[],b=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let F=!1,H=null,D=null,I=null,X=null;this._outputColorSpace=zt;let V=0,k=0,ne=null,Y=-1,Q=null;const K=new bt,ae=new bt;let ce=null;const q=new ue(0);let se=0,le=t.width,ge=t.height,he=1,Pe=null,Ve=null;const Me=new bt(0,0,le,ge),Ye=new bt(0,0,le,ge);let qe=!1;const Xe=new rs,mt=new ul;let dt=!1,Ct=!1;const Te=new Qe,st=new U,ut=new bt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Ht(){return ne===null?he:1}let z=n;function Yt(w,B){return t.getContext(w,B)}let yt,Oe,fe,gt,Ue,Ge,C,A,$,de,oe,_e,be,te,ie,ve,O,re,ee,Se,me,xe,He;try{const w={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$a}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){const B="webgl2";if(z=Yt(B,w),z===null)throw Yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(w){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ke("WebGLRenderer: "+w.message),w}function tt(){yt=new ug(z),yt.init(),me=new Q_(z,yt),Oe=new eg(z,yt,e,me),fe=new $_(z,yt),Oe.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),D=z.createFramebuffer(),I=z.createFramebuffer(),X=z.createFramebuffer(),gt=new pg(z),Ue=new U_,Ge=new J_(z,yt,fe,Ue,Oe,me,gt),C=new hg(L),A=new gp(z),xe=new Qm(z,A),$=new dg(z,A,gt,xe),de=new gg(z,$,A,xe,gt),re=new mg(z,Oe,Ge),ie=new tg(Ue),oe=new F_(L,C,yt,Oe,xe,ie),_e=new rx(L,Ue),be=new H_,te=new W_(yt),O=new Jm(L,C,fe,de,_,h),ve=new Z_(L,de,Oe),He=new sx(z,gt,Oe,fe),ee=new jm(z,yt,gt),Se=new fg(z,yt,gt),gt.programs=oe.programs,L.capabilities=Oe,L.extensions=yt,L.properties=Ue,L.renderLists=be,L.shadowMap=ve,L.state=fe,L.info=gt}M!==mn&&(N=new xg(M,t.width,t.height,l,r,s));const pe=new nx(L,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(le,ge,!1))},this.getSize=function(w){return w.set(le,ge)},this.setSize=function(w,B,j=!0){if(pe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,ge=B,t.width=Math.floor(w*he),t.height=Math.floor(B*he),j===!0&&(t.style.width=w+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(le*he,ge*he).floor()},this.setDrawingBufferSize=function(w,B,j){le=w,ge=B,he=j,t.width=Math.floor(w*j),t.height=Math.floor(B*j),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(M===mn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,B,j,Z){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,B,j,Z),fe.viewport(K.copy(Me).multiplyScalar(Ht()).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,B,j,Z){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,B,j,Z),fe.scissor(ae.copy(Ye).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(w){fe.setScissorTest(qe=w)},this.setOpaqueSort=function(w){Pe=w},this.setTransparentSort=function(w){Ve=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,j=!0){let Z=0;if(w){let J=!1;if(ne!==null){const Ae=ne.texture.format;J=g.has(Ae)}if(J){const Ae=ne.texture.type,Ce=m.has(Ae),ye=O.getClearColor(),Re=O.getClearAlpha(),Ne=ye.r,$e=ye.g,lt=ye.b;Ce?(S[0]=Ne,S[1]=$e,S[2]=lt,S[3]=Re,z.clearBufferuiv(z.COLOR,0,S)):(R[0]=Ne,R[1]=$e,R[2]=lt,R[3]=Re,z.clearBufferiv(z.COLOR,0,R))}else Z|=z.COLOR_BUFFER_BIT}B&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",we,!1),O.dispose(),be.dispose(),te.dispose(),Ge.dispose(),Ue.dispose(),C.dispose(),de.dispose(),$.dispose(),xe.dispose(),He.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Al),pe.removeEventListener("sessionend",Tl),Ci.stop()};function ze(w){w.preventDefault(),no("WebGLRenderer: Context Lost."),F=!0}function et(){no("WebGLRenderer: Context Restored."),F=!1;const w=gt.autoReset,B=ve.enabled,j=ve.autoUpdate,Z=ve.needsUpdate,J=ve.type;tt(),gt.autoReset=w,ve.enabled=B,ve.autoUpdate=j,ve.needsUpdate=Z,ve.type=J}function we(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){const B=w.target;B.removeEventListener("dispose",xt),qt(B)}function qt(w){fi(w),Ue.remove(w)}function fi(w){const B=Ue.get(w).programs;B!==void 0&&(B.forEach(function(j){oe.releaseProgram(j)}),w.isShaderMaterial&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,j,Z,J,Ae){B===null&&(B=It);const Ce=J.isMesh&&J.matrixWorld.determinantAffine()<0,ye=Vu(w,B,j,Z,J);fe.setMaterial(Z,Ce);let Re=j.index,Ne=1;if(Z.wireframe===!0){if(Re=$.getWireframeAttribute(j),Re===void 0)return;Ne=2}const $e=j.drawRange,lt=j.attributes.position;let Ie=$e.start*Ne,ct=($e.start+$e.count)*Ne;Ae!==null&&(Ie=Math.max(Ie,Ae.start*Ne),ct=Math.min(ct,(Ae.start+Ae.count)*Ne)),Re!==null?(Ie=Math.max(Ie,0),ct=Math.min(ct,Re.count)):lt!=null&&(Ie=Math.max(Ie,0),ct=Math.min(ct,lt.count));const Bt=ct-Ie;if(Bt<0||Bt===1/0)return;xe.setup(J,Z,ye,j,Re);let Tt,At=ee;if(Re!==null&&(Tt=A.get(Re),At=Se,At.setIndex(Tt)),J.isMesh)Z.wireframe===!0?(fe.setLineWidth(Z.wireframeLinewidth*Ht()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(J.isLine){let jt=Z.linewidth;jt===void 0&&(jt=1),fe.setLineWidth(jt*Ht()),J.isLineSegments?At.setMode(z.LINES):J.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else J.isPoints?At.setMode(z.POINTS):J.isSprite&&At.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))At.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const jt=J._multiDrawStarts,De=J._multiDrawCounts,sn=J._multiDrawCount,_t=Re?A.get(Re).bytesPerElement:1,Ii=Ue.get(Z).currentProgram.getUniforms();for(let en=0;en<sn;en++)Ii.setValue(z,"_gl_DrawID",en),At.render(jt[en]/_t,De[en])}else if(J.isInstancedMesh)At.renderInstances(Ie,Bt,J.count);else if(j.isInstancedBufferGeometry){const jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,jt);At.renderInstances(Ie,Bt,De)}else At.render(Ie,Bt)};function bl(w,B,j,Z){H!==null&&w.isNodeMaterial&&H.setObject(Z,w),dt===!0&&ie.setState(w,j,!1),w.transparent===!0&&w.side===Wn&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Rr(w,B,Z),w.side=Ei,w.needsUpdate=!0,Rr(w,B,Z),w.side=Wn):Rr(w,B,Z)}this.compile=function(w,B,j=null){j===null&&(j=w),H!==null&&H.renderStart(w,B,j),T=te.get(j),T.init(B),b.push(T),j.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),w!==j&&w.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Ct=this.localClippingEnabled,dt=ie.init(this.clippingPlanes,Ct),dt===!0&&ie.setGlobalState(this.clippingPlanes,B),H!==null&&ve.render(T.state.shadowsArray,j,B);const Z=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Ce=0;Ce<Ae.length;Ce++){const ye=Ae[Ce];bl(ye,j,B,J),Z.add(ye)}else bl(Ae,j,B,J),Z.add(Ae)}),T=b.pop(),H!==null&&H.renderEnd(),Z},this.compileAsync=function(w,B,j=null){const Z=this.compile(w,B,j);return new Promise(J=>{function Ae(){if(Z.forEach(function(Ce){const Re=Ue.get(Ce).currentProgram;(Re===void 0||Re.isReady())&&Z.delete(Ce)}),Z.size===0){J(w);return}setTimeout(Ae,10)}yt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let go=null;function zu(w){go&&go(w)}function Al(){Ci.stop()}function Tl(){Ci.start()}const Ci=new bu;Ci.setAnimationLoop(zu),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(w){go=w,pe.setAnimationLoop(w),w===null?Ci.stop():Ci.start()},pe.addEventListener("sessionstart",Al),pe.addEventListener("sessionend",Tl),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(w,B);const j=pe.enabled===!0&&pe.isPresenting===!0,Z=N!==null&&(ne===null||j)&&N.begin(L,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,B,ne),T=te.get(w,b.length),T.init(B),T.state.textureUnits=Ge.getTextureUnits(),b.push(T),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?mt.setFromArrayCamera(B):Xe.setFromProjectionMatrix(Te,Cn,B.reversedDepth),Ct=this.localClippingEnabled,dt=ie.init(this.clippingPlanes,Ct),y=be.get(w,x.length),y.init(),x.push(y),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Ce=L.xr.getDepthSensingMesh();Ce!==null&&_o(Ce,B,-1/0,L.sortObjects)}_o(w,B,0,L.sortObjects),y.finish(),H!==null&&H.updateLights(T.state.lightsArray),L.sortObjects===!0&&y.sort(Pe,Ve),Et=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Et&&O.addToRenderList(y,w),this.info.autoReset===!0&&this.info.reset(),dt===!0&&ie.beginShadows();const J=T.state.shadowsArray;if(ve.render(J,w,B),dt===!0&&ie.endShadows(),(Z&&N.hasRenderPass())===!1){const Ce=y.opaque,ye=y.transmissive;if(T.setupLights(),B.isArrayCamera){const Re=B.cameras;if(ye.length>0)for(let Ne=0,$e=Re.length;Ne<$e;Ne++){const lt=Re[Ne];El(Ce,ye,w,lt)}Et&&O.render(w);for(let Ne=0,$e=Re.length;Ne<$e;Ne++){const lt=Re[Ne];wl(y,w,lt,lt.viewport)}}else ye.length>0&&El(Ce,ye,w,B),Et&&O.render(w),wl(y,w,B)}ne!==null&&k===0&&(Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne)),Z&&N.end(L),w.isScene===!0&&w.onAfterRender(L,w,B),xe.resetDefaultState(),Y=-1,Q=null,b.pop(),b.length>0?(T=b[b.length-1],Ge.setTextureUnits(T.state.textureUnits),dt===!0&&ie.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,H!==null&&H.renderEnd()};function _o(w,B,j,Z){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Ce=B.isArrayCamera?mt:Xe;if(!w.frustumCulled||w.intersectsFrustum(Ce)){Z&&ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);const ye=de.update(w),Re=w.material;Re.visible&&y.push(w,ye,Re,j,ut.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){const Ce=B.isArrayCamera?mt:Xe;if(!w.frustumCulled||w.intersectsFrustum(Ce)){const ye=de.update(w),Re=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ut.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ut.copy(ye.boundingSphere.center)),ut.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Re)){const Ne=ye.groups;for(let $e=0,lt=Ne.length;$e<lt;$e++){const Ie=Ne[$e],ct=Re[Ie.materialIndex];ct&&ct.visible&&y.push(w,ye,ct,j,ut.z,Ie,B)}}else Re.visible&&y.push(w,ye,Re,j,ut.z,null,B)}}}const Ae=w.children;for(let Ce=0,ye=Ae.length;Ce<ye;Ce++)_o(Ae[Ce],B,j,Z)}function wl(w,B,j,Z){const{opaque:J,transmissive:Ae,transparent:Ce}=w;T.setupLightsView(j),dt===!0&&ie.setGlobalState(L.clippingPlanes,j),Z&&fe.viewport(K.copy(Z)),J.length>0&&cs(J,B,j),Ae.length>0&&cs(Ae,B,j),Ce.length>0&&cs(Ce,B,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function El(w,B,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){const Ie=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new Yn(1,1,{generateMipmaps:!0,type:Ie?Kn:mn,minFilter:Pn,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Ae=T.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||K;Ae.setSize(Ce.z*L.transmissionResolutionScale,Ce.w*L.transmissionResolutionScale);const ye=L.getRenderTarget(),Re=L.getActiveCubeFace(),Ne=L.getActiveMipmapLevel();L.setRenderTarget(Ae),L.getClearColor(q),se=L.getClearAlpha(),se<1&&L.setClearColor(16777215,.5),L.clear(),Et&&O.render(j);const $e=L.toneMapping;L.toneMapping=li;const lt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),dt===!0&&ie.setGlobalState(L.clippingPlanes,Z),cs(w,j,Z),Ge.updateMultisampleRenderTarget(Ae),Ge.updateRenderTargetMipmap(Ae),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ct=0,Bt=B.length;ct<Bt;ct++){const Tt=B[ct],{object:At,geometry:jt,material:De,group:sn}=Tt;if(De.side===Wn&&At.layers.test(Z.layers)){const _t=De.side;De.side=ln,De.needsUpdate=!0,Rl(At,j,Z,jt,De,sn),De.side=_t,De.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ge.updateMultisampleRenderTarget(Ae),Ge.updateRenderTargetMipmap(Ae))}L.setRenderTarget(ye,Re,Ne),L.setClearColor(q,se),lt!==void 0&&(Z.viewport=lt),L.toneMapping=$e}function cs(w,B,j){const Z=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Ae=w.length;J<Ae;J++){const Ce=w[J],{object:ye,geometry:Re,group:Ne}=Ce;let $e=Ce.material;$e.allowOverride===!0&&Z!==null&&($e=Z),ye.layers.test(j.layers)&&Rl(ye,B,j,Re,$e,Ne)}}function Rl(w,B,j,Z,J,Ae){H!==null&&J.isNodeMaterial&&H.setObject(w,J),w.onBeforeRender(L,B,j,Z,J,Ae),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(L,B,j,Z,w,Ae),J.transparent===!0&&J.side===Wn&&J.forceSinglePass===!1?(J.side=ln,J.needsUpdate=!0,L.renderBufferDirect(j,B,Z,J,w,Ae),J.side=Ei,J.needsUpdate=!0,L.renderBufferDirect(j,B,Z,J,w,Ae),J.side=Wn):L.renderBufferDirect(j,B,Z,J,w,Ae),w.onAfterRender(L,B,j,Z,J,Ae)}function Pl(w){let B=0;for(const j of w)j.texture!==null&&B++;return B}function Rr(w,B,j){B.isScene!==!0&&(B=It);const Z=Ue.get(w),J=T.state.lights,Ae=T.state.shadowsArray,Ce=J.state.version,ye=oe.getParameters(w,J.state,Ae,B,j,T.state.lightProbeGridArray),Re=oe.getProgramCacheKey(ye);let Ne=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;const $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=C.get(w.envMap||Z.environment,$e),Z.envMapRotation=Z.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",xt),Ne=new Map,Z.programs=Ne,Z.programVariants=new Map);let lt=Ne.get(Re);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===Ce)return Cl(w,ye),lt}else ye.uniforms=oe.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,j,ye),w.onBeforeCompile(ye,L),lt=oe.acquireProgram(ye,Re),Ne.set(Re,lt),Z.uniforms=ye.uniforms;const Ie=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),Cl(w,ye),Z.needsLights=Xu(w),Z.lightsStateVersion=Ce,Z.needsLights&&(Ie.ambientLightColor.value=J.state.ambient,Ie.lightProbe.value=J.state.probe,Ie.sunLights.value=J.state.sun,Ie.sunLightShadows.value=J.state.sunShadow,Ie.directionalLights.value=J.state.directional,Ie.directionalLightShadows.value=J.state.directionalShadow,Ie.spotLights.value=J.state.spot,Ie.spotLightShadows.value=J.state.spotShadow,Ie.rectAreaLights.value=J.state.rectArea,Ie.ltc_1.value=J.state.rectAreaLTC1,Ie.ltc_2.value=J.state.rectAreaLTC2,Ie.pointLights.value=J.state.point,Ie.pointLightShadows.value=J.state.pointShadow,Ie.hemisphereLights.value=J.state.hemi,Ie.sunShadowMatrix.value=J.state.sunShadowMatrix,Ie.sunShadowCascade.value=J.state.sunShadowCascade,Ie.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ie.spotLightMatrix.value=J.state.spotLightMatrix,Ie.spotLightMap.value=J.state.spotLightMap,Ie.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Pl(T.state.lightProbeGridArray),Z.currentProgram=lt,Z.uniformsList=null,lt}function Gu(w,B,j,Z,J){const Ae=Ue.get(w),Ce=Ae.currentProgram.id+","+Z+","+J;let ye=Ae.programVariants.get(Ce);return ye===void 0?(ye=Rr(w,B,j),Ae.programVariants.set(Ce,ye)):(Ae.currentProgram=ye,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=J),ye}function Ll(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Js.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Cl(w,B){const j=Ue.get(w);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Vu(w,B,j,Z,J){B.isScene!==!0&&(B=It),Ge.resetTextureUnits();const Ae=B.fog,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,ye=ne===null?L.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ot.workingColorSpace,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ne=C.get(Z.envMap||Ce,Re),$e=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ie=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,Bt=!!j.morphAttributes.color;let Tt=li;Z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Tt=L.toneMapping);const At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,jt=At!==void 0?At.length:0,De=Ue.get(Z),sn=T.state.lights;if(dt===!0&&(Ct===!0||w!==Q)){const Dt=w===Q&&Z.id===Y;ie.setState(Z,w,Dt)}let _t=!1,Ii=!1;Z.version===De.__version?De.needsLights&&De.lightsStateVersion!==sn.state.version||J.isBatchedMesh&&De.batching===!1||!J.isBatchedMesh&&De.batching===!0||J.isBatchedMesh&&De.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&De.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&De.instancing===!1||!J.isInstancedMesh&&De.instancing===!0||J.isSkinnedMesh&&De.skinning===!1||!J.isSkinnedMesh&&De.skinning===!0||J.isInstancedMesh&&De.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&De.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&De.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&De.instancingMorph===!1&&J.morphTexture!==null||De.envMap!==Ne||Z.fog===!0&&De.fog!==Ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ie.numPlanes||De.numIntersection!==ie.numIntersection)||De.vertexAlphas!==$e||De.vertexTangents!==lt||De.morphTargets!==Ie||De.morphNormals!==ct||De.morphColors!==Bt||De.morphTargetsCount!==jt||De.numLightProbeGrids!==Pl(T.state.lightProbeGridArray)?_t=!0:(De.outputColorSpace!==ye||De.toneMapping!==Tt)&&(Ii=!0):(_t=!0,De.__version=Z.version);let en=De.currentProgram;(_t===!0||Ii===!0)&&(en=Ii===!0?Gu(Z,B,J,ye,Tt):Rr(Z,B,J),H&&Z.isNodeMaterial&&H.onUpdateProgram(Z,en,De));let hs=!1,pi=!1,Di=!1;const ft=en.getUniforms(),Jt=De.uniforms;if(fe.useProgram(en.program)&&(hs=!0,pi=!0,Di=!0),Z.id!==Y&&(Y=Z.id,pi=!0),hs||Q!==w){fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ft.setValue(z,"projectionMatrix",w.projectionMatrix),ft.setValue(z,"viewMatrix",w.matrixWorldInverse);const Kt=ft.map.cameraPosition;Kt!==void 0&&Kt.setValue(z,st.setFromMatrixPosition(w.matrixWorld)),Oe.logarithmicDepthBuffer&&ft.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ft.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,pi=!0,Di=!0)}if(De.needsLights&&(sn.state.sunShadowMap.length>0&&ft.setValue(z,"sunShadowMap",sn.state.sunShadowMap,Ge),sn.state.directionalShadowMap.length>0&&ft.setValue(z,"directionalShadowMap",sn.state.directionalShadowMap,Ge),sn.state.spotShadowMap.length>0&&ft.setValue(z,"spotShadowMap",sn.state.spotShadowMap,Ge),sn.state.pointShadowMap.length>0&&ft.setValue(z,"pointShadowMap",sn.state.pointShadowMap,Ge)),J.isSkinnedMesh){ft.setOptional(z,J,"bindMatrix"),ft.setOptional(z,J,"bindMatrixInverse");const Dt=J.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ft.setValue(z,"boneTexture",Dt.boneTexture,Ge))}J.isBatchedMesh&&(ft.setOptional(z,J,"batchingTexture"),ft.setValue(z,"batchingTexture",J._matricesTexture,Ge),ft.setOptional(z,J,"batchingIdTexture"),ft.setValue(z,"batchingIdTexture",J._indirectTexture,Ge),ft.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&ft.setValue(z,"batchingColorTexture",J._colorsTexture,Ge));const An=j.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&re.update(J,j,en),(pi||De.receiveShadow!==J.receiveShadow)&&(De.receiveShadow=J.receiveShadow,ft.setValue(z,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=ax()),pi){if(ft.setValue(z,"toneMappingExposure",L.toneMappingExposure),De.needsLights&&Wu(Jt,Di),Ae&&Z.fog===!0&&_e.refreshFogUniforms(Jt,Ae),_e.refreshMaterialUniforms(Jt,Z,he,ge,T.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){const Dt=v;let Kt=0;for(const Qn of T.state.lightProbeGridArray)Qn.texture!==null&&(Dt.textures[Kt]=Qn.texture,Dt.min[Kt]=Qn.boundingBox.min,Dt.max[Kt]=Qn.boundingBox.max,Dt.resolution[Kt]=Qn.resolution,Kt++);for(const Qn in Dt)Dt[Qn].length=Kt;Jt.probesSH.value=Dt.textures,Jt.probesMin.value=Dt.min,Jt.probesMax.value=Dt.max,Jt.probesResolution.value=Dt.resolution}Js.upload(z,Ll(De),Jt,Ge)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Js.upload(z,Ll(De),Jt,Ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ft.setValue(z,"center",J.center),ft.setValue(z,"modelViewMatrix",J.modelViewMatrix),ft.setValue(z,"normalMatrix",J.normalMatrix),ft.setValue(z,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Dt=Z.uniformsGroups;for(let Kt=0,Qn=Dt.length;Kt<Qn;Kt++){const Dl=Dt[Kt];He.update(Dl,en),He.bind(Dl,en)}}return en}function Wu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Xu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,B,j){const Z=Ue.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ue.get(w.texture).__webglTexture=B,Ue.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const j=Ue.get(w);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,j=0){ne=w,V=B,k=j;let Z=null,J=!1,Ae=!1;if(w){const ye=Ue.get(w);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(z.FRAMEBUFFER,ye.__webglFramebuffer),K.copy(w.viewport),ae.copy(w.scissor),ce=w.scissorTest,fe.viewport(K),fe.scissor(ae),fe.setScissorTest(ce),Y=-1;return}else if(ye.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(ye.__hasExternalTextures)Ge.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $e=w.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&Ue.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}const Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ae=!0);const Ne=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?Z=Ne[B][j]:Z=Ne[B],J=!0):w.samples>0&&Ge.useMultisampledRTT(w)===!1?Z=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?Z=Ne[j]:Z=Ne,K.copy(w.viewport),ae.copy(w.scissor),ce=w.scissorTest}else K.copy(Me).multiplyScalar(he).floor(),ae.copy(Ye).multiplyScalar(he).floor(),ce=qe;if(j!==0&&(Z=D),fe.bindFramebuffer(z.FRAMEBUFFER,Z)&&fe.drawBuffers(w,Z),fe.viewport(K),fe.scissor(ae),fe.setScissorTest(ce),J){const ye=Ue.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,j)}else if(Ae){const ye=B;for(let Re=0;Re<w.textures.length;Re++){const Ne=Ue.get(w.textures[Re]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Re,Ne.__webglTexture,j,ye)}}else if(w!==null&&j!==0){const ye=Ue.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,j)}Y=-1};function Il(w){const B=Ue.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Oe.textureFormatReadable(w.format),B.__typeReadable=Oe.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,j,Z,J,Ae,Ce,ye=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re){fe.bindFramebuffer(z.FRAMEBUFFER,Re);try{const Ne=w.textures[ye],$e=Ne.format,lt=Ne.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ye);const Ie=Il(Ne);if(Ie.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Z&&j>=0&&j<=w.height-J&&z.readPixels(B,j,Z,J,me.convert($e),me.convert(lt),Ae)}finally{const Ne=ne!==null?Ue.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,B,j,Z,J,Ae,Ce,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re)if(B>=0&&B<=w.width-Z&&j>=0&&j<=w.height-J){fe.bindFramebuffer(z.FRAMEBUFFER,Re);const Ne=w.textures[ye],$e=Ne.format,lt=Ne.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ye);const Ie=Il(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(B,j,Z,J,me.convert($e),me.convert(lt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Bt=ne!==null?Ue.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Bt);const Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ld(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ct),z.deleteSync(Tt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,j=0){const Z=Math.pow(2,-j),J=Math.floor(w.image.width*Z),Ae=Math.floor(w.image.height*Z),Ce=B!==null?B.x:0,ye=B!==null?B.y:0;Ge.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ce,ye,J,Ae),fe.unbindTexture()},this.copyTextureToTexture=function(w,B,j=null,Z=null,J=0,Ae=0){let Ce,ye,Re,Ne,$e,lt,Ie,ct,Bt;const Tt=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(j!==null)Ce=j.max.x-j.min.x,ye=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,$e=j.min.y,lt=j.isBox3?j.min.z:0;else{const ft=Math.pow(2,-J);Ce=Math.floor(Tt.width*ft),ye=Math.floor(Tt.height*ft),w.isDataArrayTexture?Re=Tt.depth:w.isData3DTexture?Re=Math.floor(Tt.depth*ft):Re=1,Ne=0,$e=0,lt=0}Z!==null?(Ie=Z.x,ct=Z.y,Bt=Z.z):(Ie=0,ct=0,Bt=0);const At=me.convert(B.format),jt=me.convert(B.type);let De;B.isData3DTexture?(Ge.setTexture3D(B,0),De=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ge.setTexture2DArray(B,0),De=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(B,0),De=z.TEXTURE_2D),fe.activeTexture(z.TEXTURE0),fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const sn=fe.getParameter(z.UNPACK_ROW_LENGTH),_t=fe.getParameter(z.UNPACK_IMAGE_HEIGHT),Ii=fe.getParameter(z.UNPACK_SKIP_PIXELS),en=fe.getParameter(z.UNPACK_SKIP_ROWS),hs=fe.getParameter(z.UNPACK_SKIP_IMAGES);fe.pixelStorei(z.UNPACK_ROW_LENGTH,Tt.width),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt.height),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ne),fe.pixelStorei(z.UNPACK_SKIP_ROWS,$e),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,lt);const pi=w.isDataArrayTexture||w.isData3DTexture,Di=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const ft=Ue.get(w),Jt=Ue.get(B),An=Ue.get(ft.__renderTarget),Dt=Ue.get(Jt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,An.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Kt=0;Kt<Re;Kt++)pi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,J,lt+Kt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,Ae,Bt+Kt)),z.blitFramebuffer(Ne,$e,Ne+Ce,$e+ye,Ie,ct,Ie+Ce,ct+ye,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||Ue.has(w)){const ft=Ue.get(w),Jt=Ue.get(B);fe.bindFramebuffer(z.READ_FRAMEBUFFER,I),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,X);for(let An=0;An<Re;An++)pi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ft.__webglTexture,J,lt+An):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,J),Di?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jt.__webglTexture,Ae,Bt+An):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jt.__webglTexture,Ae),J!==0?z.blitFramebuffer(Ne,$e,Ne+Ce,$e+ye,Ie,ct,Ie+Ce,ct+ye,z.COLOR_BUFFER_BIT,z.NEAREST):Di?z.copyTexSubImage3D(De,Ae,Ie,ct,Bt+An,Ne,$e,Ce,ye):z.copyTexSubImage2D(De,Ae,Ie,ct,Ne,$e,Ce,ye);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Di?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(De,Ae,Ie,ct,Bt,Ce,ye,Re,At,jt,Tt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(De,Ae,Ie,ct,Bt,Ce,ye,Re,At,Tt.data):z.texSubImage3D(De,Ae,Ie,ct,Bt,Ce,ye,Re,At,jt,Tt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,Ie,ct,Ce,ye,At,jt,Tt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,Ie,ct,Tt.width,Tt.height,At,Tt.data):z.texSubImage2D(z.TEXTURE_2D,Ae,Ie,ct,Ce,ye,At,jt,Tt);fe.pixelStorei(z.UNPACK_ROW_LENGTH,sn),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ii),fe.pixelStorei(z.UNPACK_SKIP_ROWS,en),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,hs),Ae===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&Ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ge.setTextureCube(w,0):w.isData3DTexture?Ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ge.setTexture2DArray(w,0):Ge.setTexture2D(w,0),fe.unbindTexture()},this.resetState=function(){V=0,k=0,ne=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function E(i,e,t){return i+(e-i)*t}function Ya(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function cx(i){const e=(i%1+1)%1;if(e<.45){const t=e/.45;return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}if(e<.55)return 1;if(e<.95){const t=(e-.55)/.4;return 1-(t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2)}return 0}function hx(i){const e=(i%1+1)%1;return e<.45?0:e<.55?1:e<.95?2:3}const ux={front:{position:{x:.24,y:1.24,z:3.15},target:{x:0,y:.96,z:0}},"three-quarter":{position:{x:1.98,y:1.32,z:2.76},target:{x:0,y:.86,z:0}},side:{position:{x:.22,y:1.15,z:2.95},target:{x:0,y:.88,z:0}},"floor-low":{position:{x:.15,y:.86,z:2.52},target:{x:0,y:.34,z:0}},"floor-three-quarter":{position:{x:1.42,y:1.08,z:2.25},target:{x:0,y:.38,z:0}}},P={torsoLength:.46,neckHeadOffset:.21,shoulderHalfWidth:.19,hipHalfWidth:.11,upperArm:.28,forearm:.26,thigh:.42,shin:.4,footLength:.16,footSoleY:.045,handFloorY:.045,rollerRadius:.075};function a(i,e,t){return{x:i,y:e,z:t}}function We(i,e){return{x:i.x+e.x,y:i.y+e.y,z:i.z+e.z}}function vt(i,e){return{x:i.x-e.x,y:i.y-e.y,z:i.z-e.z}}function Je(i,e){return{x:i.x*e,y:i.y*e,z:i.z*e}}function gn(i,e){return i.x*e.x+i.y*e.y+i.z*e.z}function hi(i,e){return{x:i.y*e.z-i.z*e.y,y:i.z*e.x-i.x*e.z,z:i.x*e.y-i.y*e.x}}function ui(i){return Math.hypot(i.x,i.y,i.z)}function dx(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function Le(i,e={x:0,y:1,z:0}){const t=ui(i);return t<1e-6?e:{x:i.x/t,y:i.y/t,z:i.z/t}}function je(i,e,t){return{x:E(i.x,e.x,t),y:E(i.y,e.y,t),z:E(i.z,e.z,t)}}function jc(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e,t,n,r){const s=vt(e,i),o=ui(s),l=Math.abs(t-n)+.01,h=t+n-.008,c=jc(o,l,h),u=Le(s,a(0,-1,0)),d=gn(r,u);let f=vt(r,Je(u,d));if(ui(f)<1e-4){const R=Math.abs(u.y)<.9?a(0,1,0):a(0,0,1);f=hi(u,R)}const p=Le(f,a(0,0,1)),_=jc((t*t+c*c-n*n)/(2*t*c),-1,1),M=t*_,g=Math.sqrt(Math.max(0,t*t-M*M)),m=We(We(i,Je(u,M)),Je(p,g)),S=We(i,Je(u,c));return{mid:m,end:S}}function W(i,e,t,n=a(1,0,0)){const{mid:r,end:s}=xl(i,e,P.upperArm,P.forearm,t);return{shoulder:i,elbow:r,hand:s,dumbbellAxis:Le(n,a(1,0,0))}}function G(i,e,t,n){const{mid:r,end:s}=xl(i,e,P.thigh,P.shin,t),o=Le(n,a(0,0,1)),l=We(s,Je(o,P.footLength));return{hip:i,knee:r,ankle:s,toe:{x:l.x,y:Math.max(.02,l.y),z:l.z}}}function Ot(i){const e=i.pelvisY??.85,t=i.pelvisZ??0,n=i.torsoForwardZ??0,r=i.stanceHalfW??.16,s=a(0,e,t),o=a(0,e+Math.sqrt(Math.max(.04,P.torsoLength**2-n**2)),t+n),l=a(0,o.y+P.neckHeadOffset,o.z+n*.2),h=a(P.shoulderHalfWidth,o.y-.02,o.z),c=a(-.19,o.y-.02,o.z),u=a(P.hipHalfWidth,s.y-.02,s.z),d=a(-.11,s.y-.02,s.z),f=a(r,P.footSoleY,.02),p=a(-r,P.footSoleY,.02);return{pelvis:s,chest:o,head:l,headForward:a(0,0,1),leftArm:W(h,i.leftHand,i.leftPole,i.leftDumbbellAxis),rightArm:W(c,i.rightHand,i.rightPole,i.rightDumbbellAxis),leftLeg:G(u,f,a(.25,0,1),a(.18,0,.98)),rightLeg:G(d,p,a(-.25,0,1),a(-.18,0,.98)),cameraPreset:i.cameraPreset,prop:i.prop}}function wt(i,e,t,n){return{pelvis:i,chest:e,head:t,headForward:Le(n,a(1,0,0)),lShoulder:a(e.x,e.y-.01,e.z-P.shoulderHalfWidth),rShoulder:a(e.x,e.y-.01,e.z+P.shoulderHalfWidth),lHip:a(i.x,i.y-.01,i.z-P.hipHalfWidth),rHip:a(i.x,i.y-.01,i.z+P.hipHalfWidth)}}function Fe(i){const{pelvis:e,chest:t,head:n}=i,r=Le(vt(t,e),a(0,1,0)),s=Le(i.pelvisForward,a(0,0,1)),o=Le(i.chestForward??s,s),l=Le(i.headForward??o,o),h=Le(hi(r,s),a(0,0,-1)),c=Le(hi(r,o),h),u=P.shoulderHalfWidth,d=P.hipHalfWidth;return{pelvis:e,chest:t,head:n,headForward:l,lShoulder:We(t,Je(c,u)),rShoulder:We(t,Je(c,-u)),lHip:We(e,Je(h,d)),rHip:We(e,Je(h,-d))}}const fx={"overhead-press":["leftHand","rightHand"],"bent-row":["leftHand","rightHand"],"bicep-curl":["leftHand","rightHand"],"lateral-raise":["leftHand","rightHand"],"front-raise":["leftHand","rightHand"],"tricep-extension":["midHand"],squat:["pelvis"],rdl:["leftHand","rightHand"],"reverse-lunge":["pelvis","leftAnkle"],"floor-press":["leftHand","rightHand"],"glute-bridge":["pelvis"],crunch:["chest"],"leg-raise":["leftAnkle","rightAnkle"],"russian-twist":["midHand"],"dead-bug":["rightHand","leftAnkle"],"plank-tap":["leftHand","rightHand"],"push-up":["chest"],"bird-dog":["rightHand","leftAnkle"],superman:["rightHand","rightAnkle"],"band-pull-apart":["leftHand","rightHand"],"band-row":["leftHand","rightHand"],"band-bicep-curl":["leftHand","rightHand"],"band-kickback":["rightAnkle"],"wall-sit":[],"wall-pushup":["chest"],"wall-angels":["leftHand","rightHand"],"roller-thoracic":["head"],"roller-quad":["pelvis"],"roller-glute":["pelvis"],"roller-core-march":["leftKnee","rightKnee"],"pilates-hundred":["leftHand","rightHand"],"single-leg-stretch":["leftAnkle","rightAnkle"],"swan-prep":["chest"],"side-leg-lift":["leftAnkle"],"spine-twist":["leftHand","rightHand"],"clam-shell":["leftKnee"],swimming:["rightHand","leftAnkle"],"cat-cow":["chest"],"worlds-greatest-stretch":["rightHand"],"childs-pose":["chest"],"arm-circles":["leftHand","rightHand"],"torso-twist":["leftHand","rightHand"],"overhead-reach":["leftHand","rightHand"],"cross-body-stretch":["rightHand"],"chest-opener":["leftHand","rightHand"],"hip-circles":["pelvis"],"knee-hug-march":["rightKnee"],"quad-stretch":["rightAnkle"],"hamstring-fold":["leftHand","rightHand"],"cobra-stretch":["chest"],"tricep-stretch":["leftHand","rightHand"],"lunge-and-reach":["leftHand","rightHand"],"table-twist":["rightHand","pelvis"],"glute-stretch":["leftKnee","rightAnkle"],"leg-swings":["rightAnkle"],"jumping-jacks":["leftHand","rightHand"],"forearm-plank":[],"knee-pushup":["chest"],"diamond-pushup":["chest"],"wide-pushup":["chest"],"pike-pushup":["head"],"archer-pushup":["chest"],"spiderman-pushup":["chest","rightKnee"],"sphinx-pushup":["chest"],inchworm:["leftHand","pelvis"],"commando-plank":["chest"],burpee:["leftHand","pelvis"],sprawl:["pelvis","leftHand"],"high-knees":["rightKnee","leftHand"],"squat-jump":["pelvis","leftHand"],"forward-lunge":["pelvis","rightKnee"],"split-lunge":["pelvis","leftHand"],"side-lunge":["pelvis","rightKnee"],"cossack-squat":["pelvis","rightKnee"],"pistol-squat":["pelvis","rightAnkle"],"calf-raise":["head","pelvis"],standup:["chest","pelvis"],"single-leg-bridge":["pelvis","rightAnkle"],"mountain-climber":["rightKnee","rightAnkle"],situp:["chest","head"],"bicycle-crunch":["leftAnkle","rightAnkle"],jackknife:["leftHand","leftAnkle"],"flutter-kicks":["leftAnkle","rightAnkle"],"side-plank":[],"side-plank-twist":["leftHand"],"hollow-hold":[],"bear-crawl":["leftHand","rightHand"],"crab-reach":["rightHand","pelvis"],"hammer-curl":["leftHand","rightHand"],"arnold-press":["leftHand","rightHand"],"db-push-press":["leftHand","rightHand"],"floor-fly":["leftHand","rightHand"],"db-pullover":["midHand"],"rear-delt-fly":["leftHand","rightHand"],"upright-row":["leftHand","rightHand"],"db-shrug":["leftHand","rightHand"],"tricep-kickback":["leftHand","rightHand"],"skull-crusher":["leftHand","rightHand"],"single-arm-row":["rightHand"],"renegade-row":["leftHand","rightHand"],"goblet-squat":["pelvis"],"sumo-squat":["pelvis"],"db-front-squat":["pelvis"],"db-forward-lunge":["pelvis","rightAnkle"],"db-side-lunge":["pelvis"],"split-squat":["pelvis"],"single-leg-rdl":["leftAnkle","rightHand"],"db-calf-raise":["pelvis"],"db-thruster":["leftHand","rightHand","pelvis"],woodchopper:["midHand"]};function px(i,e){switch(e){case"leftHand":return i.leftArm.hand;case"rightHand":return i.rightArm.hand;case"midHand":return Je(We(i.leftArm.hand,i.rightArm.hand),.5);case"leftKnee":return i.leftLeg.knee;case"rightKnee":return i.rightLeg.knee;case"leftAnkle":return i.leftLeg.ankle;case"rightAnkle":return i.rightLeg.ankle;case"pelvis":return i.pelvis;case"chest":return i.chest;case"head":return i.head}}function mx(i,e,t=18){const n=i[e]??i["overhead-press"],r=fx[e]??[];if(r.length===0||t<2)return[];const s=r.map(()=>[]);for(let o=0;o<t;o+=1){const l=o/(t-1),h=n.computePose(l,l*.5);for(let c=0;c<r.length;c+=1)s[c].push(px(h,r[c]))}return s.filter(o=>{let l=0;for(let h=1;h<o.length;h+=1)l+=dx(o[h-1],o[h]);return l>=.05})}const gx={"forearm-plank":{id:"forearm-plank",cameraPreset:"floor-low",computePose:i=>{const e=E(0,.008,i),t=.095,n=a(-.06,.281+e,0),r=a(n.x+Math.cos(t)*P.torsoLength,n.y+Math.sin(t)*P.torsoLength,0),s=a(r.x+Math.cos(t-.04)*P.neckHeadOffset,r.y+Math.sin(t-.04)*P.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(Math.sin(t),-Math.cos(t),0),headForward:a(Math.sin(t-.04),-Math.cos(t-.04),0)}),l=o.lShoulder.x+P.forearm,h=n.x-.81;return{...o,leftArm:W(o.lShoulder,a(l,P.handFloorY,-.19),a(-.7,-.7,0)),rightArm:W(o.rShoulder,a(l,P.handFloorY,P.shoulderHalfWidth),a(-.7,-.7,0)),leftLeg:G(o.lHip,a(h,.075,-.11),a(0,-1,0),a(-.25,-.97,0)),rightLeg:G(o.rHip,a(h,.075,.11),a(0,-1,0),a(-.25,-.97,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"single-leg-bridge":{id:"single-leg-bridge",cameraPreset:"floor-low",computePose:i=>{const e=a(-.4,.1,0),t=a(E(.06,.04,i),E(.09,.33,i),0),n=a(E(-.6,-.57,i),E(.108,.26,i),0),r=wt(t,e,n,a(.2,.98,0)),s=je(a(.54,P.footSoleY,.15),a(.56,.78,.15),i),o=Le(je(a(1,0,0),a(.7,.71,0),i));return{...r,leftArm:W(r.lShoulder,a(.06,.06,-.26),a(0,-.3,-1)),rightArm:W(r.rShoulder,a(.06,.06,.26),a(0,-.3,1)),leftLeg:G(r.lHip,a(.54,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,s,a(-.2,.98,0),o),cameraPreset:"floor-low",prop:{kind:"none"}}}},"mountain-climber":{id:"mountain-climber",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.32,.53,0),t=a(.13,.48,0),n=a(-.52,.58,0),r=Fe({pelvis:t,chest:e,head:n,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),s=a(E(.86,.32,i),E(.08,.3,i)+.06*Math.sin(Math.PI*i),-.15),o=a(-.96,-.25,0),l=Le(je(a(-.2,-.98,0),a(-.4,-.92,0),i));return{...r,leftArm:W(r.lShoulder,a(-.32,P.handFloorY,.23),a(.65,.35,.7)),rightArm:W(r.rShoulder,a(-.32,P.handFloorY,-.23),a(.65,.35,-.7)),leftLeg:G(r.lHip,a(.86,.08,.14),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(r.rHip,s,o,l),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},situp:{id:"situp",cameraPreset:"floor-low",computePose:i=>{const e=E(Math.PI-.14,Math.PI/2+.25,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=a(.05,.1,0),l=a(o.x+.45*t,o.y+.45*n,0),h=a(l.x+.2*t,l.y+.2*n,0),c=Fe({pelvis:o,chest:l,head:h,pelvisForward:a(r,s,0),headForward:a(r,s,0)}),u=l.x+E(.22,.48,i),d=l.y+E(.26,.02,i);return{...c,leftArm:W(c.lShoulder,a(u,d,-.22),a(-.25,-.1,-.96)),rightArm:W(c.rShoulder,a(u,d,.22),a(-.25,-.1,.96)),leftLeg:G(c.lHip,a(.54,P.footSoleY,-.16),a(0,1,0),a(1,0,0)),rightLeg:G(c.rHip,a(.54,P.footSoleY,.16),a(0,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"bicycle-crunch":{id:"bicycle-crunch",cameraPreset:"floor-low",computePose:i=>{const e=a(.05,.09,0),t=a(-.37,.24,0),n=a(-.54,.35,0),r=E(-.36,.36,i),s=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(.32,.94,0),chestForward:Le(a(.32,.94,r)),headForward:Le(a(.32,.94,r*.85))}),o=a(-.48,.37,-.22+r*.12),l=a(-.48,.37,.22+r*.12),h=je(a(.84,.24,-.14),a(.36,.44,-.14),i),c=je(a(.36,.44,.14),a(.84,.24,.14),i);return{...s,leftArm:W(s.lShoulder,o,a(.15,.25,-.95)),rightArm:W(s.rShoulder,l,a(.15,.25,.95)),leftLeg:G(s.lHip,h,a(-.2,.98,0),a(.5,.86,0)),rightLeg:G(s.rHip,c,a(-.2,.98,0),a(.5,.86,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},jackknife:{id:"jackknife",cameraPreset:"floor-low",computePose:i=>{const e=E(Math.PI-.14,Math.PI/2+.42,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=a(.05,.09,0),l=a(o.x+.45*t,o.y+.45*n,0),h=a(l.x+.2*t,l.y+.2*n,0),c=Fe({pelvis:o,chest:l,head:h,pelvisForward:a(r,s,0),headForward:a(r,s,0)}),u=E(Math.PI-.28,.42,i),d=l.x+Math.cos(u)*.48,f=l.y+Math.sin(u)*.48,p=E(.84,.5,i),_=E(.18,.74,i),M=Le(je(a(.25,.97,0),a(.7,.71,0),i));return{...c,leftArm:W(c.lShoulder,a(d,f,-.2),a(-.2,.1,-.97)),rightArm:W(c.rShoulder,a(d,f,.2),a(-.2,.1,.97)),leftLeg:G(c.lHip,a(p,_,-.13),a(-.2,.98,0),M),rightLeg:G(c.rHip,a(p,_,.13),a(-.2,.98,0),M),cameraPreset:"floor-low",prop:{kind:"none"}}}},"flutter-kicks":{id:"flutter-kicks",cameraPreset:"floor-low",computePose:i=>{const e=a(.05,.09,0),t=a(-.4,.1,0),n=a(-.58,.16,0),r=wt(e,t,n,a(.15,.99,0)),s=a(.84,E(.16,.44,i),-.14),o=a(.84,E(.44,.16,i),.14);return{...r,leftArm:W(r.lShoulder,a(.08,.06,-.25),a(0,-.3,-1)),rightArm:W(r.rShoulder,a(.08,.06,.25),a(0,-.3,1)),leftLeg:G(r.lHip,s,a(-.1,.99,0),a(.35,.94,0)),rightLeg:G(r.rHip,o,a(-.1,.99,0),a(.35,.94,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"side-plank":{id:"side-plank",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,.015,i),t=.28,n=a(.02,.34+e,0),r=a(n.x-Math.cos(t)*P.torsoLength,n.y+Math.sin(t)*P.torsoLength,0),s=a(r.x-Math.cos(t)*P.neckHeadOffset,r.y+Math.sin(t)*P.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),headForward:a(0,0,1)});return{...o,leftArm:W(o.lShoulder,a(o.lShoulder.x,o.lShoulder.y+.5,.02),a(.2,.1,-.95)),rightArm:W(o.rShoulder,a(o.rShoulder.x,P.handFloorY,.25),a(0,-.95,-.3)),leftLeg:G(o.lHip,a(.75,.14,.12),a(0,0,1),a(.05,0,1)),rightLeg:G(o.rHip,a(.77,.06,-.02),a(0,0,1),a(.05,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"side-plank-twist":{id:"side-plank-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const t=a(.02,.35,0),n=a(t.x-Math.cos(.28)*P.torsoLength,t.y+Math.sin(.28)*P.torsoLength,0),r=a(n.x-Math.cos(.28)*P.neckHeadOffset,n.y+Math.sin(.28)*P.neckHeadOffset,0),s=E(0,1.02,i),o=s*.65,l=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),chestForward:a(0,-Math.sin(s),Math.cos(s)),headForward:a(0,-Math.sin(o),Math.cos(o))}),h=Math.sin(Math.PI*i)*.34,c=a(E(l.lShoulder.x,-.05,i),E(l.lShoulder.y+.46,.2,i),E(.04,-.18,i)+h);return{...l,leftArm:W(l.lShoulder,c,a(-.2,.4,.9)),rightArm:W(l.rShoulder,a(l.rShoulder.x,P.handFloorY,.22),a(0,-.95,-.3)),leftLeg:G(l.lHip,a(.75,.14,.12),a(0,0,1),a(.05,0,1)),rightLeg:G(l.rHip,a(.77,.06,-.02),a(0,0,1),a(.05,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"hollow-hold":{id:"hollow-hold",cameraPreset:"floor-low",computePose:i=>{const e=E(.32,.36,i),t=e+.3,n=a(.04,.09,0),r=a(n.x-Math.cos(e)*P.torsoLength,n.y+Math.sin(e)*P.torsoLength,0),s=a(r.x-Math.cos(t)*P.neckHeadOffset,r.y+Math.sin(t)*P.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(Math.sin(e),Math.cos(e),0),headForward:a(.72,.69,0)}),l=E(.28,.32,i);return{...o,leftArm:W(o.lShoulder,a(o.lShoulder.x-.44,o.lShoulder.y+.23,-.17),a(0,-.8,-.6)),rightArm:W(o.rShoulder,a(o.rShoulder.x-.44,o.rShoulder.y+.23,.17),a(0,-.8,.6)),leftLeg:G(o.lHip,a(.81,l,-.1),a(-.2,.98,0),a(.95,.3,0)),rightLeg:G(o.rHip,a(.81,l,.1),a(-.2,.98,0),a(.95,.3,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"bear-crawl":{id:"bear-crawl",cameraPreset:"floor-low",computePose:i=>{const e=E(-.04,.04,i),t=a(-.22+e,.51,0),n=a(t.x+P.torsoLength,.52,0),r=a(n.x+P.neckHeadOffset,.51,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,-1,0),headForward:a(.15,-.98,0)}),o=Math.sin(Math.PI*i)*.045,l=E(.19,.31,i),h=E(.28,.2,i),c=E(-.52,-.6,i),u=E(-.6,-.5,i);return{...s,leftArm:W(s.lShoulder,a(l,P.handFloorY+o,-.19),a(-.7,.35,-.6)),rightArm:W(s.rShoulder,a(h,P.handFloorY,.19),a(-.7,.35,.6)),leftLeg:G(s.lHip,a(c,.08,-.13),a(.95,-.3,0),a(-.2,-.98,0)),rightLeg:G(s.rHip,a(u,.08+o,.13),a(.95,-.3,0),a(-.2,-.98,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}},_x={"split-lunge":{id:"split-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=.56+e*.31,n=a(0,t,.02),r=a(0,t+.45,n.z+E(.04,.04,i)-e*.03),s=a(0,r.y+.2,r.z+.02),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),l=a(.24,t+E(.32,.08,i),E(.3,-.2,i)),h=a(-.24,t+E(.08,.32,i),E(-.2,.3,i)),c=E(-.32,.34,i),u=E(.34,-.32,i),d=e*.048,f=P.footSoleY+d+(1-i)*.055,p=P.footSoleY+d+i*.055,_=-e*.35;return{...o,matAxis:"z",leftArm:W(o.lShoulder,l,a(.2,-.45,-.86)),rightArm:W(o.rShoulder,h,a(-.2,-.45,-.86)),leftLeg:G(o.lHip,a(.15,f,c),a(.05,.1,1),a(0,_,.94)),rightLeg:G(o.rHip,a(-.15,p,u),a(-.05,.1,1),a(0,_,.94)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"side-lunge":{id:"side-lunge",cameraPreset:"front",computePose:i=>{const e=je(a(0,.8,0),a(-.26,.56,-.08),i),t=a(e.x,e.y+.44,e.z+E(.01,.12,i)),n=a(t.x,t.y+.2,t.z+E(.01,.05,i)),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=t.z+E(.2,.36,i),o=t.y-.12;return{...r,leftArm:W(r.lShoulder,a(e.x+.16,o,s),a(.45,-.65,-.6)),rightArm:W(r.rShoulder,a(e.x-.16,o,s),a(-.45,-.65,-.6)),leftLeg:G(r.lHip,a(.4,P.footSoleY,0),a(.15,.1,1),a(.1,0,.99)),rightLeg:G(r.rHip,a(-.4,P.footSoleY,0),a(-.2,.1,1),a(-.1,0,.99)),cameraPreset:"front",prop:{kind:"none"}}}},"cossack-squat":{id:"cossack-squat",cameraPreset:"front",computePose:i=>{const e=je(a(0,.77,0),a(-.33,.47,-.1),i),t=a(e.x,e.y+.44,e.z+E(.01,.14,i)),n=a(t.x,t.y+.2,t.z+E(.01,.05,i)),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=t.z+E(.22,.46,i),o=t.y-.08;return{...r,leftArm:W(r.lShoulder,a(e.x+.18,o,s),a(.45,-.6,-.65)),rightArm:W(r.rShoulder,a(e.x-.18,o,s),a(-.45,-.6,-.65)),leftLeg:G(r.lHip,a(.45,P.footSoleY,0),a(.2,.1,1),a(.2,0,.98)),rightLeg:G(r.rHip,a(-.45,P.footSoleY,0),a(-.25,.1,1),a(-.2,0,.98)),cameraPreset:"front",prop:{kind:"none"}}}},"pistol-squat":{id:"pistol-squat",cameraPreset:"three-quarter",computePose:i=>{const e=je(a(.06,.86,0),a(.08,.48,-.1),i),t=a(e.x,e.y+.44,e.z+E(.02,.14,i)),n=a(t.x,t.y+.2,t.z+E(.01,.05,i)),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=t.z+E(.32,.5,i),o=t.y-.06,l=je(a(-.14,.14,.22),a(-.14,.36,.66),i);return{...r,leftArm:W(r.lShoulder,a(e.x+.18,o,s),a(.4,-.6,-.68)),rightArm:W(r.rShoulder,a(e.x-.18,o,s),a(-.4,-.6,-.68)),leftLeg:G(r.lHip,a(.12,P.footSoleY,0),a(.05,.1,1),a(0,0,1)),rightLeg:G(r.rHip,l,a(0,.35,.94),a(0,.75,.66)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"calf-raise":{id:"calf-raise",cameraPreset:"three-quarter",computePose:i=>{const e=E(.84,.91,i),t=a(0,e,0),n=a(0,e+.45,0),r=a(0,e+.65,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),o=E(P.footSoleY,.09,i),l=Le(je(a(0,0,1),a(0,-.35,.94),i));return{...s,leftArm:W(s.lShoulder,a(.24,e+.04,.08),a(.7,-.3,-.65)),rightArm:W(s.rShoulder,a(-.24,e+.04,.08),a(-.7,-.3,-.65)),leftLeg:G(s.lHip,a(.14,o,0),a(0,.1,1),l),rightLeg:G(s.rHip,a(-.14,o,0),a(0,.1,1),l),cameraPreset:"three-quarter",prop:{kind:"none"}}}},standup:{id:"standup",cameraPreset:"three-quarter",computePose:i=>{const e=E(Math.PI-.35,Math.PI/2,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=je(a(-.02,.14,0),a(.42,.86,0),i),l=a(o.x+.45*t,o.y+.45*n,0),h=a(l.x+.2*t,l.y+.2*n,0),c=Fe({pelvis:o,chest:l,head:h,pelvisForward:a(r,s,0),headForward:a(r,s,0)}),u=l.x+E(.28,.34,i),d=l.y+E(.12,-.1,i),f=Le(a(r,s,0));return{...c,leftArm:W(c.lShoulder,a(u,d,-.2),a(-.4,-.5,-.75)),rightArm:W(c.rShoulder,a(u,d,.2),a(-.4,-.5,.75)),leftLeg:G(c.lHip,a(.42,P.footSoleY,-.16),f,a(1,0,0)),rightLeg:G(c.rHip,a(.42,P.footSoleY,.16),f,a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"crab-reach":{id:"crab-reach",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(E(-.02,.06,i),E(.19,.42,i),0),t=E(.7,.12,i),n=a(e.x-Math.cos(t)*P.torsoLength,e.y+Math.sin(t)*P.torsoLength,0),r=a(n.x-Math.cos(t)*P.neckHeadOffset*.45,n.y+Math.max(.16,Math.sin(t)*P.neckHeadOffset),0),s=a(Math.sin(t),Math.cos(t),0),o=E(0,.36,i),l=We(Je(s,Math.cos(o)),a(0,0,Math.sin(o))),h=We(Je(l,.8),a(.32,.22,.14)),c=Fe({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:l,headForward:h}),u=a(E(-.36,-.42,i),P.handFloorY,-.18),d=E(-.38,1.5,i),f=a(c.rShoulder.x+Math.cos(d)*.36,c.rShoulder.y+Math.sin(d)*.44,c.rShoulder.z+E(.16,-.08,i));return{...c,leftArm:W(c.lShoulder,u,a(-.75,.1,-.65)),rightArm:W(c.rShoulder,f,a(-.25,-.35,.9)),leftLeg:G(c.lHip,a(.54,P.footSoleY,-.14),a(.35,.94,0),a(1,0,0)),rightLeg:G(c.rHip,a(.54,P.footSoleY,.14),a(.35,.94,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}}},xx={"knee-pushup":{id:"knee-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.04,i),t=E(.5,.22,i),n=E(.32,.19,i),r=a(-.28+e,t,0),s=a(.14+e,n,0),o=a(-.48+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),h=E(.84,.86,i),c=E(.16,.18,i);return{...l,leftArm:W(l.lShoulder,a(-.28,P.handFloorY,.24),a(.65,.35,.7)),rightArm:W(l.rShoulder,a(-.28,P.handFloorY,-.24),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(h,c,.13),a(-.15,-.98,0),a(.95,.25,0)),rightLeg:G(l.rHip,a(h,c,-.13),a(-.15,-.98,0),a(.95,.25,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"diamond-pushup":{id:"diamond-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.06,i),t=E(.53,.24,i),n=E(.42,.2,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:W(l.lShoulder,a(-.3,P.handFloorY,.08),a(.82,.35,.45)),rightArm:W(l.rShoulder,a(-.3,P.handFloorY,-.08),a(.82,.35,-.45)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"wide-pushup":{id:"wide-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.07,i),t=E(.52,.24,i),n=E(.42,.2,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:W(l.lShoulder,a(-.32,P.handFloorY,.32),a(.45,.35,.82)),rightArm:W(l.rShoulder,a(-.32,P.handFloorY,-.32),a(.45,.35,-.82)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"pike-pushup":{id:"pike-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(.58,.86,i),t=a(E(.16,.04,i),E(.76,.66,i),0),n=a(t.x-Math.cos(e)*P.torsoLength,t.y-Math.sin(e)*P.torsoLength,0),r=a(n.x-Math.cos(e)*P.neckHeadOffset,n.y-Math.sin(e)*P.neckHeadOffset,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(Math.sin(e),-Math.cos(e),0),headForward:a(Math.sin(e),-Math.cos(e),0)});return{...s,leftArm:W(s.lShoulder,a(-.3,P.handFloorY,.24),a(.72,.35,.58)),rightArm:W(s.rShoulder,a(-.3,P.handFloorY,-.24),a(.72,.35,-.58)),leftLeg:G(s.lHip,a(.62,.08,.13),a(-.5,-.85,0),a(-.5,-.86,0)),rightLeg:G(s.rHip,a(.62,.08,-.13),a(-.5,-.85,0),a(-.5,-.86,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"archer-pushup":{id:"archer-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.05,i),t=E(0,-.2,i),n=E(.52,.29,i),r=E(.42,.25,i),s=a(-.32+e,n,t),o=a(.13+e,r,t*.72),l=a(-.52+e,n+.05,t),h=Fe({pelvis:o,chest:s,head:l,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...h,leftArm:W(h.lShoulder,a(-.32,P.handFloorY,.4),a(.85,.45,.25)),rightArm:W(h.rShoulder,a(-.32,P.handFloorY,-.4),a(.65,.35,-.7)),leftLeg:G(h.lHip,a(.86,.08,.16),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(h.rHip,a(.86,.08,-.16),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"spiderman-pushup":{id:"spiderman-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.06,i),t=E(.55,.26,i),n=E(.43,.22,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),h=je(a(.86,.08,-.13),a(.24,.16,-.22),i),c=Le(je(a(0,-.35,-.94),a(-.62,.25,-.74),i)),u=Le(je(a(-.2,-.98,0),a(.7,-.4,-.58),i));return{...l,leftArm:W(l.lShoulder,a(-.32,P.handFloorY,.24),a(.65,.35,.7)),rightArm:W(l.rShoulder,a(-.32,P.handFloorY,-.24),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,h,c,u),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"sphinx-pushup":{id:"sphinx-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.07,i),t=E(.52,.26,i),n=E(.41,.21,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:W(l.lShoulder,a(-.37,P.handFloorY,.2),a(.92,.2,.2)),rightArm:W(l.rShoulder,a(-.37,P.handFloorY,-.2),a(.92,.2,-.2)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},inchworm:{id:"inchworm",cameraPreset:"floor-three-quarter",computePose:i=>{const e=je(a(.46,.77,0),a(.06,.3,0),i),t=E(.52,-.14,i),n=-Math.cos(t),r=-Math.sin(t),s=a(e.x+.45*n,e.y+.45*r,0),o=a(s.x+.2*n,s.y+.2*r,0),l=Fe({pelvis:e,chest:s,head:o,pelvisForward:a(-r,n,0),headForward:a(-r,n,0)}),h=s.x;return{...l,leftArm:W(l.lShoulder,a(h,P.handFloorY,.23),a(.65,.35,.7)),rightArm:W(l.rShoulder,a(h,P.handFloorY,-.23),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(.8,.08,.16),a(-.3,-.95,0),a(-.3,-.95,0)),rightLeg:G(l.rHip,a(.8,.08,-.16),a(-.3,-.95,0),a(-.3,-.95,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"commando-plank":{id:"commando-plank",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.05,i),t=E(.52,.28,i),n=E(.41,.23,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),h=E(-.32,-.39,Math.pow(i,1.15)),c=E(-.32,-.39,Math.pow(i,.85));return{...l,leftArm:W(l.lShoulder,a(h,P.handFloorY,.21),a(.92,.2,.2)),rightArm:W(l.rShoulder,a(c,P.handFloorY,-.21),a(.92,.2,-.2)),leftLeg:G(l.lHip,a(.86,.08,.14),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.14),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}}},Mx={"jumping-jacks":{id:"jumping-jacks",cameraPreset:"front",computePose:i=>{const e=Math.sin(Math.PI*i)*.065,t=E(.84,.79,i)+e*1.35,n=a(0,t,0),r=a(0,t+.45,0),s=a(0,t+.65,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),l=E(-1.28,1.28,i),h=.5,c=a(o.lShoulder.x+Math.cos(l)*h,o.lShoulder.y+Math.sin(l)*h,.07),u=a(o.rShoulder.x-Math.cos(l)*h,o.rShoulder.y+Math.sin(l)*h,.07),d=E(.13,.33,i),f=P.footSoleY+e,p=-Math.sin(Math.PI*i)*.35;return{...o,leftArm:W(o.lShoulder,c,a(.25,-.2,-.95)),rightArm:W(o.rShoulder,u,a(-.25,-.2,-.95)),leftLeg:G(o.lHip,a(d,f,0),a(.2,.1,1),a(.15,p,.92)),rightLeg:G(o.rHip,a(-d,f,0),a(-.2,.1,1),a(-.15,p,.92)),cameraPreset:"front",prop:{kind:"none"}}}},burpee:{id:"burpee",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=E(Math.PI/2,Math.PI-.14,i),n=Math.cos(t),r=Math.sin(t),s=-Math.sin(t),o=Math.cos(t),l=je(a(-.08,.87,0),a(.08,.32,0),i),h=a(l.x+.45*n,l.y+.45*r,0),c=a(h.x+.2*n,h.y+.2*r,0),u=Fe({pelvis:l,chest:h,head:c,pelvisForward:a(s,o,0),headForward:a(s,o,0)}),d=E(-.22,-.36,i)-.14*e,f=E(1.28,P.handFloorY,i),p=E(.19,.23,i),_=E(-.08,.74,i),M=E(P.footSoleY,.08,i),g=Le(a(s,o,0)),m=Le(je(a(-1,0,0),a(-.2,-.98,0),i));return{...u,leftArm:W(u.lShoulder,a(d,f,p),a(.55,.25,.8)),rightArm:W(u.rShoulder,a(d,f,-p),a(.55,.25,-.8)),leftLeg:G(u.lHip,a(_,M,.15),g,m),rightLeg:G(u.rHip,a(_,M,-.15),g,m),cameraPreset:"three-quarter",prop:{kind:"none"}}}},sprawl:{id:"sprawl",cameraPreset:"three-quarter",computePose:i=>{const e=1-(1-i)*(1-i),t=i*i,n=Math.PI/2-.08+e*.66+t*(Math.PI-.14-(Math.PI/2-.08+.66)),r=Math.cos(n),s=Math.sin(n),o=-Math.sin(n),l=Math.cos(n),h=a(-.08+e*.12+t*.04,.84-e*.36-t*.14,0),c=a(h.x+.45*r,h.y+.45*s,0),u=a(c.x+.2*r,c.y+.2*s,0),d=Fe({pelvis:h,chest:c,head:u,pelvisForward:a(o,l,0),headForward:a(o,l,0)}),f=E(-.22,-.34,e),p=E(1.08,P.handFloorY,i),_=E(.2,.23,e),M=E(-.08,.74,t),g=E(P.footSoleY,.08,t),m=Le(je(a(-.95,.3,0),a(-.25,-.97,0),t)),S=Le(je(a(-1,0,0),a(-.2,-.98,0),t));return{...d,leftArm:W(d.lShoulder,a(f,p,_),a(.55,.25,.8)),rightArm:W(d.rShoulder,a(f,p,-_),a(.55,.25,-.8)),leftLeg:G(d.lHip,a(M,g,.16),m,S),rightLeg:G(d.rHip,a(M,g,-.16),m,S),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"high-knees":{id:"high-knees",cameraPreset:"three-quarter",computePose:i=>{const e=E(.86,.87,i),t=a(0,e,0),n=a(0,e+.45,.02),r=a(0,e+.65,.03),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),o=a(.24,E(.92,1.24,i),E(-.12,.28,i)),l=a(-.24,E(1.18,.92,i),E(.24,-.14,i)),h=je(a(-.13,P.footSoleY,-.02),a(-.13,.42,.24),i),c=Le(je(a(0,0,1),a(0,-.35,.94),i));return{...s,leftArm:W(s.lShoulder,o,a(.18,-.5,-.85)),rightArm:W(s.rShoulder,l,a(-.18,-.5,-.85)),leftLeg:G(s.lHip,a(.13,P.footSoleY,0),a(0,.1,1),a(0,0,1)),rightLeg:G(s.rHip,h,a(0,.25,1),c),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"squat-jump":{id:"squat-jump",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=je(a(0,.52,-.14),a(0,.89,0),i),n=je(a(0,.92,.04),a(0,1.34,0),i),r=je(a(0,1.11,.11),a(0,1.54,0),i),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),o=E(.24,.22,i),l=E(.68,1.72,i),h=E(-.08,.1,i)+.22*e,c=P.footSoleY+e*.042,u=-e*.3;return{...s,leftArm:W(s.lShoulder,a(o,l,h),a(.35,-.25,-.9)),rightArm:W(s.rShoulder,a(-o,l,h),a(-.35,-.25,-.9)),leftLeg:G(s.lHip,a(.18,c,0),a(.15,.1,1),a(.1,u,.94)),rightLeg:G(s.rHip,a(-.18,c,0),a(-.15,.1,1),a(-.1,u,.94)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"forward-lunge":{id:"forward-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=je(a(0,.79,0),a(0,.56,.08),i),t=a(0,e.y+.45,e.z+E(.01,.04,i)),n=a(0,t.y+.2,t.z+.02),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=a(.24,E(.95,.86,i),E(.06,.24,i)),o=a(-.24,E(.95,.86,i),E(.06,.24,i));return{...r,leftArm:W(r.lShoulder,s,a(.22,-.5,-.85)),rightArm:W(r.rShoulder,o,a(-.22,-.5,-.85)),leftLeg:G(r.lHip,a(.15,E(P.footSoleY,.11,i),-.32),a(.05,.1,1),a(0,0,1)),rightLeg:G(r.rHip,a(-.15,P.footSoleY,.34),a(-.05,.15,1),a(0,0,1)),cameraPreset:"three-quarter",prop:{kind:"none"}}}}},vx={"goblet-squat":{id:"goblet-squat",cameraPreset:"three-quarter",computePose:i=>{const e=E(.85,.48,i),t=E(0,-.2,i),n=E(.02,.13,i),s=e+Math.sqrt(Math.max(.04,.46**2-n**2))-.1,o=t+n+.24;return Ot({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.22,leftHand:a(.075,s,o),rightHand:a(-.075,s,o),leftPole:a(.42,-.82,.36),rightPole:a(-.42,-.82,.36),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1}})}},"sumo-squat":{id:"sumo-squat",cameraPreset:"front",computePose:i=>{const e=E(.81,.48,i),t=E(0,-.15,i),n=E(.02,.14,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=Math.max(.28,r-.48),o=t+n+.18;return Ot({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.34,leftHand:a(.08,s,o),rightHand:a(-.08,s,o),leftPole:a(.75,-.15,-.62),rightPole:a(-.75,-.15,-.62),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:1}})}},"db-front-squat":{id:"db-front-squat",cameraPreset:"three-quarter",computePose:i=>{const e=E(.85,.48,i),t=E(0,-.2,i),n=E(.02,.13,i),s=e+Math.sqrt(Math.max(.04,.46**2-n**2))+.04,o=t+n+.18;return Ot({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:a(.22,s,o),rightHand:a(-.22,s,o),leftPole:a(.32,-.58,.74),rightPole:a(-.32,-.58,.74),leftDumbbellAxis:a(0,0,1),rightDumbbellAxis:a(0,0,1),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},"db-forward-lunge":{id:"db-forward-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(-.18,.08,i),E(.85,.54,i),0),t=a(e.x+E(0,.05,i),e.y+.455,0),n=a(t.x+.02,t.y+P.neckHeadOffset,0),r=wt(e,t,n,a(1,0,0)),s=a(-.24,E(P.footSoleY,.09,i),-.12),o=a(E(-.12,.36,i),P.footSoleY+Math.sin(i*Math.PI)*.05,.12),l=Math.max(.24,t.y-.48);return{...r,leftArm:W(r.lShoulder,a(e.x+.03,l,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:W(r.rShoulder,a(e.x+.03,l,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(r.lHip,s,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,o,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"db-side-lunge":{id:"db-side-lunge",cameraPreset:"front",computePose:i=>{const e=E(0,-.28,i),t=E(.8,.56,i),n=E(0,-.14,i),r=E(.02,.16,i),s=t+Math.sqrt(Math.max(.04,.46**2-r**2)),o=a(e,t,n),l=a(e,s,n+r),h=a(e,s+P.neckHeadOffset,n+r+.02),c=Fe({pelvis:o,chest:l,head:h,pelvisForward:a(0,0,1)}),u=Math.max(.32,s-.46),d=n+r+.14;return{...c,leftArm:W(c.lShoulder,a(e+.24,u,d),a(.45,-.2,-.85),a(0,0,1)),rightArm:W(c.rShoulder,a(e-.24,u,d),a(-.45,-.2,-.85),a(0,0,1)),leftLeg:G(c.lHip,a(.41,P.footSoleY,0),a(.25,.08,.96),a(0,0,1)),rightLeg:G(c.rHip,a(-.41,P.footSoleY,0),a(-.25,.08,.96),a(0,0,1)),cameraPreset:"front",prop:{kind:"dumbbells",count:2}}}},"split-squat":{id:"split-squat",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(-.02,-.04,i),E(.8,.5,i),0),t=a(e.x+.03,e.y+.455,0),n=a(t.x+.02,t.y+P.neckHeadOffset,0),r=wt(e,t,n,a(1,0,0)),s=a(.26,P.footSoleY,.13),o=a(-.34,E(.09,.1,i),-.13),l=Math.max(.24,t.y-.48);return{...r,leftArm:W(r.lShoulder,a(e.x+.03,l,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:W(r.rShoulder,a(e.x+.03,l,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(r.lHip,o,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,s,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"single-leg-rdl":{id:"single-leg-rdl",cameraPreset:"side",computePose:i=>{const e=E(.08,1.32,i),t=a(E(-.02,-.1,i),E(.85,.8,i),0),n=a(t.x+Math.sin(e)*P.torsoLength,t.y+Math.cos(e)*P.torsoLength,0),r=a(n.x+Math.sin(e)*P.neckHeadOffset,n.y+Math.cos(e)*P.neckHeadOffset,0),s=wt(t,n,r,a(Math.cos(e),-Math.sin(e)*.7,0)),o=E(.08,1.3,i),l=.8,h=a(s.lHip.x-Math.sin(o)*l,Math.max(P.footSoleY+.02,s.lHip.y-Math.cos(o)*l),-.12),c=a(Math.cos(o),-Math.sin(o),0),u=n.x+.02,d=Math.max(.28,n.y-.5);return{...s,leftArm:W(s.lShoulder,a(u,d,-.19),a(-.5,.2,-.8),a(0,0,1)),rightArm:W(s.rShoulder,a(u,d,.19),a(-.5,.2,.8),a(0,0,1)),leftLeg:G(s.lHip,h,c,c),rightLeg:G(s.rHip,a(0,P.footSoleY,.12),a(1,.08,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"db-calf-raise":{id:"db-calf-raise",cameraPreset:"side",computePose:i=>{const e=E(0,.075,i),t=e*.25,n=a(-.02+t,.85+e,0),r=a(-.01+t,1.31+e,0),s=a(t,1.52+e,0),o=wt(n,r,s,a(1,0,0)),l=E(0,.02,i),h=P.footSoleY+e,c=i*.52,u=a(Math.cos(c),-Math.sin(c),0),d=r.y-.5;return{...o,leftArm:W(o.lShoulder,a(n.x+.02,d,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:W(o.rShoulder,a(n.x+.02,d,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(o.lHip,a(l,h,-.13),a(1,.05,0),u),rightLeg:G(o.rHip,a(l,h,.13),a(1,.05,0),u),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"db-thruster":{id:"db-thruster",cameraPreset:"three-quarter",computePose:i=>{const e=E(.5,.85,i),t=E(-.19,0,i),n=E(.13,.02,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=E(.26,.22,i),o=E(r+.04,r+.47,i),l=E(t+n+.16,.04,i);return Ot({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:a(s,o,l),rightHand:a(-s,o,l),leftPole:a(.7,-.55,.42),rightPole:a(-.7,-.55,.42),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},woodchopper:{id:"woodchopper",cameraPreset:"front",computePose:i=>{const e=E(.74,.85,i),t=E(-.08,0,i),n=E(.1,.02,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=E(-.42,.42,i),o=a(0,e,t),l=a(0,r,t+n),h=a(0,r+P.neckHeadOffset,t+n+.02),c=Fe({pelvis:o,chest:l,head:h,pelvisForward:Le(a(Math.sin(s*.35),0,Math.cos(s*.35))),chestForward:Le(a(Math.sin(s),0,Math.cos(s))),headForward:Le(a(Math.sin(s*.85),E(-.12,.12,i),Math.cos(s*.85)))}),u=a(E(-.24,.24,i),E(.84,1.52,i),.28),d=We(u,a(.06,.03,.01)),f=We(u,a(-.06,-.03,-.01));return{...c,leftArm:W(c.lShoulder,d,a(.45,-.8,.25),a(1,0,0)),rightArm:W(c.rShoulder,f,a(-.45,-.8,.25),a(1,0,0)),leftLeg:G(c.lHip,a(.24,P.footSoleY,0),a(.15,.08,.98),a(0,0,1)),rightLeg:G(c.rHip,a(-.24,P.footSoleY,0),a(-.15,.08,.98),a(0,0,1)),cameraPreset:"front",prop:{kind:"dumbbells",count:1}}}}};function eh(i){const e=Le(vt(i.hand,i.elbow),a(0,-1,0));return Le(a(0,e.z,-e.y),a(0,0,1))}const Sx={"hammer-curl":{id:"hammer-curl",cameraPreset:"three-quarter",computePose:i=>{const e=E(.18,2.38,i),t=1.01,n=E(.01,.08,i),r=P.forearm,s=a(E(.26,.23,i),t-Math.cos(e)*r,n+Math.sin(e)*r),o=a(E(-.26,-.23,i),t-Math.cos(e)*r,n+Math.sin(e)*r),l=Ot({leftHand:s,rightHand:o,leftPole:a(.25,-.65,-.7),rightPole:a(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}});return l.leftArm.dumbbellAxis=eh(l.leftArm),l.rightArm.dumbbellAxis=eh(l.rightArm),l}},"arnold-press":{id:"arnold-press",cameraPreset:"three-quarter",computePose:i=>{const e=Ya(0,.55,i),t=Ya(.25,1,i),n=E(.21,.34,e)-t*.1,r=E(1.36,1.81,t),s=E(.26,.04,e),o=e*Math.PI*.42,l=a(Math.cos(o),0,Math.sin(o)),h=a(-Math.cos(o),0,Math.sin(o));return Ot({leftHand:a(n,r,s),rightHand:a(-n,r,s),leftPole:a(E(.28,.72,e),-.78,E(.35,-.25,e)),rightPole:a(E(-.28,-.72,e),-.78,E(.35,-.25,e)),leftDumbbellAxis:l,rightDumbbellAxis:h,cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},"db-push-press":{id:"db-push-press",cameraPreset:"three-quarter",computePose:i=>{const e=E(.73,.85,i),t=E(.27,.22,i),n=E(1.24,1.81,i),r=E(.09,.04,i);return Ot({pelvisY:e,stanceHalfW:.17,leftHand:a(t,n,r),rightHand:a(-t,n,r),leftPole:a(E(.65,.55,i),-.78,E(.15,-.25,i)),rightPole:a(E(-.65,-.55,i),-.78,E(.15,-.25,i)),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(-1,0,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},"floor-fly":{id:"floor-fly",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(.22,1.46,i),o=.5,l=t.y+.06+Math.sin(s)*o,h=.16+Math.cos(s)*o;return{...r,leftArm:W(r.lShoulder,a(-.37,l,-h),a(.1,-.92,-.35),a(1,0,0)),rightArm:W(r.rShoulder,a(-.37,l,h),a(.1,-.92,.35),a(1,0,0)),leftLeg:G(r.lHip,a(.54,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,P.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"db-pullover":{id:"db-pullover",cameraPreset:"floor-low",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(1.45,2.72,i),o=.525,l=t.x+Math.cos(s)*o,h=Math.max(.24,t.y+.06+Math.sin(s)*o);return{...r,leftArm:W(r.lShoulder,a(l,h,-.08),a(.2,-.45,-.86),a(0,0,1)),rightArm:W(r.rShoulder,a(l,h,.08),a(.2,-.45,.86),a(0,0,1)),leftLeg:G(r.lHip,a(.54,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,P.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"dumbbells",count:1}}}},"rear-delt-fly":{id:"rear-delt-fly",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.16,.81,0),t=a(.24,1.04,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=E(.16,1.48,i),o=.49,l=E(.24,.2,i),h=t.y-Math.cos(s)*o,c=.17+Math.sin(s)*o;return{...r,leftArm:W(r.lShoulder,a(l,h,-c),a(-.4,.82,-.4),a(1,0,0)),rightArm:W(r.rShoulder,a(l,h,c),a(-.4,.82,.4),a(1,0,0)),leftLeg:G(r.lHip,a(.02,P.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.02,P.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"upright-row":{id:"upright-row",cameraPreset:"front",computePose:i=>{const e=E(.15,.17,i),t=E(.79,1.24,i),n=E(.15,.19,i);return Ot({leftHand:a(e,t,n),rightHand:a(-e,t,n),leftPole:a(.86,E(.05,.55,i),-.22),rightPole:a(-.86,E(.05,.55,i),-.22),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(-1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"db-shrug":{id:"db-shrug",cameraPreset:"front",computePose:i=>{const e=E(0,.036,i),t=a(0,.85,0),n=a(0,1.31+e,0),r=a(0,1.52,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)}),o=.78+E(0,.075,i);return{...s,leftArm:W(s.lShoulder,a(.27,o,.02),a(.3,-.5,-.8),a(0,0,1)),rightArm:W(s.rShoulder,a(-.27,o,.02),a(-.3,-.5,-.8),a(0,0,1)),leftLeg:G(s.lHip,a(.16,P.footSoleY,0),a(0,0,1),a(0,0,1)),rightLeg:G(s.rHip,a(-.16,P.footSoleY,0),a(0,0,1),a(0,0,1)),cameraPreset:"front",prop:{kind:"dumbbells",count:2}}}},"tricep-kickback":{id:"tricep-kickback",cameraPreset:"side",computePose:i=>{const e=a(-.16,.81,0),t=a(.24,1.04,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=E(.12,1.48,i),o=-.02,l=.96,h=P.forearm,c=o-Math.sin(s)*h,u=l-Math.cos(s)*h;return{...r,leftArm:W(r.lShoulder,a(c,u,-.22),a(-.78,.62,-.18),a(0,0,1)),rightArm:W(r.rShoulder,a(c,u,.22),a(-.78,.62,.18),a(0,0,1)),leftLeg:G(r.lHip,a(.02,P.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.02,P.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"skull-crusher":{id:"skull-crusher",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(-.56,-.4,i),o=E(.28,.61,i),l=E(.2,.18,i);return{...r,leftArm:W(r.lShoulder,a(s,o,-l),a(.92,.34,-.16),a(1,0,0)),rightArm:W(r.rShoulder,a(s,o,l),a(.92,.34,.16),a(1,0,0)),leftLeg:G(r.lHip,a(.54,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,P.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"single-arm-row":{id:"single-arm-row",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.14,.78,0),t=a(.24,1.04,0),n=a(.41,1.16,0),r=wt(e,t,n,a(.82,-.5,0)),s=a(.22,.62,-.22),o=a(E(.24,.02,i),E(.54,.84,i),.24);return{...r,leftArm:W(r.lShoulder,s,a(-.4,.35,-.85),a(1,0,0)),rightArm:W(r.rShoulder,o,a(-.75,.65,.22),a(1,0,0)),leftLeg:G(r.lHip,a(.18,P.footSoleY,-.15),a(1,.15,0),a(1,0,0)),rightLeg:G(r.rHip,a(-.34,P.footSoleY,.16),a(1,.15,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1,hand:"right"}}}},"renegade-row":{id:"renegade-row",cameraPreset:"floor-three-quarter",computePose:(i,e)=>{const t=a(-.32,.54,0),n=a(.12,.44,0),r=a(-.52,.6,0),s=Fe({pelvis:n,chest:t,head:r,pelvisForward:a(0,-1,0),headForward:a(-.4,-.9,0)}),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,l=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,h=je(a(-.32,P.handFloorY,.2),a(-.08,.44,.25),o),c=je(a(-.32,P.handFloorY,-.2),a(-.08,.44,-.25),l);return{...s,leftArm:W(s.lShoulder,h,a(.82,.35,.3),a(1,0,0)),rightArm:W(s.rShoulder,c,a(.82,.35,-.3),a(1,0,0)),leftLeg:G(s.lHip,a(.86,.08,.22),a(0,-.5,.2),a(-.2,-.98,0)),rightLeg:G(s.rHip,a(.86,.08,-.22),a(0,-.5,-.2),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}}},yx={"floor-press":{id:"floor-press",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(.32,.59,i),o=E(.26,.18,i);return{...r,leftArm:W(r.lShoulder,a(-.37,s,-o),a(.2,-.9,-.5),a(0,0,1)),rightArm:W(r.rShoulder,a(-.37,s,o),a(.2,-.9,.5),a(0,0,1)),leftLeg:G(r.lHip,a(.54,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,P.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"glute-bridge":{id:"glute-bridge",cameraPreset:"floor-low",computePose:i=>{const e=a(-.4,.1,0),t=a(E(.06,.04,i),E(.09,.33,i),0),n=a(E(-.6,-.57,i),E(.108,.26,i),0),r=wt(t,e,n,a(.2,.98,0));return{...r,leftArm:W(r.lShoulder,a(t.x-.04,t.y+.22,-.14),a(.05,-.9,-.4),a(0,0,1)),rightArm:W(r.rShoulder,a(t.x-.04,t.y+.22,.14),a(.05,-.9,.4),a(0,0,1)),leftLeg:G(r.lHip,a(.54,P.footSoleY,-.14),a(.15,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,P.footSoleY,.14),a(.15,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"dumbbells",count:1}}}},crunch:{id:"crunch",cameraPreset:"floor-low",computePose:i=>{const e=E(.02,.72,i),t=a(.06,.09,0),n=a(t.x-Math.cos(e)*P.torsoLength,t.y+Math.sin(e)*P.torsoLength,0),r=a(n.x-Math.cos(e+.35)*P.neckHeadOffset,Math.max(.108,n.y+Math.sin(e+.35)*P.neckHeadOffset),0),s=wt(t,n,r,a(Math.sin(e+.3),.9,0));return{...s,leftArm:W(s.lShoulder,a(r.x+.03,r.y+.02,-.14),a(.3,.5,-.8)),rightArm:W(s.rShoulder,a(r.x+.03,r.y+.02,.14),a(.3,.5,.8)),leftLeg:G(s.lHip,a(.54,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(s.rHip,a(.54,P.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"leg-raise":{id:"leg-raise",cameraPreset:"floor-low",computePose:i=>{const e=a(-.08,.09,0),t=a(-.54,.095,0),n=a(-.74,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(.12,1.46,i),o=.8,l=e.x+Math.cos(s)*o,h=Math.max(.11,e.y+Math.sin(s)*o),c=a(-Math.sin(s)*.4,Math.cos(s),0);return{...r,leftArm:W(r.lShoulder,a(-.05,P.handFloorY,-.22),a(0,.1,-1)),rightArm:W(r.rShoulder,a(-.05,P.handFloorY,.22),a(0,.1,1)),leftLeg:G(r.lHip,a(l,h,-.1),a(-.6,.8,0),c),rightLeg:G(r.rHip,a(l,h,.1),a(-.6,.8,0),c),cameraPreset:"floor-low",prop:{kind:"none"}}}},"russian-twist":{id:"russian-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(-.85,.85,i),t=a(0,.09,-.05),n=a(0,.42,-.36),r=a(0,.61,-.42),s=Le(a(0,.685,.728)),o=Le(We(a(Math.sin(e),0,0),a(0,s.y*Math.cos(e),s.z*Math.cos(e)))),l=Fe({pelvis:t,chest:n,head:r,pelvisForward:s,chestForward:o,headForward:Le(a(Math.sin(e*.6),-.1,Math.cos(e*.6)))}),h=a(Math.sin(e)*.32,.44,-.09+Math.cos(e)*.08),c=We(h,a(.06,.01,0)),u=We(h,a(-.06,-.01,0));return{...l,leftArm:W(l.lShoulder,c,a(.55,-.75,-.35),a(0,1,0)),rightArm:W(l.rShoulder,u,a(-.55,-.75,-.35),a(0,1,0)),leftLeg:G(l.lHip,a(.14,P.footSoleY,.56),a(.1,1,0),a(0,.75,.66)),rightLeg:G(l.rHip,a(-.14,P.footSoleY,.56),a(-.1,1,0),a(0,.75,.66)),cameraPreset:"floor-three-quarter",matAxis:"z",prop:{kind:"dumbbells",count:1}}}},"dead-bug":{id:"dead-bug",cameraPreset:"floor-low",computePose:i=>{const e=a(.06,.09,0),t=a(-.4,.095,0),n=a(-.6,.108,0),r=wt(e,t,n,a(0,1,0)),s=a(E(-.38,-.84,i),E(.6,.18,i),.18),o=a(-.38,.6,-.18),l=a(E(.42,.84,i),E(.42,.14,i),-.12),h=a(.42,.42,.12);return{...r,leftArm:W(r.lShoulder,o,a(.2,.3,-.9)),rightArm:W(r.rShoulder,s,a(-.1,-.4,.8)),leftLeg:G(r.lHip,l,a(-.15,1,0),a(.2,.98,0)),rightLeg:G(r.rHip,h,a(-.3,1,0),a(.8,.5,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"plank-tap":{id:"plank-tap",cameraPreset:"floor-three-quarter",computePose:(i,e)=>{const t=a(-.32,.54,0),n=a(.12,.44,0),r=a(-.52,.6,0),s=Fe({pelvis:n,chest:t,head:r,pelvisForward:a(0,-1,0),headForward:a(-.4,-.9,0)}),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,l=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,h=je(a(-.32,P.handFloorY,.19),a(-.34,.46,-.11),o),c=je(a(-.32,P.handFloorY,-.19),a(-.34,.46,.11),l);return{...s,leftArm:W(s.lShoulder,h,a(.45,-.82,.35)),rightArm:W(s.rShoulder,c,a(.45,-.82,-.35)),leftLeg:G(s.lHip,a(.86,.08,.16),a(0,-.5,.2),a(-.2,-.98,0)),rightLeg:G(s.rHip,a(.86,.08,-.16),a(0,-.5,-.2),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"push-up":{id:"push-up",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.07,i),t=E(.54,.22,i),n=E(.42,.18,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:W(l.lShoulder,a(-.32,P.handFloorY,.24),a(.65,.35,.7)),rightArm:W(l.rShoulder,a(-.32,P.handFloorY,-.24),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"bird-dog":{id:"bird-dog",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.22,.48,0),t=a(.24,.47,0),n=a(-.42,.53,0),r=Fe({pelvis:t,chest:e,head:n,pelvisForward:a(0,-1,0),headForward:a(-.5,-.85,0)}),s=je(a(-.22,P.handFloorY,-.18),a(-.74,.52,-.16),i),o=je(a(.56,P.footSoleY,.12),a(1.02,.5,.11),i);return{...r,leftArm:W(r.lShoulder,a(-.22,P.handFloorY,.18),a(.5,0,.8)),rightArm:W(r.rShoulder,s,a(.2,-.9,-.4)),leftLeg:G(r.lHip,o,a(-.2,-.95,0),a(.95,-.25,0)),rightLeg:G(r.rHip,a(.56,P.footSoleY,-.12),a(-.25,-.95,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},superman:{id:"superman",cameraPreset:"floor-low",computePose:i=>{const e=E(0,.17,i),t=a(.08,.09,0),n=a(-.37,.095+e,0),r=a(-.56,.115+e*1.35,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,-1,0),headForward:a(-.65,-.76,0)}),o=Math.max(P.handFloorY,.05+e*1.9),l=Math.max(P.footSoleY,.05+e*1.5);return{...s,leftArm:W(s.lShoulder,a(-.84,o,.22),a(0,-.3,.95)),rightArm:W(s.rShoulder,a(-.84,o,-.22),a(0,-.3,-.95)),leftLeg:G(s.lHip,a(.89,l,.13),a(0,-.9,.2),a(1,.2,0)),rightLeg:G(s.rHip,a(.89,l,-.13),a(0,-.9,-.2),a(1,.2,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}};function th(i,e,t,n){return Fe({pelvis:i,chest:e,head:t,pelvisForward:n,chestForward:n,headForward:n})}const bx={"lunge-and-reach":{id:"lunge-and-reach",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(.12,-.05,i),E(.85,.56,i),0),t=a(e.x+E(0,-.02,i),e.y+.455,0),n=a(t.x+E(.02,-.01,i),t.y+P.neckHeadOffset,0),r=th(e,t,n,a(1,E(0,.16,i),0)),s=a(.18,P.footSoleY,.12),o=a(E(.06,-.45,i),E(P.footSoleY,.095,i),-.12),l=E(-1.42,1.48,i),h=.48,c=t.x+Math.cos(l)*h*.72,u=t.y+Math.sin(l)*h;return{...r,leftArm:W(r.lShoulder,a(c,u,-.22),a(.2,-.35,-.92)),rightArm:W(r.rShoulder,a(c,u,.22),a(.2,-.35,.92)),leftLeg:G(r.lHip,o,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,s,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"table-twist":{id:"table-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(E(0,.05,i),E(.22,.38,i),0),t=E(.62,.18,i),n=a(e.x-Math.cos(t)*P.torsoLength,e.y+Math.sin(t)*P.torsoLength,0),r=a(n.x-Math.cos(t)*P.neckHeadOffset*.45,n.y+Math.max(.16,Math.sin(t)*P.neckHeadOffset),0),s=a(Math.sin(t),Math.cos(t),0),o=E(0,.42,i),l=We(Je(s,Math.cos(o)),a(0,0,Math.sin(o))),h=We(Je(l,.8),a(.35,.2,.15)),c=Fe({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:l,headForward:h}),u=a(E(-.38,-.42,i),P.handFloorY,-.18),d=E(-.55,1.32,i),f=a(c.rShoulder.x+Math.cos(d)*.34,c.rShoulder.y+Math.sin(d)*.42,c.rShoulder.z+E(.18,-.06,i));return{...c,leftArm:W(c.lShoulder,u,a(-.75,.1,-.65)),rightArm:W(c.rShoulder,f,a(-.25,-.35,.9)),leftLeg:G(c.lHip,a(.54,P.footSoleY,-.14),a(.35,.94,0),a(1,0,0)),rightLeg:G(c.rHip,a(.54,P.footSoleY,.14),a(.35,.94,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"glute-stretch":{id:"glute-stretch",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.04,.08,0),t=a(e.x-P.torsoLength,.08,0),n=a(t.x-P.neckHeadOffset,.09,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,1,0),chestForward:a(0,1,0),headForward:a(.22,.97,0)}),s=a(E(.52,.38,i),E(.14,.42,i),-.14),o=a(E(.18,.06,i),E(.46,.56,i),-.08),l=a(E(-.02,-.08,i),E(.24,.36,i),-.2),h=a(E(-.02,-.08,i),E(.24,.36,i),.08);return{...r,leftArm:W(r.lShoulder,l,a(.1,-.45,-.88)),rightArm:W(r.rShoulder,h,a(.1,-.45,.88)),leftLeg:G(r.lHip,s,a(.15,.98,-.08),a(.92,.38,0)),rightLeg:G(r.rHip,o,a(.12,.32,.94),a(.2,.95,-.2)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"leg-swings":{id:"leg-swings",cameraPreset:"side",computePose:(i,e)=>{const t=Math.sin(e*Math.PI*2),n=a(0,.86,0),r=a(-t*.025,1.32,0),s=a(r.x+.01,r.y+P.neckHeadOffset,0),o=th(n,r,s,a(1,0,0)),l=t*.78,h=.77,c=a(o.rHip.x+Math.sin(l)*h,Math.max(.09,o.rHip.y-Math.cos(l)*h),.12);return{...o,leftArm:W(o.lShoulder,a(.04,.92,-.28),a(-.35,-.1,-.93)),rightArm:W(o.rShoulder,a(.04,.92,.28),a(-.35,-.1,.93)),leftLeg:G(o.lHip,a(0,P.footSoleY,-.12),a(1,.08,0),a(1,0,0)),rightLeg:G(o.rHip,c,a(Math.cos(l),Math.sin(l)*.3+.15,0),a(Math.cos(l),Math.sin(l)*.5,0)),cameraPreset:"side",prop:{kind:"none"}}}}};function nh(){const t=a(.04,.09,0),n=a(t.x-Math.cos(.36)*P.torsoLength,t.y+Math.sin(.36)*P.torsoLength,0),r=a(n.x-Math.cos(.68)*P.neckHeadOffset,n.y+Math.sin(.68)*P.neckHeadOffset,0);return Fe({pelvis:t,chest:n,head:r,pelvisForward:a(Math.sin(.36),Math.cos(.36),0),headForward:a(.72,.69,0)})}function ih(){const i=a(.02,.175,0),e=a(-.435,.24,0),t=a(-.64,.27,0),n=Fe({pelvis:i,chest:e,head:t,pelvisForward:a(0,0,1),headForward:a(0,0,1)});return{...n,leftArm:W(n.lShoulder,a(-.24,P.handFloorY,.22),a(.1,.7,.7)),rightArm:W(n.rShoulder,a(-.66,.16,.02),a(-.75,.25,.6))}}const Ax={"roller-core-march":{id:"roller-core-march",cameraPreset:"floor-three-quarter",computePose:i=>{const e=P.rollerRadius,t=e*2+.065,n=a(.03,t,0),r=a(n.x-P.torsoLength,t+.005,0),s=a(r.x-P.neckHeadOffset,t+.015,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,1,0),headForward:a(.15,.99,0)}),l=je(a(.5,P.footSoleY,-.14),a(.42,.52,-.13),i),h=je(a(.42,.52,.13),a(.5,P.footSoleY,.14),i);return{...o,leftArm:W(o.lShoulder,a(-.04,P.handFloorY,-.3),a(.1,.2,-1)),rightArm:W(o.rShoulder,a(-.04,P.handFloorY,.3),a(.1,.2,1)),leftLeg:G(o.lHip,l,a(-.15,1,0),a(.95,.25,0)),rightLeg:G(o.rHip,h,a(-.15,1,0),a(.95,.25,0)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:a(-.2,e,0),axis:"x",rollAngle:0}}}},"pilates-hundred":{id:"pilates-hundred",cameraPreset:"floor-low",computePose:i=>{const e=nh(),t=E(.14,.28,i);return{...e,leftArm:W(e.lShoulder,a(.13,t,-.22),a(0,-1,-.25)),rightArm:W(e.rShoulder,a(.13,t,.22),a(0,-1,.25)),leftLeg:G(e.lHip,a(.65,.62,-.09),a(-.6,.8,0),a(.76,.65,0)),rightLeg:G(e.rHip,a(.65,.62,.09),a(-.6,.8,0),a(.76,.65,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"single-leg-stretch":{id:"single-leg-stretch",cameraPreset:"floor-low",computePose:i=>{const e=nh(),t=a(E(.18,.76,i),E(.34,.45,i),-.11),n=a(E(.76,.18,i),E(.45,.34,i),.11),r=G(e.lHip,t,a(-.5,.86,0),a(.95,.3,0)),s=G(e.rHip,n,a(-.5,.86,0),a(.95,.3,0)),o=We(je(r.knee,r.ankle,.35),a(0,.09,-.09)),l=We(je(r.knee,r.ankle,.12),a(0,.11,.08)),h=We(je(s.knee,s.ankle,.12),a(0,.11,-.08)),c=We(je(s.knee,s.ankle,.35),a(0,.09,.09)),u=a(0,Math.sin(i*Math.PI)*.1,0),d=We(je(o,h,i),u),f=We(je(l,c,i),u);return{...e,leftArm:W(e.lShoulder,d,a(-.2,-.4,-.9)),rightArm:W(e.rShoulder,f,a(-.2,-.4,.9)),leftLeg:r,rightLeg:s,cameraPreset:"floor-low",prop:{kind:"none"}}}},"swan-prep":{id:"swan-prep",cameraPreset:"floor-low",computePose:i=>{const e=E(.05,.56,i),t=e+E(.05,.18,i),n=a(-.04,.085,0),r=a(n.x+Math.cos(e)*P.torsoLength,n.y+Math.sin(e)*P.torsoLength,0),s=a(r.x+Math.cos(t)*P.neckHeadOffset,r.y+Math.sin(t)*P.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,-1,0),chestForward:a(Math.sin(e),-Math.cos(e),0),headForward:a(Math.sin(t),-Math.cos(t),0)});return{...o,leftArm:W(o.lShoulder,a(.35,P.handFloorY,-.23),a(-.85,.45,-.25)),rightArm:W(o.rShoulder,a(.35,P.handFloorY,.23),a(-.85,.45,.25)),leftLeg:G(o.lHip,a(-.848,.055,-.11),a(0,-1,0),a(-1,-.1,0)),rightLeg:G(o.rHip,a(-.848,.055,.11),a(0,-1,0),a(-1,-.1,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"side-leg-lift":{id:"side-leg-lift",cameraPreset:"floor-three-quarter",computePose:i=>{const e=ih(),t=.805,n=E(-.04,.62,i),r=a(e.lHip.x+Math.cos(n)*t,e.lHip.y+Math.sin(n)*t,.02);return{...e,leftLeg:G(e.lHip,r,a(0,0,1),a(.05,0,1)),rightLeg:G(e.rHip,a(.81,.055,.02),a(0,0,1),a(.1,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"spine-twist":{id:"spine-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(-.62,.62,i),t=a(0,.09,-.1),n=a(0,t.y+P.torsoLength,-.1),r=a(0,n.y+P.neckHeadOffset,-.1),s=a(Math.sin(e),0,Math.cos(e)),o=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),chestForward:s,headForward:s}),l=a(Math.cos(e),0,-Math.sin(e)),h=We(o.lShoulder,We(Je(l,.525),a(0,.08,0))),c=We(o.rShoulder,We(Je(l,-.525),a(0,.08,0))),u=a(-Math.sin(e)*.96,-.08,-Math.cos(e)*.96);return{...o,leftArm:W(o.lShoulder,h,u),rightArm:W(o.rShoulder,c,u),leftLeg:G(o.lHip,a(.14,.055,.71),a(0,1,0),a(0,.96,.28)),rightLeg:G(o.rHip,a(-.14,.055,.71),a(0,1,0),a(0,.96,.28)),cameraPreset:"floor-three-quarter",matAxis:"z",prop:{kind:"none"}}}},"clam-shell":{id:"clam-shell",cameraPreset:"floor-three-quarter",computePose:i=>{const e=ih(),t=E(.08,1.05,i),n=a(.14,Math.sin(t),Math.cos(t));return{...e,leftLeg:G(e.lHip,a(.34,.305,-.04),n,a(.2,Math.sin(t),Math.cos(t))),rightLeg:G(e.rHip,a(.32,.06,-.04),a(.15,-.05,1),a(.2,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"band",mode:"knees"}}}},swimming:{id:"swimming",cameraPreset:"floor-low",computePose:i=>{const e=a(-.04,.085,0),t=a(.415,.145,0),n=a(.62,.19,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,-1,0),chestForward:a(.13,-.99,0),headForward:a(.32,-.95,0)}),s=E(.11,.3,i),o=E(.3,.11,i),l=E(.27,.08,i),h=E(.08,.27,i);return{...r,leftArm:W(r.lShoulder,a(.92,s,-.17),a(0,-.45,-.89)),rightArm:W(r.rShoulder,a(.92,o,.17),a(0,-.45,.89)),leftLeg:G(r.lHip,a(-.835,l,-.11),a(0,-1,0),a(-.98,-.18,0)),rightLeg:G(r.rHip,a(-.835,h,.11),a(0,-1,0),a(-.98,-.18,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"cat-cow":{id:"cat-cow",cameraPreset:"floor-low",computePose:i=>{const e=a(E(-.26,-.24,i),E(.405,.412,i),0),t=E(-.14,-.02,i),n=a(e.x+Math.cos(t)*P.torsoLength,e.y+Math.sin(t)*P.torsoLength,0),r=E(.55,-.82,i),s=a(n.x+Math.cos(r)*P.neckHeadOffset,n.y+Math.sin(r)*P.neckHeadOffset,0),o=je(a(.88,-.47,0),a(-.55,-.84,0),i),l=Fe({pelvis:e,chest:n,head:s,pelvisForward:a(0,-1,0),chestForward:a(Math.sin(t),-Math.cos(t),0),headForward:o});return{...l,leftArm:W(l.lShoulder,a(.22,P.handFloorY,-.17),a(-.8,.1,-.55)),rightArm:W(l.rShoulder,a(.22,P.handFloorY,.17),a(-.8,.1,.55)),leftLeg:G(l.lHip,a(-.7,.055,-.13),a(.85,-.52,0),a(-1,0,0)),rightLeg:G(l.rHip,a(-.7,.055,.13),a(.85,-.52,0),a(-1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"worlds-greatest-stretch":{id:"worlds-greatest-stretch",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.08,.29,-.02),t=E(.14,.24,i),n=a(e.x+Math.cos(t)*P.torsoLength,e.y+Math.sin(t)*P.torsoLength,-.02),r=a(n.x+Math.cos(t)*P.neckHeadOffset,n.y+Math.sin(t)*P.neckHeadOffset,-.02),s=a(Math.sin(t),-Math.cos(t),0),o=E(0,1.05,i),l=We(Je(s,Math.cos(o)),a(0,0,Math.sin(o))),h=We(Je(l,.85),a(0,E(0,.45,i),E(0,.25,i))),c=Fe({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:l,headForward:h}),u=E(-1.25,1.48,i),d=a(c.rShoulder.x+E(.02,-.04,i),Math.max(.16,c.rShoulder.y+Math.sin(u)*.48),c.rShoulder.z+Math.cos(u)*.46);return{...c,leftArm:W(c.lShoulder,a(.3,P.handFloorY,-.16),a(-.4,.2,-.85)),rightArm:W(c.rShoulder,d,a(-.92,-.25,-.25)),leftLeg:G(c.lHip,a(-.82,.06,-.14),a(.3,-.95,0),a(.2,-.98,0)),rightLeg:G(c.rHip,a(.34,P.footSoleY,.27),a(.62,.72,.32),a(.96,-.15,.2)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"childs-pose":{id:"childs-pose",cameraPreset:"floor-low",computePose:i=>{const e=E(0,.055,i),t=a(-.3,.255,0),n=a(t.x+.458,.26+e,0),r=a(n.x+.195,.225+e*.45,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,-1,0),chestForward:a(.01,-1,0),headForward:a(-.18,-.98,0)});return{...s,leftArm:W(s.lShoulder,a(E(.42,.45,i),P.handFloorY,-.18),a(0,-.25,-.97)),rightArm:W(s.rShoulder,a(E(.42,.45,i),P.handFloorY,.18),a(0,-.25,.97)),leftLeg:G(s.lHip,a(-.34,.055,-.12),a(.96,-.26,0),a(-1,.02,0)),rightLeg:G(s.rHip,a(-.34,.055,.12),a(.96,-.26,0),a(-1,.02,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}},Tx={"band-pull-apart":{id:"band-pull-apart",cameraPreset:"front",computePose:i=>{const e=E(.18,.64,i),t=E(.49,.22,i);return Ot({leftHand:a(e,1.36,t),rightHand:a(-e,1.36,t),leftPole:a(.32,-.08,-.94),rightPole:a(-.32,-.08,-.94),cameraPreset:"front",prop:{kind:"band",mode:"hands"}})}},"band-row":{id:"band-row",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.16,.8,0),t=a(.24,1.03,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=a(E(.2,-.02,i),E(.56,.86,i),-.22),o=a(E(.2,-.02,i),E(.56,.86,i),.22);return{...r,leftArm:W(r.lShoulder,s,a(-.75,.65,-.25)),rightArm:W(r.rShoulder,o,a(-.75,.65,.25)),leftLeg:G(r.lHip,a(.02,P.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.02,P.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"band",mode:"feet-to-hands"}}}},"band-bicep-curl":{id:"band-bicep-curl",cameraPreset:"three-quarter",computePose:i=>{const e=E(.12,2.34,i),t=1.01,n=E(.01,.08,i),r=P.forearm,s=a(E(.24,.21,i),t-Math.cos(e)*r,n+Math.sin(e)*r),o=a(E(-.24,-.21,i),t-Math.cos(e)*r,n+Math.sin(e)*r);return Ot({stanceHalfW:.2,leftHand:s,rightHand:o,leftPole:a(.25,-.65,-.7),rightPole:a(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"band",mode:"feet-to-hands"}})}},"band-kickback":{id:"band-kickback",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.22,.48,0),t=a(.24,.47,0),n=a(-.42,.53,0),r=Fe({pelvis:t,chest:e,head:n,pelvisForward:a(0,-1,0),headForward:a(-.4,-.9,0)}),s=je(a(.56,P.footSoleY,-.12),a(1,.58,-.12),i);return{...r,leftArm:W(r.lShoulder,a(-.22,P.handFloorY,.18),a(.5,0,.8)),rightArm:W(r.rShoulder,a(-.22,P.handFloorY,-.18),a(.5,0,-.8)),leftLeg:G(r.lHip,a(.56,P.footSoleY,.12),a(-.25,-.95,0),a(1,0,0)),rightLeg:G(r.rHip,s,a(-.15,-.95,0),a(.15,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"band",mode:"ankles"}}}},"wall-sit":{id:"wall-sit",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(i*Math.PI)*.014,t=-.34,n=a(t+.11,.47+e,0),r=a(t+.1,.93+e,0),s=a(t+.12,1.14+e,0),o=wt(n,r,s,a(1,0,0));return{...o,leftArm:W(o.lShoulder,a(.18,.84+e,-.16),a(0,-1,-.3)),rightArm:W(o.rShoulder,a(.18,.84+e,.16),a(0,-1,.3)),leftLeg:G(o.lHip,a(.24,P.footSoleY,-.16),a(1,.25,0),a(1,0,0)),rightLeg:G(o.rHip,a(.24,P.footSoleY,.16),a(1,.25,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"wall",center:a(t,.95,0),normal:a(1,0,0)}}}},"wall-pushup":{id:"wall-pushup",cameraPreset:"three-quarter",computePose:i=>{const t=E(.22,.39,i),n=.25,r=a(n-Math.sin(t)*.82,P.footSoleY+Math.cos(t)*.82,0),s=a(r.x-Math.sin(t)*P.torsoLength,r.y+Math.cos(t)*P.torsoLength,0),o=a(s.x-Math.sin(t)*P.neckHeadOffset,s.y+Math.cos(t)*P.neckHeadOffset,0),l=Fe({pelvis:r,chest:s,head:o,pelvisForward:a(-1,0,0),chestForward:a(-1,0,0),headForward:a(-1,-.1,0)});return{...l,leftArm:W(l.lShoulder,a(-.42+.03,1.22,.22),a(.4,-.5,.8)),rightArm:W(l.rShoulder,a(-.42+.03,1.22,-.22),a(.4,-.5,-.8)),leftLeg:G(l.lHip,a(n,P.footSoleY,.14),a(-1,0,0),a(-1,0,0)),rightLeg:G(l.rHip,a(n,P.footSoleY,-.14),a(-1,0,0),a(-1,0,0)),cameraPreset:"three-quarter",prop:{kind:"wall",center:a(-.42,.95,0),normal:a(1,0,0)}}}},"wall-angels":{id:"wall-angels",cameraPreset:"front",computePose:i=>{const t=E(.45,.34,i),n=E(1.36,1.76,i);return Ot({pelvisY:.83,pelvisZ:-.16+.11,stanceHalfW:.17,leftHand:a(t,n,-.16+.06),rightHand:a(-t,n,-.16+.06),leftPole:a(.85,-.55,-.15),rightPole:a(-.85,-.55,-.15),cameraPreset:"front",prop:{kind:"wall",center:a(0,.95,-.16),normal:a(0,0,1)}})}},"roller-thoracic":{id:"roller-thoracic",cameraPreset:"floor-three-quarter",computePose:i=>{const t=P.rollerRadius,n=E(.32,-.2,i),r=a(.14,.09,0),s=a(-.22-.1,t*2+.07+Math.sin(n)*.16,0),o=a(s.x-Math.cos(n)*P.neckHeadOffset,Math.max(.11,s.y+Math.sin(n)*P.neckHeadOffset),0),l=wt(r,s,o,a(Math.sin(n+.35),.95,0));return{...l,leftArm:W(l.lShoulder,a(o.x+.04,o.y+.02,-.13),a(.2,.5,-.8)),rightArm:W(l.rShoulder,a(o.x+.04,o.y+.02,.13),a(.2,.5,.8)),leftLeg:G(l.lHip,a(.62,P.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(l.rHip,a(.62,P.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:a(-.22,t,0),axis:"z",rollAngle:i*1.1}}}},"roller-quad":{id:"roller-quad",cameraPreset:"floor-low",computePose:i=>{const e=E(-.16,.16,i),t=P.rollerRadius,n=a(-.34+e,.31,0),r=a(.11+e,.23,0),s=a(-.52+e,.35,0),o=Fe({pelvis:r,chest:n,head:s,pelvisForward:a(0,-1,0),headForward:a(-.5,-.85,0)});return{...o,leftArm:W(o.lShoulder,a(-.5+e,P.handFloorY,.16),a(.2,-1,.2)),rightArm:W(o.rShoulder,a(-.5+e,P.handFloorY,-.16),a(.2,-1,-.2)),leftLeg:G(o.lHip,a(.86+e,.14,.13),a(0,-1,0),a(.4,-.9,0)),rightLeg:G(o.rHip,a(.86+e,.14,-.13),a(0,-1,0),a(.4,-.9,0)),cameraPreset:"floor-low",prop:{kind:"foam-roller",position:a(.32,t,0),axis:"z",rollAngle:-e/t}}}},"roller-glute":{id:"roller-glute",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(-.12,.12,i),t=P.rollerRadius,n=a(.02+e,t*2+.08,0),r=a(-.2+e,n.y+.4,0),s=a(-.28+e,r.y+.19,0),o=wt(n,r,s,a(.95,-.2,0));return{...o,leftArm:W(o.lShoulder,a(-.34+e,P.handFloorY,-.18),a(-.5,.2,-.8)),rightArm:W(o.rShoulder,a(-.34+e,P.handFloorY,.18),a(-.5,.2,.8)),leftLeg:G(o.lHip,a(.5+e,P.footSoleY,-.14),a(.1,1,0),a(1,0,0)),rightLeg:G(o.rHip,a(.34+e,.42,.04),a(.2,.7,.7),a(.85,.35,-.38)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:a(.02,t,0),axis:"z",rollAngle:e/t}}}}},wx={"overhead-press":{id:"overhead-press",cameraPreset:"front",computePose:i=>{const e=a(E(.32,.21,i),E(1.36,1.78,i),E(.12,.04,i)),t=a(E(-.32,-.21,i),E(1.36,1.78,i),E(.12,.04,i));return Ot({leftHand:e,rightHand:t,leftPole:a(.75,-.5,.35),rightPole:a(-.75,-.5,.35),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"bent-row":{id:"bent-row",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.16,.8,0),t=a(.24,1.03,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=a(E(.24,.02,i),E(.55,.84,i),-.22),o=a(E(.24,.02,i),E(.55,.84,i),.22);return{...r,leftArm:W(r.lShoulder,s,a(-.75,.65,-.2),a(1,0,0)),rightArm:W(r.rShoulder,o,a(-.75,.65,.2),a(1,0,0)),leftLeg:G(r.lHip,a(-.04,P.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(-.04,P.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"bicep-curl":{id:"bicep-curl",cameraPreset:"three-quarter",computePose:i=>{const t=Ya(.12,.82,i)*(Math.PI/2),n=E(.08,2.38,i),r=1.01,s=E(.01,.08,i),o=P.forearm,l=a(E(.26,.22,i),r-Math.cos(n)*o,s+Math.sin(n)*o),h=a(E(-.26,-.22,i),r-Math.cos(n)*o,s+Math.sin(n)*o),c=Ot({leftHand:l,rightHand:h,leftPole:a(.25,-.65,-.7),rightPole:a(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}),u=(d,f)=>{const p=Le(vt(d.hand,d.elbow),a(0,-1,0)),_=Le(a(0,p.z,-p.y),a(0,0,1)),M=Le(Je(hi(_,p),f),a(f,0,0));return Le(We(Je(M,Math.sin(t)),Je(_,Math.cos(t))),a(f,0,0))};return c.leftArm.dumbbellAxis=u(c.leftArm,1),c.rightArm.dumbbellAxis=u(c.rightArm,-1),c}},"lateral-raise":{id:"lateral-raise",cameraPreset:"front",computePose:i=>{const e=E(.16,1.66,i),t=.51,n=a(.19+Math.sin(e)*t,1.32-Math.cos(e)*t,E(.05,.14,i)),r=a(-.19-Math.sin(e)*t,1.32-Math.cos(e)*t,E(.05,.14,i));return Ot({leftHand:n,rightHand:r,leftPole:a(.2,-.08,-.96),rightPole:a(-.2,-.08,-.96),leftDumbbellAxis:a(0,0,1),rightDumbbellAxis:a(0,0,1),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"front-raise":{id:"front-raise",cameraPreset:"three-quarter",computePose:(i,e)=>{const t=a(-.04,.85,0),n=a(-.03,1.31,0),r=a(-.01,1.52,0),s=wt(t,n,r,a(1,0,0)),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,l=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,h=.535,c=E(.18,1.66,o),u=E(.18,1.66,l),d=n.x+Math.sin(c)*h,f=n.y-Math.cos(c)*h,p=n.x+Math.sin(u)*h,_=n.y-Math.cos(u)*h;return{...s,leftArm:W(s.lShoulder,a(d,f,-.18),a(0,-.18,-.96),a(0,0,1)),rightArm:W(s.rShoulder,a(p,_,.18),a(0,-.18,.96),a(0,0,1)),leftLeg:G(s.lHip,a(-.02,P.footSoleY,-.14),a(1,0,0),a(1,0,0)),rightLeg:G(s.rHip,a(-.02,P.footSoleY,.14),a(1,0,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"tricep-extension":{id:"tricep-extension",cameraPreset:"three-quarter",computePose:i=>{const e=a(.06,E(1.44,1.82,i),E(-.16,.02,i)),t=a(-.06,E(1.44,1.82,i),E(-.16,.02,i));return Ot({leftHand:e,rightHand:t,leftPole:a(.25,.7,.65),rightPole:a(-.25,.7,.65),leftDumbbellAxis:a(0,1,0),rightDumbbellAxis:a(0,1,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1}})}},squat:{id:"squat",cameraPreset:"three-quarter",computePose:i=>{const e=E(.85,.49,i),t=E(0,-.22,i),n=E(.02,.18,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=Math.max(.28,r-.45);return Ot({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:a(.28,s,t+n+.08),rightHand:a(-.28,s,t+n+.08),leftPole:a(.45,-.2,-.85),rightPole:a(-.45,-.2,-.85),leftDumbbellAxis:a(0,0,1),rightDumbbellAxis:a(0,0,1),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},rdl:{id:"rdl",cameraPreset:"side",computePose:i=>{const e=E(.08,1.32,i),t=a(E(-.02,-.24,i),E(.85,.78,i),0),n=a(t.x+Math.sin(e)*P.torsoLength,t.y+Math.cos(e)*P.torsoLength,0),r=a(n.x+Math.sin(e)*P.neckHeadOffset,n.y+Math.cos(e)*P.neckHeadOffset,0),s=wt(t,n,r,a(Math.cos(e),-Math.sin(e)*.7,0)),o=E(.06,.14,i),l=Math.max(.27,n.y-.5);return{...s,leftArm:W(s.lShoulder,a(o,l,-.17),a(-.5,.2,-.8),a(0,0,1)),rightArm:W(s.rShoulder,a(o,l,.17),a(-.5,.2,.8),a(0,0,1)),leftLeg:G(s.lHip,a(0,P.footSoleY,-.13),a(1,.08,0),a(1,0,0)),rightLeg:G(s.rHip,a(0,P.footSoleY,.13),a(1,.08,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"reverse-lunge":{id:"reverse-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(.12,-.06,i),E(.85,.54,i),0),t=a(e.x+E(0,.05,i),e.y+.455,0),n=a(t.x+.02,t.y+P.neckHeadOffset,0),r=wt(e,t,n,a(1,0,0)),s=a(.16,P.footSoleY,.12),o=a(E(.06,-.46,i),E(P.footSoleY,.1,i),-.12),l=Math.max(.24,t.y-.48);return{...r,leftArm:W(r.lShoulder,a(e.x+.03,l,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:W(r.rShoulder,a(e.x+.03,l,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(r.lHip,o,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,s,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}}},Ex={"arm-circles":{id:"arm-circles",cameraPreset:"three-quarter",computePose:i=>{const e=i*Math.PI*2,t=1.36,n=.27,r=P.shoulderHalfWidth+.42,s=t+Math.sin(e)*n,o=Math.cos(e)*n;return Ot({stanceHalfW:.17,leftHand:a(r,s,o),rightHand:a(-r,s,o),leftPole:a(.28,-.08,-.94),rightPole:a(-.28,-.08,-.94),cameraPreset:"three-quarter",prop:{kind:"none"}})}},"torso-twist":{id:"torso-twist",cameraPreset:"three-quarter",computePose:i=>{const e=E(-.62,.62,i),t=Math.abs(e)/.62,n=a(0,.85,0),r=a(0,.85+P.torsoLength,0),s=a(0,r.y+P.neckHeadOffset,0),o=a(Math.sin(e),0,Math.cos(e)),l=a(Math.sin(e*.8),0,Math.cos(e*.8)),h=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),chestForward:o,headForward:l}),c=a(Math.cos(e),0,-Math.sin(e)),u=E(.24,.31,t),d=E(.26,.14,t),f=We(h.lShoulder,We(Je(c,u),We(Je(o,d),a(0,.02,0)))),p=We(h.rShoulder,We(Je(c,-u),We(Je(o,d),a(0,.02,0)))),_=We(Je(c,.52),We(Je(o,-.84),a(0,-.1,0))),M=We(Je(c,-.52),We(Je(o,-.84),a(0,-.1,0)));return{...h,leftArm:W(h.lShoulder,f,_),rightArm:W(h.rShoulder,p,M),leftLeg:G(h.lHip,a(.18,P.footSoleY,.02),a(.2,0,1),a(.15,0,.98)),rightLeg:G(h.rHip,a(-.18,P.footSoleY,.02),a(-.2,0,1),a(-.15,0,.98)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"overhead-reach":{id:"overhead-reach",cameraPreset:"front",computePose:i=>{const e=E(.16,2.94,i),t=.515,n=1.29,r=P.shoulderHalfWidth+Math.sin(e)*t,s=n-Math.cos(e)*t,o=E(.04,.08,i);return Ot({stanceHalfW:.17,leftHand:a(r,s,o),rightHand:a(-r,s,o),leftPole:a(.45,-.35,-.82),rightPole:a(-.45,-.35,-.82),cameraPreset:"front",prop:{kind:"none"}})}},"cross-body-stretch":{id:"cross-body-stretch",cameraPreset:"front",computePose:i=>{const e=E(.06,.28,i),t=E(.32,.23,i);return Ot({stanceHalfW:.16,leftHand:a(E(.14,.1,i),1.18,E(.32,.27,i)),rightHand:a(e,1.24,t),leftPole:a(.6,-.75,.25),rightPole:a(-.15,-.35,.92),cameraPreset:"front",prop:{kind:"none"}})}},"chest-opener":{id:"chest-opener",cameraPreset:"three-quarter",computePose:i=>{const e=E(.84,.98,i),t=E(-.18,-.34,i);return Ot({stanceHalfW:.16,torsoForwardZ:E(0,.04,i),leftHand:a(.05,e,t),rightHand:a(-.05,e,t),leftPole:a(.45,-.25,-.86),rightPole:a(-.45,-.25,-.86),cameraPreset:"three-quarter",prop:{kind:"none"}})}},"hip-circles":{id:"hip-circles",cameraPreset:"three-quarter",computePose:i=>{const e=i*Math.PI*2,t=Math.cos(e)*.12,n=Math.sin(e)*.1,r=a(t,.84,n),s=a(t*.25,.84+P.torsoLength,n*.25),o=a(s.x,s.y+P.neckHeadOffset,s.z),l=Fe({pelvis:r,chest:s,head:o,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)});return{...l,leftArm:W(l.lShoulder,a(r.x+.18,r.y+.06,r.z+.04),a(.92,-.15,-.35)),rightArm:W(l.rShoulder,a(r.x-.18,r.y+.06,r.z+.04),a(-.92,-.15,-.35)),leftLeg:G(l.lHip,a(.21,P.footSoleY,0),a(.16,0,.98),a(.12,0,.99)),rightLeg:G(l.rHip,a(-.21,P.footSoleY,0),a(-.16,0,.98),a(-.12,0,.99)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"knee-hug-march":{id:"knee-hug-march",cameraPreset:"three-quarter",computePose:i=>{const e=a(.03,.85,0),t=a(.02,.85+P.torsoLength,0),n=a(.02,t.y+P.neckHeadOffset,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)}),s=a(-.14,E(P.footSoleY,.44,i),E(.02,.24,i)),o=G(r.rHip,s,a(-.08,.22,.97),a(0,-.25,.96)),l=a(E(.24,o.knee.x+.06,i),E(.86,o.knee.y-.06,i),E(.05,o.knee.z+.06,i)),h=a(E(-.24,o.knee.x-.07,i),E(.86,o.knee.y-.06,i),E(.05,o.knee.z+.06,i));return{...r,leftArm:W(r.lShoulder,l,a(.55,-.45,-.35)),rightArm:W(r.rShoulder,h,a(-.55,-.45,-.35)),leftLeg:G(r.lHip,a(.14,P.footSoleY,0),a(.1,0,.99),a(.08,0,.99)),rightLeg:o,cameraPreset:"three-quarter",prop:{kind:"none"}}}},"quad-stretch":{id:"quad-stretch",cameraPreset:"three-quarter",computePose:i=>{const e=a(.04,.85,0),t=a(.03,.85+P.torsoLength,0),n=a(.03,t.y+P.neckHeadOffset,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)}),s=a(-.14,E(P.footSoleY,.54,i),E(-.02,-.25,i)),o=a(0,E(0,-.55,i),E(1,-.83,i)),l=G(r.rHip,s,a(0,-.15,.98),o);return{...r,leftArm:W(r.lShoulder,a(E(.28,.42,i),E(.92,1.18,i),E(.08,.18,i)),a(.65,-.55,-.52)),rightArm:W(r.rShoulder,a(s.x-.03,Math.max(.76,s.y+.14),s.z+.03),a(-.4,-.45,-.79)),leftLeg:G(r.lHip,a(.14,P.footSoleY,0),a(.08,0,.99),a(.06,0,.99)),rightLeg:l,cameraPreset:"three-quarter",prop:{kind:"none"}}}},"hamstring-fold":{id:"hamstring-fold",cameraPreset:"side",computePose:i=>{const e=E(.1,1.42,i),t=a(E(-.02,-.22,i),E(.85,.79,i),0),n=a(t.x+Math.sin(e)*P.torsoLength,t.y+Math.cos(e)*P.torsoLength,0),r=a(n.x+Math.sin(e)*P.neckHeadOffset,n.y+Math.cos(e)*P.neckHeadOffset,0),s=wt(t,n,r,a(Math.cos(e),-Math.sin(e),0)),o=E(.12,.24,i),l=E(.76,.34,i);return{...s,leftArm:W(s.lShoulder,a(o,l,-.17),a(-.55,.25,-.79)),rightArm:W(s.rShoulder,a(o,l,.17),a(-.55,.25,.79)),leftLeg:G(s.lHip,a(0,P.footSoleY,-.15),a(1,0,0),a(1,0,0)),rightLeg:G(s.rHip,a(0,P.footSoleY,.15),a(1,0,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"none"}}}},"cobra-stretch":{id:"cobra-stretch",cameraPreset:"floor-low",computePose:i=>{const e=E(.1,.72,i),t=e+E(.06,.14,i),n=a(-.04,.085,0),r=a(n.x+Math.cos(e)*P.torsoLength,n.y+Math.sin(e)*P.torsoLength,0),s=a(r.x+Math.cos(t)*P.neckHeadOffset,r.y+Math.sin(t)*P.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,-1,0),chestForward:a(Math.sin(e),-Math.cos(e),0),headForward:a(Math.sin(t),-Math.cos(t),0)});return{...o,leftArm:W(o.lShoulder,a(.31,P.handFloorY,-.2),a(-.85,.45,-.22)),rightArm:W(o.rShoulder,a(.31,P.handFloorY,.2),a(-.85,.45,.22)),leftLeg:G(o.lHip,a(-.848,.055,-.11),a(0,-1,0),a(-1,-.1,0)),rightLeg:G(o.rHip,a(-.848,.055,.11),a(0,-1,0),a(-1,-.1,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"tricep-stretch":{id:"tricep-stretch",cameraPreset:"front",computePose:i=>Ot({stanceHalfW:.16,leftHand:a(E(.06,-.1,i),E(1.54,1.62,i),E(.12,.02,i)),rightHand:a(E(-.14,-.02,i),E(1.48,1.32,i),E(-.04,-.16,i)),leftPole:a(.65,.45,.6),rightPole:a(-.35,.92,-.15),cameraPreset:"front",prop:{kind:"none"}})}},Rx={"overhead-press":"feet-planted","bent-row":"feet-planted","bicep-curl":"feet-planted","lateral-raise":"feet-planted","front-raise":"feet-planted","tricep-extension":"feet-planted",squat:"feet-planted",rdl:"feet-planted","reverse-lunge":"feet-planted","band-pull-apart":"feet-planted","band-row":"feet-planted","band-bicep-curl":"feet-planted","wall-sit":"feet-planted","wall-pushup":"feet-planted","wall-angels":"feet-planted","arm-circles":"feet-planted","torso-twist":"feet-planted","overhead-reach":"feet-planted","cross-body-stretch":"feet-planted","chest-opener":"feet-planted","hip-circles":"feet-planted","knee-hug-march":"feet-planted","quad-stretch":"feet-planted","hamstring-fold":"feet-planted","tricep-stretch":"feet-planted","push-up":"hands-and-toes","plank-tap":"hands-and-toes","bird-dog":"hands-and-knees","cat-cow":"hands-and-knees","band-kickback":"hands-and-knees","childs-pose":"hands-and-knees","floor-press":"supine-back","glute-bridge":"supine-back",crunch:"supine-back","leg-raise":"supine-back","dead-bug":"supine-back","pilates-hundred":"supine-back","single-leg-stretch":"supine-back","roller-thoracic":"supine-back","roller-core-march":"supine-back","russian-twist":"seated-mat","spine-twist":"seated-mat","roller-glute":"seated-mat",superman:"prone-floor","swan-prep":"prone-floor","cobra-stretch":"prone-floor",swimming:"prone-floor","roller-quad":"prone-floor","side-leg-lift":"side-lying","clam-shell":"side-lying","worlds-greatest-stretch":"lunge-floor","lunge-and-reach":"feet-planted","table-twist":"feet-planted","glute-stretch":"supine-back","leg-swings":"feet-planted","jumping-jacks":"feet-planted","forearm-plank":"hands-and-toes","knee-pushup":"hands-and-knees","diamond-pushup":"hands-and-toes","wide-pushup":"hands-and-toes","pike-pushup":"hands-and-toes","archer-pushup":"hands-and-toes","spiderman-pushup":"hands-and-toes","sphinx-pushup":"hands-and-toes",inchworm:"hands-and-toes","commando-plank":"hands-and-toes",burpee:"lunge-floor",sprawl:"lunge-floor","high-knees":"feet-planted","squat-jump":"feet-planted","forward-lunge":"feet-planted","split-lunge":"feet-planted","side-lunge":"feet-planted","cossack-squat":"feet-planted","pistol-squat":"feet-planted","calf-raise":"feet-planted",standup:"feet-planted","single-leg-bridge":"supine-back","mountain-climber":"hands-and-toes",situp:"seated-mat","bicycle-crunch":"supine-back",jackknife:"seated-mat","flutter-kicks":"supine-back","side-plank":"lunge-floor","side-plank-twist":"lunge-floor","hollow-hold":"supine-back","bear-crawl":"hands-and-toes","crab-reach":"feet-planted","hammer-curl":"feet-planted","arnold-press":"feet-planted","db-push-press":"feet-planted","floor-fly":"supine-back","db-pullover":"supine-back","rear-delt-fly":"feet-planted","upright-row":"feet-planted","db-shrug":"feet-planted","tricep-kickback":"feet-planted","skull-crusher":"supine-back","single-arm-row":"feet-planted","renegade-row":"hands-and-toes","goblet-squat":"feet-planted","sumo-squat":"feet-planted","db-front-squat":"feet-planted","db-forward-lunge":"feet-planted","db-side-lunge":"feet-planted","split-squat":"feet-planted","single-leg-rdl":"feet-planted","db-calf-raise":"feet-planted","db-thruster":"feet-planted",woodchopper:"feet-planted"};function Px(i){return i?Rx[i]??"feet-planted":"feet-planted"}const zn={leftUpperArm:P.upperArm,leftForearm:P.forearm,rightUpperArm:P.upperArm,rightForearm:P.forearm,leftThigh:P.thigh,leftShin:P.shin,rightThigh:P.thigh,rightShin:P.shin,restSoleOffsetY:P.footSoleY,palmOffset:.075,torsoScale:1,shoulderHalfWidth:P.shoulderHalfWidth};function Hs(i,e,t,n){const r=Le(n,a(0,0,1)),s=vt(t,i),o=vt(e,i),l=gn(s,s);if(l<1e-6)return r;const h=gn(o,s)/l,c=We(i,Je(s,h)),u=vt(e,c),d=ui(u);if(d<=.006)return r;const f=Le(u,r);if(d>=.048)return f;const p=(d-.006)/(.048-.006),_=p*p*(3-2*p);return Le(We(Je(r,1-_),Je(f,_)),f)}function Nu(i,e,t,n,r){const{mid:s,end:o}=xl(i,e,t,n,r),l=Le(vt(s,i),a(0,-1,0)),h=Le(vt(o,s),l);return{upperDir:l,lowerDir:h,mid:s,end:o}}function Fu(i,e,t,n=1.1,r=!0){const s=Le(i,a(0,-1,0)),o=vt(e,Je(s,gn(e,s))),l=vt(t,Je(s,gn(t,s)));if(ui(o)<.001||ui(l)<.001)return 0;const h=Le(o,a(1,0,0));let c=Le(l,h);const u=gn(h,c);let d=1;if(r){u<0&&(c=Je(c,-1));const M=Math.abs(u);d=M<=.15?0:M>=.55?1:(M-.15)/.4}const f=Math.max(-1,Math.min(1,gn(h,c))),p=gn(hi(h,c),s),_=Math.atan2(p,f)*d;return Math.max(-n,Math.min(n,_))}const xr=.028;function Bs(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function rh(i,e,t){const n=gn(i,e.up),r=Math.abs(gn(i,e.forward)),s=gn(i,e.left)*t,o=Bs(-.3,-.58,n)*Bs(.68,.42,r),l=Bs(.6,.82,n)*Bs(.62,.38,r),h=Math.max(o,l),c=o>=l?.24:.26;if(h>.001&&s<c){const u=(c-s)*h;return Le(We(i,Je(e.left,t*u)),i)}return i}function Lx(i,e){return i.kind==="dumbbells"||i.kind==="band"&&(i.mode==="hands"||i.mode==="feet-to-hands")||e==="bicep-curl"||e==="bent-row"?"closed-grip":"open-flat"}function sh(i,e){const t=Le(i,a(0,1,0)),n=Math.abs(t.y)<.9?a(0,1,0):a(1,0,0),r=Le(e,n);let s=hi(r,t);ui(s)<1e-4&&(s=hi(n,t));const o=Le(s,a(0,0,1));return{left:Le(hi(t,o),a(1,0,0)),up:t,forward:o}}function Cx(i,e){const t=Le(i,a(0,1,0)),n=Le(e,a(0,0,1)),r=gn(n,t);let s=vt(n,Je(t,r));ui(s)<1e-4&&(s=Math.abs(t.z)<.9?a(0,0,1):a(0,1,0));const o=Le(s,a(0,0,1));return{left:Le(hi(t,o),a(1,0,0)),up:t,forward:o}}function oh(i){return Math.max(.65,Math.min(1.15,i))}function ks(i){if(i<=.04)return 1;if(i>=.14)return 0;const e=(.14-i)/(.14-.04);return e*e*(3-2*e)}function ah(i,e,t,n,r,s){const o=s?t.x+(i.x-e.x)*n:i.x,l=s?t.z+(i.z-e.z)*n:i.z;return a(o,i.y+(xr-i.y)*r,l)}function Ix(i,e,t=zn){const n=Px(e),r=(t.leftUpperArm+t.leftForearm+t.rightUpperArm+t.rightForearm)*.5,s=(t.leftThigh+t.leftShin+t.rightThigh+t.rightShin)*.5,o=oh(r/(P.upperArm+P.forearm)),l=oh(s/(P.thigh+P.shin)),h=Le(vt(i.chest,i.pelvis),a(0,1,0)),c=vt(i.leftLeg.hip,i.rightLeg.hip),u=vt(i.leftArm.shoulder,i.rightArm.shoulder),d=Le(vt(i.head,i.chest),h),f=sh(h,c),p=sh(h,u),_=Cx(d,i.headForward),M=Le(vt(i.leftArm.elbow,i.leftArm.shoulder),a(.7,-.7,0)),g=Le(vt(i.rightArm.elbow,i.rightArm.shoulder),a(-.7,-.7,0)),m=rh(M,p,1),S=rh(g,p,-1),R={leftUpperArm:m,leftForearm:Le(vt(i.leftArm.hand,i.leftArm.elbow),m),rightUpperArm:S,rightForearm:Le(vt(i.rightArm.hand,i.rightArm.elbow),S),leftThigh:Le(vt(i.leftLeg.knee,i.leftLeg.hip),a(0,-1,0)),leftShin:Le(vt(i.leftLeg.ankle,i.leftLeg.knee),a(0,-1,0)),leftFoot:Le(vt(i.leftLeg.toe,i.leftLeg.ankle),a(0,-.25,.97)),rightThigh:Le(vt(i.rightLeg.knee,i.rightLeg.hip),a(0,-1,0)),rightShin:Le(vt(i.rightLeg.ankle,i.rightLeg.knee),a(0,-1,0)),rightFoot:Le(vt(i.rightLeg.toe,i.rightLeg.ankle),a(0,-.25,.97))},v=Je(p.forward,-1),y={leftArm:Hs(i.leftArm.shoulder,i.leftArm.elbow,i.leftArm.hand,We(v,Je(p.left,.5))),rightArm:Hs(i.rightArm.shoulder,i.rightArm.elbow,i.rightArm.hand,We(v,Je(p.left,-.5))),leftLeg:Hs(i.leftLeg.hip,i.leftLeg.knee,i.leftLeg.ankle,f.forward),rightLeg:Hs(i.rightLeg.hip,i.rightLeg.knee,i.rightLeg.ankle,f.forward)},T=Math.min(i.leftLeg.ankle.y-P.footSoleY,i.rightLeg.ankle.y-P.footSoleY,i.leftLeg.toe.y-P.footSoleY*.65,i.rightLeg.toe.y-P.footSoleY*.65),x=n==="hands-and-toes"||n==="hands-and-knees"||n==="prone-floor"||n==="lunge-floor",b=i.prop.kind==="wall"?Le(i.prop.normal,a(0,0,1)):a(0,0,1),N=Ve=>i.prop.kind==="wall"?gn(vt(Ve,i.prop.center),b)-.03:10,L=(Ve,Me)=>{if(i.prop.kind!=="wall"||Me<=0)return Ve;const Ye=N(Ve),qe=a(Ve.x,Ve.y*l,Ve.z);return We(qe,Je(b,(.025-Ye)*Me))},F=i.prop.kind==="wall"&&N(i.leftArm.hand)<.06&&N(i.rightArm.hand)<.06,H=x?ks(i.leftArm.hand.y):F?ks(Math.max(0,N(i.leftArm.hand))):0,D=x?ks(i.rightArm.hand.y):F?ks(Math.max(0,N(i.rightArm.hand))):0,I=H>.01,X=D>.01,V=n==="feet-planted"||n==="lunge-floor"||n==="supine-back"||n==="seated-mat",k=V&&Math.min(i.leftLeg.ankle.y,i.leftLeg.toe.y)<.14,ne=V&&Math.min(i.rightLeg.ankle.y,i.rightLeg.toe.y)<.14,Y=n==="hands-and-knees"&&i.leftLeg.knee.y<.16,Q=n==="hands-and-knees"&&i.rightLeg.knee.y<.16;let K=i.pelvis;if(n==="hands-and-toes"||n==="hands-and-knees"){const Ve=Math.max(.06,i.pelvis.y-P.handFloorY);K=a(i.pelvis.x,xr+Ve*o,i.pelvis.z)}else if(n==="lunge-floor"){const Ve=Math.min(o,l);K=a(i.pelvis.x,Math.max(.12,i.pelvis.y*Ve),i.pelvis.z)}else n==="feet-planted"&&(K=a(i.pelvis.x,i.pelvis.y*l,i.pelvis.z));const ae=t.torsoScale??(o<.95?.88:1),ce=t.shoulderHalfWidth??(o<.95?.16:P.shoulderHalfWidth),q=We(K,Je(f.up,ui(vt(i.chest,i.pelvis))*ae)),se=We(q,Je(p.left,ce)),le=We(q,Je(p.left,-ce)),ge={leftHandPlanted:I,rightHandPlanted:X,leftHandPlantWeight:H,rightHandPlantWeight:D,leftFootPlanted:k,rightFootPlanted:ne,leftKneePlanted:Y,rightKneePlanted:Q,leftHandTarget:F?L(i.leftArm.hand,H):ah(i.leftArm.hand,i.leftArm.shoulder,se,o,H,x),rightHandTarget:F?L(i.rightArm.hand,D):ah(i.rightArm.hand,i.rightArm.shoulder,le,o,D,x),leftAnkleTarget:i.leftLeg.ankle,rightAnkleTarget:i.rightLeg.ankle},he=n==="feet-planted",Pe=n==="hands-and-toes"||n==="hands-and-knees"&&(I||X);return{contactMode:n,pelvisPosition:K,pelvisBasis:f,chestBasis:p,headBasis:_,limbDirs:R,limbPoles:y,contacts:ge,leftDumbbellAxis:Le(i.leftArm.dumbbellAxis,a(1,0,0)),rightDumbbellAxis:Le(i.rightArm.dumbbellAxis,a(1,0,0)),handGrip:Lx(i.prop,e),lowestSupportY:T,isStandingUpright:he,isProneHandsOnFloor:Pe,armReachScale:o,legReachScale:l}}const qa={...wx,...yx,...gx,...xx,...Mx,..._x,...Sx,...vx,...Tx,...Ax,...bx,...Ex};function Zo(i,e){const t=(e%1+1)%1,n=qa[i]??qa["overhead-press"],r=Yu(i),s=cx(t),o=n.computePose(s,t),l=hx(t),h=r[l];return{pose:o,cue:h,cueIndex:l,progress:s}}function Dx(i,e=18){return mx(qa,i,e)}const lh=["shoulders","upperArms","forearms","chestBack","core","glutes","thighs","calves"],ch={primary:{hex:"#10b981",peakHex:"#34d399",colorInt:1096065,emissiveInt:366185,baseEmissive:.16,peakEmissive:.52},secondary:{hex:"#f59e0b",peakHex:"#fbbf24",colorInt:16096779,emissiveInt:11817737,baseEmissive:.06,peakEmissive:.22}},Nx={shoulders:{hex:"#cbd5e1",peakHex:"#cbd5e1",colorInt:13358561,emissiveInt:0,baseEmissive:0,peakEmissive:0},upperArms:{hex:"#94a3b8",peakHex:"#94a3b8",colorInt:9741240,emissiveInt:0,baseEmissive:0,peakEmissive:0},forearms:{hex:"#64748b",peakHex:"#64748b",colorInt:6583435,emissiveInt:0,baseEmissive:0,peakEmissive:0},chestBack:{hex:"#cbd5e1",peakHex:"#cbd5e1",colorInt:14410991,emissiveInt:0,baseEmissive:0,peakEmissive:0},core:{hex:"#64748b",peakHex:"#64748b",colorInt:4674921,emissiveInt:0,baseEmissive:0,peakEmissive:0},glutes:{hex:"#475569",peakHex:"#475569",colorInt:3359061,emissiveInt:0,baseEmissive:0,peakEmissive:0},thighs:{hex:"#64748b",peakHex:"#64748b",colorInt:6583435,emissiveInt:0,baseEmissive:0,peakEmissive:0},calves:{hex:"#94a3b8",peakHex:"#94a3b8",colorInt:9741240,emissiveInt:0,baseEmissive:0,peakEmissive:0}},hh={"overhead-press":{primary:["shoulders"],secondary:["upperArms","core"]},"bent-row":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"floor-press":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"bicep-curl":{primary:["upperArms"],secondary:["forearms"]},"lateral-raise":{primary:["shoulders"],secondary:["upperArms"]},"front-raise":{primary:["shoulders"],secondary:["chestBack","upperArms"]},"tricep-extension":{primary:["upperArms"],secondary:["shoulders","core"]},squat:{primary:["thighs","glutes"],secondary:["core","calves"]},rdl:{primary:["thighs","glutes"],secondary:["core"]},"reverse-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"glute-bridge":{primary:["glutes"],secondary:["thighs","core"]},crunch:{primary:["core"],secondary:[]},"leg-raise":{primary:["core"],secondary:["thighs"]},"russian-twist":{primary:["core"],secondary:["shoulders"]},"plank-tap":{primary:["core"],secondary:["shoulders","chestBack"]},"band-pull-apart":{primary:["shoulders","chestBack"],secondary:["upperArms"]},"band-row":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"band-bicep-curl":{primary:["upperArms"],secondary:["forearms"]},"band-kickback":{primary:["glutes"],secondary:["thighs","core"]},"wall-sit":{primary:["thighs"],secondary:["glutes","calves"]},"wall-pushup":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"wall-angels":{primary:["chestBack","shoulders"],secondary:["upperArms"]},"push-up":{primary:["chestBack"],secondary:["upperArms","core"]},"bird-dog":{primary:["core","glutes"],secondary:["chestBack","shoulders"]},"dead-bug":{primary:["core"],secondary:["thighs","shoulders"]},superman:{primary:["core","glutes"],secondary:["chestBack"]},"roller-thoracic":{primary:["chestBack"],secondary:["shoulders"]},"roller-quad":{primary:["thighs"],secondary:["glutes"]},"roller-glute":{primary:["glutes"],secondary:["thighs"]},"roller-core-march":{primary:["core"],secondary:["thighs","glutes"]},"pilates-hundred":{primary:["core"],secondary:["shoulders","thighs"]},"single-leg-stretch":{primary:["core"],secondary:["thighs"]},"swan-prep":{primary:["chestBack"],secondary:["core","shoulders"]},"side-leg-lift":{primary:["glutes"],secondary:["thighs","core"]},"spine-twist":{primary:["core"],secondary:["chestBack","shoulders"]},"clam-shell":{primary:["glutes"],secondary:["thighs"]},swimming:{primary:["chestBack","glutes"],secondary:["core","shoulders"]},"cat-cow":{primary:["core","chestBack"],secondary:["shoulders"]},"worlds-greatest-stretch":{primary:["glutes","thighs"],secondary:["chestBack","core"]},"childs-pose":{primary:["chestBack","core"],secondary:["glutes","shoulders"]},"arm-circles":{primary:["shoulders"],secondary:["upperArms","chestBack"]},"torso-twist":{primary:["core","chestBack"],secondary:["shoulders"]},"overhead-reach":{primary:["shoulders","chestBack"],secondary:["upperArms","core"]},"cross-body-stretch":{primary:["shoulders"],secondary:["chestBack","upperArms"]},"chest-opener":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"hip-circles":{primary:["glutes","thighs"],secondary:["core"]},"knee-hug-march":{primary:["glutes","thighs"],secondary:["core","calves"]},"quad-stretch":{primary:["thighs"],secondary:["glutes","calves"]},"hamstring-fold":{primary:["thighs","glutes"],secondary:["calves","chestBack"]},"cobra-stretch":{primary:["core"],secondary:["chestBack","shoulders"]},"tricep-stretch":{primary:["upperArms"],secondary:["shoulders","chestBack"]},"lunge-and-reach":{primary:["thighs","glutes"],secondary:["shoulders","core"]},"table-twist":{primary:["glutes","shoulders"],secondary:["chestBack","core"]},"glute-stretch":{primary:["glutes"],secondary:["thighs","core"]},"leg-swings":{primary:["thighs","glutes"],secondary:["calves","core"]},"jumping-jacks":{primary:["calves","shoulders"],secondary:["thighs","core"]},"forearm-plank":{primary:["core"],secondary:["shoulders","glutes"]},"knee-pushup":{primary:["chestBack"],secondary:["upperArms","core"]},"diamond-pushup":{primary:["upperArms","chestBack"],secondary:["core","shoulders"]},"wide-pushup":{primary:["chestBack","shoulders"],secondary:["upperArms","core"]},"pike-pushup":{primary:["shoulders"],secondary:["upperArms","core"]},"archer-pushup":{primary:["chestBack","shoulders"],secondary:["upperArms","core"]},"spiderman-pushup":{primary:["chestBack","core"],secondary:["shoulders","upperArms"]},"sphinx-pushup":{primary:["upperArms","shoulders"],secondary:["chestBack","core"]},inchworm:{primary:["chestBack","core"],secondary:["shoulders","thighs"]},"commando-plank":{primary:["upperArms","core"],secondary:["shoulders","chestBack"]},burpee:{primary:["thighs","chestBack","core"],secondary:["shoulders","glutes"]},sprawl:{primary:["thighs","core"],secondary:["glutes","shoulders"]},"high-knees":{primary:["thighs","core"],secondary:["calves","glutes"]},"squat-jump":{primary:["thighs","glutes"],secondary:["calves","core"]},"forward-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"split-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"side-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"cossack-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"pistol-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"calf-raise":{primary:["calves"],secondary:["thighs","core"]},standup:{primary:["thighs","core"],secondary:["glutes","calves"]},"single-leg-bridge":{primary:["glutes","thighs"],secondary:["core"]},"mountain-climber":{primary:["core","thighs"],secondary:["shoulders","calves"]},situp:{primary:["core"],secondary:["thighs"]},"bicycle-crunch":{primary:["core"],secondary:["thighs"]},jackknife:{primary:["core"],secondary:["thighs","shoulders"]},"flutter-kicks":{primary:["core"],secondary:["thighs"]},"side-plank":{primary:["core"],secondary:["shoulders","glutes"]},"side-plank-twist":{primary:["core","shoulders"],secondary:["chestBack","glutes"]},"hollow-hold":{primary:["core"],secondary:["thighs","shoulders"]},"bear-crawl":{primary:["core","shoulders"],secondary:["thighs","upperArms"]},"crab-reach":{primary:["upperArms","glutes"],secondary:["shoulders","core"]},"hammer-curl":{primary:["upperArms","forearms"],secondary:[]},"arnold-press":{primary:["shoulders"],secondary:["upperArms","core"]},"db-push-press":{primary:["shoulders","upperArms"],secondary:["thighs","core"]},"floor-fly":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"db-pullover":{primary:["chestBack"],secondary:["shoulders","core"]},"rear-delt-fly":{primary:["shoulders","chestBack"],secondary:["upperArms"]},"upright-row":{primary:["shoulders"],secondary:["upperArms","chestBack"]},"db-shrug":{primary:["shoulders"],secondary:["forearms","chestBack"]},"tricep-kickback":{primary:["upperArms"],secondary:["shoulders","chestBack"]},"skull-crusher":{primary:["upperArms"],secondary:["shoulders"]},"single-arm-row":{primary:["chestBack"],secondary:["upperArms","core"]},"renegade-row":{primary:["chestBack","core"],secondary:["upperArms","shoulders"]},"goblet-squat":{primary:["thighs","glutes"],secondary:["core","calves"]},"sumo-squat":{primary:["thighs","glutes"],secondary:["core","calves"]},"db-front-squat":{primary:["thighs","glutes"],secondary:["core","chestBack"]},"db-forward-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"db-side-lunge":{primary:["thighs","glutes"],secondary:["core","calves"]},"split-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"single-leg-rdl":{primary:["thighs","glutes"],secondary:["core","calves"]},"db-calf-raise":{primary:["calves"],secondary:["thighs","core"]},"db-thruster":{primary:["thighs","glutes","shoulders"],secondary:["upperArms","core"]},woodchopper:{primary:["core"],secondary:["shoulders","thighs"]}},Fx=[{pattern:/\b(lower\s*back|lumbar|abs?|abdominals?|core|obliques?|transverse|waist|spinal)\b/i,region:"core"},{pattern:/\b(shoulders?|deltoids?|delts?|traps?|rotator)\b/i,region:"shoulders"},{pattern:/\b(biceps?|triceps?|upper\s*arms?|arms?)\b/i,region:"upperArms"},{pattern:/\b(forearms?|wrists?|grip)\b/i,region:"forearms"},{pattern:/\b(chest|pectorals?|pecs?|lats?|upper\s*back|mid[- ]?back|rhomboids?|thoracic)\b/i,region:"chestBack"},{pattern:/\b(glutes?|piriformis|hips?|hip\s*flexors?|butt)\b/i,region:"glutes"},{pattern:/\b(quads?|quadriceps|hamstrings?|thighs?|it[- ]?band|legs?)\b/i,region:"thighs"},{pattern:/\b(calves|calf|shins?|ankles?)\b/i,region:"calves"}];function Ux(i){const e=[];for(const t of Fx)t.pattern.test(i)&&!e.includes(t.region)&&e.push(t.region);return e}function uh(i,e){const t={shoulders:"neutral",upperArms:"neutral",forearms:"neutral",chestBack:"neutral",core:"neutral",glutes:"neutral",thighs:"neutral",calves:"neutral"};for(const n of e)t[n]="secondary";for(const n of i)t[n]="primary";return t}function $o(i,e){if(e&&e.trim().length>0){const n=e.split(/[•,/+&]/g).map(o=>o.trim()).filter(Boolean),r=[],s=[];for(const o of n){const l=Ux(o);if(l.length!==0)if(r.length===0)for(const h of l)r.includes(h)||r.push(h);else for(const h of l)!r.includes(h)&&!s.includes(h)&&s.push(h)}if(r.length>0)return uh(r,s)}const t=hh[i]??hh["overhead-press"];return uh(t.primary,t.secondary)}function Jo(i,e){return e==="primary"?ch.primary:e==="secondary"?ch.secondary:Nx[i]}const ar=new U(0,1,0);function Ox(){const i=[],e=[];return{trackGeo(t){return i.push(t),t},trackMat(t){return e.push(t),t},disposeAll(){for(const t of i)t.dispose();for(const t of e)t.dispose()}}}function Qt(i,e){return e.set(i.x,i.y,i.z)}function pn(i,e,t,n,r,s,o){r.subVectors(t,e);const l=r.length();if(l<1e-4){i.visible=!1;return}i.visible=!0,s.addVectors(e,t).multiplyScalar(.5),i.position.copy(s),r.divideScalar(l),o.setFromUnitVectors(ar,r),i.quaternion.copy(o),i.scale.set(n,l,n)}function Hx(i,e,t,n,r){const{trackGeo:s,trackMat:o}=e,l=new Ut;i.add(l);const h=Oe=>{const fe=Jo(Oe,"neutral");return o(new ht({color:new ue(fe.colorInt),emissive:new ue(0),emissiveIntensity:0,roughness:.38,metalness:.14}))},c={shoulders:h("shoulders"),upperArms:h("upperArms"),forearms:h("forearms"),chestBack:h("chestBack"),core:h("core"),glutes:h("glutes"),thighs:h("thighs"),calves:h("calves")},u=o(new ht({color:new ue(14870768),roughness:.36,metalness:.14})),d=o(new ht({color:new ue(3359061),roughness:.48,metalness:.18})),f=o(new ht({color:new ue(15857145),roughness:.38,metalness:.1})),p=o(new ht({color:new ue(16317180),roughness:.36,metalness:.1})),_=o(new ht({color:new ue(988970),emissive:new ue(1096065),emissiveIntensity:.28,roughness:.2,metalness:.5})),M=Oe=>{for(const fe of lh){const gt=Oe[fe],Ue=Jo(fe,gt),Ge=c[fe];Ge.color.setHex(Ue.colorInt),Ge.emissive.setHex(Ue.emissiveInt),Ge.emissiveIntensity=Ue.baseEmissive}},g=(Oe,fe)=>{for(const gt of lh){const Ue=Oe[gt];if(Ue==="neutral")continue;const Ge=Jo(gt,Ue);c[gt].emissiveIntensity=Ge.baseEmissive+(Ge.peakEmissive-Ge.baseEmissive)*fe}};M(r);const m=new Ut,S=s(new wi(.105,24,18)),R=new ke(S,u);R.castShadow=!0,m.add(R);const v=s(new Zr(.017,.085,6,12)),y=new ke(v,_);y.rotation.z=Math.PI/2,y.position.set(0,.014,.09),m.add(y),l.add(m);const T=new ke(t,u);T.castShadow=!0,l.add(T);const x=new Ut,b=s(new Zr(.106,.115,10,20)),N=new ke(b,c.chestBack);N.scale.set(1.48,1,.84),N.castShadow=!0,x.add(N);const L=s(new bn(.108,.108,.022,24)),F=new ke(L,d);F.scale.set(1.49,1,.85),F.position.set(0,.052,0),x.add(F),l.add(x);const H=new Ut,D=s(new bn(.104,.098,.165,20)),I=new ke(D,c.core);I.scale.set(1.22,1,.78),I.castShadow=!0,H.add(I),l.add(H);const X=new Ut,V=s(new Zr(.088,.105,8,18)),k=new ke(V,c.glutes);k.rotation.z=Math.PI/2,k.scale.set(1,1,.94),k.castShadow=!0,X.add(k),l.add(X);const ne=new ke(t,c.shoulders);ne.castShadow=!0,l.add(ne);const Y=Oe=>{const fe=new ke(t,Oe);return fe.castShadow=!0,l.add(fe),fe},Q=(Oe,fe)=>{const gt=new ke(n,Oe);return gt.scale.setScalar(fe),gt.castShadow=!0,l.add(gt),gt},K={leftUpperArm:Y(c.upperArms),leftForearm:Y(c.forearms),rightUpperArm:Y(c.upperArms),rightForearm:Y(c.forearms),leftThigh:Y(c.thighs),leftShin:Y(c.calves),leftFoot:Y(f),rightThigh:Y(c.thighs),rightShin:Y(c.calves),rightFoot:Y(f)},ae={leftShoulder:Q(c.shoulders,.062),rightShoulder:Q(c.shoulders,.062),leftElbow:Q(c.upperArms,.044),rightElbow:Q(c.upperArms,.044),leftHand:Q(p,.042),rightHand:Q(p,.042),leftHip:Q(c.glutes,.064),rightHip:Q(c.glutes,.064),leftKnee:Q(c.thighs,.052),rightKnee:Q(c.thighs,.052),leftAnkle:Q(f,.04),rightAnkle:Q(f,.04)},ce=new U,q=new U,se=new U,le=new U,ge=new U,he=new pt,Pe=new Qe,Ve=new U,Me=new U,Ye=new U,qe=new U,Xe=new U,mt=new U,dt=new U,Ct=new U,Te=new U,st=new U,ut=new U,It=new U,Et=new U,Ht=new U,z=new U,Yt=new U,yt=new U;return{setVisible(Oe){l.visible=Oe},syncHighlights:M,vectors:{vLHd:mt,vRHd:Te,vLKn:ut,vRKn:z,vLAn:It,vRAn:Yt,vLTo:Et,vRTo:yt},applyPose(Oe,fe,gt){g(fe,gt),Qt(Oe.pelvis,Ve),Qt(Oe.chest,Me),Qt(Oe.head,Ye),Qt(Oe.leftArm.shoulder,qe),Qt(Oe.leftArm.elbow,Xe),Qt(Oe.leftArm.hand,mt),Qt(Oe.rightArm.shoulder,dt),Qt(Oe.rightArm.elbow,Ct),Qt(Oe.rightArm.hand,Te),Qt(Oe.leftLeg.hip,st),Qt(Oe.leftLeg.knee,ut),Qt(Oe.leftLeg.ankle,It),Qt(Oe.leftLeg.toe,Et),Qt(Oe.rightLeg.hip,Ht),Qt(Oe.rightLeg.knee,z),Qt(Oe.rightLeg.ankle,Yt),Qt(Oe.rightLeg.toe,yt),m.position.copy(Ye),ge.set(Oe.headForward.x,Oe.headForward.y,Oe.headForward.z).normalize(),le.subVectors(Ye,Me).normalize(),Math.abs(ge.dot(le))>.96&&le.set(0,1,0),se.crossVectors(le,ge).normalize(),le.crossVectors(ge,se).normalize(),Pe.makeBasis(se,le,ge),m.quaternion.setFromRotationMatrix(Pe),le.subVectors(Me,Ve).normalize(),se.subVectors(qe,dt).normalize(),ge.crossVectors(se,le).normalize(),se.crossVectors(le,ge).normalize(),Pe.makeBasis(se,le,ge),x.position.lerpVectors(Ve,Me,.72),x.quaternion.setFromRotationMatrix(Pe),H.position.lerpVectors(Ve,Me,.34),H.quaternion.setFromRotationMatrix(Pe),se.subVectors(st,Ht).normalize(),ge.crossVectors(se,le).normalize(),se.crossVectors(le,ge).normalize(),Pe.makeBasis(se,le,ge),X.position.copy(Ve),X.quaternion.setFromRotationMatrix(Pe),pn(T,Me,Ye,.044,ce,q,he),pn(ne,dt,qe,.052,ce,q,he),pn(K.leftUpperArm,qe,Xe,.044,ce,q,he),pn(K.leftForearm,Xe,mt,.037,ce,q,he),pn(K.rightUpperArm,dt,Ct,.044,ce,q,he),pn(K.rightForearm,Ct,Te,.037,ce,q,he),pn(K.leftThigh,st,ut,.058,ce,q,he),pn(K.leftShin,ut,It,.046,ce,q,he),pn(K.leftFoot,It,Et,.036,ce,q,he),pn(K.rightThigh,Ht,z,.058,ce,q,he),pn(K.rightShin,z,Yt,.046,ce,q,he),pn(K.rightFoot,Yt,yt,.036,ce,q,he),ae.leftShoulder.position.copy(qe),ae.rightShoulder.position.copy(dt),ae.leftElbow.position.copy(Xe),ae.rightElbow.position.copy(Ct),ae.leftHand.position.copy(mt),ae.rightHand.position.copy(Te),ae.leftHip.position.copy(st),ae.rightHip.position.copy(Ht),ae.leftKnee.position.copy(ut),ae.rightKnee.position.copy(z),ae.leftAnkle.position.copy(It),ae.rightAnkle.position.copy(Yt)}}}function Bx(i,e,t){let n="front";const r=new U(0,.96,0),s=new U(0,.96,0),o=new U(.22,.28,2.85),l=new U(.22,.28,2.85),h=new U;let c=0,u=0,d=!1,f=!1,p=null,_=0,M=0;const g=v=>{v!==d&&(d=v,t==null||t(v))},m=v=>{var y;v.button!==0&&v.pointerType==="mouse"||(f=!0,p=v.pointerId,_=v.clientX,M=v.clientY,i.style.cursor="grabbing",(y=i.setPointerCapture)==null||y.call(i,v.pointerId))},S=v=>{if(!f||v.pointerId!==p)return;const y=v.clientX-_,T=v.clientY-M;_=v.clientX,M=v.clientY,c-=y*.0085,u=Math.max(-.55,Math.min(.8,u-T*.0065)),(Math.abs(c)>.04||Math.abs(u)>.04)&&g(!0)},R=v=>{var y;!f||v.pointerId!==p||(f=!1,p=null,i.style.cursor="grab",(y=i.hasPointerCapture)!=null&&y.call(i,v.pointerId)&&i.releasePointerCapture(v.pointerId))};return i.addEventListener("pointerdown",m),i.addEventListener("pointermove",S),i.addEventListener("pointerup",R),i.addEventListener("pointercancel",R),{getActivePreset(){return n},syncPreset(v,y){n=v;const T=ux[v];s.set(T.target.x,T.target.y,T.target.z),l.set(T.position.x-T.target.x,T.position.y-T.target.y,T.position.z-T.target.z),y&&(r.copy(s),o.copy(l))},updateCamera(v){const y=1-Math.exp(-Math.min(.1,v)*6.5);r.lerp(s,y),o.lerp(l,y);const T=o.length(),x=Math.atan2(o.x,o.z),b=Math.acos(Math.max(-.98,Math.min(.98,o.y/T))),N=x+c,L=Math.max(.32,Math.min(Math.PI/2-.05,b+u));h.set(r.x+T*Math.sin(L)*Math.sin(N),Math.max(.24,r.y+T*Math.cos(L)),r.z+T*Math.sin(L)*Math.cos(N)),e.position.copy(h),e.lookAt(r)},resetOrbit(){c=0,u=0,g(!1)},dispose(){i.removeEventListener("pointerdown",m),i.removeEventListener("pointermove",S),i.removeEventListener("pointerup",R),i.removeEventListener("pointercancel",R)}}}function kx(i,e){const{trackGeo:t,trackMat:n}=e,r=t(new Ft(1,1,1)),s=n(new ht({color:new ue(3718648),emissive:new ue(165063),emissiveIntensity:.35,roughness:.45,metalness:.05})),o=[];for(let y=0;y<24;y+=1){const T=new ke(r,s);T.visible=!1,i.add(T),o.push(T)}const l=new U,h=new U,c=new U,u=new U,d=new U,f=new U,p=new U,_=new U,M=new U,g=new U,m=new U,S=new pt,R=(y,T,x,b=.022,N=.005)=>{pn(y,T,x,1,g,m,S),y.visible&&y.scale.set(b,y.scale.y,N)},v=(y,T,x,b,N)=>{for(let L=0;L<T;L+=1){const F=L/T,H=(L+1)/T,D=1-F,I=1-H;l.set(D*D*x.x+2*D*F*b.x+F*F*N.x,D*D*x.y+2*D*F*b.y+F*F*N.y,D*D*x.z+2*D*F*b.z+F*F*N.z),h.set(I*I*x.x+2*I*H*b.x+H*H*N.x,I*I*x.y+2*I*H*b.y+H*H*N.y,I*I*x.z+2*I*H*b.z+H*H*N.z),R(o[y+L],l,h)}};return{applyBand(y,{vLHd:T,vRHd:x,vLKn:b,vRKn:N,vLAn:L,vRAn:F,vLTo:H,vRTo:D}){for(const V of o)V.visible=!1;if(y.kind!=="band")return;if(y.mode==="hands"){const V=T.distanceTo(x),k=Math.max(0,.12-V*.1);M.set(0,.017,0),d.copy(T).add(M),f.copy(x).add(M),c.addVectors(d,f).multiplyScalar(.5),c.y-=k,v(0,8,d,c,f),p.copy(T).sub(M),_.copy(x).sub(M),u.addVectors(p,_).multiplyScalar(.5),u.y-=k,v(8,8,p,u,_),R(o[16],d,p),R(o[17],f,_);return}if(y.mode==="feet-to-hands"){const V=d.lerpVectors(L,H,.42).setY(.015),k=f.lerpVectors(F,D,.42).setY(.015);M.subVectors(H,L).setY(0),M.lengthSq()<1e-4?M.set(0,0,1):M.normalize(),M.multiplyScalar(.018),p.copy(V).add(M),_.copy(T).addScaledVector(M,.45),c.addVectors(p,_).multiplyScalar(.5),v(0,5,p,c,_),p.copy(V).sub(M),_.copy(T).addScaledVector(M,-.45),c.addVectors(p,_).multiplyScalar(.5),v(5,5,p,c,_),p.copy(k).add(M),_.copy(x).addScaledVector(M,.45),u.addVectors(p,_).multiplyScalar(.5),v(10,5,p,u,_),p.copy(k).sub(M),_.copy(x).addScaledVector(M,-.45),u.addVectors(p,_).multiplyScalar(.5),v(15,5,p,u,_),p.copy(V).add(M),_.copy(k).add(M),R(o[20],p,_),p.copy(V).sub(M),_.copy(k).sub(M),R(o[21],p,_),p.copy(T).addScaledVector(M,.45),_.copy(T).addScaledVector(M,-.45),R(o[22],p,_),p.copy(x).addScaledVector(M,.45),_.copy(x).addScaledVector(M,-.45),R(o[23],p,_);return}const I=y.mode==="knees"?b:L,X=y.mode==="knees"?N:F;g.subVectors(X,I),M.set(-g.z,0,g.x),M.lengthSq()<1e-4?M.set(1,0,0):M.normalize(),M.multiplyScalar(.022),d.copy(I).add(M),f.copy(X).add(M),c.addVectors(d,f).multiplyScalar(.5),c.y+=.025,v(0,6,d,c,f),p.copy(I).sub(M),_.copy(X).sub(M),u.addVectors(p,_).multiplyScalar(.5),u.y+=.025,v(6,6,p,u,_),R(o[12],d,p),R(o[13],f,_)}}}function dh(i){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n&&(n.fillStyle="#0f172a",n.fillRect(0,0,128,128),n.strokeStyle="#34d399",n.lineWidth=9,n.beginPath(),n.arc(128/2,128/2,128*.43,0,Math.PI*2),n.stroke(),n.fillStyle="#f8fafc",n.font="900 40px Inter, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i.slice(0,6),128/2,128/2+2));const r=new mu(t);return r.colorSpace=zt,r.needsUpdate=!0,r}function Qo(i,e,t,n,r,s){const o=new Ut,l=new ke(i,n);l.castShadow=!0,o.add(l);const h=[-.095,.095],c=[];for(const u of h){const d=new ke(e,r);d.position.y=u,d.castShadow=!0,o.add(d);const f=new ht({map:s,roughness:.45,metalness:.15});c.push(f);const p=new ke(t,f);p.position.y=u+(u>0?.023:-.023),p.rotation.x=u>0?-Math.PI/2:Math.PI/2,o.add(p)}return{group:o,endCapMaterials:c}}function zx(i,e,t){const{trackGeo:n,trackMat:r}=e,s=n(new bn(.017,.017,.22,12)),o=n(new bn(.064,.064,.044,6)),l=n(new gr(.052,18)),h=r(new ht({color:new ue(9741240),roughness:.3,metalness:.7})),c=r(new ht({color:new ue(1976635),roughness:.45,metalness:.45}));let u=dh(t??"5kg");const d=Qo(s,o,l,h,c,u),f=Qo(s,o,l,h,c,u),p=Qo(s,o,l,h,c,u);i.add(d.group,f.group,p.group);const _=new U;return{apply(M,g,m){const{vLHd:S,vRHd:R}=m,v=g!==null,y=v&&M.prop.kind==="dumbbells"&&M.prop.count===1,T=v&&!y;d.group.visible=T,f.group.visible=T,p.group.visible=y,T?(d.group.position.copy(S),_.set(M.leftArm.dumbbellAxis.x,M.leftArm.dumbbellAxis.y,M.leftArm.dumbbellAxis.z),d.group.quaternion.setFromUnitVectors(ar,_.normalize()),f.group.position.copy(R),_.set(M.rightArm.dumbbellAxis.x,M.rightArm.dumbbellAxis.y,M.rightArm.dumbbellAxis.z),f.group.quaternion.setFromUnitVectors(ar,_.normalize())):y&&M.prop.kind==="dumbbells"&&(M.prop.hand==="right"?(p.group.position.copy(R),_.set(M.rightArm.dumbbellAxis.x,M.rightArm.dumbbellAxis.y,M.rightArm.dumbbellAxis.z),p.group.quaternion.setFromUnitVectors(ar,_.normalize())):M.prop.hand==="left"?(p.group.position.copy(S),_.set(M.leftArm.dumbbellAxis.x,M.leftArm.dumbbellAxis.y,M.leftArm.dumbbellAxis.z),p.group.quaternion.setFromUnitVectors(ar,_.normalize())):(p.group.position.addVectors(S,R).multiplyScalar(.5),_.subVectors(S,R),_.lengthSq()<1e-4?_.set(1,0,0):_.normalize(),p.group.quaternion.setFromUnitVectors(ar,_)))},setWeightLabel(M){const g=dh(M);for(const m of[d,f,p])for(const S of m.endCapMaterials)S.map=g,S.needsUpdate=!0;u.dispose(),u=g},dispose(){u.dispose();for(const M of[d,f,p])for(const g of M.endCapMaterials)g.dispose()}}}function Gx(i,e,t,n,r,s="terrace",o="trainer"){const{trackGeo:l,trackMat:h}=e,c=zx(i,e,n),u=kx(i,e),d=new Ut,f=l(new bn(P.rollerRadius,P.rollerRadius,.48,24)),p=h(new ht({color:new ue(959977),roughness:.65,metalness:.08})),_=new ke(f,p);_.castShadow=!0,_.receiveShadow=!0,d.add(_);const M=l(new bn(.044,.044,.49,16)),g=h(new ht({color:new ue(988970),roughness:.7}));d.add(new ke(M,g));const m=l(new Ft(.012,.46,.012)),S=h(new ht({color:new ue(3718648),roughness:.5}));for(let ce=0;ce<8;ce+=1){const q=ce/8*Math.PI*2,se=new ke(m,S);se.position.set(Math.cos(q)*(P.rollerRadius-.002),0,Math.sin(q)*(P.rollerRadius-.002)),se.rotation.y=-q,d.add(se)}d.visible=!1,i.add(d);const R=new Ut,v=l(new Ft(1.9,2.05,.06)),y=h(new ht({color:new ue(16052456),roughness:.92,metalness:0,transparent:!1,opacity:1})),T=new ke(v,y);T.castShadow=!1,T.receiveShadow=!0,R.add(T);const x=h(new ht({color:new ue(14603976),roughness:.82,metalness:.02})),b=new ke(l(new Ft(1.96,.055,.095)),x);b.position.y=1.04,b.castShadow=!1,b.receiveShadow=!0,R.add(b);const N=h(new ht({color:new ue(13353908),roughness:.86,metalness:.02})),L=new ke(l(new Ft(1.94,.055,.08)),N);L.position.y=-1,L.receiveShadow=!0,R.add(L);const F=new ke(l(new Ft(1.92,.025,.07)),t);F.position.y=-1.01,R.add(F);const H=ce=>{ce==="terrace"?(y.color.setHex(16052456),y.roughness=.92,y.metalness=0,y.transparent=!1,y.opacity=1,y.needsUpdate=!0,x.color.setHex(14603976),x.roughness=.82,b.visible=!0,N.color.setHex(13353908),N.roughness=.86,L.visible=!0,F.visible=!1):ce==="zen-loft"?(y.color.setHex(13946307),y.roughness=.9,y.metalness=0,y.transparent=!1,y.opacity=1,y.needsUpdate=!0,x.color.setHex(10253905),x.roughness=.68,b.visible=!0,N.color.setHex(4928806),N.roughness=.72,L.visible=!0,F.visible=!1):(y.color.setHex(1976635),y.roughness=.85,y.metalness=.08,y.transparent=!0,y.opacity=.88,y.needsUpdate=!0,b.visible=!1,L.visible=!1,F.visible=!0)};H(s),R.visible=!1,i.add(R);const D=new Ut,I=ce=>{D.scale.setScalar(ce==="trainer"?.9:1)};I(o),i.add(D);const X=h(new Df({color:new ue(1096065),dashSize:.045,gapSize:.032,transparent:!0,opacity:.45,depthWrite:!1})),V=l(new wi(.015,12,10)),k=h(new oi({color:new ue(3462041),transparent:!0,opacity:.65,depthWrite:!1}));let ne=[];const Y=ce=>{for(const se of ne)se.dispose();ne=[],D.clear();const q=Dx(ce);for(const se of q){const le=new Float32Array(se.length*3);for(let Me=0;Me<se.length;Me+=1){const Ye=se[Me];le[Me*3]=Ye.x,le[Me*3+1]=Ye.y,le[Me*3+2]=Ye.z}const ge=new rn;ge.setAttribute("position",new Lt(le,3)),ne.push(ge);const he=new fo(ge,X);he.computeLineDistances(),D.add(he);const Pe=se[se.length-1],Ve=new ke(V,k);Ve.position.set(Pe.x,Pe.y,Pe.z),D.add(Ve)}};Y(r);const Q=new U,K=new pt,ae=new U(0,0,1);return{applyProps(ce,q,se){c.apply(ce,q,se),u.applyBand(ce.prop,se),ce.prop.kind==="foam-roller"?(d.visible=!0,d.position.set(ce.prop.position.x,ce.prop.position.y,ce.prop.position.z),ce.prop.axis==="z"?d.rotation.set(Math.PI/2,ce.prop.rollAngle,0):d.rotation.set(0,ce.prop.rollAngle,Math.PI/2)):d.visible=!1,ce.prop.kind==="wall"?(R.visible=!0,R.position.set(ce.prop.center.x,ce.prop.center.y,ce.prop.center.z),Q.set(ce.prop.normal.x,ce.prop.normal.y,ce.prop.normal.z).normalize(),K.setFromUnitVectors(ae,Q),R.quaternion.copy(K)):R.visible=!1},setWeightLabel:c.setWeightLabel,setStageTheme:H,setAvatarStyle:I,rebuildMotionGuides:Y,dispose(){c.dispose();for(const ce of ne)ce.dispose();ne=[]}}}function fh(i,e){if(e===xd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===za||e===jh){let t=i.getIndex();if(t===null){const s=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===za)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Vx(i){const e=new Map,t=new Map,n=i.clone();return Uu(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),l=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=l.map(function(h){return t.get(h)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Uu(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Uu(i.children[n],e.children[n],t)}class Wx extends br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new Qx(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new ph(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ph(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cM(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=$r.extractUrlBase(e);o=$r.resolveURL(c,this.path)}else o=$r.extractUrlBase(e);this.manager.itemStart(e);const l=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},h=new Su(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},l={},h=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===Ou){try{o[it.KHR_BINARY_GLTF]=new hM(e)}catch(d){r&&r(d);return}s=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else s=JSON.parse(h.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new bM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(d){case it.KHR_MATERIALS_UNLIT:o[d]=new qx;break;case it.KHR_DRACO_MESH_COMPRESSION:o[d]=new uM(s,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[d]=new dM;break;case it.KHR_MESH_QUANTIZATION:o[d]=new fM;break;default:f.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function Xx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Yx{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,h=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new ue(16777215);h.color!==void 0&&u.setRGB(h.color[0],h.color[1],h.color[2],xn);const d=h.range!==void 0?h.range:0;switch(h.type){case"directional":c=new $s(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new tp(u),c.distance=d;break;case"spot":c=new jf(u),c.distance=d,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,c.angle=h.spot.outerConeAngle,c.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return c.position.set(0,0,0),Gn(c,h),h.intensity!==void 0&&(c.intensity=h.intensity),c.name=t.createUniqueName(h.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(t.cache,l,h)})}}class qx{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,n){const r=[];e.color=new ue(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,zt))}return Promise.all(r)}}class Kx{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Zx{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(s,s)}return Promise.all(r)}}class $x{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}}class Jx{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Qx{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}}class jx{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}}class eM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}}class tM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(s[0],s[1],s[2],xn),Promise.all(r)}}class nM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class iM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(s[0],s[1],s[2],xn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(r)}}class rM{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}}class sM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}}class oM{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class aM{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=r.images[o.source];let h=n.textureLoader;if(l.uri){const c=n.options.manager.getHandler(l.uri);c!==null&&(h=c)}return n.loadTextureImage(e,o.source,h)}}class lM{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=r.images[o.source];let h=n.textureLoader;if(l.uri){const c=n.options.manager.getHandler(l.uri);c!==null&&(h=c)}return n.loadTextureImage(e,o.source,h)}}class ph{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){const h=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(l,h,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,r.mode,r.filter),p})})}else return null}}class cM{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const c of r.primitives)if(c.mode!==vn.TRIANGLES&&c.mode!==vn.TRIANGLE_STRIP&&c.mode!==vn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,l=[],h={};for(const c in o)l.push(this.parser.getDependency("accessor",o[c]).then(u=>(h[c]=u,h[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,p=[];for(const _ of d){const M=new Qe,g=new U,m=new pt,S=new U(1,1,1),R=new du(_.geometry,_.material,f);for(let y=0;y<f;y++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,y),h.ROTATION&&m.fromBufferAttribute(h.ROTATION,y),h.SCALE&&S.fromBufferAttribute(h.SCALE,y),R.setMatrixAt(y,M.compose(g,m,S));let v=null;for(const y in h)if(y==="_COLOR_0"){const T=h[y];R.instanceColor=new io(T.array,T.itemSize,T.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(v===null){const x=R.geometry;v=new rn,v.name=x.name;for(const b in x.attributes)v.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)v.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)v.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),R.geometry=v}const T=h[y];v.setAttribute(y,new io(T.array,T.itemSize,T.normalized))}Pt.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),p.push(R)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Ou="glTF",Br=12,mh={JSON:1313821514,BIN:5130562};class hM{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ou)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Br,s=new DataView(e,Br);let o=0;for(;o<r;){const l=s.getUint32(o,!0);o+=4;const h=s.getUint32(o,!0);if(o+=4,h===mh.JSON){const c=new Uint8Array(e,Br+o,l);this.content=n.decode(c)}else if(h===mh.BIN){const c=Br+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},h={},c={};for(const u in o){const d=Ka[u]||u.toLowerCase();l[d]=o[u]}for(const u in e.attributes){const d=Ka[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],p=ur[f.componentType];c[d]=p.name,h[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,f){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const M=p.attributes[_],g=h[_];g!==void 0&&(M.normalized=g)}d(p)},l,c,xn,f)})})}}class dM{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class fM{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Hu extends vr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=l*2,c=l*3,u=r-t,d=(n-t)/u,f=d*d,p=f*d,_=e*c,M=_-c,g=-2*p+3*f,m=p-f,S=1-g,R=m-f+d;for(let v=0;v!==l;v++){const y=o[M+v+l],T=o[M+v+h]*u,x=o[_+v+l],b=o[_+v]*u;s[v]=S*y+R*T+g*x+m*b}return s}}const pM=new pt;class mM extends Hu{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return pM.fromArray(s).normalize().toArray(s),s}}const vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gh={9728:Gt,9729:$t,9984:Yh,9985:Xs,9986:Vr,9987:Pn},_h={33071:Xn,33648:Qs,10497:Ri},jo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ka={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gM={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},ea={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _M(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function Bi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],l=[],h=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(f)}if(r){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;l.push(f)}if(s){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;h.push(f)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(h)]).then(function(c){const u=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function MM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vM(i){let e;const t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ta(t.attributes):e=i.indices+":"+ta(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+ta(i.targets[n]);return e}function ta(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Za(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yM=new Qe;class bM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const h=l.match(/Version\/(\d+)/);r=n&&h?parseInt(h[1],10):-1,s=l.indexOf("Firefox")>-1,o=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?(this.textureLoader=new $f(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Su(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const l={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Bi(s,l,r),Gn(l,r),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(const h of l.scenes)h.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let l=0,h=o.length;l<h;l++)e[o[l]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,l)=>{const h=this.associations.get(o);h!=null&&this.associations.set(l,h);for(const[c,u]of o.children.entries())s(u,l.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load($r.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=jo[r.type],l=ur[r.componentType],h=r.normalized===!0,c=new l(r.count*o);return Promise.resolve(new yn(c,o,h))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const l=o[0],h=jo[r.type],c=ur[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*h,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let M,g;if(p&&p!==d){const m=Math.floor(f/p),S="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let R=t.cache.get(S);R||(M=new c(l,m*p,r.count*p/u),R=new df(M,p/u),t.cache.add(S,R)),g=new ll(R,h,f%p/u,_)}else l===null?M=new c(r.count*h):M=new c(l,f,r.count*h),g=new yn(M,h,_);if(r.sparse!==void 0){const m=jo.SCALAR,S=ur[r.sparse.indices.componentType],R=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,y=new S(o[1],R,r.sparse.count*m),T=new c(o[2],v,r.sparse.count*h);l!==null&&(g=new yn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,b=y.length;x<b;x++){const N=y[x];if(g.setX(N,T[x*h]),h>=2&&g.setY(N,T[x*h+1]),h>=3&&g.setZ(N,T[x*h+2]),h>=4&&g.setW(N,T[x*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let l=this.textureLoader;if(o.uri){const h=n.manager.getHandler(o.uri);h!==null&&(l=h)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],l=s.images[t],h=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[h])return this.textureCache[h];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);const f=(s.samplers||{})[o.sampler]||{};return u.magFilter=gh[f.magFilter]||$t,u.minFilter=gh[f.minFilter]||Pn,u.wrapS=_h[f.wrapS]||Ri,u.wrapT=_h[f.wrapT]||Ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==$t,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[h]=c,c}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=r.images[e],l=self.URL||self.webkitURL;let h=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,_){t.parse(f,p,_)})});else{if(o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const p=new Blob([f],{type:o.mimeType});return h=l.createObjectURL(p),h});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(h).then(function(f){return new Promise(function(p,_){let M=p;t.isImageBitmapLoader===!0&&(M=function(g){const m=new Vt(g);m.needsUpdate=!0,p(m)}),t.load($r.resolveURL(f,s.path),M,void 0,_)})})}const d=u.then(function(f){return c===!0&&l.revokeObjectURL(h),Gn(f,o),f.userData.mimeType=o.mimeType||SM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[it.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const h=s.associations.get(o);o=s.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),s.associations.set(o,h)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new fu,In.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(e.isLine){const l="LineBasicMaterial:"+n.uuid;let h=this.cache.get(l);h||(h=new dl,In.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(r||s||o){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),s&&(h.vertexColors=!0),o&&(h.flatShading=!0),r&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return ht}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const l={},h=s.extensions||{},c=[];if(h[it.KHR_MATERIALS_UNLIT]){const d=r[it.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(l,s,t))}else{const d=s.pbrMetallicRoughness||{};if(l.color=new ue(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],xn),l.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",d.baseColorTexture,zt)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Wn);const u=s.alphaMode||ea.OPAQUE;if(u===ea.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===ea.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==oi&&(c.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new rt(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;l.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==oi&&(c.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==oi){const d=s.emissiveFactor;l.emissive=new ue().setRGB(d[0],d[1],d[2],xn)}return s.emissiveTexture!==void 0&&o!==oi&&c.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,zt)),Promise.all(c).then(function(){const d=new o(l);return s.name&&(d.name=s.name),Gn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Bi(r,d,s),d})}createUniqueName(e){const t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(l){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(h){return xh(h,l,t)})}const o=[];for(let l=0,h=e.length;l<h;l++){const c=e[l],u=vM(c),d=r[u];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=xh(new rn,c,t),c.mode===vn.TRIANGLE_STRIP?f=f.then(p=>fh(p,jh)):c.mode===vn.TRIANGLE_FAN&&(f=f.then(p=>fh(p,za))),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,l=[];for(let h=0,c=o.length;h<c;h++){const u=o[h].material===void 0?_M(this.cache):this.getDependency("material",o[h].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(h){const c=h.slice(0,h.length-1),u=h[h.length-1],d=[];for(let p=0,_=u.length;p<_;p++){const M=u[p],g=o[p];let m;const S=c[p];if(g.mode===vn.TRIANGLES||g.mode===vn.TRIANGLE_STRIP||g.mode===vn.TRIANGLE_FAN||g.mode===void 0){const R=s.isSkinnedMesh===!0,v=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");R&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=R&&v?new xf(M,S):new ke(M,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===vn.LINES)m=new yf(M,S);else if(g.mode===vn.LINE_STRIP)m=new fo(M,S);else if(g.mode===vn.LINE_LOOP)m=new bf(M,S);else if(g.mode===vn.POINTS)m=new Af(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&MM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Gn(m,s),g.extensions&&Bi(r,m,g),t.assignFinalMaterial(m),d.push(m)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Bi(r,d[0],s),d[0];const f=new Ut;s.extensions&&Bi(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,_=d.length;p<_;p++)f.add(d[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(qd.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new pl(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,l=[],h=[];for(let c=0,u=o.length;c<u;c++){const d=o[c];if(d){l.push(d);const f=new Qe;s!==null&&f.fromArray(s.array,c*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new hl(l,h)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],l=[],h=[],c=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){const p=r.channels[d],_=r.samplers[p.sampler],M=p.target,g=M.node,m=r.parameters!==void 0?r.parameters[_.input]:_.input,S=r.parameters!==void 0?r.parameters[_.output]:_.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),h.push(this.getDependency("accessor",S)),c.push(_),u.push(M))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(h),Promise.all(c),Promise.all(u)]).then(function(d){const f=d[0],p=d[1],_=d[2],M=d[3],g=d[4],m=[];for(let R=0,v=f.length;R<v;R++){const y=f[R],T=p[R],x=_[R],b=M[R],N=g[R];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const L=n._createAnimationTracks(y,T,x,b,N);if(L)for(let F=0;F<L.length;F++)m.push(L[F])}const S=new Vf(s,void 0,m);return Gn(S,r),S})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let h=0,c=r.weights.length;h<c;h++)l.morphTargetInfluences[h]=r.weights[h]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],l=r.children||[];for(let c=0,u=l.length;c<u;c++)o.push(n.getDependency("node",l[c]));const h=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),h]).then(function(c){const u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,yM)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);if(u.userData.pivot!==void 0&&d.length>0){const p=u.userData.pivot,_=d[0];u.pivot=new U().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",l=[],h=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return h&&l.push(h),s.camera!==void 0&&l.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(s.isBone===!0?u=new uu:c.length>1?u=new Ut:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),Gn(u,s),s.extensions&&Bi(n,u,s),s.matrix!==void 0){const d=new Qe;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new Ut;n.name&&(s.name=r.createUniqueName(n.name)),Gn(s,n),n.extensions&&Bi(t,s,n);const o=n.nodes||[],l=[];for(let h=0,c=o.length;h<c;h++)l.push(r.getDependency("node",o[h]));return Promise.all(l).then(function(h){for(let u=0,d=h.length;u<d;u++){const f=h[u];f.parent!==null?s.add(Vx(f)):s.add(f)}const c=u=>{const d=new Map;for(const[f,p]of r.associations)(f instanceof In||f instanceof Vt)&&d.set(f,p);return u.traverse(f=>{const p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],l=e.name?e.name:e.uuid,h=[];function c(p){p.morphTargetInfluences&&h.push(p.name?p.name:p.uuid)}vi[s.path]===vi.weights?(c(e),e.isGroup&&e.children.forEach(c)):h.push(l);let u;switch(vi[s.path]){case vi.weights:u=ss;break;case vi.rotation:u=os;break;case vi.translation:case vi.scale:u=oo;break;default:switch(n.itemSize){case 1:u=ss;break;case 2:case 3:default:u=oo;break}break}const d=r.interpolation!==void 0?gM[r.interpolation]:ts,f=this._getArrayFromAccessor(n);for(let p=0,_=h.length;p<_;p++){const M=new u(h[p]+"."+vi[s.path],t.array,f,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Za(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof os?mM:Hu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function AM(i,e,t){const n=e.attributes,r=new di;if(n.POSITION!==void 0){const l=t.json.accessors[n.POSITION],h=l.min,c=l.max;if(h!==void 0&&c!==void 0){if(r.set(new U(h[0],h[1],h[2]),new U(c[0],c[1],c[2])),l.normalized){const u=Za(ur[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const l=new U,h=new U;for(let c=0,u=s.length;c<u;c++){const d=s[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const M=Za(ur[f.componentType]);h.multiplyScalar(M)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;const o=new Jn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function xh(i,e,t){const n=e.attributes,r=[];function s(o,l){return t.getDependency("accessor",o).then(function(h){i.setAttribute(l,h)})}for(const o in n){const l=Ka[o]||o.toLowerCase();l in i.attributes||r.push(s(n[o],l))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(o)}return ot.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Gn(i,e),AM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?xM(i,e.targets,t):i})}function Bu(i,e){let t=Number.POSITIVE_INFINITY;const n=(r,s)=>{if(!r)return;r.getWorldPosition(e);const o=e.y-s;o<t&&(t=o)};return n(i.hips,.075),n(i.spine2,.075),n(i.head,.085),n(i.leftHand,xr),n(i.rightHand,xr),n(i.leftKnee,.045),n(i.rightKnee,.045),n(i.leftAnkle,i.restSoleOffsetY+.01),n(i.rightAnkle,i.restSoleOffsetY+.01),n(i.leftToe,i.restSoleOffsetY),n(i.rightToe,i.restSoleOffsetY),Number.isFinite(t)?t:0}function Mh(i){if(i<=.055)return 1;if(i>=.095)return .05;const e=(.095-i)/(.095-.055);return .05+.95*e*e*(3-2*e)}function TM(i,e,t,n,r,s){const{tmpVx:o,tmpLocalPos:l,tmpDeltaWorldQ:h}=s;if((n.contactMode==="feet-planted"||n.contactMode==="lunge-floor")&&e.leftToe&&e.rightToe&&e.leftAnkle&&e.rightAnkle){e.leftAnkle.getWorldPosition(r.vLAn),e.rightAnkle.getWorldPosition(r.vRAn);const c=Mh(t.leftLeg.ankle.y),u=Mh(t.rightLeg.ankle.y),d=c+u,f=(r.vLAn.x*c+r.vRAn.x*u)/d,p=(r.vLAn.z*c+r.vRAn.z*u)/d,_=(t.leftLeg.ankle.x*c+t.rightLeg.ankle.x*u)/d,M=(t.leftLeg.ankle.z*c+t.rightLeg.ankle.z*u)/d;i.position.x+=_-f,i.position.z+=M-p,e.leftToe.getWorldPosition(r.vLTo),e.rightToe.getWorldPosition(r.vRTo);const g=Math.min(r.vLTo.y,r.vRTo.y)-e.restSoleOffsetY,m=Math.max(0,n.lowestSupportY);Math.abs(g-m)<.35&&(i.position.y+=m-g),i.updateMatrixWorld(!0)}else if(n.contactMode==="hands-and-toes"&&e.leftHand&&e.rightHand&&e.leftToe&&e.rightToe){e.leftHand.getWorldPosition(r.vLHd),e.rightHand.getWorldPosition(r.vRHd);const c=n.contacts.leftHandPlantWeight,u=n.contacts.rightHandPlantWeight,d=Math.max(1e-4,c+u),f=(r.vLHd.x*c+r.vRHd.x*u)/d,p=c>.5&&u>.5?Math.min(r.vLHd.y,r.vRHd.y):(r.vLHd.y*c+r.vRHd.y*u)/d,_=(r.vLHd.z*c+r.vRHd.z*u)/d,M=(n.contacts.leftHandTarget.x*c+n.contacts.rightHandTarget.x*u)/d,g=(n.contacts.leftHandTarget.z*c+n.contacts.rightHandTarget.z*u)/d;i.position.set(M-f,xr-p,g-_),i.updateMatrixWorld(!0),e.leftToe.getWorldPosition(r.vLTo),e.rightToe.getWorldPosition(r.vRTo);const m=(r.vLTo.x+r.vRTo.x)*.5,S=Math.min(r.vLTo.y,r.vRTo.y),R=(r.vLTo.z+r.vRTo.z)*.5,v=m-M,y=R-g,T=Math.hypot(v,y),b=Math.max(.042,e.restSoleOffsetY+.012)-S;if(T>.45&&Math.abs(b)>.004&&Math.abs(b)<.45){o.set(-y/T,0,v/T).normalize();const N=Math.max(-.45,Math.min(.45,b/T));h.setFromAxisAngle(o,Math.asin(N)),l.set(M,xr,g),i.quaternion.copy(h),i.position.sub(l).applyQuaternion(h).add(l),i.updateMatrixWorld(!0)}}else if(n.contactMode==="hands-and-knees"&&e.leftKnee&&e.rightKnee){e.leftKnee.getWorldPosition(r.vLKn),e.rightKnee.getWorldPosition(r.vRKn);const c=Math.min(r.vLKn.y,r.vRKn.y)-.045;Math.abs(c)<.35&&(i.position.y-=c),i.updateMatrixWorld(!0)}else if(t.prop.kind!=="foam-roller"&&(n.contactMode==="supine-back"||n.contactMode==="seated-mat"||n.contactMode==="prone-floor"||n.contactMode==="side-lying")&&e.hips){e.hips.getWorldPosition(l);let c=l.y-.075;n.contactMode==="supine-back"&&e.spine2&&(e.spine2.getWorldPosition(l),c=Math.min(c,l.y-.075)),Math.abs(c)<.35&&(i.position.y-=c),i.updateMatrixWorld(!0)}else{const c=Bu(e,l);t.prop.kind==="foam-roller"?c<0&&(i.position.y+=-c):Math.abs(c)<.35&&(i.position.y-=c),i.updateMatrixWorld(!0)}}const na=new U,vh=new U;function wM(i,e,t,n){const r=Bu(e,t);if(r<-.005&&(i.position.y+=-r,i.updateMatrixWorld(!0)),(n==null?void 0:n.kind)==="wall"){na.set(n.normal.x,n.normal.y,n.normal.z).normalize(),vh.set(n.center.x,n.center.y,n.center.z);let s=Number.POSITIVE_INFINITY;const o=(l,h)=>{if(!l)return;l.getWorldPosition(t);const c=t.sub(vh).dot(na)-.03-h;c<s&&(s=c)};o(e.hips,.075),o(e.spine2,.075),o(e.head,.08),o(e.leftHand,.025),o(e.rightHand,.025),o(e.leftToe,.03),o(e.rightToe,.03),s<-.005&&(i.position.addScaledVector(na,-s),i.updateMatrixWorld(!0))}}const Bn=new U,kr=new U,si=new U,Sh=new U,yh=new U;function EM(i,e,t,n,r,s,o,l=!1){if(t||!i.hips||e!=="supine-back"&&e!=="seated-mat"&&e!=="prone-floor"&&e!=="side-lying")return null;const h=n?i.leftUpLeg:i.rightUpLeg,c=n?i.leftKnee:i.rightKnee,u=n?i.leftAnkle:i.rightAnkle;if(!h||!c||!u)return null;i.hips.getWorldPosition(Sh),h.getWorldPosition(Bn),c.getWorldPosition(kr),u.getWorldPosition(si);let d=Sh.y-.075;e==="supine-back"&&i.spine2&&(i.spine2.getWorldPosition(yh),d=Math.min(d,yh.y-.075));const f=d+i.restSoleOffsetY+.015,p=d+i.restAnkleOffsetY,_=d+.05,M=si.y<=f+.08,g=l&&s.y<-.2&&(e==="supine-back"||e==="seated-mat"),m=Math.max(0,_-kr.y);if(!g&&m===0&&si.y>=f-.002)return{thighDir:r,shinDir:s,nearMat:M};if(!g&&m>0){const T=kr.x-Bn.x,x=kr.y+m-Bn.y,b=kr.z-Bn.z,N=Math.hypot(T,x,b)||1,L={x:T/N,y:x/N,z:b/N},F=n?i.boneLengths.leftThigh:i.boneLengths.rightThigh,H=Bn.y+L.y*F,D=si.x-(Bn.x+L.x*F),I=Math.max(si.y+m,f)-H,X=si.z-(Bn.z+L.z*F),V=Math.hypot(D,I,X)||1;return{thighDir:L,shinDir:{x:D/V,y:I/V,z:X/V},nearMat:!0}}const S=n?i.boneLengths.leftThigh:i.boneLengths.rightThigh,R=n?i.boneLengths.leftShin:i.boneLengths.rightShin,v=g?p:Math.max(si.y,f),y=Nu({x:Bn.x,y:Bn.y,z:Bn.z},{x:si.x,y:v,z:si.z},S,R,o);return{thighDir:y.upperDir,shinDir:y.lowerDir,nearMat:!0}}const RM=78*Math.PI/180;function PM(i,e,t=RM){if(!i||!e)return;const n=i.quaternion.angleTo(e);n>t&&n>1e-4&&(i.quaternion.slerpQuaternions(e,i.quaternion,t/n),i.updateMatrixWorld(!0))}const un=new pt,Mr=new pt,Dn=new pt,_n=new pt,hn=new pt,Zn=new pt,Ti=new U,lo=new U;function ku(i,e,t,n,r,s){if(!i||!e)return;i.getWorldQuaternion(un),Mr.copy(e).invert().premultiply(un),Ti.set(0,0,r).applyQuaternion(Mr);const o=Fu(t,{x:Ti.x,y:Ti.y,z:Ti.z},n,s,!1);Math.abs(o)<.02||(lo.set(t.x,t.y,t.z).normalize(),Dn.setFromAxisAngle(lo,o),_n.copy(Dn).multiply(un),i.parent?(i.parent.getWorldQuaternion(hn),Zn.copy(hn).invert(),i.quaternion.copy(Zn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))}function bh(i,e,t,n){ku(i,e,t,n,1,2.4)}function Ah(i,e,t,n){ku(i,e,t,n,-1,Math.PI)}const LM=new pt,Th=new U,wh=new U;function CM(i,e,t,n,r){if(!i||!e)return;const s=t.get(e),o=t.get(i);if(!s||!o)return;const l=n.x*r.x+n.y*r.y+n.z*r.z,h=l<=-.45?0:l>=.05?1:(l+.45)/.5;i.position.copy(o.restLocalPos),h>.001&&(i.position.y+=.03*.97*h,i.position.z-=.03*.24*h);const c=l<=-.4?0:l>=0?.28:.28*((l+.4)/.4);if(c<=.001){i.quaternion.copy(o.restLocalQuat),i.updateMatrixWorld(!0);return}i.parent?(i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(hn)):hn.identity(),un.copy(hn).multiply(o.restLocalQuat),Mr.copy(o.restWorldQuat).invert().premultiply(un),Th.copy(s.restWorldDir).applyQuaternion(Mr).normalize(),wh.set(n.x,n.y,n.z).normalize(),Dn.setFromUnitVectors(Th,wh),Dn.slerp(LM,1-c),_n.copy(Dn).multiply(un),Zn.copy(hn).invert(),i.quaternion.copy(Zn).multiply(_n),i.updateMatrixWorld(!0)}function IM(i,e,t){if(!i)return;i.getWorldQuaternion(un),Ti.set(0,0,1).applyQuaternion(un);const n=Fu(e,{x:Ti.x,y:Ti.y,z:Ti.z},t,.95);Math.abs(n)<.02||(lo.set(e.x,e.y,e.z).normalize(),Dn.setFromAxisAngle(lo,n*.65),_n.copy(Dn).multiply(un),i.parent?(i.parent.getWorldQuaternion(hn),Zn.copy(hn).invert(),i.quaternion.copy(Zn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))}function DM(i,e,t,n=!1){const r=i==="hands-and-knees"||i==="prone-floor";return r&&Math.abs(e.y)<.45?{dir:{x:e.x,y:0,z:e.z},weight:1,maxRomRad:118*Math.PI/180,flattenDir:{x:e.x,y:0,z:e.z}}:n&&e.y<-.2&&Math.abs(t.y)<.45&&(i==="supine-back"||i==="seated-mat")?{dir:{x:t.x,y:0,z:t.z},weight:1,maxRomRad:78*Math.PI/180,flattenDir:null}:{dir:t,weight:r?1:.9,maxRomRad:r?118*Math.PI/180:78*Math.PI/180,flattenDir:null}}const Eh=new U,Rh=new U,zs=new U,Gs=new U;function NM(i,e,t){!i||!e||(i.updateMatrixWorld(!0),i.getWorldPosition(Eh),e.getWorldPosition(Rh),zs.subVectors(Rh,Eh),!(zs.lengthSq()<1e-6)&&(zs.normalize(),Gs.set(t.x,0,t.z),!(Gs.lengthSq()<1e-6)&&(Gs.normalize(),Dn.setFromUnitVectors(zs,Gs),i.getWorldQuaternion(un),_n.copy(Dn).multiply(un),i.parent?(i.parent.getWorldQuaternion(hn),Zn.copy(hn).invert(),i.quaternion.copy(Zn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))))}const Vs=new U,Ph=new U,ki=new U,zi=new U,FM=new U;function UM(i,e,t,n,r=.9,s=72*Math.PI/180){if(!i||!e||(i.parent?(i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(hn)):hn.identity(),un.copy(hn).multiply(e.restLocalQuat),Mr.copy(e.restWorldQuat).invert().premultiply(un),Vs.copy(e.restWorldDir).applyQuaternion(Mr).normalize(),Ph.set(t.x,t.y,t.z).normalize(),ki.crossVectors(Ph,Vs),ki.lengthSq()<1e-4)||(ki.normalize(),zi.set(n.x,n.y,n.z),zi.addScaledVector(ki,-zi.dot(ki)),zi.lengthSq()<1e-4))return;zi.normalize();const o=Math.max(-1,Math.min(1,Vs.dot(zi))),l=FM.crossVectors(Vs,zi).dot(ki);let h=Math.atan2(l,o);h>105*Math.PI/180&&(h-=Math.PI*2);const c=38*Math.PI/180,u=Math.max(-s,Math.min(c,h))*r;Dn.setFromAxisAngle(ki,u),_n.copy(Dn).multiply(un),Zn.copy(hn).invert(),i.quaternion.copy(Zn).multiply(_n),i.updateMatrixWorld(!0)}function OM(i,e,t,n,r,s,o){const l=DM(n,r,s,o);l.flattenDir?(NM(i,e,l.flattenDir),PM(i,t==null?void 0:t.restLocalQuat,l.maxRomRad)):UM(i,t,r,l.dir,l.weight,l.maxRomRad)}const HM=1.05,Lh=new pt,BM=new U(0,0,1);function kM(i,e,t){const n=t==="closed-grip"?HM:0;for(const[r,s]of[[i.leftFingers,-1],[i.rightFingers,1]])for(const o of r){const l=e.get(o);l&&(n===0?o.quaternion.copy(l.restLocalQuat):(Lh.setFromAxisAngle(BM,s*n),o.quaternion.copy(l.restLocalQuat).multiply(Lh)))}}function zM(i,e,t,n,r){if(!e)return null;const s=e.position.clone(),o=e.quaternion.clone(),l=new pt;e.getWorldQuaternion(l);const h=new U(n.x,n.y,n.z).normalize();if(r)h.set(r.x,r.y,r.z).normalize();else if(t){const u=new U,d=new U;e.getWorldPosition(u),t.getWorldPosition(d),d.distanceToSquared(u)>1e-6&&h.copy(d).sub(u).normalize()}const c={bone:e,restLocalPos:s,restLocalQuat:o,restWorldQuat:l,restWorldDir:h};return i.set(e,c),c}function GM(i,e,t,n){e.leftHand?(e.leftHand.getWorldPosition(i.vLHd),i.vLHd.x+=n.limbDirs.leftForearm.x*.075,i.vLHd.y+=n.limbDirs.leftForearm.y*.075,i.vLHd.z+=n.limbDirs.leftForearm.z*.075):i.vLHd.set(t.leftArm.hand.x,t.leftArm.hand.y,t.leftArm.hand.z),e.rightHand?(e.rightHand.getWorldPosition(i.vRHd),i.vRHd.x+=n.limbDirs.rightForearm.x*.075,i.vRHd.y+=n.limbDirs.rightForearm.y*.075,i.vRHd.z+=n.limbDirs.rightForearm.z*.075):i.vRHd.set(t.rightArm.hand.x,t.rightArm.hand.y,t.rightArm.hand.z),e.leftKnee?e.leftKnee.getWorldPosition(i.vLKn):i.vLKn.set(t.leftLeg.knee.x,t.leftLeg.knee.y,t.leftLeg.knee.z),e.rightKnee?e.rightKnee.getWorldPosition(i.vRKn):i.vRKn.set(t.rightLeg.knee.x,t.rightLeg.knee.y,t.rightLeg.knee.z),e.leftAnkle?e.leftAnkle.getWorldPosition(i.vLAn):i.vLAn.set(t.leftLeg.ankle.x,t.leftLeg.ankle.y,t.leftLeg.ankle.z),e.rightAnkle?e.rightAnkle.getWorldPosition(i.vRAn):i.vRAn.set(t.rightLeg.ankle.x,t.rightLeg.ankle.y,t.rightLeg.ankle.z),e.leftToe?e.leftToe.getWorldPosition(i.vLTo):i.vLTo.set(t.leftLeg.toe.x,t.leftLeg.toe.y,t.leftLeg.toe.z),e.rightToe?e.rightToe.getWorldPosition(i.vRTo):i.vRTo.set(t.rightLeg.toe.x,t.rightLeg.toe.y,t.rightLeg.toe.z)}function kn(i,e,t){if(!i||!e)return t;const n=new U,r=new U;i.getWorldPosition(n),e.getWorldPosition(r);const s=n.distanceTo(r);return s>.05&&s<1.2?s:t}function VM(i,e,t){const n=Rt(i,"Hips"),r=Rt(i,"Spine"),s=Rt(i,"Spine1"),o=Rt(i,"Spine2"),l=Rt(i,"Neck"),h=Rt(i,"Head"),c=Rt(i,"HeadTop_End"),u=Rt(i,"LeftShoulder"),d=Rt(i,"LeftArm"),f=Rt(i,"LeftForeArm"),p=Rt(i,"LeftHand"),_=Rt(i,"RightShoulder"),M=Rt(i,"RightArm"),g=Rt(i,"RightForeArm"),m=Rt(i,"RightHand"),S=Rt(i,"LeftUpLeg"),R=Rt(i,"LeftLeg"),v=Rt(i,"LeftFoot"),y=Rt(i,"LeftToeBase"),T=Rt(i,"RightUpLeg"),x=Rt(i,"RightLeg"),b=Rt(i,"RightFoot"),N=Rt(i,"RightToeBase");let L=.032,F=.115;if(n&&y){const V=new U,k=new U,ne=new U;n.getWorldPosition(V);const Y=Math.max(.5,V.y);i.scale.setScalar(.88/Y),e.updateMatrixWorld(!0),y.getWorldPosition(k),L=Math.max(.015,k.y),v&&(v.getWorldPosition(ne),F=Math.max(L+.04,ne.y))}const H={leftUpperArm:kn(d,f,zn.leftUpperArm),leftForearm:kn(f,p,zn.leftForearm),rightUpperArm:kn(M,g,zn.rightUpperArm),rightForearm:kn(g,m,zn.rightForearm),leftThigh:kn(S,R,zn.leftThigh),leftShin:kn(R,v,zn.leftShin),rightThigh:kn(T,x,zn.rightThigh),rightShin:kn(x,b,zn.rightShin),restSoleOffsetY:L,palmOffset:zn.palmOffset,torsoScale:Math.max(.75,Math.min(1.25,kn(n,o,.4)/.46)),shoulderHalfWidth:Math.max(.13,Math.min(.24,kn(d,M,.32)*.5))},D=(V,k,ne,Y)=>zM(t,V,k,ne,Y);D(n,r,{x:0,y:1,z:0}),D(r,s,{x:0,y:1,z:0}),D(s,o,{x:0,y:1,z:0}),D(o,l,{x:0,y:1,z:0}),D(l,h,{x:0,y:1,z:0}),D(h,c,{x:0,y:1,z:0}),D(u,d,{x:1,y:0,z:0}),D(d,f,{x:.7,y:-.7,z:0}),D(f,p,{x:.7,y:-.7,z:0}),D(p,null,{x:.7,y:-.7,z:0}),D(_,M,{x:-1,y:0,z:0}),D(M,g,{x:-.7,y:-.7,z:0}),D(g,m,{x:-.7,y:-.7,z:0}),D(m,null,{x:-.7,y:-.7,z:0}),D(S,R,{x:0,y:-1,z:0}),D(R,v,{x:0,y:-1,z:0}),D(v,y,{x:0,y:0,z:1},{x:0,y:0,z:1}),D(T,x,{x:0,y:-1,z:0}),D(x,b,{x:0,y:-1,z:0}),D(b,N,{x:0,y:0,z:1},{x:0,y:0,z:1});const I=[];for(const V of["Bone_025","Bone_024","Bone_029"]){const k=Rt(i,V);k&&(D(k,null,{x:1,y:0,z:0}),I.push(k))}const X=[];for(const V of["Bone_020","Bone_019","Bone_030"]){const k=Rt(i,V);k&&(D(k,null,{x:-1,y:0,z:0}),X.push(k))}return{hips:n,spine1:s,spine2:o,neck:l,head:h,leftShoulder:u,rightShoulder:_,leftArm:d,rightArm:M,leftForeArm:f,rightForeArm:g,leftHand:p,rightHand:m,leftUpLeg:S,rightUpLeg:T,leftKnee:R,rightKnee:x,leftAnkle:v,rightAnkle:b,leftToe:y,rightToe:N,leftFingers:I,rightFingers:X,restSoleOffsetY:L,restAnkleOffsetY:F,boneLengths:H}}let zr=null;function WM(){return zr||(zr=fetch(`${typeof import.meta<"u"?"/home-fitness/pr-preview/pr-112/":"/"}models/trainer-male.glb`).then(t=>{if(!t.ok)throw new Error(`Failed to fetch trainer model (${t.status})`);return t.arrayBuffer()}),zr.catch(()=>{zr=null})),zr}function Rt(i,e){let t=null;const n=e.toLowerCase();return i.traverse(r=>{if(!t&&r.isBone){const s=r.name.toLowerCase();(s===n||s.endsWith(`:${n}`)||s.endsWith(n))&&(t=r)}}),t}function ia(i,e,t,n,r,s){return n.set(i.left.x,i.left.y,i.left.z),r.set(i.up.x,i.up.y,i.up.z),s.set(i.forward.x,i.forward.y,i.forward.z),t.makeBasis(n,r,s),e.setFromRotationMatrix(t)}function Ch(i){i.traverse(e=>{var t,n,r,s,o,l;if(e.isMesh){const h=e;(t=h.geometry)==null||t.dispose();const c=Array.isArray(h.material)?h.material:[h.material];for(const u of c){if(!u)continue;const d=u;(n=d.map)==null||n.dispose(),(r=d.normalMap)==null||r.dispose(),(s=d.roughnessMap)==null||s.dispose(),(o=d.metalnessMap)==null||o.dispose(),(l=d.aoMap)==null||l.dispose(),u.dispose()}}})}function XM(i,e,t,n){const r=new Qe,s=new U,o=new U,l=new U,h=new U,c=new U,u=new pt,d=new pt,f=new pt,p=new pt,_=new pt,M=new pt,g=new pt,m=new pt,S=new pt,R=new pt,v=new pt,y=new U,T=new pt,x=(L,F)=>{const H=t.get(L);H&&(L.parent?(L.parent.updateWorldMatrix(!0,!1),L.parent.getWorldQuaternion(u)):u.identity(),f.copy(u).multiply(H.restLocalQuat),_.copy(F).multiply(f),d.copy(u).invert(),L.quaternion.copy(d).multiply(_),L.updateMatrixWorld(!0))},b=(L,F,H=1)=>{if(!L)return;const D=t.get(L);if(!D)return;L.parent?(L.parent.updateWorldMatrix(!0,!1),L.parent.getWorldQuaternion(u)):u.identity(),f.copy(u).multiply(D.restLocalQuat),T.copy(D.restWorldQuat).invert().premultiply(f),c.copy(D.restWorldDir).applyQuaternion(T).normalize(),h.set(F.x,F.y,F.z).normalize(),c.dot(h)<-.999?(s.set(0,0,1),Math.abs(c.z)>.9&&s.set(0,1,0),s.cross(c).normalize(),p.setFromAxisAngle(s,Math.PI*H)):(p.setFromUnitVectors(c,h),H<1&&p.slerp(v,1-H)),_.copy(p).multiply(f),d.copy(u).invert(),L.quaternion.copy(d).multiply(_),L.updateMatrixWorld(!0)},N=(L,F,H,D,I,X,V,k,ne)=>{var Pe;if(!L||!F)return;L.getWorldPosition(y);const Y=Nu({x:y.x,y:y.y,z:y.z},H,D,I,X),Q=ne,K=Q>=.999?Y.upperDir:{x:V.x+(Y.upperDir.x-V.x)*Q,y:V.y+(Y.upperDir.y-V.y)*Q,z:V.z+(Y.upperDir.z-V.z)*Q},ae=Q>=.999?Y.lowerDir:{x:k.x+(Y.lowerDir.x-k.x)*Q,y:k.y+(Y.lowerDir.y-k.y)*Q,z:k.z+(Y.lowerDir.z-k.z)*Q};b(L,K);const ce=K.x*ae.x+K.y*ae.y+K.z*ae.z,q=K.x*ce-ae.x,se=K.y*ce-ae.y,le=K.z*ce-ae.z,ge=Math.hypot(q,se,le),he=ge>.12?{x:q/ge,y:se/ge,z:le/ge}:X;Ah(L,(Pe=t.get(L))==null?void 0:Pe.restWorldQuat,K,he),b(F,ae)};return function(F,H){if(!e.hips)return;const D=Ix(F,H,e.boneLengths);i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0);const I=ia(D.pelvisBasis,M,r,s,o,l);e.hips.parent?(e.hips.parent.updateWorldMatrix(!0,!1),y.set(D.pelvisPosition.x,D.pelvisPosition.y,D.pelvisPosition.z),e.hips.parent.worldToLocal(y),e.hips.position.copy(y)):e.hips.position.set(D.pelvisPosition.x,D.pelvisPosition.y,D.pelvisPosition.z),x(e.hips,I);const X=ia(D.chestBasis,g,r,s,o,l);S.copy(I).invert().premultiply(X),e.spine1&&(p.copy(v).slerp(S,.4),x(e.spine1,p)),e.spine2&&(p.copy(v).slerp(S,.6),x(e.spine2,p));const V=ia(D.headBasis,m,r,s,o,l);R.copy(X).invert().premultiply(V),e.neck&&(p.copy(v).slerp(R,.35),x(e.neck,p)),e.head&&(p.copy(v).slerp(R,.65),x(e.head,p));const k=(K,ae=!1)=>{var mt;if(!e)return;const ce=K?e.leftShoulder:e.rightShoulder,q=K?e.leftArm:e.rightArm,se=K?e.leftForeArm:e.rightForeArm,le=K?D.limbDirs.leftUpperArm:D.limbDirs.rightUpperArm,ge=K?D.limbDirs.leftForearm:D.limbDirs.rightForearm,he=K?D.contacts.leftHandPlanted:D.contacts.rightHandPlanted,Pe=K?D.contacts.leftHandPlantWeight:D.contacts.rightHandPlantWeight,Ve=K?D.contacts.leftHandTarget:D.contacts.rightHandTarget,Me=K?e.boneLengths.leftUpperArm:e.boneLengths.rightUpperArm,Ye=K?e.boneLengths.leftForearm:e.boneLengths.rightForearm,qe=K?D.limbPoles.leftArm:D.limbPoles.rightArm,Xe=K?D.leftDumbbellAxis:D.rightDumbbellAxis;ae||CM(ce,q,t,le,D.chestBasis.up),he?N(q,se,Ve,Me,Ye,qe,le,ge,Pe):ae||(b(q,le),Ah(q,q?(mt=t.get(q))==null?void 0:mt.restWorldQuat:void 0,le,qe),b(se,ge),D.handGrip==="closed-grip"&&IM(se,ge,Xe))};k(!0),k(!1);const ne=K=>{var Ye,qe;const ae=K?e.leftUpLeg:e.rightUpLeg,ce=K?e.leftKnee:e.rightKnee,q=K?e.leftAnkle:e.rightAnkle,se=K?e.leftToe:e.rightToe,le=K?D.limbDirs.leftThigh:D.limbDirs.rightThigh,ge=K?D.limbDirs.leftShin:D.limbDirs.rightShin,he=K?D.limbDirs.leftFoot:D.limbDirs.rightFoot,Pe=K?D.limbPoles.leftLeg:D.limbPoles.rightLeg,Ve=K?D.contacts.leftFootPlanted:D.contacts.rightFootPlanted;b(ae,le),bh(ae,ae?(Ye=t.get(ae))==null?void 0:Ye.restWorldQuat:void 0,le,Pe),b(ce,ge);const Me=EM(e,D.contactMode,F.prop.kind==="foam-roller",K,le,ge,Pe,Ve);Me&&(Me.thighDir!==le||Me.shinDir!==ge)&&(b(ae,Me.thighDir),bh(ae,ae?(qe=t.get(ae))==null?void 0:qe.restWorldQuat:void 0,Me.thighDir,Pe),b(ce,Me.shinDir)),OM(q,se,q?t.get(q):void 0,D.contactMode,Me?Me.shinDir:ge,he,Ve)};ne(!0),ne(!1),kM(e,t,D.handGrip);const Y=F.prop.kind==="wall"?{x:0,y:1,z:0}:{x:D.chestBasis.up.x,y:0,z:D.chestBasis.up.z},Q=(K,ae,ce)=>{if(!K)return;const q=t.get(K);if(ae>.01){if(b(K,Y,.85*ae),F.prop.kind!=="wall"&&q&&(K.getWorldQuaternion(f),T.copy(q.restWorldQuat).invert().premultiply(f),c.set(ce?-Math.SQRT1_2:Math.SQRT1_2,-Math.SQRT1_2,0).applyQuaternion(T),h.set(Y.x,Y.y,Y.z).normalize(),c.addScaledVector(h,-c.dot(h)),c.lengthSq()>1e-4)){c.normalize(),s.set(0,-1,0),o.crossVectors(c,s);const se=Math.atan2(o.dot(h),c.dot(s))*ae;Math.abs(se)>.01&&(p.setFromAxisAngle(h,se),x(K,p))}}else q&&K.quaternion.copy(q.restLocalQuat)};Q(e.leftHand,D.contacts.leftHandPlantWeight,!0),Q(e.rightHand,D.contacts.rightHandPlantWeight,!1),i.updateMatrixWorld(!0),TM(i,e,F,D,n,{tmpVx:s,tmpLocalPos:y,tmpDeltaWorldQ:p}),k(!0,!0),k(!1,!0),Q(e.leftHand,D.contacts.leftHandPlantWeight,!0),Q(e.rightHand,D.contacts.rightHandPlantWeight,!1),wM(i,e,y,F.prop),GM(n,e,F,D)}}function YM(i,e){const t=new Ut;t.visible=!1,i.add(t);const n={vLHd:new U,vRHd:new U,vLKn:new U,vRKn:new U,vLAn:new U,vRAn:new U,vLTo:new U,vRTo:new U};let r=!1,s=!1,o=e.initialVisible,l=null,h=null;const c=new Map;return WM().then(u=>{if(s)return;const d=new Wx;return new Promise((f,p)=>{d.parse(u.slice(0),"",_=>{var m;if(s){Ch(_.scene),f();return}const M=_.scene;M.traverse(S=>{if(S.isMesh){const R=S;R.castShadow=!0,R.receiveShadow=!0,R.isSkinnedMesh&&(R.frustumCulled=!1)}}),t.add(M),t.updateMatrixWorld(!0);const g=VM(M,t,c);h=XM(t,g,c,n),l=M,r=!0,t.visible=o,(m=e.onReady)==null||m.call(e),f()},_=>p(_))})}).catch(u=>{var d;s||(d=e.onError)==null||d.call(e)}),{isReady:()=>r,setVisible(u){o=u,t.visible=r&&u},applyPose(u,d){!r||!h||h(u,d)},vectors:n,dispose(){s=!0,r=!1,h=null,l&&(Ch(l),t.remove(l),l=null),i.remove(t),c.clear()}}}function Tr(i,e=1,t=1,n=!0){const r=new mu(i);return r.colorSpace=zt,r.generateMipmaps=n,r.minFilter=n?Pn:$t,r.anisotropy=n?4:1,(e!==1||t!==1)&&(r.wrapS=Ri,r.wrapT=Ri,r.repeat.set(e,t)),r.needsUpdate=!0,r}function wr(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Er(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ih(i){const t=wr(512,512),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;const r=Er(i==="cedar"?104729:224737),s=8,o=512/s,l=i==="cedar"?[[206,144,88],[194,132,78],[214,152,96],[186,124,72]]:[[122,82,54],[108,70,46],[130,88,58],[98,64,42]];for(let h=0;h<s;h+=1){const c=h*o,u=l[h%l.length]??[180,124,76],d=(r()-.5)*16,f=Math.min(255,Math.max(0,Math.round(u[0]+d))),p=Math.min(255,Math.max(0,Math.round(u[1]+d*.85))),_=Math.min(255,Math.max(0,Math.round(u[2]+d*.7))),M=n.createLinearGradient(0,c,0,c+o);M.addColorStop(0,`rgb(${Math.min(255,f+8)}, ${Math.min(255,p+6)}, ${Math.min(255,_+4)})`),M.addColorStop(.5,`rgb(${f}, ${p}, ${_})`),M.addColorStop(1,`rgb(${Math.max(0,f-10)}, ${Math.max(0,p-8)}, ${Math.max(0,_-6)})`),n.fillStyle=M,n.fillRect(0,c,512,o);for(let m=0;m<34;m+=1){const S=c+r()*o,R=r()>.42;n.fillStyle=R?"rgba(42, 22, 8, 0.085)":"rgba(255, 232, 200, 0.075)",n.fillRect(0,S,512,1+r()*2.2)}const g=Math.floor((h*197+91)%512*.88+20);n.fillStyle="rgba(26, 14, 6, 0.42)",n.fillRect(g,c,2,o),n.fillStyle="rgba(255, 235, 205, 0.1)",n.fillRect(g+2,c,1,o),n.fillStyle=i==="cedar"?"rgba(54, 28, 10, 0.48)":"rgba(18, 10, 4, 0.6)",n.fillRect(0,c,512,2.5),n.fillStyle="rgba(255, 236, 208, 0.12)",n.fillRect(0,c+2.5,512,1)}return Tr(t,i==="cedar"?2.4:3,i==="cedar"?2:2.6,!0)}function qM(){const e=wr(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;t.fillStyle="#68993b",t.fillRect(0,0,512,512);const n=Er(73856);for(let r=0;r<120;r+=1){const s=n()*512,o=n()*512,l=18+n()*44;t.fillStyle=n()>.45?"rgba(154, 204, 72, 0.16)":"rgba(62, 108, 34, 0.15)",t.beginPath(),t.arc(s,o,l,0,Math.PI*2),t.fill()}for(let r=0;r<4200;r+=1){const s=n()*512,o=n()*512,l=1.5+n()*2.5,h=3+n()*7,c=n();t.fillStyle=c>.65?"rgba(176, 218, 88, 0.34)":c>.3?"rgba(72, 122, 38, 0.3)":"rgba(202, 232, 114, 0.22)",t.fillRect(s,o,l,h)}return Tr(e,8,8,!0)}function KM(){const t=wr(512,256),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;const r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#1a68db"),r.addColorStop(.24,"#389af2"),r.addColorStop(.46,"#8ac7fa"),r.addColorStop(.56,"#d9eefc"),r.addColorStop(.61,"#f3f7f4"),r.addColorStop(.68,"#7ea082"),r.addColorStop(1,"#4d7c36"),n.fillStyle=r,n.fillRect(0,0,512,256);const s=n.createRadialGradient(512*.24,256*.34,4,512*.24,256*.34,96);s.addColorStop(0,"rgba(255, 253, 240, 0.92)"),s.addColorStop(.32,"rgba(254, 243, 199, 0.36)"),s.addColorStop(1,"rgba(254, 243, 199, 0)"),n.fillStyle=s,n.fillRect(0,0,512,256);const o=Er(99173);for(let h=0;h<18;h+=1){const c=o()*512,u=256*(.16+o()*.26),d=4+Math.floor(o()*4);for(let f=0;f<d;f+=1){const p=c+(f-d*.5)*(12+o()*10),_=u+(o()-.5)*9,M=18+o()*26,g=7+o()*9,m=n.createRadialGradient(p,_,1,p,_,M);m.addColorStop(0,"rgba(255, 255, 255, 0.34)"),m.addColorStop(.6,"rgba(241, 248, 255, 0.14)"),m.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=m,n.save(),n.translate(p,_),n.scale(1,g/M),n.beginPath(),n.arc(0,0,M,0,Math.PI*2),n.fill(),n.restore()}}const l=(h,c,u,d)=>{n.fillStyle=u,n.beginPath(),n.moveTo(0,256);for(let f=0;f<=512;f+=4){const p=f/512*Math.PI*2,_=h-(Math.sin(p*2+d)*.5+Math.sin(p*3-d*.7)*.32+Math.cos(p*5+d*1.3)*.18)*c;n.lineTo(f,_)}n.lineTo(512,256),n.closePath(),n.fill()};return l(256*.585,7,"rgba(138, 174, 194, 0.55)",.6),l(256*.605,5.5,"rgba(108, 148, 142, 0.62)",2.1),Tr(t,1,1,!1)}function ZM(){const e=wr(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#d8dfe6"),n.addColorStop(.55,"#e6ebf0"),n.addColorStop(1,"#cbd4dd"),t.fillStyle=n,t.fillRect(0,0,512,512);const r=Er(48611);for(let s=0;s<900;s+=1){const o=r()*512,l=r()*512,h=4+r()*24;t.fillStyle=r()>.5?"rgba(255, 255, 255, 0.03)":"rgba(30, 41, 59, 0.025)",t.beginPath(),t.arc(o,l,h,0,Math.PI*2),t.fill()}return Tr(e,1,1,!0)}function $M(){const t=wr(128,256),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;n.fillStyle="#2d6336",n.fillRect(0,0,128,256);const r=Er(31337);for(let s=0;s<256;s+=12){const o=4+r()*5;n.fillStyle="rgba(134, 186, 108, 0.42)",n.fillRect(10,s+r()*3,108,o)}return n.fillStyle="#b7d46c",n.fillRect(0,0,10,256),n.fillRect(118,0,10,256),Tr(t,1,1,!0)}function JM(){const e=wr(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;t.fillStyle="#bfb6a6",t.fillRect(0,0,512,512);const n=Er(60757),r=4,s=2,o=512/r,l=512/s,h=5,c=[[237,231,220],[231,224,211],[241,236,226],[226,219,206]];for(let u=0;u<r;u+=1){const d=u%2===1?l*.5:0;for(let f=-1;f<=s;f+=1){const p=f*l+d,_=u*o,M=p+h*.5,g=_+h*.5,m=l-h,S=o-h,R=c[(u*3+f+4)%c.length]??[234,228,216],v=(n()-.5)*10,y=Math.min(255,Math.max(0,Math.round(R[0]+v))),T=Math.min(255,Math.max(0,Math.round(R[1]+v*.95))),x=Math.min(255,Math.max(0,Math.round(R[2]+v*.9))),b=t.createLinearGradient(M,g,M+m,g+S);b.addColorStop(0,`rgb(${Math.min(255,y+5)}, ${Math.min(255,T+5)}, ${Math.min(255,x+4)})`),b.addColorStop(.55,`rgb(${y}, ${T}, ${x})`),b.addColorStop(1,`rgb(${Math.max(0,y-7)}, ${Math.max(0,T-7)}, ${Math.max(0,x-6)})`),t.fillStyle=b,t.fillRect(M,g,m,S);for(let N=0;N<14;N+=1){const L=g+n()*S,F=m*(.25+n()*.65),H=M+n()*(m-F);t.fillStyle=n()>.45?"rgba(160, 148, 132, 0.09)":"rgba(255, 253, 248, 0.14)",t.fillRect(H,L,F,1+n()*2.2)}for(let N=0;N<22;N+=1)t.fillStyle=n()>.5?"rgba(136, 124, 108, 0.08)":"rgba(255, 255, 252, 0.12)",t.fillRect(M+n()*m,g+n()*S,1.5+n()*3,1+n()*1.5);t.fillStyle="rgba(255, 253, 248, 0.28)",t.fillRect(M,g,m,1.5)}}return Tr(e,4,4,!0)}function Dh(i,e){const{trackGeo:t,trackMat:n}=i,r=new Ut,s=new ke(t(new gr(.28,20)),n(new oi({color:new ue(988970),transparent:!0,opacity:.26,depthWrite:!1})));s.rotation.x=-Math.PI/2,s.position.y=.002,r.add(s);const o=n(new ht({color:new ue(13203540),roughness:.8,metalness:.02})),l=new ke(t(new bn(.21,.155,.35,18)),o);l.position.y=.175,r.add(l);const h=new ke(t(new bn(.22,.21,.032,18)),o);h.position.y=.345,r.add(h);const c=new ke(t(new gr(.195,16)),n(new ht({color:new ue(3548957),roughness:.96})));c.rotation.x=-Math.PI/2,c.position.y=.34,r.add(c);const u=n(new ht({...e?{map:e}:{},color:e?new ue(16777215):new ue(3568450),roughness:.44,metalness:.03})),d=n(new ht({...e?{map:e}:{},color:e?new ue(14676696):new ue(5410638),roughness:.42,metalness:.03})),f=t(new bn(.004,.038,1,5,1));return f.scale(1,1,.22),[[0,0,.7,.1,.04,-.03],[.05,.04,.62,.7,.12,-.09],[-.06,.03,.65,2.2,.1,.11],[.03,-.06,.6,3.8,-.11,-.06],[-.05,-.05,.58,5.1,-.1,.09],[.09,-.02,.51,1.4,.06,-.19],[-.09,0,.53,4.5,-.04,.18],[.01,.09,.48,.3,.21,.04],[-.02,-.09,.5,3.1,-.2,-.03],[.08,.08,.45,.9,.18,-.16],[-.08,-.08,.46,4.1,-.18,.15],[.07,-.08,.43,2.6,-.17,-.14],[-.07,.08,.44,5.5,.17,.14],[0,.02,.56,1.9,-.05,.06]].forEach(([_,M,g,m,S,R],v)=>{const y=new ke(f,v%2===0?u:d);y.scale.y=g,y.position.set(_,.32+g*.46,M),y.rotation.set(S,m,R),r.add(y)}),r}function QM(i,e,t,n,r,s){const{trackGeo:o,trackMat:l}=e,h=[],c=v=>(v&&h.push(v),v);let u;const d=()=>(u===void 0&&(u=c($M())),u);let f=null,p=null,_=null;const M=()=>{if(f)return f;const v=new Ut;i.add(v);const y=c(KM()),T=new ke(o(new wi(22,24,16)),l(new oi({...y?{map:y}:{},color:y?new ue(16777215):new ue(8246268),side:ln,depthWrite:!1})));v.add(T);const x=c(qM()),b=30,N=new ke(o(new wi(b,36,16,0,Math.PI*2,0,Math.PI*.24)),l(new ht({...x?{map:x}:{},color:x?new ue(16777215):new ue(6658363),roughness:.94,metalness:0})));N.position.y=-b-.09,v.add(N);const L=c(JM()),F=l(new ht({...L?{map:L}:{},color:L?new ue(16777215):new ue(15196113),roughness:.78,metalness:.02})),H=new ke(o(new Ft(5,.072,3.9)),F);H.position.set(0,-.052,-.15),H.receiveShadow=!0,v.add(H);const D=l(new ht({color:new ue(9340797),roughness:.88,metalness:.02})),I=new ke(o(new Ft(5.04,.035,3.94)),D);I.position.set(0,-.075,-.15),v.add(I);const X=c(Ih("cedar")),V=l(new ht({...X?{map:X}:{},color:X?new ue(16114383):new ue(11038784),roughness:.62,metalness:.04})),k=new ke(o(new Ft(2.25,.065,.44)),V);k.position.set(-1.18,.36,-1.72),k.receiveShadow=!0,v.add(k);const ne=new ke(o(new Ft(.14,.36,.4)),V);ne.position.set(-2.18,.17,-1.72),v.add(ne);const Y=new ke(o(new Ft(.14,.36,.4)),V);Y.position.set(-.18,.17,-1.72),v.add(Y);const Q=l(new ht({color:new ue(10725550),roughness:.88,metalness:.03})),K=new ke(o(new Ft(2.38,.5,.11)),Q);K.position.set(-1.18,.23,-1.96),K.receiveShadow=!0,v.add(K);const ae=Dh(e,d());return ae.position.set(1.72,-.016,-1.25),v.add(ae),f=v,v},g=()=>{if(p)return p;const v=new Ut;i.add(v);const y=c(Ih("walnut")),T=new ke(o(new Vi(8.5,7.5)),l(new ht({...y?{map:y}:{},color:y?new ue(16777215):new ue(7227953),roughness:.58,metalness:.06})));T.rotation.x=-Math.PI/2,T.position.y=-.016,T.receiveShadow=!0,v.add(T);const x=c(ZM()),b=new Ut;v.add(b);const N=new ke(o(new Vi(8.5,4.4)),l(new ht({...x?{map:x}:{},color:x?new ue(16777215):new ue(14476008),roughness:.9,metalness:.02})));N.position.set(0,2.18,-1.95),N.receiveShadow=!0,b.add(N);const L=l(new ht({color:new ue(3877408),roughness:.68,metalness:.05})),F=new ke(o(new Ft(8.5,.1,.04)),L);F.position.set(0,.034,-1.93),b.add(F);const H=12,D=new ke(o(new Ft(1.12,3.8,.025)),l(new ht({color:new ue(1578259),roughness:.95})));D.position.set(-3.35,1.88,-1.935),b.add(D);const I=o(new Ft(.045,3.8,.038)),X=new du(I,L,H),V=new Qe;for(let ae=0;ae<H;ae+=1)V.makeTranslation(-3.84+ae*.09,1.88,-1.915),X.setMatrixAt(ae,V);X.instanceMatrix.needsUpdate=!0,b.add(X);const k=Dh(e,d());k.position.set(1.56,-.016,-1.38),v.add(k);const ne=l(new ht({color:new ue(6578267),roughness:.82,metalness:.04})),Y=o(new wi(.075,14,10)),Q=new ke(Y,ne);Q.scale.set(1.25,.55,.95),Q.position.set(1.22,.02,-1.22),v.add(Q);const K=new ke(Y,ne);return K.scale.set(.85,.48,.78),K.position.set(1.37,.016,-1.11),v.add(K),_=b,p=v,v};let m=r,S=!1;const R=()=>{m==="terrace"&&M(),m==="zen-loft"&&g(),f&&(f.visible=m==="terrace"),p&&(p.visible=m==="zen-loft"),_&&(_.visible=m==="zen-loft"&&!S),n.visible=m==="dark",s&&(s.visible=m==="dark"),m==="terrace"?(i.background=new ue(8900346),t.hemi.color.setHex(14742270),t.hemi.groundColor.setHex(7184695),t.hemi.intensity=1.25,t.ambient.color.setHex(16776171),t.ambient.intensity=.34,t.key.color.setHex(16775138),t.key.intensity=2.25,t.fill.color.setHex(12248829),t.fill.intensity=.6,t.rim.color.setHex(16707722),t.rim.intensity=.65):m==="zen-loft"?(i.background=new ue(2303530),t.hemi.color.setHex(16054266),t.hemi.groundColor.setHex(3813932),t.hemi.intensity=1.1,t.ambient.color.setHex(14870768),t.ambient.intensity=.32,t.key.color.setHex(16775147),t.key.intensity=2.05,t.fill.color.setHex(14412542),t.fill.intensity=.55,t.rim.color.setHex(14742270),t.rim.intensity=.9):(i.background=null,t.hemi.color.setHex(14870768),t.hemi.groundColor.setHex(988970),t.hemi.intensity=1.05,t.ambient.color.setHex(9741240),t.ambient.intensity=.35,t.key.color.setHex(16775922),t.key.intensity=1.9,t.fill.color.setHex(14412542),t.fill.intensity=.55,t.rim.color.setHex(3462041),t.rim.intensity=.95)};return R(),{setTheme(v){v!==m&&(m=v,R())},setWallExerciseActive(v){v!==S&&(S=v,_&&(_.visible=m==="zen-loft"&&!S))},dispose(){for(const v of h)v.dispose();h.length=0}}}function jM(i){const{container:e}=i;let t=i.initialAnimation,n=i.initialMuscleGroup,r=$o(t,n),s=i.initialSpeed,o=i.initialWeightLabel,l=i.initialAvatarStyle??"trainer",h=i.initialStageTheme??"terrace",c=i.paused??!1,u=0,d="",f=-1;const p=Math.max(160,e.clientWidth||320),_=Math.max(160,e.clientHeight||280),M=new lx({antialias:!0,alpha:!0,powerPreference:"default"});M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.setSize(p,_,!1),M.shadowMap.enabled=!0,M.shadowMap.type=Nh,M.outputColorSpace=zt;const g=M.domElement;g.style.width="100%",g.style.height="100%",g.style.display="block",g.style.touchAction="pan-y",g.style.cursor="grab",g.setAttribute("role","img"),g.setAttribute("data-testid","stage-3d-canvas"),g.setAttribute("aria-label","Interactive 3D exercise form demonstrator"),e.appendChild(g);const m=new lf,S=new cn(38,p/_,.1,40),R=new Jf(14870768,988970,1.05);m.add(R);const v=new ip(9741240,.35);m.add(v);const y=new $s(16775922,1.9);y.position.set(2.4,4.4,3.2),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.camera.near=.5,y.shadow.camera.far=12;const T=2.1;y.shadow.camera.left=-T,y.shadow.camera.right=T,y.shadow.camera.top=T,y.shadow.camera.bottom=-T,y.shadow.bias=-5e-4,m.add(y);const x=new $s(14412542,.55);x.position.set(-2.2,2.2,2.8),m.add(x);const b=new $s(3462041,.95);b.position.set(-2.6,2.5,-2.6),m.add(b);const N=Ox(),{trackGeo:L,trackMat:F}=N,H=new ke(L(new Vi(6,6)),F(new Tf({opacity:.42})));H.rotation.x=-Math.PI/2,H.position.y=-.001,H.receiveShadow=!0,m.add(H);const D=new ke(L(new gr(1.28,48)),F(new ht({color:new ue(988970),roughness:.95,metalness:.05,transparent:!0,opacity:.3})));D.rotation.x=-Math.PI/2,D.position.y=-.016,D.receiveShadow=!0,m.add(D);const I=QM(m,N,{hemi:R,ambient:v,key:y,fill:x,rim:b},D,h,H),X=F(new ht({color:new ue(1778220),roughness:.92,metalness:.03})),V=new ke(L(new Ft(2.05,.014,.88)),X);V.position.y=-.007,V.receiveShadow=!0,m.add(V);const k=F(new ht({color:new ue(1096065),emissive:new ue(413243),emissiveIntensity:.45,roughness:.6})),ne=new ke(L(new Ft(2.07,.004,.9)),k);ne.position.y=-.013,m.add(ne);const Y=Te=>{Te==="dark"?(X.color.setHex(1976635),k.color.setHex(1096065),k.emissive.setHex(413243),k.emissiveIntensity=.45):(X.color.setHex(1778220),k.color.setHex(3359061),k.emissive.setHex(0),k.emissiveIntensity=0)};Y(h);const Q=L(new bn(1,1,1,16,1)),K=L(new wi(1,18,14)),ae=Hx(m,N,Q,K,r),ce=Gx(m,N,k,o,t,h,l),q=Bx(g,S,i.onOrbitChange);let se=!1,le=null;const ge=()=>(le||(le=YM(m,{initialVisible:l==="trainer",onReady:()=>{se||(he(),dt())},onError:()=>{se||(he(),dt())}})),le),he=()=>{l==="trainer"&&ge();const Te=l==="trainer"&&!!(le!=null&&le.isReady());le==null||le.setVisible(Te),ae.setVisible(!Te),ce.setAvatarStyle(Te?"trainer":"mannequin")},Pe=Te=>{var st;Te.preventDefault(),(st=i.onContextLost)==null||st.call(i)};g.addEventListener("webglcontextlost",Pe);const Ve=(Te,st,ut,It)=>{var Ht,z;st!==d&&(d=st,(Ht=i.onCueChange)==null||Ht.call(i,st)),ut!==f&&(f=ut,(z=i.onCueIndexChange)==null||z.call(i,ut)),I.setWallExerciseActive(Te.prop.kind==="wall");const Et=Te.matAxis==="z"?Math.PI/2:0;V.rotation.y!==Et&&(V.rotation.y=Et,ne.rotation.y=Et),Te.cameraPreset!==q.getActivePreset()&&q.syncPreset(Te.cameraPreset,!1),l==="trainer"&&(le!=null&&le.isReady())?(le.applyPose(Te,t),ce.applyProps(Te,o,le.vectors)):(ae.applyPose(Te,r,It),ce.applyProps(Te,o,ae.vectors))};he();const Me=Zo(t,0);q.syncPreset(Me.pose.cameraPreset,!0),Ve(Me.pose,Me.cue,Me.cueIndex,Me.progress),q.updateCamera(1),M.render(m,S);const Ye=()=>{const Te=Math.max(120,e.clientWidth),st=Math.max(160,e.clientHeight);S.aspect=Te/st,S.updateProjectionMatrix(),M.setSize(Te,st,!1)};let qe=null;typeof ResizeObserver<"u"&&(qe=new ResizeObserver(Ye),qe.observe(e));let Xe=null,mt=0;const dt=()=>{const Te=3.2/Math.max(.5,s),st=Zo(t,u/Te);Ve(st.pose,st.cue,st.cueIndex,st.progress),M.render(m,S)},Ct=Te=>{if(se)return;if(document.hidden||c){mt=0,Xe=requestAnimationFrame(Ct);return}mt||(mt=Te);const st=Math.min(.1,Math.max(0,(Te-mt)/1e3));mt=Te;const ut=3.2/Math.max(.5,s);u=(u+st)%ut;const It=u/ut,Et=Zo(t,It);Ve(Et.pose,Et.cue,Et.cueIndex,Et.progress),q.updateCamera(st),M.render(m,S),Xe=requestAnimationFrame(Ct)};return Xe=requestAnimationFrame(Ct),{setAnimation(Te,st){const ut=Te!==t;!ut&&!(st!==void 0&&st!==n)||(t=Te,st!==void 0&&(n=st),r=$o(t,n),ae.syncHighlights(r),ut&&(u=0,q.resetOrbit(),ce.rebuildMotionGuides(t)),dt())},setMuscleGroup(Te){Te!==n&&(n=Te,r=$o(t,n),ae.syncHighlights(r),dt())},setSpeed(Te){s=Te},setWeightLabel(Te){Te!==o&&(o=Te,Te&&ce.setWeightLabel(Te),dt())},setAvatarStyle(Te){Te!==l&&(l=Te,he(),dt())},setStageTheme(Te){Te!==h&&(h=Te,I.setTheme(Te),ce.setStageTheme(Te),Y(Te),dt())},setPaused(Te){c=Te,c||(mt=0)},resetOrbit(){q.resetOrbit()},dispose(){se=!0,Xe!==null&&cancelAnimationFrame(Xe),qe==null||qe.disconnect(),q.dispose(),g.removeEventListener("webglcontextlost",Pe),le==null||le.dispose(),ce.dispose(),I.dispose(),N.disposeAll(),M.dispose(),g.parentElement===e&&e.removeChild(g)}}}function tv({animationType:i,muscleGroup:e,speedMultiplier:t,weightLabel:n,avatarStyle:r="trainer",stageTheme:s="terrace",variant:o="default",paused:l=!1,onCueIndexChange:h,onFallback:c}){const u=Pr(null),d=Pr(null),f=Pr(h);f.current=h;const p=Pr(c);p.current=c;const[_,M]=qu(!1),g=Pr({animationType:i,muscleGroup:e,speedMultiplier:t,weightLabel:n,avatarStyle:r,stageTheme:s,paused:l});Ni(()=>{const v=u.current;if(!v)return;let y=null;try{y=jM({container:v,initialAnimation:g.current.animationType,initialMuscleGroup:g.current.muscleGroup,initialSpeed:g.current.speedMultiplier,initialWeightLabel:g.current.weightLabel,initialAvatarStyle:g.current.avatarStyle,initialStageTheme:g.current.stageTheme,paused:g.current.paused,onCueIndexChange:T=>{var x;(x=f.current)==null||x.call(f,T)},onOrbitChange:T=>{M(T)},onContextLost:()=>{p.current()}}),d.current=y}catch{p.current();return}return()=>{d.current=null,y==null||y.dispose()}},[]),Ni(()=>{var v;(v=d.current)==null||v.setAnimation(i,e)},[i,e]),Ni(()=>{var v;(v=d.current)==null||v.setSpeed(t)},[t]),Ni(()=>{var v;(v=d.current)==null||v.setWeightLabel(n)},[n]),Ni(()=>{var v;(v=d.current)==null||v.setAvatarStyle(r)},[r]),Ni(()=>{var v;(v=d.current)==null||v.setStageTheme(s)},[s]),Ni(()=>{var v;(v=d.current)==null||v.setPaused(l)},[l]);const m=o==="flex",S=r==="mannequin",R=s!=="dark";return Un(Nl,{children:[Un("div",{ref:u,"data-testid":"stage-3d-host",class:m?"w-full h-full min-h-0":"w-full h-[250px] sm:h-full sm:min-h-[340px]"}),_?Un("button",{type:"button","data-testid":"stage-3d-reset-view",onClick:()=>{var v;return(v=d.current)==null?void 0:v.resetOrbit()},class:m?"absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-lg bg-slate-950/90 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 shadow-lg transition whitespace-nowrap":"absolute bottom-3 left-3 sm:bottom-3.5 sm:left-4 z-20 px-2.5 py-1 rounded-lg bg-slate-950/85 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 transition whitespace-nowrap",children:"Reset View"}):!m&&Un(Nl,{children:[S&&Un("div",{"data-testid":"muscle-highlight-legend",class:R?"pointer-events-none absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 z-10 flex items-center gap-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 text-[10px] font-medium text-slate-100 shadow-sm":"pointer-events-none absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 z-10 flex items-center gap-2.5 text-[10px] font-medium text-slate-400",children:[Un("span",{class:"inline-flex items-center gap-1",children:[Un("span",{class:"w-2 h-2 rounded-full bg-emerald-400","aria-hidden":"true"}),"Primary"]}),Un("span",{class:"inline-flex items-center gap-1",children:[Un("span",{class:"w-2 h-2 rounded-full bg-amber-400","aria-hidden":"true"}),"Secondary"]})]}),Un("span",{class:R?"pointer-events-none absolute bottom-2.5 right-3 sm:bottom-3 sm:right-4 z-10 px-2 py-0.5 rounded-md bg-slate-950/75 text-[10px] font-medium text-slate-100 shadow-sm":"pointer-events-none absolute bottom-2.5 right-3 sm:bottom-3 sm:right-4 z-10 text-[10px] font-medium text-slate-500",children:"Drag to orbit"})]})]})}export{tv as Stage3D};
