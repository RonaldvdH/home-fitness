import{J as Wu,T as Rr,d as Xu,A as Ni,b as Un,$ as Dl}from"./index-B-tnOhcf.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="187",Yu=0,Nl=1,qu=2,Vs=1,Ih=2,zr=3,wi=0,an=1,Vn=2,ar=0,Xr=1,Fl=2,Ul=3,Ol=4,Ku=5,or=100,Zu=101,$u=102,Ju=103,Qu=104,ju=200,ed=201,td=202,nd=203,Dh=204,Nh=205,id=206,rd=207,sd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,ra=0,sa=1,oa=2,$r=3,aa=4,la=5,ca=6,ha=7,Fh=0,dd=1,fd=2,ai=0,Uh=1,Oh=2,Hh=3,Bh=4,kh=5,zh=6,Gh=7,Hl="attached",pd="detached",Vh=300,ur=301,Jr=302,xo=303,Mo=304,Ri=1e3,Wn=1001,Qs=1002,kt=1003,Wh=1004,Gr=1005,Kt=1006,Ws=1007,Pn=1008,pn=1009,Xh=1010,Yh=1011,Qr=1012,$a=1013,Yn=1014,Sn=1015,qn=1016,Ja=1017,Qa=1018,dr=1020,qh=35902,Kh=35899,Zh=1021,$h=1022,Ln=1023,Pi=1026,Ti=1027,ja=1028,el=1029,Gi=1030,tl=1031,nl=1033,Xs=33776,Ys=33777,qs=33778,Ks=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37488,Ma=37489,js=37490,va=37491,Sa=37808,ya=37809,ba=37810,Ta=37811,Aa=37812,Ea=37813,wa=37814,Ra=37815,Pa=37816,La=37817,Ca=37818,Ia=37819,Da=37820,Na=37821,Fa=36492,Ua=36494,Oa=36495,Ha=36283,Ba=36284,eo=36285,ka=36286,jr=2300,es=2301,vo=2302,Bl=2303,kl=2400,zl=2401,Gl=2402,md=2500,gd=0,Jh=1,za=2,_d=3200,Ga=0,xd=1,bi="",Bt="srgb",xn="srgb-linear",to="linear",vt="srgb",So=7680,Md=519,vd=512,Sd=513,yd=514,Qh=515,bd=516,Td=517,jh=518,eu=519,tu=35044,Vl="300 es",Cn=2e3,ts=2001;function Ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){const i=ns("canvas");return i.style.display="block",i}const Wl={};function no(...i){const e="THREE."+i.shift();console.log(e,...i)}function nu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=nu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=nu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lr(...i){const e=i.join(" ");e in Wl||(Wl[e]=!0,ke(...i))}function Rd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Pd={[ra]:ra,[oa]:ca,[aa]:aa,[$r]:la,[sa]:sa,[ca]:oa,[ha]:ha,[la]:$r};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const Yr=Math.PI/180,fr=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function il(i,e){return(i%e+e)%e}function Ld(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Cd(i,e,t){return i!==e?(t-i)/(e-i):0}function qr(i,e,t){return(1-t)*i+t*e}function Id(i,e,t,n){return qr(i,e,1-Math.exp(-t*n))}function Dd(i,e=1){return e-Math.abs(il(i,e*2)-e)}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Od(i,e){return i+Math.random()*(e-i)}function Hd(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(Xl=i);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kd(i){return i*Yr}function zd(i){return i*fr}function Gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),h=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*u,h*d,h*f,a*c);break;case"YZY":i.set(h*f,a*u,h*d,a*c);break;case"ZXZ":i.set(h*d,h*f,a*u,a*c);break;case"XZX":i.set(a*u,h*_,h*p,a*c);break;case"YXY":i.set(h*p,a*u,h*_,a*c);break;case"ZYZ":i.set(h*_,h*p,a*u,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ho(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rl(i,e){if(e.constructor===Float32Array)return i;const t=ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sl(i,e){if(e.constructor===Float32Array)return i;const t=ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Xd={DEG2RAD:Yr,RAD2DEG:fr,generateUUID:Zn,clamp:ht,euclideanModulo:il,mapLinear:Ld,inverseLerp:Cd,lerp:qr,damp:Id,pingpong:Dd,smoothstep:Nd,smootherstep:Fd,randInt:Ud,randFloat:Od,randFloatSpread:Hd,seededRandom:Bd,degToRad:kd,radToDeg:zd,isPowerOfTwo:Gd,ceilPowerOfTwo:Vd,floorPowerOfTwo:iu,setQuaternionFromProperEuler:Wd,normalize:sl,denormalize:rl},xl=class xl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xl.prototype.isVector2=!0;let at=xl;class mt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let h=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],f=s[o+0],p=s[o+1],_=s[o+2],M=s[o+3];if(d!==M||h!==f||c!==p||u!==_){let g=h*f+c*p+u*_+d*M;g<0&&(f=-f,p=-p,_=-_,M=-M,g=-g);let m=1-a;if(g<.9995){const S=Math.acos(g),w=Math.sin(S);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w,h=h*m+f*a,c=c*m+p*a,u=u*m+_*a,d=d*m+M*a}else{h=h*m+f*a,c=c*m+p*a,u=u*m+_*a,d=d*m+M*a;const S=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=S,c*=S,u*=S,d*=S}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],h=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],p=s[o+2],_=s[o+3];return e[t]=a*_+u*d+h*p-c*f,e[t+1]=h*_+u*f+c*d-a*p,e[t+2]=c*_+u*p+a*f-h*d,e[t+3]=u*_-a*d-h*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),f=h(n/2),p=h(r/2),_=h(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"YZX":this._x=f*u*d+c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d-f*p*_;break;case"XZY":this._x=f*u*d-c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d+f*p*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],h=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-h)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(u-h)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(h+u)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*h,this._y=r*u+o*h+s*a-n*c,this._z=s*u+o*c+n*h-r*a,this._w=o*u-n*a-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let h=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);h=Math.sin(h*c)/u,t=Math.sin(t*c)/u,this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ml=class Ml{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+h*c+o*d-a*u,this.y=n+h*u+a*c-s*d,this.z=r+h*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=r*h-s*a,this.y=s*o-n*h,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ml.prototype.isVector3=!0;let F=Ml;const yo=new F,Yl=new mt,vl=class vl{constructor(e,t,n,r,s,o,a,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,h,c)}set(e,t,n,r,s,o,a,h,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],M=r[0],g=r[3],m=r[6],S=r[1],w=r[4],v=r[7],T=r[2],E=r[5],x=r[8];return s[0]=o*M+a*S+h*T,s[3]=o*g+a*w+h*E,s[6]=o*m+a*v+h*x,s[1]=c*M+u*S+d*T,s[4]=c*g+u*w+d*E,s[7]=c*m+u*v+d*x,s[2]=f*M+p*S+_*T,s[5]=f*g+p*w+_*E,s[8]=f*m+p*v+_*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*h+r*s*c-r*o*h}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*h-u*s,p=c*s-o*h,_=t*d+n*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=d*M,e[1]=(r*c-u*n)*M,e[2]=(a*n-r*o)*M,e[3]=f*M,e[4]=(u*t-r*h)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(n*h-c*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-r*c,r*h,-r*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vl.prototype.isMatrix3=!0;let $e=vl;const bo=new $e,ql=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?to:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:to,toXYZ:ql,fromXYZ:Kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:ql,fromXYZ:Kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}const ct=Yd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class qd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=ns("canvas")),Yi.width=e.width,Yi.height=e.height;const r=Yi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ns("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kd=0;class ol{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(To(r[o].image)):s.push(To(r[o]))}else s=To(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let Zd=0;const Ao=new F;class zt extends Xi{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Wn,r=Wn,s=Kt,o=Pn,a=Ln,h=pn,c=zt.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Zn(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Vh;zt.DEFAULT_ANISOTROPY=1;const Sl=class Sl{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const h=e.elements,c=h[0],u=h[4],d=h[8],f=h[1],p=h[5],_=h[9],M=h[2],g=h[6],m=h[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,v=(p+1)/2,T=(m+1)/2,E=(u+f)/4,x=(d+M)/4,y=(_+g)/4;return w>v&&w>T?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=E/n,s=x/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=y/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=x/s,r=y/s),this.set(n,r,s,t),this}let S=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(d-M)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;let Tt=Sl;class $d extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ol(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends $d{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ru extends zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const co=class co{constructor(e,t,n,r,s,o,a,h,c,u,d,f,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,h,c,u,d,f,p,_,M,g)}set(e,t,n,r,s,o,a,h,c,u,d,f,p,_,M,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=h,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/qi.setFromMatrixColumn(e,0).length(),s=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*d,_=a*u,M=a*d;t[0]=h*u,t[4]=-h*d,t[8]=c,t[1]=p+_*c,t[5]=f-M*c,t[9]=-a*h,t[2]=M-f*c,t[6]=_+p*c,t[10]=o*h}else if(e.order==="YXZ"){const f=h*u,p=h*d,_=c*u,M=c*d;t[0]=f+M*a,t[4]=_*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-_,t[6]=M+f*a,t[10]=o*h}else if(e.order==="ZXY"){const f=h*u,p=h*d,_=c*u,M=c*d;t[0]=f-M*a,t[4]=-o*d,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){const f=o*u,p=o*d,_=a*u,M=a*d;t[0]=h*u,t[4]=_*c-p,t[8]=f*c+M,t[1]=h*d,t[5]=M*c+f,t[9]=p*c-_,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){const f=o*h,p=o*c,_=a*h,M=a*c;t[0]=h*u,t[4]=M-f*d,t[8]=_*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+_,t[10]=f-M*d}else if(e.order==="XZY"){const f=o*h,p=o*c,_=a*h,M=a*c;t[0]=h*u,t[4]=-d,t[8]=c*u,t[1]=f*d+M,t[5]=o*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=a*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,jd)}lookAt(e,t,n){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(n,un),pi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(n,un)),pi.normalize(),hs.crossVectors(un,pi),r[0]=pi.x,r[4]=hs.x,r[8]=un.x,r[1]=pi.y,r[5]=hs.y,r[9]=un.y,r[2]=pi.z,r[6]=hs.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],M=n[6],g=n[10],m=n[14],S=n[3],w=n[7],v=n[11],T=n[15],E=r[0],x=r[4],y=r[8],U=r[12],R=r[1],N=r[5],H=r[9],C=r[13],D=r[2],V=r[6],G=r[10],k=r[14],ne=r[3],W=r[7],J=r[11],X=r[15];return s[0]=o*E+a*R+h*D+c*ne,s[4]=o*x+a*N+h*V+c*W,s[8]=o*y+a*H+h*G+c*J,s[12]=o*U+a*C+h*k+c*X,s[1]=u*E+d*R+f*D+p*ne,s[5]=u*x+d*N+f*V+p*W,s[9]=u*y+d*H+f*G+p*J,s[13]=u*U+d*C+f*k+p*X,s[2]=_*E+M*R+g*D+m*ne,s[6]=_*x+M*N+g*V+m*W,s[10]=_*y+M*H+g*G+m*J,s[14]=_*U+M*C+g*k+m*X,s[3]=S*E+w*R+v*D+T*ne,s[7]=S*x+w*N+v*V+T*W,s[11]=S*y+w*H+v*G+T*J,s[15]=S*U+w*C+v*k+T*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],h=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],M=e[7],g=e[11],m=e[15],S=h*p-c*f,w=a*p-c*d,v=a*f-h*d,T=o*p-c*u,E=o*f-h*u,x=o*d-a*u;return t*(M*S-g*w+m*v)-n*(_*S-g*T+m*E)+r*(_*w-M*T+m*x)-s*(_*v-M*E+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],h=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*h)+r*(s*c-o*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],M=e[13],g=e[14],m=e[15],S=t*a-n*o,w=t*h-r*o,v=t*c-s*o,T=n*h-r*a,E=n*c-s*a,x=r*c-s*h,y=u*M-d*_,U=u*g-f*_,R=u*m-p*_,N=d*g-f*M,H=d*m-p*M,C=f*m-p*g,D=S*C-w*H+v*N+T*R-E*U+x*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/D;return e[0]=(a*C-h*H+c*N)*V,e[1]=(r*H-n*C-s*N)*V,e[2]=(M*x-g*E+m*T)*V,e[3]=(f*E-d*x-p*T)*V,e[4]=(h*R-o*C-c*U)*V,e[5]=(t*C-r*R+s*U)*V,e[6]=(g*v-_*x-m*w)*V,e[7]=(u*x-f*v+p*w)*V,e[8]=(o*H-a*R+c*y)*V,e[9]=(n*R-t*H-s*y)*V,e[10]=(_*E-M*v+m*S)*V,e[11]=(d*v-u*E-p*S)*V,e[12]=(a*U-o*N-h*y)*V,e[13]=(t*N-n*U+r*y)*V,e[14]=(M*w-_*T-g*S)*V,e[15]=(u*T-d*w+f*S)*V,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*h,c*h+r*a,0,c*a+r*h,u*a+n,u*h-r*o,0,c*h-r*a,u*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,c=s+s,u=o+o,d=a+a,f=s*c,p=s*u,_=s*d,M=o*u,g=o*d,m=a*d,S=h*c,w=h*u,v=h*d,T=n.x,E=n.y,x=n.z;return r[0]=(1-(M+m))*T,r[1]=(p+v)*T,r[2]=(_-w)*T,r[3]=0,r[4]=(p-v)*E,r[5]=(1-(f+m))*E,r[6]=(g+S)*E,r[7]=0,r[8]=(_+w)*x,r[9]=(g-S)*x,r[10]=(1-(f+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=qi.set(r[0],r[1],r[2]).length();const a=qi.set(r[4],r[5],r[6]).length(),h=qi.set(r[8],r[9],r[10]).length();s<0&&(o=-o),An.copy(this);const c=1/o,u=1/a,d=1/h;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,t.setFromRotationMatrix(An),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,r,s,o,a=Cn,h=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r);let _,M;if(h)_=s/(o-s),M=o*s/(o-s);else if(a===Cn)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ts)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Cn,h=!1){const c=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,M;if(h)_=1/(o-s),M=o/(o-s);else if(a===Cn)_=-2/(o-s),M=-(o+s)/(o-s);else if(a===ts)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};co.prototype.isMatrix4=!0;let je=co;const qi=new F,An=new je,Qd=new F(0,0,0),jd=new F(1,1,1),pi=new F,hs=new F,un=new F,Zl=new je,$l=new mt;class Li{constructor(e=0,t=0,n=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],h=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class su{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ef=0;const Jl=new F,Ki=new mt,Qn=new je,us=new F,Pr=new F,tf=new F,nf=new mt,Ql=new F(1,0,0),jl=new F(0,1,0),ec=new F(0,0,1),tc={type:"added"},rf={type:"removed"},Zi={type:"childadded",child:null},Eo={type:"childremoved",child:null};class Pt extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new F,t=new Li,n=new mt,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new $e}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(ec,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?us.copy(e):us.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Pr,us,this.up):Qn.lookAt(us,Pr,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(Qn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){const d=h[c];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(e.materials,this.material[h]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];r.animations.push(s(e.animations,h))}}if(t){const a=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const h=[];for(const c in a){const u=a[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Pt.DEFAULT_UP=new F(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ft extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sf={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return a!==null&&(a.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=il(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ro(o,s,e+1/3),this.g=Ro(o,s,e),this.b=Ro(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ct.workingToColorSpace(en.copy(this),e),Math.round(ht(en.r*255,0,255))*65536+Math.round(ht(en.g*255,0,255))*256+Math.round(ht(en.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(en.copy(this),t);const n=en.r,r=en.g,s=en.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let h,c;const u=(a+o)/2;if(a===o)h=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:h=(r-s)/d+(r<s?6:0);break;case r:h=(s-n)/d+2;break;case s:h=(n-r)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Bt){ct.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,r=en.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(ds);const n=qr(mi.h,ds.h,t),r=qr(mi.s,ds.s,t),s=qr(mi.l,ds.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new ue;ue.NAMES=ou;class of extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const En=new F,jn=new F,Po=new F,ei=new F,$i=new F,Ji=new F,nc=new F,Lo=new F,Co=new F,Io=new F,Do=new Tt,No=new Tt,Fo=new Tt;class Rn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){En.subVectors(r,t),jn.subVectors(n,t),Po.subVectors(e,t);const o=En.dot(En),a=En.dot(jn),h=En.dot(Po),c=jn.dot(jn),u=jn.dot(Po),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*h-a*u)*f,_=(o*u-a*h)*f;return s.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,r,s,o,a,h){return this.getBarycoord(e,t,n,r,ei)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ei.x),h.addScaledVector(o,ei.y),h.addScaledVector(a,ei.z),h)}static getInterpolatedAttribute(e,t,n,r,s,o){return Do.setScalar(0),No.setScalar(0),Fo.setScalar(0),Do.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Do,s.x),o.addScaledVector(No,s.y),o.addScaledVector(Fo,s.z),o}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),jn.subVectors(e,t),En.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;$i.subVectors(r,n),Ji.subVectors(s,n),Lo.subVectors(e,n);const h=$i.dot(Lo),c=Ji.dot(Lo);if(h<=0&&c<=0)return t.copy(n);Co.subVectors(e,r);const u=$i.dot(Co),d=Ji.dot(Co);if(u>=0&&d<=u)return t.copy(r);const f=h*d-u*c;if(f<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),t.copy(n).addScaledVector($i,o);Io.subVectors(e,s);const p=$i.dot(Io),_=Ji.dot(Io);if(_>=0&&p<=_)return t.copy(s);const M=p*c-h*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ji,a);const g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return nc.subVectors(s,r),a=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(nc,a);const m=1/(g+M+f);return o=M*m,a=f*m,t.copy(n).addScaledVector($i,o).addScaledVector(Ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(e.matrixWorld),this.union(fs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),ps.subVectors(this.max,Lr),Qi.subVectors(e.a,Lr),ji.subVectors(e.b,Lr),er.subVectors(e.c,Lr),gi.subVectors(ji,Qi),_i.subVectors(er,ji),Fi.subVectors(Qi,er);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!Uo(t,Qi,ji,er,ps)||(t=[1,0,0,0,1,0,0,0,1],!Uo(t,Qi,ji,er,ps))?!1:(ms.crossVectors(gi,_i),t=[ms.x,ms.y,ms.z],Uo(t,Qi,ji,er,ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ti=[new F,new F,new F,new F,new F,new F,new F,new F],wn=new F,fs=new ui,Qi=new F,ji=new F,er=new F,gi=new F,_i=new F,Fi=new F,Lr=new F,ps=new F,ms=new F,Ui=new F;function Uo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ui.fromArray(i,s);const a=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),h=e.dot(Ui),c=t.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}const Ht=new F,gs=new at;let af=0;class bn extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?ho(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXY(t,gs.x,gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sl(e,this.array)}}class au extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lu extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Lt extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const lf=new ui,Cr=new F,Oo=new F;class $n{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);const t=Cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Cr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(Oo)),this.expandByPoint(Cr.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let cf=0;const Mn=new je,Ho=new Pt,tr=new F,dn=new ui,Ir=new ui,qt=new F;class nn extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?lu:au)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ho.lookAt(e),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(dn.min,Ir.min),dn.expandByPoint(qt),qt.addVectors(dn.max,Ir.max),dn.expandByPoint(qt)):(dn.expandByPoint(Ir.min),dn.expandByPoint(Ir.max))}dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qt.fromBufferAttribute(a,c),h&&(tr.fromBufferAttribute(e,c),qt.add(tr)),r=Math.max(r,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],h=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new F,h[U]=new F;const u=new F,d=new F,f=new F,p=new at,_=new at,M=new at,g=new F,m=new F;function S(U,R,N){c[U]=c[R]=c[N]=1,u.fromBufferAttribute(n,U),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),p.fromBufferAttribute(s,U),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,N),d.sub(u),f.sub(u),_.sub(p),M.sub(p);const H=1/(_.x*M.y-M.x*_.y);isFinite(H)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(H),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(H),a[U].add(g),a[R].add(g),a[N].add(g),h[U].add(m),h[R].add(m),h[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,R=w.length;U<R;++U){const N=w[U],H=N.start,C=N.count;for(let D=H,V=H+C;D<V;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const v=new F,T=new F,E=new F,x=new F;function y(U){E.fromBufferAttribute(r,U),x.copy(E);const R=a[U];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(x,R);const H=T.dot(h[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,H)}for(let U=0,R=n.count;U<R;++U)c[U]&&y(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new F,s=new F,o=new F,a=new F,h=new F,c=new F,u=new F,d=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(u),h.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,h){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(h.length*u);let p=0,_=0;for(let M=0,g=h.length;M<g;M++){a.isInterleavedBufferAttribute?p=h[M]*a.data.stride+a.offset:p=h[M]*u;for(let m=0;m<u;m++)f[_++]=c[p++]}return new bn(f,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,r=this.attributes;for(const a in r){const h=r[a],c=e(h,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const h=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,n);h.push(p)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const c=n[h];e.data.attributes[h]=c.toJSON(e.data)}const r={};let s=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[h]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ic(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const sn=new F;class al{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?ho(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new al(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):sl(e,this.data.array)}}const Bo=new F,uf=new F,df=new $e;class Si{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Bo.subVectors(n,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Bo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||df.getNormalMatrix(e),r=this.coplanarPoint(Bo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ff=0;class In extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Xr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const h=s[a];delete h.metadata,o.push(h)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ni=new F,ko=new F,_s=new F,xs=new F;class uo{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ko.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(ko);const s=e.distanceTo(t)*.5,o=-this.direction.dot(_s),a=xs.dot(this.direction),h=-xs.dot(_s),c=xs.lengthSq(),u=Math.abs(1-o*o);let d,f,p,_;if(u>0)if(d=o*h-a,f=o*a-h,_=s*u,d>=0)if(f>=-_)if(f<=_){const M=1/u;d*=M,f*=M,p=d*(d+o*f+2*a)+f*(o*d+f+2*h)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*h)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*h)+c;else f<=-_?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-h),s),p=-d*d+f*(f+2*h)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-h),s),p=f*(f+2*h)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-h),s),p=-d*d+f*(f+2*h)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ko).addScaledVector(_s,f),p}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);const n=ni.dot(this.direction),r=ni.dot(ni)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,h;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||a>r)||((a>n||n!==n)&&(n=a),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,h=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,p=e.z-o.z,_=t.x-o.x,M=t.y-o.y,g=t.z-o.z,m=n.x-o.x,S=n.y-o.y,w=n.z-o.z,v=Math.abs(h),T=Math.abs(c),E=Math.abs(u);let x,y,U,R,N,H,C,D,V,G,k,ne;if(v>=T&&v>=E?(U=h,H=d,V=_,ne=m,h>=0?(x=c,y=u,R=f,N=p,C=M,D=g,G=S,k=w):(x=u,y=c,R=p,N=f,C=g,D=M,G=w,k=S)):T>=E?(U=c,H=f,V=M,ne=S,c>=0?(x=u,y=h,R=p,N=d,C=g,D=_,G=w,k=m):(x=h,y=u,R=d,N=p,C=_,D=g,G=m,k=w)):(U=u,H=p,V=g,ne=w,u>=0?(x=h,y=c,R=d,N=f,C=_,D=M,G=m,k=S):(x=c,y=h,R=f,N=d,C=M,D=_,G=S,k=m)),U===0)return null;const W=x/U,J=y/U,X=1/U,ae=R-W*H,be=N-J*H,Y=C-W*V,he=D-J*V,le=G-W*ne,_e=k-J*ne,ce=le*he-_e*Y,Pe=ae*_e-be*le,Ye=Y*be-he*ae;if(r){if(ce<0||Pe<0||Ye<0)return null}else if((ce<0||Pe<0||Ye<0)&&(ce>0||Pe>0||Ye>0))return null;const se=ce+Pe+Ye;if(se===0)return null;const ze=X*(ce*H+Pe*V+Ye*ne);return(se>0?ze<0:ze>0)?null:this.at(ze/se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class si extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rc=new je,Oi=new uo,Ms=new $n,sc=new F,vs=new F,Ss=new F,ys=new F,zo=new F,bs=new F,oc=new F,Ts=new F;class Ge extends Pt{constructor(e=new nn,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){bs.set(0,0,0);for(let h=0,c=s.length;h<c;h++){const u=a[h],d=s[h];u!==0&&(zo.fromBufferAttribute(d,e),o?bs.addScaledVector(zo,u):bs.addScaledVector(zo.sub(t),u))}t.add(bs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(s),Oi.copy(e.ray).recast(e.near),!(Ms.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Ms,sc)===null||Oi.origin.distanceToSquared(sc)>(e.far-e.near)**2))&&(rc.copy(s).invert(),Oi.copy(e.ray).applyMatrix4(rc),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],m=o[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,T=w;v<T;v+=3){const E=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=As(this,m,e,n,c,u,d,E,x,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){const S=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);r=As(this,o,e,n,c,u,d,S,w,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],m=o[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,T=w;v<T;v+=3){const E=v,x=v+1,y=v+2;r=As(this,m,e,n,c,u,d,E,x,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){const S=g,w=g+1,v=g+2;r=As(this,o,e,n,c,u,d,S,w,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function pf(i,e,t,n,r,s,o,a){let h;if(e.side===an?h=n.intersectTriangle(o,s,r,!0,a):h=n.intersectTriangle(r,s,o,e.side===wi,a),h===null)return null;Ts.copy(a),Ts.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ts);return c<t.near||c>t.far?null:{distance:c,point:Ts.clone(),object:i}}function As(i,e,t,n,r,s,o,a,h,c){i.getVertexPosition(a,vs),i.getVertexPosition(h,Ss),i.getVertexPosition(c,ys);const u=pf(i,e,t,n,vs,Ss,ys,oc);if(u){const d=new F;Rn.getBarycoord(oc,vs,Ss,ys,d),r&&(u.uv=Rn.getInterpolatedAttribute(r,a,h,c,d,new at)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,a,h,c,d,new at)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,h,c,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:h,c,normal:new F,materialIndex:0};Rn.getNormal(vs,Ss,ys,f.normal),u.face=f,u.barycoord=d}return u}const Dr=new Tt,ac=new Tt,lc=new Tt,mf=new Tt,cc=new je,Es=new F,Go=new $n,hc=new je,Vo=new uo;class gf extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hl,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Es),this.boundingBox.expandByPoint(Es)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Es),this.boundingSphere.expandByPoint(Es)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(r),e.ray.intersectsSphere(Go)!==!1&&(hc.copy(r).invert(),Vo.copy(e.ray).applyMatrix4(hc),!(this.boundingBox!==null&&Vo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;ac.fromBufferAttribute(r.attributes.skinIndex,e),lc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Dr.copy(t),t.set(0,0,0,0)):(Dr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Dr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const o=lc.getComponent(s);if(o!==0){const a=ac.getComponent(s);cc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(mf.copy(Dr).applyMatrix4(cc),o)}}return t.isVector4&&(t.w=Dr.w),t.applyMatrix4(this.bindMatrixInverse)}}class cu extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ll extends zt{constructor(e=null,t=1,n=1,r,s,o,a,h,c=kt,u=kt,d,f){super(null,o,a,h,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uc=new je,_f=new je;class cl{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:_f;uc.multiplyMatrices(a,t[s]),uc.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new cl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ll(t,e,e,Ln,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(ke("Skeleton: No bone found with UUID:",s),o=new cu),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class io extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nr=new je,dc=new je,ws=[],fc=new ui,xf=new je,Nr=new Ge,Fr=new $n;class hu extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,xf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),fc.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(fc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Fr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),dc.multiplyMatrices(n,nr),Nr.matrixWorld=dc,Nr.raycast(e,ws);for(let o=0,a=ws.length;o<a;o++){const h=ws[o];h.instanceId=s,h.object=this,t.push(h)}ws.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(r*this.count),r,this.count,ja,Sn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,h=r*e;return s[h]=a,s.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hi=new $n,Mf=new at(.5,.5),Rs=new F;class is{constructor(e=new Si,t=new Si,n=new Si,r=new Si,s=new Si,o=new Si){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],h=s[2],c=s[3],u=s[4],d=s[5],f=s[6],p=s[7],_=s[8],M=s[9],g=s[10],m=s[11],S=s[12],w=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,m-_,T-S).normalize(),r[1].setComponents(c+o,p+u,m+_,T+S).normalize(),r[2].setComponents(c+a,p+d,m+M,T+w).normalize(),r[3].setComponents(c-a,p-d,m-M,T-w).normalize(),n)r[4].setComponents(h,f,g,v).normalize(),r[5].setComponents(c-h,p-f,m-g,T-v).normalize();else if(r[4].setComponents(c-h,p-f,m-g,T-v).normalize(),t===Cn)r[5].setComponents(c+h,p+f,m+g,T+v).normalize();else if(t===ts)r[5].setComponents(h,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=Mf.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Rs.x=r.normal.x>0?e.max.x:e.min.x,Rs.y=r.normal.y>0?e.max.y:e.min.y,Rs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pc=new je;class hl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];pc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new is),n[r].setFromProjectionMatrix(pc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new is),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new hl().copy(this)}}class ul extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ro=new F,so=new F,mc=new je,Ur=new uo,Ps=new $n,Wo=new F,gc=new F;class fo extends Pt{constructor(e=new nn,t=new ul){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ro.fromBufferAttribute(t,r-1),so.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ro.distanceTo(so);e.setAttribute("lineDistance",new Lt(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(r),Ps.radius+=s,e.ray.intersectsSphere(Ps)===!1)return;mc.copy(r).invert(),Ur.copy(e.ray).applyMatrix4(mc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=c){const m=u.getX(M),S=u.getX(M+1),w=Ls(this,e,Ur,h,m,S,M);w&&t.push(w)}if(this.isLineLoop){const M=u.getX(_-1),g=u.getX(p),m=Ls(this,e,Ur,h,M,g,_-1);m&&t.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=c){const m=Ls(this,e,Ur,h,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Ls(this,e,Ur,h,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ls(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(ro.fromBufferAttribute(a,r),so.fromBufferAttribute(a,s),t.distanceSqToSegment(ro,so,Wo,gc)>n)return;Wo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wo);if(!(c<e.near||c>e.far))return{distance:c,point:gc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const _c=new F,xc=new F;class vf extends fo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)_c.fromBufferAttribute(t,r),xc.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_c.distanceTo(xc);e.setAttribute("lineDistance",new Lt(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sf extends fo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class uu extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mc=new je,Va=new uo,Cs=new $n,Is=new F;class yf extends Pt{constructor(e=new nn,t=new uu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Cs.radius+=s,e.ray.intersectsSphere(Cs)===!1)return;Mc.copy(r).invert(),Va.copy(e.ray).applyMatrix4(Mc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=f,M=p;_<M;_++){const g=c.getX(_);Is.fromBufferAttribute(d,g),vc(Is,g,h,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,M=p;_<M;_++)Is.fromBufferAttribute(d,_),vc(Is,_,h,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vc(i,e,t,n,r,s,o){const a=Va.distanceSqToPoint(i);if(a<t){const h=new F;Va.closestPointToPoint(i,h),h.applyMatrix4(n);const c=r.ray.origin.distanceTo(h);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class du extends zt{constructor(e=[],t=ur,n,r,s,o,a,h,c,u){super(e,t,n,r,s,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fu extends zt{constructor(e,t,n,r,s,o,a,h,c){super(e,t,n,r,s,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pr extends zt{constructor(e,t,n=Yn,r,s,o,a=kt,h=kt,c,u=Pi,d=1){if(u!==Pi&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class pu extends pr{constructor(e,t=Yn,n=ur,r,s,o=kt,a=kt,h,c=Pi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,h,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mu extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nt extends nn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const h=[],c=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function _(M,g,m,S,w,v,T,E,x,y,U){const R=v/x,N=T/y,H=v/2,C=T/2,D=E/2,V=x+1,G=y+1;let k=0,ne=0;const W=new F;for(let J=0;J<G;J++){const X=J*N-C;for(let ae=0;ae<V;ae++){const be=ae*R-H;W[M]=be*S,W[g]=X*w,W[m]=D,c.push(W.x,W.y,W.z),W[M]=0,W[g]=0,W[m]=E>0?1:-1,u.push(W.x,W.y,W.z),d.push(ae/x),d.push(1-J/y),k+=1}}for(let J=0;J<y;J++)for(let X=0;X<x;X++){const ae=f+X+V*J,be=f+X+V*(J+1),Y=f+(X+1)+V*(J+1),he=f+(X+1)+V*J;h.push(ae,be,he),h.push(be,Y,he),ne+=6}a.addGroup(p,ne,U),p+=ne,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Kr extends nn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],h=[],c=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,_=n*2+s,M=r+1,g=new F,m=new F;for(let S=0;S<=_;S++){let w=0,v=0,T=0,E=0;if(S<=n){const U=S/n,R=U*Math.PI/2;v=-u-e*Math.cos(R),T=e*Math.sin(R),E=-e*Math.cos(R),w=U*d}else if(S<=n+s){const U=(S-n)/s;v=-u+U*t,T=e,E=0,w=d+U*f}else{const U=(S-n-s)/n,R=U*Math.PI/2;v=u+e*Math.sin(R),T=e*Math.cos(R),E=e*Math.sin(R),w=d+f+U*d}const x=Math.max(0,Math.min(1,w/p));let y=0;S===0?y=.5/r:S===_&&(y=-.5/r);for(let U=0;U<=r;U++){const R=U/r,N=R*Math.PI*2,H=Math.sin(N),C=Math.cos(N);m.x=-T*C,m.y=v,m.z=T*H,a.push(m.x,m.y,m.z),g.set(-T*C,E,T*H),g.normalize(),h.push(g.x,g.y,g.z),c.push(R+y,x)}if(S>0){const U=(S-1)*M;for(let R=0;R<r;R++){const N=U+R,H=U+R+1,C=S*M+R,D=S*M+R+1;o.push(N,H,C),o.push(H,D,C)}}}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class mr extends nn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],h=[],c=new F,u=new at;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,h.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yn extends nn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],p=[];let _=0;const M=[],g=n/2;let m=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Lt(d,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(p,2));function S(){const v=new F,T=new F;let E=0;const x=(t-e)/n;for(let y=0;y<=s;y++){const U=[],R=y/s,N=R*(t-e)+e;for(let H=0;H<=r;H++){const C=H/r,D=C*h+a,V=Math.sin(D),G=Math.cos(D);T.x=N*V,T.y=-R*n+g,T.z=N*G,d.push(T.x,T.y,T.z),v.set(V,x,G).normalize(),f.push(v.x,v.y,v.z),p.push(C,1-R),U.push(_++)}M.push(U)}for(let y=0;y<r;y++)for(let U=0;U<s;U++){const R=M[U][y],N=M[U+1][y],H=M[U+1][y+1],C=M[U][y+1];(e>0||U!==0)&&(u.push(R,N,C),E+=3),(t>0||U!==s-1)&&(u.push(N,H,C),E+=3)}c.addGroup(m,E,0),m+=E}function w(v){const T=_,E=new at,x=new F;let y=0;const U=v===!0?e:t,R=v===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),_++;const N=_;for(let H=0;H<=r;H++){const D=H/r*h+a,V=Math.cos(D),G=Math.sin(D);x.x=U*G,x.y=g*R,x.z=U*V,d.push(x.x,x.y,x.z),f.push(0,R,0),E.x=V*.5+.5,E.y=G*.5*R+.5,p.push(E.x,E.y),_++}for(let H=0;H<r;H++){const C=T+H,D=N+H;v===!0?u.push(D,D+1,C):u.push(D+1,D,C),y+=3}c.addGroup(m,y,v===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vi extends nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(r),c=a+1,u=h+1,d=e/a,f=t/h,p=[],_=[],M=[],g=[];for(let m=0;m<u;m++){const S=m*f-o;for(let w=0;w<c;w++){const v=w*d-s;_.push(v,-S,0),M.push(0,0,1),g.push(w/a),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<a;S++){const w=S+c*m,v=S+c*(m+1),T=S+1+c*(m+1),E=S+1+c*m;p.push(w,v,E),p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new Lt(_,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ei extends nn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+a,Math.PI);let c=0;const u=[],d=new F,f=new F,p=[],_=[],M=[],g=[];for(let m=0;m<=n;m++){const S=[],w=m/n,v=o+w*a,T=e*Math.cos(v),E=Math.sqrt(e*e-T*T);let x=0;m===0&&o===0?x=.5/t:m===n&&h===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const U=y/t,R=r+U*s;d.x=-E*Math.cos(R),d.y=T,d.z=E*Math.sin(R),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(U+x,1-w),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const w=u[m][S+1],v=u[m][S],T=u[m+1][S],E=u[m+1][S+1];(m!==0||o>0)&&p.push(w,v,E),(m!==n-1||h<Math.PI)&&p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new Lt(_,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bf extends In{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function gr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Sc(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Sc(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=gr(i[t]);for(const r in n)e[r]=n[r]}return e}function Sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Af={clone:gr,merge:on};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(r.value);break;case"v2":this.uniforms[n].value=new at().fromArray(r.value);break;case"v3":this.uniforms[n].value=new F().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rf extends Wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ft extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nn extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pf extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cf extends ul{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function yi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function If(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function yc(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let h=0;h!==e;++h)r[o++]=i[a+h]}return r}function Df(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class Mr{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Nf extends Mr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],h=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zl:s=e,a=2*t-n;break;case Gl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case zl:o=e,h=2*n-t;break;case Gl:o=1,h=n+r[1]-r[0];break;default:o=e-1,h=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(r-t),M=_*_,g=M*_,m=-f*g+2*f*M-f*_,S=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*_+1,w=(-1-p)*g+(1.5+p)*M+.5*_,v=p*g-p*M;for(let T=0;T!==a;++T)s[T]=m*o[u+T]+S*o[c+T]+w*o[h+T]+v*o[d+T];return s}}class Ff extends Mr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=(n-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[h+f]*u;return s}}class Uf extends Mr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Of extends Mr{interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this.inTangents,d=this.outTangents;if(!u||!d){const _=(n-t)/(r-t),M=1-_;for(let g=0;g!==a;++g)s[g]=o[c+g]*M+o[h+g]*_;return s}const f=a*2,p=e-1;for(let _=0;_!==a;++_){const M=o[c+_],g=o[h+_],m=p*f+_*2,S=d[m],w=d[m+1],v=e*f+_*2,T=u[v],E=u[v+1],x=Bf(n,t,S,T,r);s[_]=_u(x,M,w,E,g)}return s}}function _u(i,e,t,n,r){const s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Hf(i,e,t,n,r){const s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Bf(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){const a=_u(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;const h=Hf(s,e,t,n,r);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-a/h))}return s}class Fn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yi(t,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yi(e.times,Array),values:yi(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Vr(e.settings)&&(n.settings={inTangents:yi(e.settings.inTangents,Array),outTangents:yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Of(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Vr(this.settings)&&(bc(this.settings.inTangents,e),bc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Vr(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const h=n[a];if(typeof h=="number"&&isNaN(h)){Ke("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){Ke("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(r!==void 0&&Ed(r))for(let a=0,h=r.length;a!==h;++a){const c=r[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vo,s=e.length-1;let o=1;for(let a=1;a<s;++a){let h=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)h=!0;else{const d=a*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){const M=t[d+_];if(M!==t[f+_]||M!==t[p+_]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];const d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Vr(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function bc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=es;class vr extends Fn{constructor(e,t,n){super(e,t,n)}}vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=jr;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;class xu extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}xu.prototype.ValueTypeName="color";class rs extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}rs.prototype.ValueTypeName="number";class kf extends Mr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(r-t);let c=e*a;for(let u=c+a;c!==u;c+=4)mt.slerpFlat(s,0,o,c-a,o,c,h);return s}}class ss extends Fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new kf(this.times,this.values,this.getValueSize(),e)}}ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Sr extends Fn{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=jr;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class oo extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}oo.prototype.ValueTypeName="vector";class zf{constructor(e="",t=-1,n=[],r=md){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Vf(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let a=0;a<s;a++){let h=[],c=[];h.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const u=If(h);h=yc(h,1,u),c=yc(c,1,u),!r&&h[0]===0&&(h.push(s),c.push(c[0])),o.push(new rs(".morphTargetInfluences["+t[a].name+"]",h,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,h=e.length;a<h;a++){const c=e[a],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let f=r[d];f||(r[d]=f=[]),f.push(c)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Gf(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return oo;case"color":return xu;case"quaternion":return ss;case"bool":case"boolean":return vr;case"string":return Sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gf(i.type);if(i.times===void 0){const n=[],r=[];Df(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Vr(i.settings)&&(t.settings={inTangents:yi(i.settings.inTangents,Float32Array),outTangents:yi(i.settings.outTangents,Float32Array)}),t}const oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ac(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ac(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ac(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Wf{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,h;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Xf=new Wf;class yr{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}yr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ii={};class Yf extends Error{constructor(e,t){super(e),this.response=t}}class Mu extends yr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=oi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ii[e]!==void 0){ii[e].push({onLoad:t,onProgress:n,onError:r});return}ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,h=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ii[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let M=0;const g=new ReadableStream({start(m){S();function S(){d.read().then(({done:w,value:v})=>{if(w)m.close();else{M+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:p});for(let E=0,x=u.length;E<x;E++){const y=u[E];y.onProgress&&y.onProgress(T)}m.enqueue(v),S()}},w=>{m.error(w)})}}});return new Response(g)}else throw new Yf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(h){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{oi.add(`file:${e}`,c);const u=ii[e];delete ii[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=ii[e];if(u===void 0)throw this.manager.itemError(e),c;delete ii[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ir=new WeakMap;class qf extends yr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=ir.get(o);d===void 0&&(d=[],ir.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=ns("img");function h(){u(),t&&t(this);const d=ir.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}ir.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),oi.remove(`image:${e}`);const f=ir.get(this)||[];for(let p=0;p<f.length;p++){const _=f[p];_.onError&&_.onError(d)}ir.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Kf extends yr{constructor(e){super(e)}load(e,t,n,r){const s=new zt,o=new qf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class os extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Zf extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xo=new je,Ec=new F,wc=new F;class dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xo,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,h=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ts||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ds=new F,Ns=new mt,On=new F;class vu extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ds,Ns,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ds,Ns,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ds,Ns,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ds,Ns,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xi=new F,Rc=new at,Pc=new at;class ln extends vu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Pc),t.subVectors(Pc,Rc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/h,t-=o.offsetY*n/c,r*=o.width/h,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $f extends dl{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=fr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Jf extends os{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new $f}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Qf extends dl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class jf extends os{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class fl extends vu{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,h=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ep extends dl{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zs extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class tp extends os{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Zr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Yo=new WeakMap;class np extends yr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=oi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Yo.has(o)===!0?(r&&r(Yo.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const h=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return oi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Yo.set(h,c),oi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,h),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const rr=-90,sr=1;class Wa extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ln(rr,sr,e,t);r.layers=this.layers,this.add(r);const s=new ln(rr,sr,e,t);s.layers=this.layers,this.add(s);const o=new ln(rr,sr,e,t);o.layers=this.layers,this.add(o);const a=new ln(rr,sr,e,t);a.layers=this.layers,this.add(a);const h=new ln(rr,sr,e,t);h.layers=this.layers,this.add(h);const c=new ln(rr,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,h]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,h,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ip extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const pl="\\[\\]\\.:\\/",rp=new RegExp("["+pl+"]","g"),ml="[^"+pl+"]",sp="[^"+pl.replace("\\.","")+"]",op=/((?:WC+[\/:])*)/.source.replace("WC",ml),ap=/(WCOD+)?/.source.replace("WCOD",sp),lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ml),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ml),hp=new RegExp("^"+op+ap+lp+cp+"$"),up=["material","materials","bones","map"];class dp{constructor(e,t,n){const r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new St.Composite(e,t,n):new St(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(e){const t=hp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);up.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const h=n(a.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=St.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[r];if(o===void 0){const c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=dp;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Lc(i,e,t,n){const r=fp(n);switch(t){case Zh:return i*e;case ja:return i*e/r.components*r.byteLength;case el:return i*e/r.components*r.byteLength;case Gi:return i*e*2/r.components*r.byteLength;case tl:return i*e*2/r.components*r.byteLength;case $h:return i*e*3/r.components*r.byteLength;case Ln:return i*e*4/r.components*r.byteLength;case nl:return i*e*4/r.components*r.byteLength;case Xs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qs:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case da:case pa:return Math.max(i,16)*Math.max(e,8)/4;case ua:case fa:return Math.max(i,8)*Math.max(e,8)/2;case ma:case ga:case xa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case js:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Ua:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ha:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eo:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(i){switch(i){case pn:case Xh:return{byteLength:1,components:1};case Qr:case Yh:case qn:return{byteLength:2,components:1};case Ja:case Qa:return{byteLength:2,components:4};case Yn:case $a:case Sn:return{byteLength:4,components:1};case qh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Su(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function pp(i){const e=new WeakMap;function t(a,h){const c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,h,c){const u=h.array,d=h.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const M=d[p];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:r,remove:s,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform float backgroundBlurriness;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,zm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:xp,alphatest_fragment:Mp,alphatest_pars_fragment:vp,aomap_fragment:Sp,aomap_pars_fragment:yp,batching_pars_vertex:bp,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:wp,iridescence_fragment:Rp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Dp,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Up,color_vertex:Op,common:Hp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:Yp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Kp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:o0,envmap_vertex:$p,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:jp,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:r0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:v0,map_fragment:S0,map_pars_fragment:y0,map_particle_fragment:b0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:E0,morphinstance_vertex:w0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:C0,normal_fragment_begin:I0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:U0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:Y0,dithering_pars_fragment:q0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:J0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:rm,specularmap_pars_fragment:sm,tonemapping_fragment:om,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:_m,cube_vert:xm,cube_frag:Mm,depth_vert:vm,depth_frag:Sm,distance_vert:ym,distance_frag:bm,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Em,linedashed_frag:wm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Dm,meshnormal_vert:Nm,meshnormal_frag:Fm,meshphong_vert:Um,meshphong_frag:Om,meshphysical_vert:Hm,meshphysical_frag:Bm,meshtoon_vert:km,meshtoon_frag:zm,points_vert:Gm,points_frag:Vm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:Ym,sprite_frag:qm},we={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Gn={basic:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:on([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:on([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ue(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:on([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:on([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:on([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:on([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:on([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:on([we.lights,we.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Fs={r:0,b:0,g:0},Km=new je,yu=new $e;yu.set(-1,0,0,0,1,0,0,0,1);function Zm(i,e,t,n,r,s){const o=new ue(0);let a=r===!0?0:1,h,c,u=null,d=0,f=null;function p(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){const v=S.backgroundBlurriness>0;w=e.get(w,v)}return w}function _(S){let w=!1;const v=p(S);v===null?g(o,a):v&&v.isColor&&(g(v,1),w=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,w){const v=p(w);v&&v.isCubeTexture?(c===void 0&&(c=new Ge(new Nt(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:gr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yu),c.material.toneMapped=ct.getTransfer(v.colorSpace)!==vt,(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Ge(new Vi(2,2),new Wi({name:"BackgroundMaterial",uniforms:gr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=ct.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function g(S,w){S.getRGB(Fs,gu(i)),t.buffers.color.setClear(Fs.r,Fs.g,Fs.b,w,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,g(o,a)},render:_,addToRenderList:M,dispose:m}}function $m(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(N,H,C,D,V){let G=!1;const k=d(N,D,C,H);s!==k&&(s=k,c(s.object)),G=p(N,D,C,V),G&&_(N,D,C,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(N,H,C,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function h(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,H,C,D){const V=D.wireframe===!0;let G=n[H.id];G===void 0&&(G={},n[H.id]=G);const k=N.isInstancedMesh===!0?N.id:0;let ne=G[k];ne===void 0&&(ne={},G[k]=ne);let W=ne[C.id];W===void 0&&(W={},ne[C.id]=W);let J=W[V];return J===void 0&&(J=f(h()),W[V]=J),J}function f(N){const H=[],C=[],D=[];for(let V=0;V<t;V++)H[V]=0,C[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:C,attributeDivisors:D,object:N,attributes:{},index:null}}function p(N,H,C,D){const V=s.attributes,G=H.attributes;let k=0;const ne=C.getAttributes();for(const W in ne)if(ne[W].location>=0){const X=V[W];let ae=G[W];if(ae===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),X===void 0||X.attribute!==ae||ae&&X.data!==ae.data)return!0;k++}return s.attributesNum!==k||s.index!==D}function _(N,H,C,D){const V={},G=H.attributes;let k=0;const ne=C.getAttributes();for(const W in ne)if(ne[W].location>=0){let X=G[W];X===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(X=N.instanceColor));const ae={};ae.attribute=X,X&&X.data&&(ae.data=X.data),V[W]=ae,k++}s.attributes=V,s.attributesNum=k,s.index=D}function M(){const N=s.newAttributes;for(let H=0,C=N.length;H<C;H++)N[H]=0}function g(N){m(N,0)}function m(N,H){const C=s.newAttributes,D=s.enabledAttributes,V=s.attributeDivisors;C[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),V[N]!==H&&(i.vertexAttribDivisor(N,H),V[N]=H)}function S(){const N=s.newAttributes,H=s.enabledAttributes;for(let C=0,D=H.length;C<D;C++)H[C]!==N[C]&&(i.disableVertexAttribArray(C),H[C]=0)}function w(N,H,C,D,V,G,k){k===!0?i.vertexAttribIPointer(N,H,C,V,G):i.vertexAttribPointer(N,H,C,D,V,G)}function v(N,H,C,D){M();const V=D.attributes,G=C.getAttributes(),k=H.defaultAttributeValues;for(const ne in G){const W=G[ne];if(W.location>=0){let J=V[ne];if(J===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){const X=J.normalized,ae=J.itemSize,be=e.get(J);if(be===void 0)continue;const Y=be.buffer,he=be.type,le=be.bytesPerElement,_e=he===i.INT||he===i.UNSIGNED_INT||J.gpuType===$a;if(J.isInterleavedBufferAttribute){const ce=J.data,Pe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ye=J.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)m(W.location+se,ce.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let se=0;se<W.locationSize;se++)g(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let se=0;se<W.locationSize;se++)w(W.location+se,ae/W.locationSize,he,X,Pe*le,(Ye+ae/W.locationSize*se)*le,_e)}else{if(J.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce,J.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ce=0;ce<W.locationSize;ce++)w(W.location+ce,ae/W.locationSize,he,X,ae*le,ae/W.locationSize*ce*le,_e)}}else if(k!==void 0){const X=k[ne];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(W.location,X);break;case 3:i.vertexAttrib3fv(W.location,X);break;case 4:i.vertexAttrib4fv(W.location,X);break;default:i.vertexAttrib1fv(W.location,X)}}}}S()}function T(){U();for(const N in n){const H=n[N];for(const C in H){const D=H[C];for(const V in D){const G=D[V];for(const k in G)u(G[k].object),delete G[k];delete D[V]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;const H=n[N.id];for(const C in H){const D=H[C];for(const V in D){const G=D[V];for(const k in G)u(G[k].object),delete G[k];delete D[V]}}delete n[N.id]}function x(N){for(const H in n){const C=n[H];for(const D in C){const V=C[D];if(V[N.id]===void 0)continue;const G=V[N.id];for(const k in G)u(G[k].object),delete G[k];delete V[N.id]}}}function y(N){for(const H in n){const C=n[H],D=N.isInstancedMesh===!0?N.id:0,V=C[D];if(V!==void 0){for(const G in V){const k=V[G];for(const ne in k)u(k[ne].object),delete k[ne];delete V[G]}delete C[D],Object.keys(C).length===0&&delete n[H]}}}function U(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function Jm(i,e,t){let n;function r(h){n=h}function s(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Qm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const y=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==Sn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=h(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,maxSamples:T,samples:E}}function jm(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Si,a=new $e,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||r;return r=f,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||_===null||_.length===0||s&&!g)s?u(null):c();else{const S=s?0:n,w=S*4;let v=m.clippingState||null;h.value=v,v=u(_,f,w,p);for(let T=0;T!==w;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,_){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=h.value,_!==!0||g===null){const m=p+M*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,v=p;w!==M;++w,v+=4)o.copy(d[w]).applyMatrix4(S,a),o.normal.toArray(g,v),g[v+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class gl extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new du(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nt(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ar});s.uniforms.tEquirect.value=t;const o=new Ge(r,s),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Kt),new Wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Cc=256,eg=3,tg=20,bu=256,Tu=16,ng=3,ig=new F,rg=new ue;class ao{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new Ge(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=ig}=s,h=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=h.autoClear,f=h.autoClearColor,p=h.autoClearDepth,_=h.autoClearStencil,M=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(e.background=h.getClearColor(rg));const g=new Wa(n,r,u);return g.position.copy(a),g.update(h,e),h.autoClear=d,h.autoClearColor=f,h.autoClearDepth=p,h.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cc,iu(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===Jr?this._setSize(e.image.length===0?Cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ic(e,!1,!1),n=Math.log2(e)-eg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ic(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ur||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sg(),this._integrationMaterial=og());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Tu);for(let o=0;o<=n;o++){const a=ao.lodToRoughness(o,n);if(o>n-ng)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const h=a>0?Math.log2(t)+.5*Math.log2(6/(bu*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ag());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function Ic(i,e,t){return new gl(i,{minFilter:Pn,generateMipmaps:e,type:qn,colorSpace:xn,depthBuffer:t})}function as(i,e,t){return new Wi({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:an,blending:ar,depthTest:!1,depthWrite:!1})}function sg(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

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
	`)}function og(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`)}function ag(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tg}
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
	`)}function Dc(){return as("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nc(){return as("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===xo||p===Mo)if(e.has(f)){const _=e.get(f).texture;return a(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new gl(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,_=p===xo||p===Mo,M=p===ur||p===Jr;if(_||M){let g=t.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ao(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const S=f.image;return _&&S&&S.height>0||M&&S&&h(S)?(n===null&&(n=new ao(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===xo?f.mapping=ur:p===Mo&&(f.mapping=Jr),f}function h(f){let p=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&p++;return p===_}function c(f){const p=f.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function cg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&lr("WebGLRenderer: "+n+" extension not supported."),r}}}function hg(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){h(_.target)}function h(_){_.index!==null&&e.remove(_.index);for(const g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const g in M)e.update(M[g],i.ARRAY_BUFFER)}function d(_){const M=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const S=M!==null?M.array.length:g.array.length/3-1,w=g.count>=65535?lu:au,v=new w(Math.ceil(S/3)*6,1),T=v.array;if(M!==null){const x=M.array;m=M.version;for(let y=0,U=0;y<S;y+=3){const R=x[y+0],N=x[y+1],H=x[y+2];T[U++]=R,T[U++]=N,T[U++]=N,T[U++]=H,T[U++]=H,T[U++]=R}}else{m=g.version;for(let x=0,y=0;x<S;x+=3){const U=x+0,R=x+1,N=x+2;T[y++]=U,T[y++]=R,T[y++]=R,T[y++]=N,T[y++]=N,T[y++]=U}}v.version=m;const E=s.get(_);E&&e.remove(E),s.set(_,v)}function f(_){const M=s.get(_);if(M){const g=_.index;g!==null&&M.version<g.version&&d(_)}else d(_);return s.get(_)}function p(){for(const _ in r){const M=r[_].deref();M!==void 0&&h(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function ug(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function h(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*o,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=f[g];t.update(M,n,1)}this.setMode=r,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u}function dg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function fg(i,e,t){const n=new WeakMap,r=new Tt;function s(o,a,h){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let U=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let w=0;p===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let v=a.attributes.position.count*w,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*T*4*d),x=new ru(E,v,T,d);x.type=Sn,x.needsUpdate=!0;const y=w*4;for(let R=0;R<d;R++){const N=g[R],H=m[R],C=S[R],D=v*T*4*R;for(let V=0;V<N.count;V++){const G=V*y;p===!0&&(r.fromBufferAttribute(N,V),E[D+G+0]=r.x,E[D+G+1]=r.y,E[D+G+2]=r.z,E[D+G+3]=0),_===!0&&(r.fromBufferAttribute(H,V),E[D+G+4]=r.x,E[D+G+5]=r.y,E[D+G+6]=r.z,E[D+G+7]=0),M===!0&&(r.fromBufferAttribute(C,V),E[D+G+8]=r.x,E[D+G+9]=r.y,E[D+G+10]=r.z,E[D+G+11]=C.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new at(v,T)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=a.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function pg(i,e,t,n,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function h(c){const u=c.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const mg={[Uh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function gg(i,e,t,n,r,s){const o=new Xn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,h=null,c=null;const u=new nn;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));const d=new Rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(u,d),p=new fl(-1,1,1,-1,0,1);let _=null,M=null,g=!1,m,S=null,w=[],v=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),h!==null&&h.setSize(T,E);for(let x=0;x<w.length;x++){const y=w[x];y.setSize&&y.setSize(T,E)}},this.setEffects=function(T){w=T,v=w.length>0&&w[0].isRenderPass===!0;const E=o.width,x=o.height;w.length>0&&a===null&&(a=new Xn(E,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),h=new Xn(E,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&w.some(U=>U.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new pr(E,x),s===!0&&(c.format=Ti,c.type=dr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let U=0;U<w.length;U++){const R=w[U];R.setSize&&R.setSize(E,x),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(g||T.toneMapping===ai&&w.length===0)return!1;if(S=E,E!==null){const x=E.width,y=E.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return v===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=ai,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=m,g=!0;let x=o,y=a;for(let U=0;U<w.length;U++){const R=w[U];R.enabled!==!1&&(R.render(T,y,x,E),R.needsSwap!==!1&&(x=y,y=y===a?h:a))}if(_!==T.outputColorSpace||M!==T.toneMapping){_=T.outputColorSpace,M=T.toneMapping,d.defines={},ct.getTransfer(_)===vt&&(d.defines.SRGB_TRANSFER="");const U=mg[M];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(S),T.render(f,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}const Au=new zt,Eu=new pr(1,1),wu=new pu(1),Ru=new ru,Pu=new Jd,Lu=new du,Fc=[],Uc=[],Oc=new Float32Array(16),Hc=new Float32Array(9),Bc=new Float32Array(4);function br(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Fc[r];if(s===void 0&&(s=new Float32Array(r),Fc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),Vt(t,n)}}function yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Hc.set(n),i.uniformMatrix3fv(this.addr,!1,Hc),Vt(t,n)}}function bg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Oc.set(n),i.uniformMatrix4fv(this.addr,!1,Oc),Vt(t,n)}}function Tg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Rg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function Ig(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=mo(Eu):s=Au,t.setTexture2D(e||s,r)}function Dg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Pu,r)}function Ng(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=mo(wu):s=Lu,t.setTextureCube(e||s,r)}function Fg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ru,r)}function Ug(i){switch(i){case 5126:return _g;case 35664:return xg;case 35665:return Mg;case 35666:return vg;case 35674:return Sg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Eg;case 35669:case 35673:return wg;case 5125:return Rg;case 36294:return Pg;case 36295:return Lg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}function Og(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){const t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function Bg(i,e){const t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function kg(i,e){const t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function zg(i,e){const t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gg(i,e){const t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vg(i,e){const t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wg(i,e){i.uniform1iv(this.addr,e)}function Xg(i,e){i.uniform2iv(this.addr,e)}function Yg(i,e){i.uniform3iv(this.addr,e)}function qg(i,e){i.uniform4iv(this.addr,e)}function Kg(i,e){i.uniform1uiv(this.addr,e)}function Zg(i,e){i.uniform2uiv(this.addr,e)}function $g(i,e){i.uniform3uiv(this.addr,e)}function Jg(i,e){i.uniform4uiv(this.addr,e)}function Qg(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=mo(Eu):o=Au;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function jg(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Pu,s[o])}function e_(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=mo(wu):o=Lu;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function t_(i,e,t){const n=this.cache,r=e.length,s=po(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ru,s[o])}function n_(i){switch(i){case 5126:return Og;case 35664:return Hg;case 35665:return Bg;case 35666:return kg;case 35674:return zg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return qg;case 5125:return Kg;case 36294:return Zg;case 36295:return $g;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}class i_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}}class r_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}}class s_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function kc(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){const n=i.name,r=n.length;for(qo.lastIndex=0;;){const s=qo.exec(n),o=qo.lastIndex;let a=s[1];const h=s[2]==="]",c=s[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===r){kc(t,c===void 0?new i_(a,i,e):new r_(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new s_(a),kc(t,d)),t=d}}}class $s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),h=e.getUniformLocation(t,a.name);o_(a,h,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function zc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const a_=37297;let l_=0;function c_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Gc=new $e;function h_(i){ct._getMatrix(Gc,ct.workingColorSpace,i);const e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case to:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+c_(i.getShaderSource(e),a)}else return s}function u_(i,e){const t=h_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const d_={[Uh]:"Linear",[Oh]:"Reinhard",[Hh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[Gh]:"Neutral",[kh]:"Custom"};function f_(i,e){const t=d_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Us=new F;function p_(){ct.getLuminanceCoefficients(Us);const i=Us.x.toFixed(4),e=Us.y.toFixed(4),t=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function g_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wr(i){return i!==""}function Wc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(x_,M_)}function M_(i,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xa(t)}const v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(i){return i.replace(v_,S_)}function S_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const y_={[Vs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function b_(i){return y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const T_={[Jr]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const E_={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function w_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E_[i.combine]||"ENVMAP_BLENDING_NONE"}function R_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const h=b_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A_(t),d=w_(t),f=m_(t),p=g_(s),_=r.createProgram();let M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(M=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?it.tonemapping_pars_fragment:"",t.toneMapping!==ai?f_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),o=Xa(o),o=Wc(o,t),o=Xc(o,t),a=Xa(a),a=Wc(a,t),a=Xc(a,t),o=Yc(o),a=Yc(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+M+o,w=m+g+a,v=zc(r,r.VERTEX_SHADER,S),T=zc(r,r.FRAGMENT_SHADER,w);r.attachShader(_,v),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(v)||"",C=r.getShaderInfoLog(T)||"",D=N.trim(),V=H.trim(),G=C.trim();let k=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,v,T);else{const W=Vc(r,v,"vertex"),J=Vc(r,T,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+W+`
`+J)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(V===""||G==="")&&(ne=!1);ne&&(R.diagnostics={runnable:k,programLog:D,vertexShader:{log:V,prefix:M},fragmentShader:{log:G,prefix:g}})}r.deleteShader(v),r.deleteShader(T),x=new $s(r,_),y=__(r,_)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(_,a_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=T,this}let P_=0;class L_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new C_(e),t.set(e,n)),n}}class C_{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}}function I_(i){return i===Gi||i===js||i===eo}function D_(i,e,t,n,r,s){const o=new su,a=new L_,h=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return h.add(x),x===0?"uv":`uv${x}`}function _(x,y,U,R,N,H){const C=R.fog,D=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||V,G),ne=f[x.type];let W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));const J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=J!==void 0?J.length:0;let ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let be,Y,he,le;if(ne){const Ee=Gn[ne];be=Ee.vertexShader,Y=Ee.fragmentShader}else{be=x.vertexShader,Y=x.fragmentShader;const Ee=a.getVertexShaderStage(x),Mt=a.getFragmentShaderStage(x);a.update(x,Ee,Mt),he=Ee.id,le=Mt.id}const _e=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Pe=N.isInstancedMesh===!0,Ye=N.isBatchedMesh===!0,se=!!x.map,ze=!!x.matcap,Le=!!k,Fe=Le&&k.isPMREMTexture===!0,tt=!!x.aoMap,st=!!x.lightMap,_t=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ze=!!x.displacementMap,lt=!!x.emissiveMap,Ct=!!x.metalnessMap,wt=!!x.roughnessMap,Ut=x.anisotropy>0,z=x.clearcoat>0,Wt=x.diffuseRoughness>0,yt=x.dispersion>0,He=x.retroreflectivity>0,fe=x.iridescence>0,gt=x.sheen>0,Oe=x.transmission>0,Xe=Ut&&!!x.anisotropyMap,P=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,K=z&&!!x.clearcoatRoughnessMap,de=Wt&&!!x.diffuseRoughnessMap,oe=fe&&!!x.iridescenceMap,xe=fe&&!!x.iridescenceThicknessMap,Te=gt&&!!x.sheenColorMap,te=gt&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ve=!!x.specularColorMap,O=!!x.specularIntensityMap,re=Oe&&!!x.transmissionMap,ee=Oe&&!!x.thicknessMap,Se=!!x.gradientMap,me=!!x.alphaMap,Me=x.alphaTest>0,Be=!!x.alphaHash,nt=!!x.extensions;let pe=ai;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(pe=i.toneMapping);const We=Fe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,et={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:Y,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ye,batchingColor:Ye&&N._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&N.instanceColor!==null,instancingMorph:Pe&&N.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:ze,envMap:Le,envMapMode:Le&&k.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?We.length-1:null,envMapSize:Fe?We[0].width:null,aoMap:tt,lightMap:st,bumpMap:_t,normalMap:ge,displacementMap:Ze,emissiveMap:lt,normalMapObjectSpace:ge&&x.normalMapType===xd,normalMapTangentSpace:ge&&x.normalMapType===Ga,packedNormalMap:ge&&x.normalMapType===Ga&&I_(x.normalMap.format),metalnessMap:Ct,roughnessMap:wt,anisotropy:Ut,anisotropyMap:Xe,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:Wt,diffuseRoughnessMap:de,dispersion:yt,retroreflection:He,iridescence:fe,iridescenceMap:oe,iridescenceThicknessMap:xe,sheen:gt,sheenColorMap:Te,sheenRoughnessMap:te,specularMap:ie,specularColorMap:ve,specularIntensityMap:O,transmission:Oe,transmissionMap:re,thicknessMap:ee,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Me,alphaHash:Be,combine:x.combine,mapUv:se&&p(x.map.channel),aoMapUv:tt&&p(x.aoMap.channel),lightMapUv:st&&p(x.lightMap.channel),bumpMapUv:_t&&p(x.bumpMap.channel),normalMapUv:ge&&p(x.normalMap.channel),displacementMapUv:Ze&&p(x.displacementMap.channel),emissiveMapUv:lt&&p(x.emissiveMap.channel),metalnessMapUv:Ct&&p(x.metalnessMap.channel),roughnessMapUv:wt&&p(x.roughnessMap.channel),anisotropyMapUv:Xe&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(x.sheenRoughnessMap.channel),specularMapUv:ie&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:O&&p(x.specularIntensityMap.channel),transmissionMapUv:re&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:me&&p(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||Ut),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(se||me),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:H.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:lt&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=h.has(1),et.vertexUv2s=h.has(2),et.vertexUv3s=h.has(3),h.clear(),et}function M(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)y.push(U),y.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){const y=f[x.type];let U;if(y){const R=Gn[y];U=Af.clone(R.uniforms)}else U=x.uniforms;return U}function w(x,y){let U=u.get(y);return U!==void 0?++U.usedTimes:(U=new R_(i,y,x,r),c.push(U),u.set(y,U)),U}function v(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:w,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:E}}function N_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,h){i.get(o)[a]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,_,M,g,m){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:_,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:m},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=_,S.materialVariant=o(f),S.groupOrder=M,S.renderOrder=f.renderOrder,S.z=g,S.group=m),e++,S}function h(f,p,_,M,g,m,S){S.reversedDepth===!0&&(g=-g);const w=a(f,p,_,M,g,m);_.transmission>0?n.push(w):_.transparent===!0?r.push(w):t.push(w)}function c(f,p,_,M,g,m){const S=a(f,p,_,M,g,m);_.transmission>0?n.unshift(S):_.transparent===!0?r.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||F_),n.length>1&&n.sort(p||Kc),r.length>1&&r.sort(p||Kc)}function d(){for(let f=e,p=i.length;f<p;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:h,unshift:c,finish:d,sort:u}}function U_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Zc,i.set(n,[o])):r>=s.length?(o=new Zc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ue};break;case"SpotLight":t={position:new F,direction:new F,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function H_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let B_=0;function k_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z_(i){const e=new O_,t=H_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new je,o=new je;function a(c){let u=0,d=0,f=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let p=0,_=0,M=0,g=0,m=0,S=0,w=0,v=0,T=0,E=0,x=0,y=0,U=0,R=0;c.sort(k_);for(let H=0,C=c.length;H<C;H++){const D=c[H],V=D.color,G=D.intensity,k=D.distance;let ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Gi?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=V.r*G,d+=V.g*G,f+=V.b*G;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],G);R++}else if(D.isSunLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,X=t.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=X,n.sunShadowMap[_]=ne;const ae=J.getViewportCount();for(let be=0;be<ae;be++)n.sunShadowMatrix[M+be]=J.getMatrix(be),n.sunShadowCascade[M+be]=J._cascadeData[be];M+=ae,_++}n.sun[p]=W,p++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,X=t.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=W,g++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(V).multiplyScalar(G),W.distance=k,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[S]=W;const J=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,J.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[S]=J.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=ne,x++}S++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(V).multiplyScalar(G),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=W,w++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const J=D.shadow,X=t.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=W,m++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(G),W.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[v]=W,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const N=n.hash;(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==w||N.hemiLength!==v||N.numSunShadows!==_||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==y||N.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=g,n.spot.length=S,n.rectArea.length=w,n.point.length=m,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,N.sunLength=p,N.directionalLength=g,N.pointLength=m,N.spotLength=S,N.rectAreaLength=w,N.hemiLength=v,N.numSunShadows=_,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=y,N.numLightProbes=R,n.version=B_++)}function h(c,u){let d=0,f=0,p=0,_=0,M=0,g=0;const m=u.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){const v=c[S];if(v.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),d++}else if(v.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(v.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),_++}else if(v.isRectAreaLight){const T=n.rectArea[M];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){const T=n.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:h,state:n}}function $c(i){const e=new z_(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){n.push(d)}function h(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:a}}function G_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new $c(i),e.set(r,[a])):s>=o.length?(a=new $c(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,X_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Y_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jc=new je,Or=new F,Ko=new F;function q_(i,e,t){let n=new is;const r=new at,s=new at,o=new Tt,a=new Pf,h=new Lf,c={},u=t.maxTextureSize,d={[wi]:an,[an]:wi,[Vn]:Vn},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:V_,fragmentShader:W_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ge(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(E,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ih&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);const U=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ar),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const C=m!==this.type;C&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=E.length;D<V;D++){const G=E[D],k=G.shadow;if(k===void 0){ke("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const ne=k.getFrameExtents();r.multiply(ne),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,k.mapSize.y=s.y));const W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zr){if(G.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Xn(r.x,r.y,{format:Gi,type:qn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new pr(r.x,r.y,Sn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt}else G.isPointLight?(k.map=new gl(r.x),k.map.depthTexture=new pu(r.x,Yn)):(k.map=new Xn(r.x,r.y),k.map.depthTexture=new pr(r.x,r.y,Yn)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Pi,this.type===Vs?(k.map.depthTexture.compareFunction=W?jh:Qh,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,y);const X=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let ae=0;ae<J;ae++){const be=k.getCamera(ae);if(G.isPointLight){const Y=k.camera,he=k.matrix,le=G.distance||Y.far;le!==Y.far&&(Y.far=le,Y.updateProjectionMatrix()),Or.setFromMatrixPosition(G.matrixWorld),Y.position.copy(Or),Ko.copy(Y.position),Ko.add(X_[ae]),Y.up.copy(Y_[ae]),Y.lookAt(Ko),Y.updateMatrixWorld(),he.makeTranslation(-Or.x,-Or.y,-Or.z),Jc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Jc,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(k.map),i.clear());const Y=k.getViewport(ae);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),H.viewport(o)}n=k.getFrustum(ae),v(x,y,be,G,X,this.type)}k.isPointLightShadow!==!0&&this.type===zr&&S(k,y),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(U,R,N)};function S(E,x){const y=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xn(r.x,r.y,{format:Gi,type:qn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,y,p,M,null)}function w(E,x,y,U){let R=null;const N=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?h:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const H=R.uuid,C=x.uuid;let D=c[H];D===void 0&&(D={},c[H]=D);let V=D[C];V===void 0&&(V=R.clone(),D[C]=V,x.addEventListener("dispose",T)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,U===zr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const H=i.properties.get(R);H.light=y}return R}function v(E,x,y,U,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===zr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const D=e.update(E),V=E.material;if(Array.isArray(V)){const G=D.groups;for(let k=0,ne=G.length;k<ne;k++){const W=G[k],J=V[W.materialIndex];if(J&&J.visible){const X=w(E,J,U,N);E.onBeforeShadow(i,E,x,y,D,X,W),i.renderBufferDirect(y,null,D,X,E,W),E.onAfterShadow(i,E,x,y,D,X,W)}}}else if(V.visible){const G=w(E,V,U,N);E.onBeforeShadow(i,E,x,y,D,G,null),i.renderBufferDirect(y,null,D,G,E,null),E.onAfterShadow(i,E,x,y,D,G,null)}}const C=E.children;for(let D=0,V=C.length;D<V;D++)v(C[D],x,y,U,R,N)}function T(E){E.target.removeEventListener("dispose",T);for(const y in c){const U=c[y],R=E.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function K_(i,e){function t(){let O=!1;const re=new Tt;let ee=null;const Se=new Tt(0,0,0,0);return{setMask:function(me){ee!==me&&!O&&(i.colorMask(me,me,me,me),ee=me)},setLocked:function(me){O=me},setClear:function(me,Me,Be,nt,pe){pe===!0&&(me*=nt,Me*=nt,Be*=nt),re.set(me,Me,Be,nt),Se.equals(re)===!1&&(i.clearColor(me,Me,Be,nt),Se.copy(re))},reset:function(){O=!1,ee=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,re=!1,ee=null,Se=null,me=null;return{setReversed:function(Me){if(re!==Me){const Be=e.get("EXT_clip_control");Me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),re=Me;const nt=me;me=null,this.setClear(nt)}},getReversed:function(){return re},setTest:function(Me){Me?ce(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Me){ee!==Me&&!O&&(i.depthMask(Me),ee=Me)},setFunc:function(Me){if(re&&(Me=Pd[Me]),Se!==Me){switch(Me){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Me}},setLocked:function(Me){O=Me},setClear:function(Me){me!==Me&&(me=Me,re&&(Me=1-Me),i.clearDepth(Me))},reset:function(){O=!1,ee=null,Se=null,me=null,re=!1}}}function r(){let O=!1,re=null,ee=null,Se=null,me=null,Me=null,Be=null,nt=null,pe=null;return{setTest:function(We){O||(We?ce(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(We){re!==We&&!O&&(i.stencilMask(We),re=We)},setFunc:function(We,et,Ee){(ee!==We||Se!==et||me!==Ee)&&(i.stencilFunc(We,et,Ee),ee=We,Se=et,me=Ee)},setOp:function(We,et,Ee){(Me!==We||Be!==et||nt!==Ee)&&(i.stencilOp(We,et,Ee),Me=We,Be=et,nt=Ee)},setLocked:function(We){O=We},setClear:function(We){pe!==We&&(i.clearStencil(We),pe=We)},reset:function(){O=!1,re=null,ee=null,Se=null,me=null,Me=null,Be=null,nt=null,pe=null}}}const s=new t,o=new n,a=new r;let h={};const c=new WeakMap;let u={},d={},f={},p=new WeakMap,_=[],M=null,g=!1,m=null,S=null,w=null,v=null,T=null,E=null,x=null,y=new ue(0,0,0),U=0,R=!1,N=null,H=null,C=null,D=null,V=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ne=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=ne>=1):W.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=ne>=2);let J=null,X={};const ae=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Y=new Tt().fromArray(ae),he=new Tt().fromArray(be);function le(O,re,ee,Se){const me=new Uint8Array(4),Me=i.createTexture();i.bindTexture(O,Me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ee;Be++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(re+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return Me}const _e={};_e[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc($r),_t(!1),ge(Nl),ce(i.CULL_FACE),tt(ar);function ce(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Pe(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ye(O,re){return f[O]!==re?(i.bindFramebuffer(O,re),f[O]=re,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=re),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=re),!0):!1}function se(O,re){let ee=_,Se=!1;if(O){ee=p.get(re),ee===void 0&&(ee=[],p.set(re,ee));const me=O.textures;if(ee.length!==me.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Be=me.length;Me<Be;Me++)ee[Me]=i.COLOR_ATTACHMENT0+Me;ee.length=me.length,Se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ee)}function ze(O){return M!==O?(i.useProgram(O),M=O,!0):!1}const Le={[or]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};Le[Ju]=i.MIN,Le[Qu]=i.MAX;const Fe={[ju]:i.ZERO,[ed]:i.ONE,[td]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Nh]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(O,re,ee,Se,me,Me,Be,nt,pe,We){if(O===ar){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(ce(i.BLEND),g=!0),O!==Ku){if(O!==m||We!==R){if((S!==or||T!==or)&&(i.blendEquation(i.FUNC_ADD),S=or,T=or),We)switch(O){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",O);break}else switch(O){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",O);break}w=null,v=null,E=null,x=null,y.set(0,0,0),U=0,m=O,R=We}return}me=me||re,Me=Me||ee,Be=Be||Se,(re!==S||me!==T)&&(i.blendEquationSeparate(Le[re],Le[me]),S=re,T=me),(ee!==w||Se!==v||Me!==E||Be!==x)&&(i.blendFuncSeparate(Fe[ee],Fe[Se],Fe[Me],Fe[Be]),w=ee,v=Se,E=Me,x=Be),(nt.equals(y)===!1||pe!==U)&&(i.blendColor(nt.r,nt.g,nt.b,pe),y.copy(nt),U=pe),m=O,R=!1}function st(O,re){O.side===Vn?Pe(i.CULL_FACE):ce(i.CULL_FACE);let ee=O.side===an;re&&(ee=!ee),_t(ee),O.blending===Xr&&O.transparent===!1?tt(ar):tt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function ge(O){O!==Yu?(ce(i.CULL_FACE),O!==H&&(O===Nl?i.cullFace(i.BACK):O===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),H=O}function Ze(O){O!==C&&(k&&i.lineWidth(O),C=O)}function lt(O,re,ee){O?(ce(i.POLYGON_OFFSET_FILL),(D!==re||V!==ee)&&(D=re,V=ee,o.getReversed()&&(re=-re,ee=-ee),i.polygonOffset(re,ee))):Pe(i.POLYGON_OFFSET_FILL)}function Ct(O){O?ce(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function wt(O){O===void 0&&(O=i.TEXTURE0+G-1),J!==O&&(i.activeTexture(O),J=O)}function Ut(O,re,ee){ee===void 0&&(J===null?ee=i.TEXTURE0+G-1:ee=J);let Se=X[ee];Se===void 0&&(Se={type:void 0,texture:void 0},X[ee]=Se),(Se.type!==O||Se.texture!==re)&&(J!==ee&&(i.activeTexture(ee),J=ee),i.bindTexture(O,re||_e[O]),Se.type=O,Se.texture=re)}function z(){const O=X[J];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function He(){try{i.texSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function fe(){try{i.texSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function Xe(){try{i.texStorage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function P(){try{i.texStorage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){Ke("WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){Ke("WebGLState:",O)}}function de(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function oe(O,re){d[O]!==re&&(i.pixelStorei(O,re),d[O]=re)}function xe(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function Te(O){he.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function te(O,re){let ee=c.get(re);ee===void 0&&(ee=new WeakMap,c.set(re,ee));let Se=ee.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(re,O.name),i.uniformBlockBinding(re,Se,Se),ee.set(O,Se))}function ie(O,re,ee){const me=c.get(re).get(O);h[me]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ee),h[me]=ee)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,X={},f={},h={},p=new WeakMap,_=[],M=null,g=!1,m=null,S=null,w=null,v=null,T=null,E=null,x=null,y=new ue(0,0,0),U=0,R=!1,N=null,H=null,C=null,D=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Pe,bindFramebuffer:Ye,drawBuffers:se,useProgram:ze,setBlending:tt,setMaterial:st,setFlipSided:_t,setCullFace:ge,setLineWidth:Ze,setPolygonOffset:lt,setScissorTest:Ct,activeTexture:wt,bindTexture:Ut,unbindTexture:z,compressedTexImage2D:Wt,compressedTexImage3D:yt,texImage2D:b,texImage3D:K,pixelStorei:oe,getParameter:de,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:Xe,texStorage3D:P,texSubImage2D:He,texSubImage3D:fe,compressedTexSubImage2D:gt,compressedTexSubImage3D:Oe,scissor:xe,viewport:Te,reset:ve}}function Z_(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,d=new Set;let f;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(P=>_.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return g?new OffscreenCanvas(P,b):ns("canvas")}function S(P,b,K){let de=1;const oe=Xe(P);if((oe.width>K||oe.height>K)&&(de=K/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const xe=Math.floor(de*oe.width),Te=Math.floor(de*oe.height);f===void 0&&(f=m(xe,Te));const te=b?m(xe,Te):f;return te.width=xe,te.height=Te,te.getContext("2d").drawImage(P,0,0,xe,Te),ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+xe+"x"+Te+")."),te}else return"data"in P&&ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function w(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,b,K,de,oe,xe=!1){if(P!==null){if(i[P]!==void 0)return i[P];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=b;if(b===i.RED&&(K===i.FLOAT&&(te=i.R32F),K===i.HALF_FLOAT&&(te=i.R16F),K===i.UNSIGNED_BYTE&&(te=i.R8),K===i.UNSIGNED_SHORT&&Te&&(te=Te.R16_EXT),K===i.SHORT&&Te&&(te=Te.R16_SNORM_EXT)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.R8UI),K===i.UNSIGNED_SHORT&&(te=i.R16UI),K===i.UNSIGNED_INT&&(te=i.R32UI),K===i.BYTE&&(te=i.R8I),K===i.SHORT&&(te=i.R16I),K===i.INT&&(te=i.R32I)),b===i.RG&&(K===i.FLOAT&&(te=i.RG32F),K===i.HALF_FLOAT&&(te=i.RG16F),K===i.UNSIGNED_BYTE&&(te=i.RG8),K===i.UNSIGNED_SHORT&&Te&&(te=Te.RG16_EXT),K===i.SHORT&&Te&&(te=Te.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RG8UI),K===i.UNSIGNED_SHORT&&(te=i.RG16UI),K===i.UNSIGNED_INT&&(te=i.RG32UI),K===i.BYTE&&(te=i.RG8I),K===i.SHORT&&(te=i.RG16I),K===i.INT&&(te=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RGB8UI),K===i.UNSIGNED_SHORT&&(te=i.RGB16UI),K===i.UNSIGNED_INT&&(te=i.RGB32UI),K===i.BYTE&&(te=i.RGB8I),K===i.SHORT&&(te=i.RGB16I),K===i.INT&&(te=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),K===i.UNSIGNED_INT&&(te=i.RGBA32UI),K===i.BYTE&&(te=i.RGBA8I),K===i.SHORT&&(te=i.RGBA16I),K===i.INT&&(te=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_SHORT&&Te&&(te=Te.RGB16_EXT),K===i.SHORT&&Te&&(te=Te.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),b===i.RGBA){const ie=xe?to:ct.getTransfer(oe);K===i.FLOAT&&(te=i.RGBA32F),K===i.HALF_FLOAT&&(te=i.RGBA16F),K===i.UNSIGNED_BYTE&&(te=ie===vt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Te&&(te=Te.RGBA16_EXT),K===i.SHORT&&Te&&(te=Te.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(P,b){let K;return P?b===null||b===Yn||b===dr?K=i.DEPTH24_STENCIL8:b===Sn?K=i.DEPTH32F_STENCIL8:b===Qr&&(K=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===dr?K=i.DEPTH_COMPONENT24:b===Sn?K=i.DEPTH_COMPONENT32F:b===Qr&&(K=i.DEPTH_COMPONENT16),K}function y(P,b){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==kt&&P.minFilter!==Kt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function U(P){const b=new WeakRef(P);n.get(P).__ref=b,_.add(b),M.register(P,b,b)}function R(P){const b=n.get(P).__ref;b!==void 0&&(_.delete(b),M.unregister(b))}function N(P){C(P.target)}function H(P){D(P.target)}function C(P){P.removeEventListener("dispose",N),R(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",H),R(P),ne(P)}function V(){for(const P of _){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):C(b))}_.clear(),d.clear()}function G(P){const b=n.get(P);if(b.__webglInit===void 0)return;const K=P.source,de=p.get(K);if(de){const oe=de[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(P),Object.keys(de).length===0&&p.delete(K)}n.remove(P)}function k(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const K=P.source,de=p.get(K);delete de[b.__cacheKey],o.memory.textures--}function ne(P){const b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const K=P.depthTexture;if(K&&K.renderTarget===P&&C(K),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let xe=0;xe<b.__webglFramebuffer[oe].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[oe][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const de=P.textures;for(let oe=0,xe=de.length;oe<xe;oe++){const Te=n.get(de[oe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(de[oe])}n.remove(P)}let W=0;function J(){W=0}function X(){return W}function ae(P){W=P}function be(){const P=W;return P>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,P}function Y(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function he(P,b){const K=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const de=P.image;if(de===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{st(K,P,b);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function le(P,b){const K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){st(K,P,b);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function _e(P,b){const K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){st(K,P,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function ce(P,b){const K=n.get(P);if(P.version>0&&K.__version!==P.version){_t(K,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}const Pe={[Ri]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Qs]:i.MIRRORED_REPEAT},Ye={[kt]:i.NEAREST,[Wh]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Ws]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},se={[vd]:i.NEVER,[eu]:i.ALWAYS,[Sd]:i.LESS,[Qh]:i.LEQUAL,[yd]:i.EQUAL,[jh]:i.GEQUAL,[bd]:i.GREATER,[Td]:i.NOTEQUAL};function ze(P,b){if(b.type===Sn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kt||b.magFilter===Ws||b.magFilter===Gr||b.magFilter===Pn||b.minFilter===Kt||b.minFilter===Ws||b.minFilter===Gr||b.minFilter===Pn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Pe[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Pe[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Pe[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ye[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ye[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==Gr&&b.minFilter!==Pn||b.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Le(P,b){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",N),U(b));const de=b.source;let oe=p.get(de);oe===void 0&&(oe={},p.set(de,oe));const xe=Y(b);if(xe!==P.__cacheKey){oe[xe]===void 0&&(oe[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),oe[xe].usedTimes++;const Te=oe[P.__cacheKey];Te!==void 0&&(oe[P.__cacheKey].usedTimes--,Te.usedTimes===0&&k(b)),P.__cacheKey=xe,P.__webglTexture=oe[xe].texture}return K}function Fe(P,b,K){return Math.floor(Math.floor(P/K)/b)}function tt(P,b,K,de){const xe=P.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,de,b.data);else{xe.sort((O,re)=>O.start-re.start);let Te=0;for(let O=1;O<xe.length;O++){const re=xe[Te],ee=xe[O],Se=re.start+re.count,me=Fe(ee.start,b.width,4),Me=Fe(re.start,b.width,4);ee.start<=Se+1&&me===Me&&Fe(ee.start+ee.count-1,b.width,4)===me?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++Te,xe[Te]=ee)}xe.length=Te+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,re=xe.length;O<re;O++){const ee=xe[O],Se=Math.floor(ee.start/4),me=Math.ceil(ee.count/4),Me=Se%b.width,Be=Math.floor(Se/b.width),nt=me,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Me,Be,nt,pe,K,de,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function st(P,b,K){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);const oe=Le(P,b),xe=b.source;t.bindTexture(de,P.__webglTexture,i.TEXTURE0+K);const Te=n.get(xe);if(xe.version!==Te.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const pe=ct.getPrimaries(ct.workingColorSpace),We=b.colorSpace===bi?null:ct.getPrimaries(b.colorSpace),et=b.colorSpace===bi||pe===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=S(b.image,!1,r.maxTextureSize);ie=Oe(b,ie);const ve=s.convert(b.format,b.colorSpace),O=s.convert(b.type);let re=E(b.internalFormat,ve,O,b.normalized,b.colorSpace,b.isVideoTexture);ze(de,b);let ee;const Se=b.mipmaps,me=b.isVideoTexture!==!0,Me=Te.__version===void 0||oe===!0,Be=xe.dataReady,nt=y(b,ie);if(b.isDepthTexture)re=x(b.format===Ti,b.type),Me&&(me?t.texStorage2D(i.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,O,null));else if(b.isDataTexture)if(Se.length>0){me&&Me&&t.texStorage2D(i.TEXTURE_2D,nt,re,Se[0].width,Se[0].height);for(let pe=0,We=Se.length;pe<We;pe++)ee=Se[pe],me?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ve,O,ee.data):t.texImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ve,O,ee.data);b.generateMipmaps=!1}else me?(Me&&t.texStorage2D(i.TEXTURE_2D,nt,re,ie.width,ie.height),Be&&tt(b,ie,ve,O)):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,O,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,re,Se[0].width,Se[0].height,ie.depth);for(let pe=0,We=Se.length;pe<We;pe++)if(ee=Se[pe],b.format!==Ln)if(ve!==null)if(me){if(Be)if(b.layerUpdates.size>0){const et=Lc(ee.width,ee.height,b.format,b.type);for(const Ee of b.layerUpdates){const Mt=ee.data.subarray(Ee*et/ee.data.BYTES_PER_ELEMENT,(Ee+1)*et/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ee,ee.width,ee.height,1,ve,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,ve,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,re,ee.width,ee.height,ie.depth,0,ee.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,ve,O,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,re,ee.width,ee.height,ie.depth,0,ve,O,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&Me&&t.texStorage2D(i.TEXTURE_2D,nt,re,Se[0].width,Se[0].height);for(let pe=0,We=Se.length;pe<We;pe++)ee=Se[pe],b.format!==Ln?ve!==null?me?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ve,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ee.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,ve,O,ee.data):t.texImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ve,O,ee.data)}else if(b.isDataArrayTexture)if(me){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,re,ie.width,ie.height,ie.depth),Be)if(b.layerUpdates.size>0){const pe=Lc(ie.width,ie.height,b.format,b.type);for(const We of b.layerUpdates){const et=ie.data.subarray(We*pe/ie.data.BYTES_PER_ELEMENT,(We+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,ie.width,ie.height,1,ve,O,et)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,O,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,ve,O,ie.data);else if(b.isData3DTexture)me?(Me&&t.texStorage3D(i.TEXTURE_3D,nt,re,ie.width,ie.height,ie.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,O,ie.data)):t.texImage3D(i.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,ve,O,ie.data);else if(b.isFramebufferTexture){if(Me)if(me)t.texStorage2D(i.TEXTURE_2D,nt,re,ie.width,ie.height);else{let pe=ie.width,We=ie.height;for(let et=0;et<nt;et++)t.texImage2D(i.TEXTURE_2D,et,re,pe,We,0,ve,O,null),pe>>=1,We>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),d.add(b),pe.onpaint=We=>{const et=We.changedElements;for(const Ee of d)et.includes(Ee.image)&&(Ee.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const et=i.RGBA,Ee=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,Ee,Mt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(me&&Me){const pe=Xe(Se[0]);t.texStorage2D(i.TEXTURE_2D,nt,re,pe.width,pe.height)}for(let pe=0,We=Se.length;pe<We;pe++)ee=Se[pe],me?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ve,O,ee):t.texImage2D(i.TEXTURE_2D,pe,re,ve,O,ee);b.generateMipmaps=!1}else if(me){if(Me){const pe=Xe(ie);t.texStorage2D(i.TEXTURE_2D,nt,re,pe.width,pe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,O,ie)}else t.texImage2D(i.TEXTURE_2D,0,re,ve,O,ie);w(b)&&b.mipmapsAutoUpdate===!0&&v(de),Te.__version=xe.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function _t(P,b,K){if(b.image.length!==6)return;const de=Le(P,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);const xe=n.get(oe);if(oe.version!==xe.__version||de===!0){t.activeTexture(i.TEXTURE0+K);const Te=ct.getPrimaries(ct.workingColorSpace),te=b.colorSpace===bi?null:ct.getPrimaries(b.colorSpace),ie=b.colorSpace===bi||Te===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ve=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,re=[];for(let Ee=0;Ee<6;Ee++)!ve&&!O?re[Ee]=S(b.image[Ee],!0,r.maxCubemapSize):re[Ee]=O?b.image[Ee].image:b.image[Ee],re[Ee]=Oe(b,re[Ee]);const ee=re[0],Se=s.convert(b.format,b.colorSpace),me=s.convert(b.type);let Me=E(b.internalFormat,Se,me,b.normalized,b.colorSpace);const Be=b.isVideoTexture!==!0,nt=xe.__version===void 0||de===!0,pe=oe.dataReady;let We=y(b,ee);ze(i.TEXTURE_CUBE_MAP,b);let et;if(b.isDepthTexture){if(Me=x(b.format===Ti,b.type),nt)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ee.width,ee.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,ee.width,ee.height,0,Se,me,null)}else if(ve){Be&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Me,ee.width,ee.height);for(let Ee=0;Ee<6;Ee++){et=re[Ee].mipmaps;for(let Mt=0;Mt<et.length;Mt++){const Xt=et[Mt];b.format!==Ln?Se!==null?Be?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,0,0,Xt.width,Xt.height,Se,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,Me,Xt.width,Xt.height,0,Xt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,0,0,Xt.width,Xt.height,Se,me,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt,Me,Xt.width,Xt.height,0,Se,me,Xt.data)}}}else{if(et=b.mipmaps,Be&&nt){et.length>0&&We++;const Ee=Xe(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(O){Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re[Ee].width,re[Ee].height,Se,me,re[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,re[Ee].width,re[Ee].height,0,Se,me,re[Ee].data);for(let Mt=0;Mt<et.length;Mt++){const di=et[Mt].image[Ee].image;Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,0,0,di.width,di.height,Se,me,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,Me,di.width,di.height,0,Se,me,di.data)}}else{Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Se,me,re[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,Se,me,re[Ee]);for(let Mt=0;Mt<et.length;Mt++){const Xt=et[Mt];Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,0,0,Se,me,Xt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Mt+1,Me,Se,me,Xt.image[Ee])}}}w(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xe.__version=oe.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ge(P,b,K,de,oe,xe){const Te=s.convert(K.format,K.colorSpace),te=s.convert(K.type),ie=E(K.internalFormat,Te,te,K.normalized,K.colorSpace),ve=n.get(b),O=n.get(K);if(O.__renderTarget=b,!ve.__hasExternalTextures){const re=Math.max(1,b.width>>xe),ee=Math.max(1,b.height>>xe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,xe,ie,re,ee,b.depth,0,Te,te,null):t.texImage2D(oe,xe,ie,re,ee,0,Te,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,O.__webglTexture,0,He(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,O.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(P,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const de=b.depthTexture,oe=de&&de.isDepthTexture?de.type:null,xe=x(b.stencilBuffer,oe),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(b),xe,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{const de=b.textures;for(let oe=0;oe<de.length;oe++){const xe=de[oe],Te=s.convert(xe.format,xe.colorSpace),te=s.convert(xe.type),ie=E(xe.internalFormat,Te,te,xe.normalized,xe.colorSpace);fe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(b),ie,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(b),ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(P,b,K){const de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(b.depthTexture);oe.__renderTarget=b;const xe=de?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),de?ce(b.depthTexture,0):he(b.depthTexture,0);const Te=oe.__webglTexture,te=He(b),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ve=b.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Pi)fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Te,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Te,0);else if(b.depthTexture.format===Ti)fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Te,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(P){const b=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const de=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=de}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let de=0;de<6;de++)lt(b.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?lt(b.__webglFramebuffer[0],P,0):lt(b.__webglFramebuffer,P,0);else if(K){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),Ze(b.__webglDepthbuffer[de],P,!1);else{const oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ze(b.__webglDepthbuffer,P,!1);else{const oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(P,b,K){const de=n.get(P);b!==void 0&&ge(de.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ct(P)}function Ut(P){const b=P.texture,K=n.get(P),de=n.get(b);P.addEventListener("dispose",H),U(P);const oe=P.textures,xe=P.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,o.memory.textures++),xe){K.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps.length>0){K.__webglFramebuffer[te]=[];for(let ie=0;ie<b.mipmaps.length;ie++)K.__webglFramebuffer[te][ie]=i.createFramebuffer()}else K.__webglFramebuffer[te]=i.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)K.__webglFramebuffer[te]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Te)for(let te=0,ie=oe.length;te<ie;te++){const ve=n.get(oe[te]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&fe(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){const ie=oe[te];K.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[te]);const ve=s.convert(ie.format,ie.colorSpace),O=s.convert(ie.type),re=E(ie.internalFormat,ve,O,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),ee=He(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,re,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,K.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),ze(i.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ge(K.__webglFramebuffer[te][ie],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else ge(K.__webglFramebuffer[te],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);w(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let te=0,ie=oe.length;te<ie;te++){const ve=oe[te],O=n.get(ve);let re=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,O.__webglTexture),ze(re,ve),ge(K.__webglFramebuffer,P,ve,i.COLOR_ATTACHMENT0+te,re,0),w(ve)&&v(re)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),ze(te,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ge(K.__webglFramebuffer[ie],P,b,i.COLOR_ATTACHMENT0,te,ie);else ge(K.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,te,0);w(b)?v(te):b.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ct(P)}function z(P){const b=P.textures;for(let K=0,de=b.length;K<de;K++){const oe=b[K];if(w(oe)&&oe.mipmapsAutoUpdate===!0){const xe=T(P),Te=n.get(oe).__webglTexture;t.bindTexture(xe,Te),v(xe),t.unbindTexture()}}}const Wt=[];function yt(P){if(P.samples>0){if(fe(P)===!1){const b=P.textures,K=P.width,de=P.height;let oe=i.COLOR_BUFFER_BIT;const xe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),te=b.length>1;if(te)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const O=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,K,de,0,0,K,de,oe,i.NEAREST),h===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Wt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const O=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function He(P){return Math.min(r.maxSamples,P.samples)}function fe(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function Oe(P,b){const K=P.colorSpace,de=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==xn&&K!==bi&&(ct.getTransfer(K)===vt?(de!==Ln||oe!==pn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",K)),b}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=J,this.getTextureUnits=X,this.setTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=le,this.setTexture3D=_e,this.setTextureCube=ce,this.rebindTextures=wt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=fe,this.dispose=V}function $_(i,e){function t(n,r=bi){let s;const o=ct.getTransfer(r);if(n===pn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Ln)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===Xs||n===Ys||n===qs||n===Ks)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===xa||n===Ma||n===js||n===va)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ma||n===ga)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_a)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return s.COMPRESSED_R11_EAC;if(n===Ma)return s.COMPRESSED_SIGNED_R11_EAC;if(n===js)return s.COMPRESSED_RG11_EAC;if(n===va)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sa||n===ya||n===ba||n===Ta||n===Aa||n===Ea||n===wa||n===Ra||n===Pa||n===La||n===Ca||n===Ia||n===Da||n===Na)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Ua||n===Oa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fa)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Ba||n===eo||n===ka)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ha)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`;class j_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wi({vertexShader:J_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ex extends Xi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",h=1,c=null,u=null,d=null,f=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",g=new j_,m={},S=t.getContextAttributes();let w=null,v=null;const T=[],E=[],x=new at;let y=null,U=null;const R=new ln;R.viewport=new Tt;const N=new ln;N.viewport=new Tt;const H=[R,N],C=new ip;let D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let he=T[Y];return he===void 0&&(he=new wo,T[Y]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Y){let he=T[Y];return he===void 0&&(he=new wo,T[Y]=he),he.getGripSpace()},this.getHand=function(Y){let he=T[Y];return he===void 0&&(he=new wo,T[Y]=he),he.getHandSpace()};function G(Y){const he=E.indexOf(Y.inputSource);if(he===-1)return;const le=T[he];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||o),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<T.length;Y++){const he=E[Y];he!==null&&(E[Y]=null,T[Y].disconnect(he))}D=null,V=null,g.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(w),p=null,f=null,d=null,r=null,v=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),U!==null){const Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,_e=null,ce=null;S.depth&&(ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=S.stencil?Ti:Pi,_e=S.stencil?dr:Yn);const Pe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Xn(f.textureWidth,f.textureHeight,{format:Ln,type:pn,depthTexture:new pr(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(Y){for(let he=0;he<Y.removed.length;he++){const le=Y.removed[he],_e=E.indexOf(le);_e>=0&&(E[_e]=null,T[_e].disconnect(le))}for(let he=0;he<Y.added.length;he++){const le=Y.added[he];let _e=E.indexOf(le);if(_e===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=E.length){E.push(le),_e=Pe;break}else if(E[Pe]===null){E[Pe]=le,_e=Pe;break}if(_e===-1)break}const ce=T[_e];ce&&ce.connect(le)}}function W(Y,he){he===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(he.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let he=Y.near,le=Y.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(le=g.depthFar)),C.near=N.near=R.near=he,C.far=N.far=R.far=le,(D!==C.near||V!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,V=C.far),C.layers.mask=Y.layers.mask|6,R.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;const _e=Y.parent,ce=C.cameras;W(C,_e);for(let Pe=0;Pe<ce.length;Pe++)W(ce[Pe],_e);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,C,_e)};function J(Y,he,le){le===null?Y.matrix.copy(he.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(he.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return h},this.setFoveation=function(Y){h=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let X=null;function ae(Y,he){if(u=he.getViewerPose(c||o),_=he,u!==null){const le=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let _e=!1;le.length!==C.cameras.length&&(C.cameras.length=0,_e=!0);for(let se=0;se<le.length;se++){const ze=le[se];let Le=null;if(p!==null)Le=p.getViewport(ze);else{const tt=d.getViewSubImage(f,ze);Le=tt.viewport,se===0&&(e.setRenderTargetTextures(v,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(v))}let Fe=H[se];Fe===void 0&&(Fe=new ln,Fe.layers.enable(se),Fe.viewport=new Tt,H[se]=Fe),Fe.matrix.fromArray(ze.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(ze.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Le.x,Le.y,Le.width,Le.height),se===0&&(C.matrix.copy(Fe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),_e===!0&&C.cameras.push(Fe)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const se=d.getDepthInformation(le[0]);se&&se.isValid&&se.texture&&g.init(se,r.renderState)}if(ce&&ce.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let se=0;se<le.length;se++){const ze=le[se].camera;if(ze){let Le=m[ze];Le||(Le=new mu,m[ze]=Le);const Fe=d.getCameraImage(ze);Le.sourceTexture=Fe}}}}for(let le=0;le<T.length;le++){const _e=E[le],ce=T[le];_e!==null&&ce!==void 0&&ce.update(_e,he,c||o)}X&&X(Y,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),_=null}const be=new Su;be.setAnimationLoop(ae),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}}const tx=new je,Cu=new $e;Cu.set(-1,0,0,0,1,0,0,0,1);function nx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,gu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,S,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),M(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?h(g,m,S,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),w=S.envMap,v=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ix(i,e,t,n){let r={},s={};function o(S,w){const v=w.program;n.uniformBlockBinding(S,v,r[S.id])}function a(S,w){let v=r[S.id];v===void 0&&(_(S),v=h(S),r[S.id]=v,S.addEventListener("dispose",g));const T=w.program;n.updateUBOMapping(S,T);const E=e.render.frame;s[S.id]!==E&&(c(S),s[S.id]=E)}function h(S){const w=i.createBuffer(),v=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){const w=r[S.id],v=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,x=v.length;E<x;E++){const y=v[E];if(Array.isArray(y))for(let U=0,R=y.length;U<R;U++)u(y[U],E,U,T);else u(y,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,w,v,T){if(f(S,w,v,T)===!0){const E=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let U=0;U<x.length;U++){const R=x[U],N=M(R,!0);d(R,S.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function d(S,w,v){typeof S=="number"||typeof S=="boolean"?w[v]=S:S.isMatrix3?(w[v]=S.elements[0],w[v+1]=S.elements[1],w[v+2]=S.elements[2],w[v+3]=0,w[v+4]=S.elements[3],w[v+5]=S.elements[4],w[v+6]=S.elements[5],w[v+7]=0,w[v+8]=S.elements[6],w[v+9]=S.elements[7],w[v+10]=S.elements[8],w[v+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-v),v):S.toArray(w,v)}function f(S,w,v,T){const E=S.value,x=w+"_"+v;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);const y=T[x];let U=!1;for(let R=0;R<E.length;R++)p(E[R],y,R)===!0&&(U=!0);return U}return p(E,T,x)}function p(S,w,v){if(w[v]===void 0)return typeof S=="number"||typeof S=="boolean"?w[v]=S:ArrayBuffer.isView(S)?w[v]=S.slice():w[v]=S.clone(),!0;{const T=w[v];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function _(S){const w=S.uniforms;let v=0;const T=16;for(let x=0,y=w.length;x<y;x++){const U=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=U.length;R<N;R++){const H=U[R],C=Array.isArray(H.value)?H.value:[H.value],D=Array.isArray(w[x])||Array.isArray(H.value);let V=v;for(let k=0,ne=C.length;k<ne;k++){const W=C[k],J=M(W,D),X=v%T,ae=X%J.boundary,be=X+ae;v+=ae,be!==0&&T-be<J.storage&&(v+=T-be),k===0&&(V=v),v+=J.storage}const G=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new G((v-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}const E=v%T;return E>0&&(v+=T-E),S.__size=v,S.__cache={},this}function M(S,w){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(S){const w=S.target;w.removeEventListener("dispose",g),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(const S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:m}}const rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function sx(){return Hn===null&&(Hn=new ll(rx,16,16,Gi,qn),Hn.name="DFG_LUT",Hn.minFilter=Kt,Hn.magFilter=Kt,Hn.wrapS=Wn,Hn.wrapT=Wn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class ox{constructor(e={}){const{canvas:t=wd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const M=p,g=new Set([nl,tl,el]),m=new Set([pn,Yn,Qr,dr,Ja,Qa]),S=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const x=[],y=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,H=null,C=null,D=null,V=null;this._outputColorSpace=Bt;let G=0,k=0,ne=null,W=-1,J=null;const X=new Tt,ae=new Tt;let be=null;const Y=new ue(0);let he=0,le=t.width,_e=t.height,ce=1,Pe=null,Ye=null;const se=new Tt(0,0,le,_e),ze=new Tt(0,0,le,_e);let Le=!1;const Fe=new is,tt=new hl;let st=!1,_t=!1;const ge=new je,Ze=new F,lt=new Tt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Ut(){return ne===null?ce:1}let z=n;function Wt(A,B){return t.getContext(A,B)}let yt,He,fe,gt,Oe,Xe,P,b,K,de,oe,xe,Te,te,ie,ve,O,re,ee,Se,me,Me,Be;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Za}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),z===null){const B="webgl2";if(z=Wt(B,A),z===null)throw Wt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ke("WebGLRenderer: "+A.message),A}function nt(){yt=new cg(z),yt.init(),me=new $_(z,yt),He=new Qm(z,yt,e,me),fe=new K_(z,yt),He.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),C=z.createFramebuffer(),D=z.createFramebuffer(),V=z.createFramebuffer(),gt=new dg(z),Oe=new N_,Xe=new Z_(z,yt,fe,Oe,He,me,gt),P=new lg(R),b=new pp(z),Me=new $m(z,b),K=new hg(z,b,gt,Me),de=new pg(z,K,b,Me,gt),re=new fg(z,He,Xe),ie=new jm(Oe),oe=new D_(R,P,yt,He,Me,ie),xe=new nx(R,Oe),Te=new U_,te=new G_(yt),O=new Zm(R,P,fe,de,_,h),ve=new q_(R,de,He),Be=new ix(z,gt,He,fe),ee=new Jm(z,yt,gt),Se=new ug(z,yt,gt),gt.programs=oe.programs,R.capabilities=He,R.extensions=yt,R.properties=Oe,R.renderLists=Te,R.shadowMap=ve,R.state=fe,R.info=gt}M!==pn&&(U=new gg(M,t.width,t.height,a,r,s));const pe=new ex(R,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A!==void 0&&(ce=A,this.setSize(le,_e,!1))},this.getSize=function(A){return A.set(le,_e)},this.setSize=function(A,B,j=!0){if(pe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,_e=B,t.width=Math.floor(A*ce),t.height=Math.floor(B*ce),j===!0&&(t.style.width=A+"px",t.style.height=B+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(le*ce,_e*ce).floor()},this.setDrawingBufferSize=function(A,B,j){le=A,_e=B,ce=j,t.width=Math.floor(A*j),t.height=Math.floor(B*j),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(M===pn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(se)},this.setViewport=function(A,B,j,q){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,B,j,q),fe.viewport(X.copy(se).multiplyScalar(Ut()).round())},this.getScissor=function(A){return A.copy(ze)},this.setScissor=function(A,B,j,q){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,B,j,q),fe.scissor(ae.copy(ze).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(A){fe.setScissorTest(Le=A)},this.setOpaqueSort=function(A){Pe=A},this.setTransparentSort=function(A){Ye=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,j=!0){let q=0;if(A){let Z=!1;if(ne!==null){const Ae=ne.texture.format;Z=g.has(Ae)}if(Z){const Ae=ne.texture.type,Ce=m.has(Ae),ye=O.getClearColor(),Re=O.getClearAlpha(),Ue=ye.r,Je=ye.g,ut=ye.b;Ce?(S[0]=Ue,S[1]=Je,S[2]=ut,S[3]=Re,z.clearBufferuiv(z.COLOR,0,S)):(w[0]=Ue,w[1]=Je,w[2]=ut,w[3]=Re,z.clearBufferiv(z.COLOR,0,w))}else q|=z.COLOR_BUFFER_BIT}B&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),O.dispose(),Te.dispose(),te.dispose(),Xe.dispose(),Oe.dispose(),P.dispose(),de.dispose(),K.dispose(),Me.dispose(),Be.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",bl),pe.removeEventListener("sessionend",Tl),Ci.stop()};function We(A){A.preventDefault(),no("WebGLRenderer: Context Lost."),N=!0}function et(){no("WebGLRenderer: Context Restored."),N=!1;const A=gt.autoReset,B=ve.enabled,j=ve.autoUpdate,q=ve.needsUpdate,Z=ve.type;nt(),gt.autoReset=A,ve.enabled=B,ve.autoUpdate=j,ve.needsUpdate=q,ve.type=Z}function Ee(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){const B=A.target;B.removeEventListener("dispose",Mt),Xt(B)}function Xt(A){di(A),Oe.remove(A)}function di(A){const B=Oe.get(A).programs;B!==void 0&&(B.forEach(function(j){oe.releaseProgram(j)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,j,q,Z,Ae){B===null&&(B=Ct);const Ce=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ye=zu(A,B,j,q,Z);fe.setMaterial(q,Ce);let Re=j.index,Ue=1;if(q.wireframe===!0){if(Re=K.getWireframeAttribute(j),Re===void 0)return;Ue=2}const Je=j.drawRange,ut=j.attributes.position;let De=Je.start*Ue,dt=(Je.start+Je.count)*Ue;Ae!==null&&(De=Math.max(De,Ae.start*Ue),dt=Math.min(dt,(Ae.start+Ae.count)*Ue)),Re!==null?(De=Math.max(De,0),dt=Math.min(dt,Re.count)):ut!=null&&(De=Math.max(De,0),dt=Math.min(dt,ut.count));const Ot=dt-De;if(Ot<0||Ot===1/0)return;Me.setup(Z,q,ye,j,Re);let Et,At=ee;if(Re!==null&&(Et=b.get(Re),At=Se,At.setIndex(Et)),Z.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*Ut()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(Z.isLine){let Jt=q.linewidth;Jt===void 0&&(Jt=1),fe.setLineWidth(Jt*Ut()),Z.isLineSegments?At.setMode(z.LINES):Z.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else Z.isPoints?At.setMode(z.POINTS):Z.isSprite&&At.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))At.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Jt=Z._multiDrawStarts,Ne=Z._multiDrawCounts,rn=Z._multiDrawCount,xt=Re?b.get(Re).bytesPerElement:1,Ii=Oe.get(q).currentProgram.getUniforms();for(let Qt=0;Qt<rn;Qt++)Ii.setValue(z,"_gl_DrawID",Qt),At.render(Jt[Qt]/xt,Ne[Qt])}else if(Z.isInstancedMesh)At.renderInstances(De,Ot,Z.count);else if(j.isInstancedBufferGeometry){const Jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ne=Math.min(j.instanceCount,Jt);At.renderInstances(De,Ot,Ne)}else At.render(De,Ot)};function yl(A,B,j,q){H!==null&&A.isNodeMaterial&&H.setObject(q,A),st===!0&&ie.setState(A,j,!1),A.transparent===!0&&A.side===Vn&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,wr(A,B,q),A.side=wi,A.needsUpdate=!0,wr(A,B,q),A.side=Vn):wr(A,B,q)}this.compile=function(A,B,j=null){j===null&&(j=A),H!==null&&H.renderStart(A,B,j),E=te.get(j),E.init(B),y.push(E),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),_t=this.localClippingEnabled,st=ie.init(this.clippingPlanes,_t),st===!0&&ie.setGlobalState(this.clippingPlanes,B),H!==null&&ve.render(E.state.shadowsArray,j,B);const q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let Ce=0;Ce<Ae.length;Ce++){const ye=Ae[Ce];yl(ye,j,B,Z),q.add(ye)}else yl(Ae,j,B,Z),q.add(Ae)}),E=y.pop(),H!==null&&H.renderEnd(),q},this.compileAsync=function(A,B,j=null){const q=this.compile(A,B,j);return new Promise(Z=>{function Ae(){if(q.forEach(function(Ce){const Re=Oe.get(Ce).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Ce)}),q.size===0){Z(A);return}setTimeout(Ae,10)}yt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let go=null;function Bu(A){go&&go(A)}function bl(){Ci.stop()}function Tl(){Ci.start()}const Ci=new Su;Ci.setAnimationLoop(Bu),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(A){go=A,pe.setAnimationLoop(A),A===null?Ci.stop():Ci.start()},pe.addEventListener("sessionstart",bl),pe.addEventListener("sessionend",Tl),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(A,B);const j=pe.enabled===!0&&pe.isPresenting===!0,q=U!==null&&(ne===null||j)&&U.begin(R,ne);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,ne),E=te.get(A,y.length),E.init(B),E.state.textureUnits=Xe.getTextureUnits(),y.push(E),ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?tt.setFromArrayCamera(B):Fe.setFromProjectionMatrix(ge,Cn,B.reversedDepth),_t=this.localClippingEnabled,st=ie.init(this.clippingPlanes,_t),T=Te.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&_o(Ce,B,-1/0,R.sortObjects)}_o(A,B,0,R.sortObjects),T.finish(),H!==null&&H.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Pe,Ye),wt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,wt&&O.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),st===!0&&ie.beginShadows();const Z=E.state.shadowsArray;if(ve.render(Z,A,B),st===!0&&ie.endShadows(),(q&&U.hasRenderPass())===!1){const Ce=T.opaque,ye=T.transmissive;if(E.setupLights(),B.isArrayCamera){const Re=B.cameras;if(ye.length>0)for(let Ue=0,Je=Re.length;Ue<Je;Ue++){const ut=Re[Ue];El(Ce,ye,A,ut)}wt&&O.render(A);for(let Ue=0,Je=Re.length;Ue<Je;Ue++){const ut=Re[Ue];Al(T,A,ut,ut.viewport)}}else ye.length>0&&El(Ce,ye,A,B),wt&&O.render(A),Al(T,A,B)}ne!==null&&k===0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne)),q&&U.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),Me.resetDefaultState(),W=-1,J=null,y.pop(),y.length>0?(E=y[y.length-1],Xe.setTextureUnits(E.state.textureUnits),st===!0&&ie.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,H!==null&&H.renderEnd()};function _o(A,B,j,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ce=B.isArrayCamera?tt:Fe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){q&&lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);const ye=de.update(A),Re=A.material;Re.visible&&T.push(A,ye,Re,j,lt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ce=B.isArrayCamera?tt:Fe;if(!A.frustumCulled||A.intersectsFrustum(Ce)){const ye=de.update(A),Re=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),lt.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),lt.copy(ye.boundingSphere.center)),lt.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Re)){const Ue=ye.groups;for(let Je=0,ut=Ue.length;Je<ut;Je++){const De=Ue[Je],dt=Re[De.materialIndex];dt&&dt.visible&&T.push(A,ye,dt,j,lt.z,De,B)}}else Re.visible&&T.push(A,ye,Re,j,lt.z,null,B)}}}const Ae=A.children;for(let Ce=0,ye=Ae.length;Ce<ye;Ce++)_o(Ae[Ce],B,j,q)}function Al(A,B,j,q){const{opaque:Z,transmissive:Ae,transparent:Ce}=A;E.setupLightsView(j),st===!0&&ie.setGlobalState(R.clippingPlanes,j),q&&fe.viewport(X.copy(q)),Z.length>0&&ls(Z,B,j),Ae.length>0&&ls(Ae,B,j),Ce.length>0&&ls(Ce,B,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function El(A,B,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){const De=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Xn(1,1,{generateMipmaps:!0,type:De?qn:pn,minFilter:Pn,samples:Math.max(4,He.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Ae=E.state.transmissionRenderTarget[q.id],Ce=q.viewport||X;Ae.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const ye=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(Y),he=R.getClearAlpha(),he<1&&R.setClearColor(16777215,.5),R.clear(),wt&&O.render(j);const Je=R.toneMapping;R.toneMapping=ai;const ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),st===!0&&ie.setGlobalState(R.clippingPlanes,q),ls(A,j,q),Xe.updateMultisampleRenderTarget(Ae),Xe.updateRenderTargetMipmap(Ae),yt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let dt=0,Ot=B.length;dt<Ot;dt++){const Et=B[dt],{object:At,geometry:Jt,material:Ne,group:rn}=Et;if(Ne.side===Vn&&At.layers.test(q.layers)){const xt=Ne.side;Ne.side=an,Ne.needsUpdate=!0,wl(At,j,q,Jt,Ne,rn),Ne.side=xt,Ne.needsUpdate=!0,De=!0}}De===!0&&(Xe.updateMultisampleRenderTarget(Ae),Xe.updateRenderTargetMipmap(Ae))}R.setRenderTarget(ye,Re,Ue),R.setClearColor(Y,he),ut!==void 0&&(q.viewport=ut),R.toneMapping=Je}function ls(A,B,j){const q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Ae=A.length;Z<Ae;Z++){const Ce=A[Z],{object:ye,geometry:Re,group:Ue}=Ce;let Je=Ce.material;Je.allowOverride===!0&&q!==null&&(Je=q),ye.layers.test(j.layers)&&wl(ye,B,j,Re,Je,Ue)}}function wl(A,B,j,q,Z,Ae){H!==null&&Z.isNodeMaterial&&H.setObject(A,Z),A.onBeforeRender(R,B,j,q,Z,Ae),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,B,j,q,A,Ae),Z.transparent===!0&&Z.side===Vn&&Z.forceSinglePass===!1?(Z.side=an,Z.needsUpdate=!0,R.renderBufferDirect(j,B,q,Z,A,Ae),Z.side=wi,Z.needsUpdate=!0,R.renderBufferDirect(j,B,q,Z,A,Ae),Z.side=Vn):R.renderBufferDirect(j,B,q,Z,A,Ae),A.onAfterRender(R,B,j,q,Z,Ae)}function Rl(A){let B=0;for(const j of A)j.texture!==null&&B++;return B}function wr(A,B,j){B.isScene!==!0&&(B=Ct);const q=Oe.get(A),Z=E.state.lights,Ae=E.state.shadowsArray,Ce=Z.state.version,ye=oe.getParameters(A,Z.state,Ae,B,j,E.state.lightProbeGridArray),Re=oe.getProgramCacheKey(ye);let Ue=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=P.get(A.envMap||q.environment,Je),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Mt),Ue=new Map,q.programs=Ue,q.programVariants=new Map);let ut=Ue.get(Re);if(ut!==void 0){if(q.currentProgram===ut&&q.lightsStateVersion===Ce)return Ll(A,ye),ut}else ye.uniforms=oe.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,j,ye),A.onBeforeCompile(ye,R),ut=oe.acquireProgram(ye,Re),Ue.set(Re,ut),q.uniforms=ye.uniforms;const De=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ie.uniform),Ll(A,ye),q.needsLights=Vu(A),q.lightsStateVersion=Ce,q.needsLights&&(De.ambientLightColor.value=Z.state.ambient,De.lightProbe.value=Z.state.probe,De.sunLights.value=Z.state.sun,De.sunLightShadows.value=Z.state.sunShadow,De.directionalLights.value=Z.state.directional,De.directionalLightShadows.value=Z.state.directionalShadow,De.spotLights.value=Z.state.spot,De.spotLightShadows.value=Z.state.spotShadow,De.rectAreaLights.value=Z.state.rectArea,De.ltc_1.value=Z.state.rectAreaLTC1,De.ltc_2.value=Z.state.rectAreaLTC2,De.pointLights.value=Z.state.point,De.pointLightShadows.value=Z.state.pointShadow,De.hemisphereLights.value=Z.state.hemi,De.sunShadowMatrix.value=Z.state.sunShadowMatrix,De.sunShadowCascade.value=Z.state.sunShadowCascade,De.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,De.spotLightMatrix.value=Z.state.spotLightMatrix,De.spotLightMap.value=Z.state.spotLightMap,De.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Rl(E.state.lightProbeGridArray),q.currentProgram=ut,q.uniformsList=null,ut}function ku(A,B,j,q,Z){const Ae=Oe.get(A),Ce=Ae.currentProgram.id+","+q+","+Z;let ye=Ae.programVariants.get(Ce);return ye===void 0?(ye=wr(A,B,j),Ae.programVariants.set(Ce,ye)):(Ae.currentProgram=ye,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=Z),ye}function Pl(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=$s.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ll(A,B){const j=Oe.get(A);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function zu(A,B,j,q,Z){B.isScene!==!0&&(B=Ct),Xe.resetTextureUnits();const Ae=B.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,ye=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ct.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ue=P.get(q.envMap||Ce,Re),Je=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ut=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color;let Et=ai;q.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Et=R.toneMapping);const At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=At!==void 0?At.length:0,Ne=Oe.get(q),rn=E.state.lights;if(st===!0&&(_t===!0||A!==J)){const It=A===J&&q.id===W;ie.setState(q,A,It)}let xt=!1,Ii=!1;q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==rn.state.version||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==Ue||q.fog===!0&&Ne.fog!==Ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ie.numPlanes||Ne.numIntersection!==ie.numIntersection)||Ne.vertexAlphas!==Je||Ne.vertexTangents!==ut||Ne.morphTargets!==De||Ne.morphNormals!==dt||Ne.morphColors!==Ot||Ne.morphTargetsCount!==Jt||Ne.numLightProbeGrids!==Rl(E.state.lightProbeGridArray)?xt=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==Et)&&(Ii=!0):(xt=!0,Ne.__version=q.version);let Qt=Ne.currentProgram;(xt===!0||Ii===!0)&&(Qt=Ii===!0?ku(q,B,Z,ye,Et):wr(q,B,Z),H&&q.isNodeMaterial&&H.onUpdateProgram(q,Qt,Ne));let cs=!1,fi=!1,Di=!1;const pt=Qt.getUniforms(),Zt=Ne.uniforms;if(fe.useProgram(Qt.program)&&(cs=!0,fi=!0,Di=!0),q.id!==W&&(W=q.id,fi=!0),cs||J!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(z,"projectionMatrix",A.projectionMatrix),pt.setValue(z,"viewMatrix",A.matrixWorldInverse);const Yt=pt.map.cameraPosition;Yt!==void 0&&Yt.setValue(z,Ze.setFromMatrixPosition(A.matrixWorld)),He.logarithmicDepthBuffer&&pt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,fi=!0,Di=!0)}if(Ne.needsLights&&(rn.state.sunShadowMap.length>0&&pt.setValue(z,"sunShadowMap",rn.state.sunShadowMap,Xe),rn.state.directionalShadowMap.length>0&&pt.setValue(z,"directionalShadowMap",rn.state.directionalShadowMap,Xe),rn.state.spotShadowMap.length>0&&pt.setValue(z,"spotShadowMap",rn.state.spotShadowMap,Xe),rn.state.pointShadowMap.length>0&&pt.setValue(z,"pointShadowMap",rn.state.pointShadowMap,Xe)),Z.isSkinnedMesh){pt.setOptional(z,Z,"bindMatrix"),pt.setOptional(z,Z,"bindMatrixInverse");const It=Z.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),pt.setValue(z,"boneTexture",It.boneTexture,Xe))}Z.isBatchedMesh&&(pt.setOptional(z,Z,"batchingTexture"),pt.setValue(z,"batchingTexture",Z._matricesTexture,Xe),pt.setOptional(z,Z,"batchingIdTexture"),pt.setValue(z,"batchingIdTexture",Z._indirectTexture,Xe),pt.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&pt.setValue(z,"batchingColorTexture",Z._colorsTexture,Xe));const Tn=j.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&re.update(Z,j,Qt),(fi||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,pt.setValue(z,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Zt.envMapIntensity.value=B.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=sx()),fi){if(pt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Gu(Zt,Di),Ae&&q.fog===!0&&xe.refreshFogUniforms(Zt,Ae),xe.refreshMaterialUniforms(Zt,q,ce,_e,E.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const It=v;let Yt=0;for(const Jn of E.state.lightProbeGridArray)Jn.texture!==null&&(It.textures[Yt]=Jn.texture,It.min[Yt]=Jn.boundingBox.min,It.max[Yt]=Jn.boundingBox.max,It.resolution[Yt]=Jn.resolution,Yt++);for(const Jn in It)It[Jn].length=Yt;Zt.probesSH.value=It.textures,Zt.probesMin.value=It.min,Zt.probesMax.value=It.max,Zt.probesResolution.value=It.resolution}$s.upload(z,Pl(Ne),Zt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($s.upload(z,Pl(Ne),Zt,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(z,"center",Z.center),pt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),pt.setValue(z,"normalMatrix",Z.normalMatrix),pt.setValue(z,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const It=q.uniformsGroups;for(let Yt=0,Jn=It.length;Yt<Jn;Yt++){const Il=It[Yt];Be.update(Il,Qt),Be.bind(Il,Qt)}}return Qt}function Gu(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Vu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(A,B,j){const q=Oe.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=B,Oe.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const j=Oe.get(A);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,j=0){ne=A,G=B,k=j;let q=null,Z=!1,Ae=!1;if(A){const ye=Oe.get(A);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(z.FRAMEBUFFER,ye.__webglFramebuffer),X.copy(A.viewport),ae.copy(A.scissor),be=A.scissorTest,fe.viewport(X),fe.scissor(ae),fe.setScissorTest(be),W=-1;return}else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(ye.__hasExternalTextures)Xe.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Je=A.depthTexture;if(ye.__boundDepthTexture!==Je){if(Je!==null&&Oe.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ae=!0);const Ue=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?q=Ue[B][j]:q=Ue[B],Z=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?q=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?q=Ue[j]:q=Ue,X.copy(A.viewport),ae.copy(A.scissor),be=A.scissorTest}else X.copy(se).multiplyScalar(ce).floor(),ae.copy(ze).multiplyScalar(ce).floor(),be=Le;if(j!==0&&(q=C),fe.bindFramebuffer(z.FRAMEBUFFER,q)&&fe.drawBuffers(A,q),fe.viewport(X),fe.scissor(ae),fe.setScissorTest(be),Z){const ye=Oe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,j)}else if(Ae){const ye=B;for(let Re=0;Re<A.textures.length;Re++){const Ue=Oe.get(A.textures[Re]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Re,Ue.__webglTexture,j,ye)}}else if(A!==null&&j!==0){const ye=Oe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,j)}W=-1};function Cl(A){const B=Oe.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=He.textureFormatReadable(A.format),B.__typeReadable=He.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,j,q,Z,Ae,Ce,ye=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re){fe.bindFramebuffer(z.FRAMEBUFFER,Re);try{const Ue=A.textures[ye],Je=Ue.format,ut=Ue.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ye);const De=Cl(Ue);if(De.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&j>=0&&j<=A.height-Z&&z.readPixels(B,j,q,Z,me.convert(Je),me.convert(ut),Ae)}finally{const Ue=ne!==null?Oe.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,B,j,q,Z,Ae,Ce,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re)if(B>=0&&B<=A.width-q&&j>=0&&j<=A.height-Z){fe.bindFramebuffer(z.FRAMEBUFFER,Re);const Ue=A.textures[ye],Je=Ue.format,ut=Ue.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ye);const De=Cl(Ue);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,dt),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(B,j,q,Z,me.convert(Je),me.convert(ut),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Ot=ne!==null?Oe.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Ot);const Et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rd(z,Et,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,dt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(dt),z.deleteSync(Et),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,j=0){const q=Math.pow(2,-j),Z=Math.floor(A.image.width*q),Ae=Math.floor(A.image.height*q),Ce=B!==null?B.x:0,ye=B!==null?B.y:0;Xe.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ce,ye,Z,Ae),fe.unbindTexture()},this.copyTextureToTexture=function(A,B,j=null,q=null,Z=0,Ae=0){let Ce,ye,Re,Ue,Je,ut,De,dt,Ot;const Et=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(j!==null)Ce=j.max.x-j.min.x,ye=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,Ue=j.min.x,Je=j.min.y,ut=j.isBox3?j.min.z:0;else{const pt=Math.pow(2,-Z);Ce=Math.floor(Et.width*pt),ye=Math.floor(Et.height*pt),A.isDataArrayTexture?Re=Et.depth:A.isData3DTexture?Re=Math.floor(Et.depth*pt):Re=1,Ue=0,Je=0,ut=0}q!==null?(De=q.x,dt=q.y,Ot=q.z):(De=0,dt=0,Ot=0);const At=me.convert(B.format),Jt=me.convert(B.type);let Ne;B.isData3DTexture?(Xe.setTexture3D(B,0),Ne=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xe.setTexture2DArray(B,0),Ne=z.TEXTURE_2D_ARRAY):(Xe.setTexture2D(B,0),Ne=z.TEXTURE_2D),fe.activeTexture(z.TEXTURE0),fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const rn=fe.getParameter(z.UNPACK_ROW_LENGTH),xt=fe.getParameter(z.UNPACK_IMAGE_HEIGHT),Ii=fe.getParameter(z.UNPACK_SKIP_PIXELS),Qt=fe.getParameter(z.UNPACK_SKIP_ROWS),cs=fe.getParameter(z.UNPACK_SKIP_IMAGES);fe.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ue),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,ut);const fi=A.isDataArrayTexture||A.isData3DTexture,Di=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const pt=Oe.get(A),Zt=Oe.get(B),Tn=Oe.get(pt.__renderTarget),It=Oe.get(Zt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Tn.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Yt=0;Yt<Re;Yt++)fi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,Z,ut+Yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,Ae,Ot+Yt)),z.blitFramebuffer(Ue,Je,Ue+Ce,Je+ye,De,dt,De+Ce,dt+ye,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Oe.has(A)){const pt=Oe.get(A),Zt=Oe.get(B);fe.bindFramebuffer(z.READ_FRAMEBUFFER,D),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let Tn=0;Tn<Re;Tn++)fi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pt.__webglTexture,Z,ut+Tn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,Z),Di?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.__webglTexture,Ae,Ot+Tn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Zt.__webglTexture,Ae),Z!==0?z.blitFramebuffer(Ue,Je,Ue+Ce,Je+ye,De,dt,De+Ce,dt+ye,z.COLOR_BUFFER_BIT,z.NEAREST):Di?z.copyTexSubImage3D(Ne,Ae,De,dt,Ot+Tn,Ue,Je,Ce,ye):z.copyTexSubImage2D(Ne,Ae,De,dt,Ue,Je,Ce,ye);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Di?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ne,Ae,De,dt,Ot,Ce,ye,Re,At,Jt,Et.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,Ae,De,dt,Ot,Ce,ye,Re,At,Et.data):z.texSubImage3D(Ne,Ae,De,dt,Ot,Ce,ye,Re,At,Jt,Et):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,De,dt,Ce,ye,At,Jt,Et.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,De,dt,Et.width,Et.height,At,Et.data):z.texSubImage2D(z.TEXTURE_2D,Ae,De,dt,Ce,ye,At,Jt,Et);fe.pixelStorei(z.UNPACK_ROW_LENGTH,rn),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ii),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,cs),Ae===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){G=0,k=0,ne=null,fe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}function L(i,e,t){return i+(e-i)*t}function ax(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function lx(i){const e=(i%1+1)%1;if(e<.45){const t=e/.45;return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}if(e<.55)return 1;if(e<.95){const t=(e-.55)/.4;return 1-(t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2)}return 0}function cx(i){const e=(i%1+1)%1;return e<.45?0:e<.55?1:e<.95?2:3}const hx={front:{position:{x:.24,y:1.24,z:3.15},target:{x:0,y:.96,z:0}},"three-quarter":{position:{x:1.98,y:1.32,z:2.76},target:{x:0,y:.86,z:0}},side:{position:{x:.22,y:1.15,z:2.95},target:{x:0,y:.88,z:0}},"floor-low":{position:{x:.15,y:.86,z:2.52},target:{x:0,y:.34,z:0}},"floor-three-quarter":{position:{x:1.42,y:1.08,z:2.25},target:{x:0,y:.38,z:0}}},I={torsoLength:.46,neckHeadOffset:.21,shoulderHalfWidth:.19,hipHalfWidth:.11,upperArm:.28,forearm:.26,thigh:.42,shin:.4,footLength:.16,footSoleY:.045,handFloorY:.045,rollerRadius:.075};function l(i,e,t){return{x:i,y:e,z:t}}function qe(i,e){return{x:i.x+e.x,y:i.y+e.y,z:i.z+e.z}}function bt(i,e){return{x:i.x-e.x,y:i.y-e.y,z:i.z-e.z}}function Qe(i,e){return{x:i.x*e,y:i.y*e,z:i.z*e}}function mn(i,e){return i.x*e.x+i.y*e.y+i.z*e.z}function ci(i,e){return{x:i.y*e.z-i.z*e.y,y:i.z*e.x-i.x*e.z,z:i.x*e.y-i.y*e.x}}function hi(i){return Math.hypot(i.x,i.y,i.z)}function ux(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function Ie(i,e={x:0,y:1,z:0}){const t=hi(i);return t<1e-6?e:{x:i.x/t,y:i.y/t,z:i.z/t}}function rt(i,e,t){return{x:L(i.x,e.x,t),y:L(i.y,e.y,t),z:L(i.z,e.z,t)}}function Qc(i,e,t){return Math.max(e,Math.min(t,i))}function _l(i,e,t,n,r){const s=bt(e,i),o=hi(s),a=Math.abs(t-n)+.01,h=t+n-.008,c=Qc(o,a,h),u=Ie(s,l(0,-1,0)),d=mn(r,u);let f=bt(r,Qe(u,d));if(hi(f)<1e-4){const w=Math.abs(u.y)<.9?l(0,1,0):l(0,0,1);f=ci(u,w)}const p=Ie(f,l(0,0,1)),_=Qc((t*t+c*c-n*n)/(2*t*c),-1,1),M=t*_,g=Math.sqrt(Math.max(0,t*t-M*M)),m=qe(qe(i,Qe(u,M)),Qe(p,g)),S=qe(i,Qe(u,c));return{mid:m,end:S}}function Q(i,e,t,n=l(1,0,0)){const{mid:r,end:s}=_l(i,e,I.upperArm,I.forearm,t);return{shoulder:i,elbow:r,hand:s,dumbbellAxis:Ie(n,l(1,0,0))}}function $(i,e,t,n){const{mid:r,end:s}=_l(i,e,I.thigh,I.shin,t),o=Ie(n,l(0,0,1)),a=qe(s,Qe(o,I.footLength));return{hip:i,knee:r,ankle:s,toe:{x:a.x,y:Math.max(.02,a.y),z:a.z}}}function gn(i){const e=i.pelvisY??.85,t=i.pelvisZ??0,n=i.torsoForwardZ??0,r=i.stanceHalfW??.16,s=l(0,e,t),o=l(0,e+Math.sqrt(Math.max(.04,I.torsoLength**2-n**2)),t+n),a=l(0,o.y+I.neckHeadOffset,o.z+n*.2),h=l(I.shoulderHalfWidth,o.y-.02,o.z),c=l(-.19,o.y-.02,o.z),u=l(I.hipHalfWidth,s.y-.02,s.z),d=l(-.11,s.y-.02,s.z),f=l(r,I.footSoleY,.02),p=l(-r,I.footSoleY,.02);return{pelvis:s,chest:o,head:a,headForward:l(0,0,1),leftArm:Q(h,i.leftHand,i.leftPole,i.leftDumbbellAxis),rightArm:Q(c,i.rightHand,i.rightPole,i.rightDumbbellAxis),leftLeg:$(u,f,l(.25,0,1),l(.18,0,.98)),rightLeg:$(d,p,l(-.25,0,1),l(-.18,0,.98)),cameraPreset:i.cameraPreset,prop:i.prop}}function tn(i,e,t,n){return{pelvis:i,chest:e,head:t,headForward:Ie(n,l(1,0,0)),lShoulder:l(e.x,e.y-.01,e.z-I.shoulderHalfWidth),rShoulder:l(e.x,e.y-.01,e.z+I.shoulderHalfWidth),lHip:l(i.x,i.y-.01,i.z-I.hipHalfWidth),rHip:l(i.x,i.y-.01,i.z+I.hipHalfWidth)}}function Ve(i){const{pelvis:e,chest:t,head:n}=i,r=Ie(bt(t,e),l(0,1,0)),s=Ie(i.pelvisForward,l(0,0,1)),o=Ie(i.chestForward??s,s),a=Ie(i.headForward??o,o),h=Ie(ci(r,s),l(0,0,-1)),c=Ie(ci(r,o),h),u=I.shoulderHalfWidth,d=I.hipHalfWidth;return{pelvis:e,chest:t,head:n,headForward:a,lShoulder:qe(t,Qe(c,u)),rShoulder:qe(t,Qe(c,-u)),lHip:qe(e,Qe(h,d)),rHip:qe(e,Qe(h,-d))}}const dx={"overhead-press":["leftHand","rightHand"],"bent-row":["leftHand","rightHand"],"bicep-curl":["leftHand","rightHand"],"lateral-raise":["leftHand","rightHand"],"front-raise":["leftHand","rightHand"],"tricep-extension":["midHand"],squat:["pelvis"],rdl:["leftHand","rightHand"],"reverse-lunge":["pelvis","leftAnkle"],"floor-press":["leftHand","rightHand"],"glute-bridge":["pelvis"],crunch:["chest"],"leg-raise":["leftAnkle","rightAnkle"],"russian-twist":["midHand"],"dead-bug":["rightHand","leftAnkle"],"plank-tap":["leftHand","rightHand"],"push-up":["chest"],"bird-dog":["rightHand","leftAnkle"],superman:["rightHand","rightAnkle"],"band-pull-apart":["leftHand","rightHand"],"band-row":["leftHand","rightHand"],"band-bicep-curl":["leftHand","rightHand"],"band-kickback":["rightAnkle"],"wall-sit":[],"wall-pushup":["chest"],"wall-angels":["leftHand","rightHand"],"roller-thoracic":["head"],"roller-quad":["pelvis"],"roller-glute":["pelvis"],"roller-core-march":["leftKnee","rightKnee"],"pilates-hundred":["leftHand","rightHand"],"single-leg-stretch":["leftAnkle","rightAnkle"],"swan-prep":["chest"],"side-leg-lift":["leftAnkle"],"spine-twist":["leftHand","rightHand"],"clam-shell":["leftKnee"],swimming:["rightHand","leftAnkle"],"cat-cow":["chest"],"worlds-greatest-stretch":["rightHand"],"childs-pose":["chest"],"arm-circles":["leftHand","rightHand"],"torso-twist":["leftHand","rightHand"],"overhead-reach":["leftHand","rightHand"],"cross-body-stretch":["rightHand"],"chest-opener":["leftHand","rightHand"],"hip-circles":["pelvis"],"knee-hug-march":["rightKnee"],"quad-stretch":["rightAnkle"],"hamstring-fold":["leftHand","rightHand"],"cobra-stretch":["chest"],"tricep-stretch":["leftHand","rightHand"],"lunge-and-reach":["leftHand","rightHand"],"table-twist":["rightHand","pelvis"],"glute-stretch":["leftKnee","rightAnkle"],"leg-swings":["rightAnkle"],"jumping-jacks":["leftHand","rightHand"],"forearm-plank":[],"knee-pushup":["chest"],"diamond-pushup":["chest"],"wide-pushup":["chest"],"pike-pushup":["head"],"archer-pushup":["chest"],"spiderman-pushup":["chest","rightKnee"],"sphinx-pushup":["chest"],inchworm:["leftHand","pelvis"],"commando-plank":["chest"],burpee:["leftHand","pelvis"],sprawl:["pelvis","leftHand"],"high-knees":["rightKnee","leftHand"],"squat-jump":["pelvis","leftHand"],"forward-lunge":["pelvis","rightKnee"],"split-lunge":["pelvis","leftHand"],"side-lunge":["pelvis","rightKnee"],"cossack-squat":["pelvis","rightKnee"],"pistol-squat":["pelvis","rightAnkle"],"calf-raise":["head","pelvis"],standup:["chest","pelvis"],"single-leg-bridge":["pelvis","rightAnkle"],"mountain-climber":["rightKnee","rightAnkle"],situp:["chest","head"],"bicycle-crunch":["leftAnkle","rightAnkle"],jackknife:["leftHand","leftAnkle"],"flutter-kicks":["leftAnkle","rightAnkle"],"side-plank":[],"side-plank-twist":["leftHand"],"hollow-hold":[],"bear-crawl":["leftHand","rightHand"],"crab-reach":["rightHand","pelvis"]};function fx(i,e){switch(e){case"leftHand":return i.leftArm.hand;case"rightHand":return i.rightArm.hand;case"midHand":return Qe(qe(i.leftArm.hand,i.rightArm.hand),.5);case"leftKnee":return i.leftLeg.knee;case"rightKnee":return i.rightLeg.knee;case"leftAnkle":return i.leftLeg.ankle;case"rightAnkle":return i.rightLeg.ankle;case"pelvis":return i.pelvis;case"chest":return i.chest;case"head":return i.head}}function px(i,e,t=18){const n=i[e]??i["overhead-press"],r=dx[e]??[];if(r.length===0||t<2)return[];const s=r.map(()=>[]);for(let o=0;o<t;o+=1){const a=o/(t-1),h=n.computePose(a,a*.5);for(let c=0;c<r.length;c+=1)s[c].push(fx(h,r[c]))}return s.filter(o=>{let a=0;for(let h=1;h<o.length;h+=1)a+=ux(o[h-1],o[h]);return a>=.05})}const mx={"forearm-plank":{id:"forearm-plank",cameraPreset:"floor-low",computePose:i=>{const e=L(0,.008,i),t=.095,n=l(-.06,.281+e,0),r=l(n.x+Math.cos(t)*I.torsoLength,n.y+Math.sin(t)*I.torsoLength,0),s=l(r.x+Math.cos(t-.04)*I.neckHeadOffset,r.y+Math.sin(t-.04)*I.neckHeadOffset,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(Math.sin(t),-Math.cos(t),0),headForward:l(Math.sin(t-.04),-Math.cos(t-.04),0)}),a=o.lShoulder.x+I.forearm,h=n.x-.81;return{...o,leftArm:Q(o.lShoulder,l(a,I.handFloorY,-.19),l(-.7,-.7,0)),rightArm:Q(o.rShoulder,l(a,I.handFloorY,I.shoulderHalfWidth),l(-.7,-.7,0)),leftLeg:$(o.lHip,l(h,.075,-.11),l(0,-1,0),l(-.25,-.97,0)),rightLeg:$(o.rHip,l(h,.075,.11),l(0,-1,0),l(-.25,-.97,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"single-leg-bridge":{id:"single-leg-bridge",cameraPreset:"floor-low",computePose:i=>{const e=l(-.4,.1,0),t=l(L(.06,.04,i),L(.09,.33,i),0),n=l(L(-.6,-.57,i),L(.108,.26,i),0),r=tn(t,e,n,l(.2,.98,0)),s=rt(l(.54,I.footSoleY,.15),l(.56,.78,.15),i),o=Ie(rt(l(1,0,0),l(.7,.71,0),i));return{...r,leftArm:Q(r.lShoulder,l(.06,.06,-.26),l(0,-.3,-1)),rightArm:Q(r.rShoulder,l(.06,.06,.26),l(0,-.3,1)),leftLeg:$(r.lHip,l(.54,I.footSoleY,-.15),l(0,1,0),l(1,0,0)),rightLeg:$(r.rHip,s,l(-.2,.98,0),o),cameraPreset:"floor-low",prop:{kind:"none"}}}},"mountain-climber":{id:"mountain-climber",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(-.32,.53,0),t=l(.13,.48,0),n=l(-.52,.58,0),r=Ve({pelvis:t,chest:e,head:n,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)}),s=l(L(.86,.32,i),L(.08,.3,i)+.06*Math.sin(Math.PI*i),-.15),o=l(-.96,-.25,0),a=Ie(rt(l(-.2,-.98,0),l(-.4,-.92,0),i));return{...r,leftArm:Q(r.lShoulder,l(-.32,I.handFloorY,.23),l(.65,.35,.7)),rightArm:Q(r.rShoulder,l(-.32,I.handFloorY,-.23),l(.65,.35,-.7)),leftLeg:$(r.lHip,l(.86,.08,.14),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(r.rHip,s,o,a),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},situp:{id:"situp",cameraPreset:"floor-low",computePose:i=>{const e=L(Math.PI-.14,Math.PI/2+.25,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=l(.05,.1,0),a=l(o.x+.45*t,o.y+.45*n,0),h=l(a.x+.2*t,a.y+.2*n,0),c=Ve({pelvis:o,chest:a,head:h,pelvisForward:l(r,s,0),headForward:l(r,s,0)}),u=a.x+L(.22,.48,i),d=a.y+L(.26,.02,i);return{...c,leftArm:Q(c.lShoulder,l(u,d,-.22),l(-.25,-.1,-.96)),rightArm:Q(c.rShoulder,l(u,d,.22),l(-.25,-.1,.96)),leftLeg:$(c.lHip,l(.54,I.footSoleY,-.16),l(0,1,0),l(1,0,0)),rightLeg:$(c.rHip,l(.54,I.footSoleY,.16),l(0,1,0),l(1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"bicycle-crunch":{id:"bicycle-crunch",cameraPreset:"floor-low",computePose:i=>{const e=l(.05,.09,0),t=l(-.37,.24,0),n=l(-.54,.35,0),r=L(-.36,.36,i),s=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(.32,.94,0),chestForward:Ie(l(.32,.94,r)),headForward:Ie(l(.32,.94,r*.85))}),o=l(-.48,.37,-.22+r*.12),a=l(-.48,.37,.22+r*.12),h=rt(l(.84,.24,-.14),l(.36,.44,-.14),i),c=rt(l(.36,.44,.14),l(.84,.24,.14),i);return{...s,leftArm:Q(s.lShoulder,o,l(.15,.25,-.95)),rightArm:Q(s.rShoulder,a,l(.15,.25,.95)),leftLeg:$(s.lHip,h,l(-.2,.98,0),l(.5,.86,0)),rightLeg:$(s.rHip,c,l(-.2,.98,0),l(.5,.86,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},jackknife:{id:"jackknife",cameraPreset:"floor-low",computePose:i=>{const e=L(Math.PI-.14,Math.PI/2+.42,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=l(.05,.09,0),a=l(o.x+.45*t,o.y+.45*n,0),h=l(a.x+.2*t,a.y+.2*n,0),c=Ve({pelvis:o,chest:a,head:h,pelvisForward:l(r,s,0),headForward:l(r,s,0)}),u=L(Math.PI-.28,.42,i),d=a.x+Math.cos(u)*.48,f=a.y+Math.sin(u)*.48,p=L(.84,.5,i),_=L(.18,.74,i),M=Ie(rt(l(.25,.97,0),l(.7,.71,0),i));return{...c,leftArm:Q(c.lShoulder,l(d,f,-.2),l(-.2,.1,-.97)),rightArm:Q(c.rShoulder,l(d,f,.2),l(-.2,.1,.97)),leftLeg:$(c.lHip,l(p,_,-.13),l(-.2,.98,0),M),rightLeg:$(c.rHip,l(p,_,.13),l(-.2,.98,0),M),cameraPreset:"floor-low",prop:{kind:"none"}}}},"flutter-kicks":{id:"flutter-kicks",cameraPreset:"floor-low",computePose:i=>{const e=l(.05,.09,0),t=l(-.4,.1,0),n=l(-.58,.16,0),r=tn(e,t,n,l(.15,.99,0)),s=l(.84,L(.16,.44,i),-.14),o=l(.84,L(.44,.16,i),.14);return{...r,leftArm:Q(r.lShoulder,l(.08,.06,-.25),l(0,-.3,-1)),rightArm:Q(r.rShoulder,l(.08,.06,.25),l(0,-.3,1)),leftLeg:$(r.lHip,s,l(-.1,.99,0),l(.35,.94,0)),rightLeg:$(r.rHip,o,l(-.1,.99,0),l(.35,.94,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"side-plank":{id:"side-plank",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,.015,i),t=.28,n=l(.02,.34+e,0),r=l(n.x-Math.cos(t)*I.torsoLength,n.y+Math.sin(t)*I.torsoLength,0),s=l(r.x-Math.cos(t)*I.neckHeadOffset,r.y+Math.sin(t)*I.neckHeadOffset,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,0,1),headForward:l(0,0,1)});return{...o,leftArm:Q(o.lShoulder,l(o.lShoulder.x,o.lShoulder.y+.5,.02),l(.2,.1,-.95)),rightArm:Q(o.rShoulder,l(o.rShoulder.x,I.handFloorY,.25),l(0,-.95,-.3)),leftLeg:$(o.lHip,l(.75,.14,.12),l(0,0,1),l(.05,0,1)),rightLeg:$(o.rHip,l(.77,.06,-.02),l(0,0,1),l(.05,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"side-plank-twist":{id:"side-plank-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const t=l(.02,.35,0),n=l(t.x-Math.cos(.28)*I.torsoLength,t.y+Math.sin(.28)*I.torsoLength,0),r=l(n.x-Math.cos(.28)*I.neckHeadOffset,n.y+Math.sin(.28)*I.neckHeadOffset,0),s=L(0,.72,i),o=s*.55,a=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,0,1),chestForward:l(0,-Math.sin(s),Math.cos(s)),headForward:l(0,-Math.sin(o),Math.cos(o))}),h=L(.1,2.25,i),c=.45,u=l(a.lShoulder.x+L(0,.16,i),a.lShoulder.y+Math.cos(h)*c,a.lShoulder.z+Math.sin(h)*c);return{...a,leftArm:Q(a.lShoulder,u,l(-.35,.35,.85)),rightArm:Q(a.rShoulder,l(a.rShoulder.x,I.handFloorY,.25),l(0,-.95,-.3)),leftLeg:$(a.lHip,l(.75,.14,.12),l(0,0,1),l(.05,0,1)),rightLeg:$(a.rHip,l(.77,.06,-.02),l(0,0,1),l(.05,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"hollow-hold":{id:"hollow-hold",cameraPreset:"floor-low",computePose:i=>{const e=L(.32,.36,i),t=e+.3,n=l(.04,.09,0),r=l(n.x-Math.cos(e)*I.torsoLength,n.y+Math.sin(e)*I.torsoLength,0),s=l(r.x-Math.cos(t)*I.neckHeadOffset,r.y+Math.sin(t)*I.neckHeadOffset,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(Math.sin(e),Math.cos(e),0),headForward:l(.72,.69,0)}),a=L(.28,.32,i);return{...o,leftArm:Q(o.lShoulder,l(o.lShoulder.x-.44,o.lShoulder.y+.23,-.17),l(0,-.8,-.6)),rightArm:Q(o.rShoulder,l(o.rShoulder.x-.44,o.rShoulder.y+.23,.17),l(0,-.8,.6)),leftLeg:$(o.lHip,l(.81,a,-.1),l(-.2,.98,0),l(.95,.3,0)),rightLeg:$(o.rHip,l(.81,a,.1),l(-.2,.98,0),l(.95,.3,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"bear-crawl":{id:"bear-crawl",cameraPreset:"floor-low",computePose:i=>{const e=L(-.04,.04,i),t=l(-.22+e,.51,0),n=l(t.x+I.torsoLength,.52,0),r=l(n.x+I.neckHeadOffset,.51,0),s=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,-1,0),headForward:l(.15,-.98,0)}),o=Math.sin(Math.PI*i)*.045,a=L(.19,.31,i),h=L(.28,.2,i),c=L(-.52,-.6,i),u=L(-.6,-.5,i);return{...s,leftArm:Q(s.lShoulder,l(a,I.handFloorY+o,-.19),l(-.7,.35,-.6)),rightArm:Q(s.rShoulder,l(h,I.handFloorY,.19),l(-.7,.35,.6)),leftLeg:$(s.lHip,l(c,.08,-.13),l(.95,-.3,0),l(-.2,-.98,0)),rightLeg:$(s.rHip,l(u,.08+o,.13),l(.95,-.3,0),l(-.2,-.98,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}},gx={"split-lunge":{id:"split-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=.56+e*.31,n=l(0,t,.02),r=l(0,t+.45,n.z+L(.04,.04,i)-e*.03),s=l(0,r.y+.2,r.z+.02),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),a=l(.24,t+L(.32,.08,i),L(.3,-.2,i)),h=l(-.24,t+L(.08,.32,i),L(-.2,.3,i)),c=L(-.32,.34,i),u=L(.34,-.32,i),d=e*.048,f=I.footSoleY+d+(1-i)*.055,p=I.footSoleY+d+i*.055,_=-e*.35;return{...o,matAxis:"z",leftArm:Q(o.lShoulder,a,l(.2,-.45,-.86)),rightArm:Q(o.rShoulder,h,l(-.2,-.45,-.86)),leftLeg:$(o.lHip,l(.15,f,c),l(.05,.1,1),l(0,_,.94)),rightLeg:$(o.rHip,l(-.15,p,u),l(-.05,.1,1),l(0,_,.94)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"side-lunge":{id:"side-lunge",cameraPreset:"front",computePose:i=>{const e=rt(l(0,.8,0),l(-.26,.56,-.08),i),t=l(e.x,e.y+.44,e.z+L(.01,.12,i)),n=l(t.x,t.y+.2,t.z+L(.01,.05,i)),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),s=t.z+L(.2,.36,i),o=t.y-.12;return{...r,leftArm:Q(r.lShoulder,l(e.x+.16,o,s),l(.45,-.65,-.6)),rightArm:Q(r.rShoulder,l(e.x-.16,o,s),l(-.45,-.65,-.6)),leftLeg:$(r.lHip,l(.4,I.footSoleY,0),l(.15,.1,1),l(.1,0,.99)),rightLeg:$(r.rHip,l(-.4,I.footSoleY,0),l(-.2,.1,1),l(-.1,0,.99)),cameraPreset:"front",prop:{kind:"none"}}}},"cossack-squat":{id:"cossack-squat",cameraPreset:"front",computePose:i=>{const e=rt(l(0,.77,0),l(-.33,.47,-.1),i),t=l(e.x,e.y+.44,e.z+L(.01,.14,i)),n=l(t.x,t.y+.2,t.z+L(.01,.05,i)),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),s=t.z+L(.22,.46,i),o=t.y-.08;return{...r,leftArm:Q(r.lShoulder,l(e.x+.18,o,s),l(.45,-.6,-.65)),rightArm:Q(r.rShoulder,l(e.x-.18,o,s),l(-.45,-.6,-.65)),leftLeg:$(r.lHip,l(.45,I.footSoleY,0),l(.2,.1,1),l(.2,0,.98)),rightLeg:$(r.rHip,l(-.45,I.footSoleY,0),l(-.25,.1,1),l(-.2,0,.98)),cameraPreset:"front",prop:{kind:"none"}}}},"pistol-squat":{id:"pistol-squat",cameraPreset:"three-quarter",computePose:i=>{const e=rt(l(.06,.86,0),l(.08,.48,-.1),i),t=l(e.x,e.y+.44,e.z+L(.02,.14,i)),n=l(t.x,t.y+.2,t.z+L(.01,.05,i)),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),s=t.z+L(.32,.5,i),o=t.y-.06,a=rt(l(-.14,.14,.22),l(-.14,.36,.66),i);return{...r,leftArm:Q(r.lShoulder,l(e.x+.18,o,s),l(.4,-.6,-.68)),rightArm:Q(r.rShoulder,l(e.x-.18,o,s),l(-.4,-.6,-.68)),leftLeg:$(r.lHip,l(.12,I.footSoleY,0),l(.05,.1,1),l(0,0,1)),rightLeg:$(r.rHip,a,l(0,.35,.94),l(0,.75,.66)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"calf-raise":{id:"calf-raise",cameraPreset:"three-quarter",computePose:i=>{const e=L(.84,.91,i),t=l(0,e,0),n=l(0,e+.45,0),r=l(0,e+.65,0),s=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),o=L(I.footSoleY,.09,i),a=Ie(rt(l(0,0,1),l(0,-.35,.94),i));return{...s,leftArm:Q(s.lShoulder,l(.24,e+.04,.08),l(.7,-.3,-.65)),rightArm:Q(s.rShoulder,l(-.24,e+.04,.08),l(-.7,-.3,-.65)),leftLeg:$(s.lHip,l(.14,o,0),l(0,.1,1),a),rightLeg:$(s.rHip,l(-.14,o,0),l(0,.1,1),a),cameraPreset:"three-quarter",prop:{kind:"none"}}}},standup:{id:"standup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(Math.PI-.35,Math.PI/2,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=rt(l(-.02,.14,0),l(.42,.86,0),i),a=l(o.x+.45*t,o.y+.45*n,0),h=l(a.x+.2*t,a.y+.2*n,0),c=Ve({pelvis:o,chest:a,head:h,pelvisForward:l(r,s,0),headForward:l(r,s,0)}),u=a.x+L(.28,.34,i),d=a.y+L(.12,-.1,i),f=Ie(l(r,s,0));return{...c,leftArm:Q(c.lShoulder,l(u,d,-.2),l(-.4,-.5,-.75)),rightArm:Q(c.rShoulder,l(u,d,.2),l(-.4,-.5,.75)),leftLeg:$(c.lHip,l(.42,I.footSoleY,-.16),f,l(1,0,0)),rightLeg:$(c.rHip,l(.42,I.footSoleY,.16),f,l(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"crab-reach":{id:"crab-reach",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(L(-.02,.06,i),L(.19,.42,i),0),t=L(.7,.12,i),n=l(e.x-Math.cos(t)*I.torsoLength,e.y+Math.sin(t)*I.torsoLength,0),r=l(n.x-Math.cos(t)*I.neckHeadOffset*.45,n.y+Math.max(.16,Math.sin(t)*I.neckHeadOffset),0),s=l(Math.sin(t),Math.cos(t),0),o=L(0,.36,i),a=qe(Qe(s,Math.cos(o)),l(0,0,Math.sin(o))),h=qe(Qe(a,.8),l(.32,.22,.14)),c=Ve({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:a,headForward:h}),u=l(L(-.36,-.42,i),I.handFloorY,-.18),d=L(-.38,1.5,i),f=l(c.rShoulder.x+Math.cos(d)*.36,c.rShoulder.y+Math.sin(d)*.44,c.rShoulder.z+L(.16,-.08,i));return{...c,leftArm:Q(c.lShoulder,u,l(-.75,.1,-.65)),rightArm:Q(c.rShoulder,f,l(-.25,-.35,.9)),leftLeg:$(c.lHip,l(.54,I.footSoleY,-.14),l(.35,.94,0),l(1,0,0)),rightLeg:$(c.rHip,l(.54,I.footSoleY,.14),l(.35,.94,0),l(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}}},_x={"knee-pushup":{id:"knee-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.04,i),t=L(.5,.22,i),n=L(.32,.19,i),r=l(-.28+e,t,0),s=l(.14+e,n,0),o=l(-.48+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)}),h=L(.84,.86,i),c=L(.16,.18,i);return{...a,leftArm:Q(a.lShoulder,l(-.28,I.handFloorY,.24),l(.65,.35,.7)),rightArm:Q(a.rShoulder,l(-.28,I.handFloorY,-.24),l(.65,.35,-.7)),leftLeg:$(a.lHip,l(h,c,.13),l(-.15,-.98,0),l(.95,.25,0)),rightLeg:$(a.rHip,l(h,c,-.13),l(-.15,-.98,0),l(.95,.25,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"diamond-pushup":{id:"diamond-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.06,i),t=L(.53,.24,i),n=L(.42,.2,i),r=l(-.32+e,t,0),s=l(.13+e,n,0),o=l(-.52+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)});return{...a,leftArm:Q(a.lShoulder,l(-.3,I.handFloorY,.08),l(.82,.35,.45)),rightArm:Q(a.rShoulder,l(-.3,I.handFloorY,-.08),l(.82,.35,-.45)),leftLeg:$(a.lHip,l(.86,.08,.13),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(a.rHip,l(.86,.08,-.13),l(0,-1,0),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"wide-pushup":{id:"wide-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.07,i),t=L(.52,.24,i),n=L(.42,.2,i),r=l(-.32+e,t,0),s=l(.13+e,n,0),o=l(-.52+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)});return{...a,leftArm:Q(a.lShoulder,l(-.32,I.handFloorY,.32),l(.45,.35,.82)),rightArm:Q(a.rShoulder,l(-.32,I.handFloorY,-.32),l(.45,.35,-.82)),leftLeg:$(a.lHip,l(.86,.08,.13),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(a.rHip,l(.86,.08,-.13),l(0,-1,0),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"pike-pushup":{id:"pike-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(.58,.86,i),t=l(L(.16,.04,i),L(.76,.66,i),0),n=l(t.x-Math.cos(e)*I.torsoLength,t.y-Math.sin(e)*I.torsoLength,0),r=l(n.x-Math.cos(e)*I.neckHeadOffset,n.y-Math.sin(e)*I.neckHeadOffset,0),s=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(Math.sin(e),-Math.cos(e),0),headForward:l(Math.sin(e),-Math.cos(e),0)});return{...s,leftArm:Q(s.lShoulder,l(-.3,I.handFloorY,.24),l(.72,.35,.58)),rightArm:Q(s.rShoulder,l(-.3,I.handFloorY,-.24),l(.72,.35,-.58)),leftLeg:$(s.lHip,l(.62,.08,.13),l(-.5,-.85,0),l(-.5,-.86,0)),rightLeg:$(s.rHip,l(.62,.08,-.13),l(-.5,-.85,0),l(-.5,-.86,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"archer-pushup":{id:"archer-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.06,i),t=L(0,-.08,i),n=L(.52,.26,i),r=L(.42,.22,i),s=l(-.32+e,n,t),o=l(.13+e,r,t*.75),a=l(-.52+e,n+.05,t),h=Ve({pelvis:o,chest:s,head:a,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)});return{...h,leftArm:Q(h.lShoulder,l(-.32,I.handFloorY,.28),l(.5,.45,.75)),rightArm:Q(h.rShoulder,l(-.32,I.handFloorY,-.28),l(.65,.35,-.7)),leftLeg:$(h.lHip,l(.86,.08,.14),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(h.rHip,l(.86,.08,-.14),l(0,-1,0),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"spiderman-pushup":{id:"spiderman-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.06,i),t=L(.55,.26,i),n=L(.43,.22,i),r=l(-.32+e,t,0),s=l(.13+e,n,0),o=l(-.52+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)}),h=rt(l(.86,.08,-.13),l(.42,.3,-.32),i),c=Ie(rt(l(0,-1,0),l(-.2,-.02,-.98),i)),u=Ie(rt(l(-.2,-.98,0),l(-.2,-.6,-.78),i));return{...a,leftArm:Q(a.lShoulder,l(-.32,I.handFloorY,.24),l(.65,.35,.7)),rightArm:Q(a.rShoulder,l(-.32,I.handFloorY,-.24),l(.65,.35,-.7)),leftLeg:$(a.lHip,l(.86,.08,.13),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(a.rHip,h,c,u),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"sphinx-pushup":{id:"sphinx-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.07,i),t=L(.52,.26,i),n=L(.41,.21,i),r=l(-.32+e,t,0),s=l(.13+e,n,0),o=l(-.52+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)});return{...a,leftArm:Q(a.lShoulder,l(-.37,I.handFloorY,.2),l(.92,.2,.2)),rightArm:Q(a.rShoulder,l(-.37,I.handFloorY,-.2),l(.92,.2,-.2)),leftLeg:$(a.lHip,l(.86,.08,.13),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(a.rHip,l(.86,.08,-.13),l(0,-1,0),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},inchworm:{id:"inchworm",cameraPreset:"floor-three-quarter",computePose:i=>{const e=rt(l(.46,.77,0),l(.06,.3,0),i),t=L(.52,-.14,i),n=-Math.cos(t),r=-Math.sin(t),s=l(e.x+.45*n,e.y+.45*r,0),o=l(s.x+.2*n,s.y+.2*r,0),a=Ve({pelvis:e,chest:s,head:o,pelvisForward:l(-r,n,0),headForward:l(-r,n,0)}),h=s.x;return{...a,leftArm:Q(a.lShoulder,l(h,I.handFloorY,.23),l(.65,.35,.7)),rightArm:Q(a.rShoulder,l(h,I.handFloorY,-.23),l(.65,.35,-.7)),leftLeg:$(a.lHip,l(.8,.08,.16),l(-.3,-.95,0),l(-.3,-.95,0)),rightLeg:$(a.rHip,l(.8,.08,-.16),l(-.3,-.95,0),l(-.3,-.95,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"commando-plank":{id:"commando-plank",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.05,i),t=L(.52,.28,i),n=L(.41,.23,i),r=l(-.32+e,t,0),s=l(.13+e,n,0),o=l(-.52+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)}),h=L(-.32,-.39,Math.pow(i,1.15)),c=L(-.32,-.39,Math.pow(i,.85));return{...a,leftArm:Q(a.lShoulder,l(h,I.handFloorY,.21),l(.92,.2,.2)),rightArm:Q(a.rShoulder,l(c,I.handFloorY,-.21),l(.92,.2,-.2)),leftLeg:$(a.lHip,l(.86,.08,.14),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(a.rHip,l(.86,.08,-.14),l(0,-1,0),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}}},xx={"jumping-jacks":{id:"jumping-jacks",cameraPreset:"front",computePose:i=>{const e=Math.sin(Math.PI*i)*.065,t=L(.84,.79,i)+e*1.35,n=l(0,t,0),r=l(0,t+.45,0),s=l(0,t+.65,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),a=L(-1.28,1.28,i),h=.5,c=l(o.lShoulder.x+Math.cos(a)*h,o.lShoulder.y+Math.sin(a)*h,.07),u=l(o.rShoulder.x-Math.cos(a)*h,o.rShoulder.y+Math.sin(a)*h,.07),d=L(.13,.33,i),f=I.footSoleY+e,p=-Math.sin(Math.PI*i)*.35;return{...o,leftArm:Q(o.lShoulder,c,l(.25,-.2,-.95)),rightArm:Q(o.rShoulder,u,l(-.25,-.2,-.95)),leftLeg:$(o.lHip,l(d,f,0),l(.2,.1,1),l(.15,p,.92)),rightLeg:$(o.rHip,l(-d,f,0),l(-.2,.1,1),l(-.15,p,.92)),cameraPreset:"front",prop:{kind:"none"}}}},burpee:{id:"burpee",cameraPreset:"floor-three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=L(Math.PI/2,Math.PI-.14,i),n=Math.cos(t),r=Math.sin(t),s=-Math.sin(t),o=Math.cos(t),a=rt(l(-.08,.87,0),l(.08,.32,0),i),h=l(a.x+.45*n,a.y+.45*r,0),c=l(h.x+.2*n,h.y+.2*r,0),u=Ve({pelvis:a,chest:h,head:c,pelvisForward:l(s,o,0),headForward:l(s,o,0)}),d=L(-.22,-.36,i)-.14*e,f=L(1.28,I.handFloorY,i),p=L(.19,.23,i),_=L(-.08,.74,i),M=L(I.footSoleY,.08,i),g=Ie(l(s,o,0)),m=Ie(rt(l(-1,0,0),l(-.2,-.98,0),i));return{...u,leftArm:Q(u.lShoulder,l(d,f,p),l(.55,.25,.8)),rightArm:Q(u.rShoulder,l(d,f,-p),l(.55,.25,-.8)),leftLeg:$(u.lHip,l(_,M,.15),g,m),rightLeg:$(u.rHip,l(_,M,-.15),g,m),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},sprawl:{id:"sprawl",cameraPreset:"floor-three-quarter",computePose:i=>{const e=1-(1-i)*(1-i),t=i*i,n=Math.PI/2-.08+e*.66+t*(Math.PI-.14-(Math.PI/2-.08+.66)),r=Math.cos(n),s=Math.sin(n),o=-Math.sin(n),a=Math.cos(n),h=l(-.08+e*.12+t*.04,.84-e*.36-t*.14,0),c=l(h.x+.45*r,h.y+.45*s,0),u=l(c.x+.2*r,c.y+.2*s,0),d=Ve({pelvis:h,chest:c,head:u,pelvisForward:l(o,a,0),headForward:l(o,a,0)}),f=L(-.22,-.34,e),p=L(1.08,I.handFloorY,i),_=L(.2,.23,e),M=L(-.08,.74,t),g=L(I.footSoleY,.08,t),m=Ie(rt(l(-.95,.3,0),l(-.25,-.97,0),t)),S=Ie(rt(l(-1,0,0),l(-.2,-.98,0),t));return{...d,leftArm:Q(d.lShoulder,l(f,p,_),l(.55,.25,.8)),rightArm:Q(d.rShoulder,l(f,p,-_),l(.55,.25,-.8)),leftLeg:$(d.lHip,l(M,g,.16),m,S),rightLeg:$(d.rHip,l(M,g,-.16),m,S),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"high-knees":{id:"high-knees",cameraPreset:"three-quarter",computePose:i=>{const e=L(.86,.87,i),t=l(0,e,0),n=l(0,e+.45,.02),r=l(0,e+.65,.03),s=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),o=l(.24,L(.92,1.24,i),L(-.12,.28,i)),a=l(-.24,L(1.18,.92,i),L(.24,-.14,i)),h=rt(l(-.13,I.footSoleY,-.02),l(-.13,.42,.24),i),c=Ie(rt(l(0,0,1),l(0,-.35,.94),i));return{...s,leftArm:Q(s.lShoulder,o,l(.18,-.5,-.85)),rightArm:Q(s.rShoulder,a,l(-.18,-.5,-.85)),leftLeg:$(s.lHip,l(.13,I.footSoleY,0),l(0,.1,1),l(0,0,1)),rightLeg:$(s.rHip,h,l(0,.25,1),c),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"squat-jump":{id:"squat-jump",cameraPreset:"three-quarter",computePose:i=>{const e=rt(l(0,.52,-.14),l(0,.87,0),i),t=rt(l(0,.92,.04),l(0,1.32,0),i),n=rt(l(0,1.11,.11),l(0,1.52,0),i),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),s=Math.sin(Math.PI*i),o=L(.25,.22,i),a=L(.72,1.56,i),h=L(-.08,.14,i)+.24*s;return{...r,leftArm:Q(r.lShoulder,l(o,a,h),l(.25,-.35,-.9)),rightArm:Q(r.rShoulder,l(-o,a,h),l(-.25,-.35,-.9)),leftLeg:$(r.lHip,l(.18,I.footSoleY,0),l(.15,.1,1),l(.1,0,.99)),rightLeg:$(r.rHip,l(-.18,I.footSoleY,0),l(-.15,.1,1),l(-.1,0,.99)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"forward-lunge":{id:"forward-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=rt(l(0,.79,0),l(0,.56,.08),i),t=l(0,e.y+.45,e.z+L(.01,.04,i)),n=l(0,t.y+.2,t.z+.02),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),headForward:l(0,0,1)}),s=l(.24,L(.95,.86,i),L(.06,.24,i)),o=l(-.24,L(.95,.86,i),L(.06,.24,i));return{...r,leftArm:Q(r.lShoulder,s,l(.22,-.5,-.85)),rightArm:Q(r.rShoulder,o,l(-.22,-.5,-.85)),leftLeg:$(r.lHip,l(.15,L(I.footSoleY,.11,i),-.32),l(.05,.1,1),l(0,0,1)),rightLeg:$(r.rHip,l(-.15,I.footSoleY,.34),l(-.05,.15,1),l(0,0,1)),cameraPreset:"three-quarter",prop:{kind:"none"}}}}},Mx={"floor-press":{id:"floor-press",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(.05,.09,0),t=l(-.41,.095,0),n=l(-.61,.108,0),r=tn(e,t,n,l(0,1,0)),s=L(.32,.59,i),o=L(.26,.18,i);return{...r,leftArm:Q(r.lShoulder,l(-.37,s,-o),l(.2,-.9,-.5),l(0,0,1)),rightArm:Q(r.rShoulder,l(-.37,s,o),l(.2,-.9,.5),l(0,0,1)),leftLeg:$(r.lHip,l(.54,I.footSoleY,-.15),l(0,1,0),l(1,0,0)),rightLeg:$(r.rHip,l(.54,I.footSoleY,.15),l(0,1,0),l(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"glute-bridge":{id:"glute-bridge",cameraPreset:"floor-low",computePose:i=>{const e=l(-.4,.1,0),t=l(L(.06,.04,i),L(.09,.33,i),0),n=l(L(-.6,-.57,i),L(.108,.26,i),0),r=tn(t,e,n,l(.2,.98,0));return{...r,leftArm:Q(r.lShoulder,l(t.x-.04,t.y+.22,-.14),l(.05,-.9,-.4),l(0,0,1)),rightArm:Q(r.rShoulder,l(t.x-.04,t.y+.22,.14),l(.05,-.9,.4),l(0,0,1)),leftLeg:$(r.lHip,l(.54,I.footSoleY,-.14),l(.15,1,0),l(1,0,0)),rightLeg:$(r.rHip,l(.54,I.footSoleY,.14),l(.15,1,0),l(1,0,0)),cameraPreset:"floor-low",prop:{kind:"dumbbells",count:1}}}},crunch:{id:"crunch",cameraPreset:"floor-low",computePose:i=>{const e=L(.02,.72,i),t=l(.06,.09,0),n=l(t.x-Math.cos(e)*I.torsoLength,t.y+Math.sin(e)*I.torsoLength,0),r=l(n.x-Math.cos(e+.35)*I.neckHeadOffset,Math.max(.108,n.y+Math.sin(e+.35)*I.neckHeadOffset),0),s=tn(t,n,r,l(Math.sin(e+.3),.9,0));return{...s,leftArm:Q(s.lShoulder,l(r.x+.03,r.y+.02,-.14),l(.3,.5,-.8)),rightArm:Q(s.rShoulder,l(r.x+.03,r.y+.02,.14),l(.3,.5,.8)),leftLeg:$(s.lHip,l(.54,I.footSoleY,-.15),l(0,1,0),l(1,0,0)),rightLeg:$(s.rHip,l(.54,I.footSoleY,.15),l(0,1,0),l(1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"leg-raise":{id:"leg-raise",cameraPreset:"floor-low",computePose:i=>{const e=l(-.08,.09,0),t=l(-.54,.095,0),n=l(-.74,.108,0),r=tn(e,t,n,l(0,1,0)),s=L(.12,1.46,i),o=.8,a=e.x+Math.cos(s)*o,h=Math.max(.11,e.y+Math.sin(s)*o),c=l(-Math.sin(s)*.4,Math.cos(s),0);return{...r,leftArm:Q(r.lShoulder,l(-.05,I.handFloorY,-.22),l(0,.1,-1)),rightArm:Q(r.rShoulder,l(-.05,I.handFloorY,.22),l(0,.1,1)),leftLeg:$(r.lHip,l(a,h,-.1),l(-.6,.8,0),c),rightLeg:$(r.rHip,l(a,h,.1),l(-.6,.8,0),c),cameraPreset:"floor-low",prop:{kind:"none"}}}},"russian-twist":{id:"russian-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(-.85,.85,i),t=l(0,.09,-.05),n=l(0,.42,-.36),r=l(0,.61,-.42),s=Ie(l(0,.685,.728)),o=Ie(qe(l(Math.sin(e),0,0),l(0,s.y*Math.cos(e),s.z*Math.cos(e)))),a=Ve({pelvis:t,chest:n,head:r,pelvisForward:s,chestForward:o,headForward:Ie(l(Math.sin(e*.6),-.1,Math.cos(e*.6)))}),h=l(Math.sin(e)*.32,.44,-.09+Math.cos(e)*.08),c=qe(h,l(.06,.01,0)),u=qe(h,l(-.06,-.01,0));return{...a,leftArm:Q(a.lShoulder,c,l(.55,-.75,-.35),l(0,1,0)),rightArm:Q(a.rShoulder,u,l(-.55,-.75,-.35),l(0,1,0)),leftLeg:$(a.lHip,l(.14,I.footSoleY,.56),l(.1,1,0),l(0,.75,.66)),rightLeg:$(a.rHip,l(-.14,I.footSoleY,.56),l(-.1,1,0),l(0,.75,.66)),cameraPreset:"floor-three-quarter",matAxis:"z",prop:{kind:"dumbbells",count:1}}}},"dead-bug":{id:"dead-bug",cameraPreset:"floor-low",computePose:i=>{const e=l(.06,.09,0),t=l(-.4,.095,0),n=l(-.6,.108,0),r=tn(e,t,n,l(0,1,0)),s=l(L(-.38,-.84,i),L(.6,.18,i),.18),o=l(-.38,.6,-.18),a=l(L(.42,.84,i),L(.42,.14,i),-.12),h=l(.42,.42,.12);return{...r,leftArm:Q(r.lShoulder,o,l(.2,.3,-.9)),rightArm:Q(r.rShoulder,s,l(-.1,-.4,.8)),leftLeg:$(r.lHip,a,l(-.15,1,0),l(.2,.98,0)),rightLeg:$(r.rHip,h,l(-.3,1,0),l(.8,.5,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"plank-tap":{id:"plank-tap",cameraPreset:"floor-three-quarter",computePose:(i,e)=>{const t=l(-.32,.54,0),n=l(.12,.44,0),r=l(-.52,.6,0),s=Ve({pelvis:n,chest:t,head:r,pelvisForward:l(0,-1,0),headForward:l(-.4,-.9,0)}),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,a=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,h=rt(l(-.32,I.handFloorY,.19),l(-.34,.46,-.11),o),c=rt(l(-.32,I.handFloorY,-.19),l(-.34,.46,.11),a);return{...s,leftArm:Q(s.lShoulder,h,l(.45,-.82,.35)),rightArm:Q(s.rShoulder,c,l(.45,-.82,-.35)),leftLeg:$(s.lHip,l(.86,.08,.16),l(0,-.5,.2),l(-.2,-.98,0)),rightLeg:$(s.rHip,l(.86,.08,-.16),l(0,-.5,-.2),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"push-up":{id:"push-up",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(0,-.07,i),t=L(.54,.22,i),n=L(.42,.18,i),r=l(-.32+e,t,0),s=l(.13+e,n,0),o=l(-.52+e,t+.05,0),a=Ve({pelvis:s,chest:r,head:o,pelvisForward:l(0,-1,0),headForward:l(-.3,-.95,0)});return{...a,leftArm:Q(a.lShoulder,l(-.32,I.handFloorY,.24),l(.65,.35,.7)),rightArm:Q(a.rShoulder,l(-.32,I.handFloorY,-.24),l(.65,.35,-.7)),leftLeg:$(a.lHip,l(.86,.08,.13),l(0,-1,0),l(-.2,-.98,0)),rightLeg:$(a.rHip,l(.86,.08,-.13),l(0,-1,0),l(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"bird-dog":{id:"bird-dog",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(-.22,.48,0),t=l(.24,.47,0),n=l(-.42,.53,0),r=Ve({pelvis:t,chest:e,head:n,pelvisForward:l(0,-1,0),headForward:l(-.5,-.85,0)}),s=rt(l(-.22,I.handFloorY,-.18),l(-.74,.52,-.16),i),o=rt(l(.56,I.footSoleY,.12),l(1.02,.5,.11),i);return{...r,leftArm:Q(r.lShoulder,l(-.22,I.handFloorY,.18),l(.5,0,.8)),rightArm:Q(r.rShoulder,s,l(.2,-.9,-.4)),leftLeg:$(r.lHip,o,l(-.2,-.95,0),l(.95,-.25,0)),rightLeg:$(r.rHip,l(.56,I.footSoleY,-.12),l(-.25,-.95,0),l(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},superman:{id:"superman",cameraPreset:"floor-low",computePose:i=>{const e=L(0,.17,i),t=l(.08,.09,0),n=l(-.37,.095+e,0),r=l(-.56,.115+e*1.35,0),s=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,-1,0),headForward:l(-.65,-.76,0)}),o=Math.max(I.handFloorY,.05+e*1.9),a=Math.max(I.footSoleY,.05+e*1.5);return{...s,leftArm:Q(s.lShoulder,l(-.84,o,.22),l(0,-.3,.95)),rightArm:Q(s.rShoulder,l(-.84,o,-.22),l(0,-.3,-.95)),leftLeg:$(s.lHip,l(.89,a,.13),l(0,-.9,.2),l(1,.2,0)),rightLeg:$(s.rHip,l(.89,a,-.13),l(0,-.9,-.2),l(1,.2,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}};function jc(i,e,t,n){return Ve({pelvis:i,chest:e,head:t,pelvisForward:n,chestForward:n,headForward:n})}const vx={"lunge-and-reach":{id:"lunge-and-reach",cameraPreset:"three-quarter",computePose:i=>{const e=l(L(.12,-.05,i),L(.85,.56,i),0),t=l(e.x+L(0,-.02,i),e.y+.455,0),n=l(t.x+L(.02,-.01,i),t.y+I.neckHeadOffset,0),r=jc(e,t,n,l(1,L(0,.16,i),0)),s=l(.18,I.footSoleY,.12),o=l(L(.06,-.45,i),L(I.footSoleY,.095,i),-.12),a=L(-1.42,1.48,i),h=.48,c=t.x+Math.cos(a)*h*.72,u=t.y+Math.sin(a)*h;return{...r,leftArm:Q(r.lShoulder,l(c,u,-.22),l(.2,-.35,-.92)),rightArm:Q(r.rShoulder,l(c,u,.22),l(.2,-.35,.92)),leftLeg:$(r.lHip,o,l(.65,-.75,0),l(.6,-.8,0)),rightLeg:$(r.rHip,s,l(1,.2,0),l(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"table-twist":{id:"table-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(L(0,.05,i),L(.22,.38,i),0),t=L(.62,.18,i),n=l(e.x-Math.cos(t)*I.torsoLength,e.y+Math.sin(t)*I.torsoLength,0),r=l(n.x-Math.cos(t)*I.neckHeadOffset*.45,n.y+Math.max(.16,Math.sin(t)*I.neckHeadOffset),0),s=l(Math.sin(t),Math.cos(t),0),o=L(0,.42,i),a=qe(Qe(s,Math.cos(o)),l(0,0,Math.sin(o))),h=qe(Qe(a,.8),l(.35,.2,.15)),c=Ve({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:a,headForward:h}),u=l(L(-.38,-.42,i),I.handFloorY,-.18),d=L(-.55,1.32,i),f=l(c.rShoulder.x+Math.cos(d)*.34,c.rShoulder.y+Math.sin(d)*.42,c.rShoulder.z+L(.18,-.06,i));return{...c,leftArm:Q(c.lShoulder,u,l(-.75,.1,-.65)),rightArm:Q(c.rShoulder,f,l(-.25,-.35,.9)),leftLeg:$(c.lHip,l(.54,I.footSoleY,-.14),l(.35,.94,0),l(1,0,0)),rightLeg:$(c.rHip,l(.54,I.footSoleY,.14),l(.35,.94,0),l(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"glute-stretch":{id:"glute-stretch",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(-.04,.08,0),t=l(e.x-I.torsoLength,.08,0),n=l(t.x-I.neckHeadOffset,.09,0),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,1,0),chestForward:l(0,1,0),headForward:l(.22,.97,0)}),s=l(L(.52,.38,i),L(.14,.42,i),-.14),o=l(L(.18,.06,i),L(.46,.56,i),-.08),a=l(L(-.02,-.08,i),L(.24,.36,i),-.2),h=l(L(-.02,-.08,i),L(.24,.36,i),.08);return{...r,leftArm:Q(r.lShoulder,a,l(.1,-.45,-.88)),rightArm:Q(r.rShoulder,h,l(.1,-.45,.88)),leftLeg:$(r.lHip,s,l(.15,.98,-.08),l(.92,.38,0)),rightLeg:$(r.rHip,o,l(.12,.32,.94),l(.2,.95,-.2)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"leg-swings":{id:"leg-swings",cameraPreset:"side",computePose:(i,e)=>{const t=Math.sin(e*Math.PI*2),n=l(0,.86,0),r=l(-t*.025,1.32,0),s=l(r.x+.01,r.y+I.neckHeadOffset,0),o=jc(n,r,s,l(1,0,0)),a=t*.78,h=.77,c=l(o.rHip.x+Math.sin(a)*h,Math.max(.09,o.rHip.y-Math.cos(a)*h),.12);return{...o,leftArm:Q(o.lShoulder,l(.04,.92,-.28),l(-.35,-.1,-.93)),rightArm:Q(o.rShoulder,l(.04,.92,.28),l(-.35,-.1,.93)),leftLeg:$(o.lHip,l(0,I.footSoleY,-.12),l(1,.08,0),l(1,0,0)),rightLeg:$(o.rHip,c,l(Math.cos(a),Math.sin(a)*.3+.15,0),l(Math.cos(a),Math.sin(a)*.5,0)),cameraPreset:"side",prop:{kind:"none"}}}}};function eh(){const t=l(.04,.09,0),n=l(t.x-Math.cos(.36)*I.torsoLength,t.y+Math.sin(.36)*I.torsoLength,0),r=l(n.x-Math.cos(.68)*I.neckHeadOffset,n.y+Math.sin(.68)*I.neckHeadOffset,0);return Ve({pelvis:t,chest:n,head:r,pelvisForward:l(Math.sin(.36),Math.cos(.36),0),headForward:l(.72,.69,0)})}function th(){const i=l(.02,.175,0),e=l(-.435,.24,0),t=l(-.64,.27,0),n=Ve({pelvis:i,chest:e,head:t,pelvisForward:l(0,0,1),headForward:l(0,0,1)});return{...n,leftArm:Q(n.lShoulder,l(-.24,I.handFloorY,.22),l(.1,.7,.7)),rightArm:Q(n.rShoulder,l(-.66,.16,.02),l(-.75,.25,.6))}}const Sx={"roller-core-march":{id:"roller-core-march",cameraPreset:"floor-three-quarter",computePose:i=>{const e=I.rollerRadius,t=e*2+.065,n=l(.03,t,0),r=l(n.x-I.torsoLength,t+.005,0),s=l(r.x-I.neckHeadOffset,t+.015,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,1,0),headForward:l(.15,.99,0)}),a=rt(l(.5,I.footSoleY,-.14),l(.42,.52,-.13),i),h=rt(l(.42,.52,.13),l(.5,I.footSoleY,.14),i);return{...o,leftArm:Q(o.lShoulder,l(-.04,I.handFloorY,-.3),l(.1,.2,-1)),rightArm:Q(o.rShoulder,l(-.04,I.handFloorY,.3),l(.1,.2,1)),leftLeg:$(o.lHip,a,l(-.15,1,0),l(.95,.25,0)),rightLeg:$(o.rHip,h,l(-.15,1,0),l(.95,.25,0)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:l(-.2,e,0),axis:"x",rollAngle:0}}}},"pilates-hundred":{id:"pilates-hundred",cameraPreset:"floor-low",computePose:i=>{const e=eh(),t=L(.14,.28,i);return{...e,leftArm:Q(e.lShoulder,l(.13,t,-.22),l(0,-1,-.25)),rightArm:Q(e.rShoulder,l(.13,t,.22),l(0,-1,.25)),leftLeg:$(e.lHip,l(.65,.62,-.09),l(-.6,.8,0),l(.76,.65,0)),rightLeg:$(e.rHip,l(.65,.62,.09),l(-.6,.8,0),l(.76,.65,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"single-leg-stretch":{id:"single-leg-stretch",cameraPreset:"floor-low",computePose:i=>{const e=eh(),t=l(L(.18,.76,i),L(.34,.45,i),-.11),n=l(L(.76,.18,i),L(.45,.34,i),.11),r=$(e.lHip,t,l(-.5,.86,0),l(.95,.3,0)),s=$(e.rHip,n,l(-.5,.86,0),l(.95,.3,0)),o=qe(rt(r.knee,r.ankle,.35),l(0,.09,-.09)),a=qe(rt(r.knee,r.ankle,.12),l(0,.11,.08)),h=qe(rt(s.knee,s.ankle,.12),l(0,.11,-.08)),c=qe(rt(s.knee,s.ankle,.35),l(0,.09,.09)),u=l(0,Math.sin(i*Math.PI)*.1,0),d=qe(rt(o,h,i),u),f=qe(rt(a,c,i),u);return{...e,leftArm:Q(e.lShoulder,d,l(-.2,-.4,-.9)),rightArm:Q(e.rShoulder,f,l(-.2,-.4,.9)),leftLeg:r,rightLeg:s,cameraPreset:"floor-low",prop:{kind:"none"}}}},"swan-prep":{id:"swan-prep",cameraPreset:"floor-low",computePose:i=>{const e=L(.05,.56,i),t=e+L(.05,.18,i),n=l(-.04,.085,0),r=l(n.x+Math.cos(e)*I.torsoLength,n.y+Math.sin(e)*I.torsoLength,0),s=l(r.x+Math.cos(t)*I.neckHeadOffset,r.y+Math.sin(t)*I.neckHeadOffset,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,-1,0),chestForward:l(Math.sin(e),-Math.cos(e),0),headForward:l(Math.sin(t),-Math.cos(t),0)});return{...o,leftArm:Q(o.lShoulder,l(.35,I.handFloorY,-.23),l(-.85,.45,-.25)),rightArm:Q(o.rShoulder,l(.35,I.handFloorY,.23),l(-.85,.45,.25)),leftLeg:$(o.lHip,l(-.848,.055,-.11),l(0,-1,0),l(-1,-.1,0)),rightLeg:$(o.rHip,l(-.848,.055,.11),l(0,-1,0),l(-1,-.1,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"side-leg-lift":{id:"side-leg-lift",cameraPreset:"floor-three-quarter",computePose:i=>{const e=th(),t=.805,n=L(-.04,.62,i),r=l(e.lHip.x+Math.cos(n)*t,e.lHip.y+Math.sin(n)*t,.02);return{...e,leftLeg:$(e.lHip,r,l(0,0,1),l(.05,0,1)),rightLeg:$(e.rHip,l(.81,.055,.02),l(0,0,1),l(.1,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"spine-twist":{id:"spine-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(-.62,.62,i),t=l(0,.09,-.1),n=l(0,t.y+I.torsoLength,-.1),r=l(0,n.y+I.neckHeadOffset,-.1),s=l(Math.sin(e),0,Math.cos(e)),o=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,0,1),chestForward:s,headForward:s}),a=l(Math.cos(e),0,-Math.sin(e)),h=qe(o.lShoulder,qe(Qe(a,.525),l(0,.08,0))),c=qe(o.rShoulder,qe(Qe(a,-.525),l(0,.08,0))),u=l(-Math.sin(e)*.96,-.08,-Math.cos(e)*.96);return{...o,leftArm:Q(o.lShoulder,h,u),rightArm:Q(o.rShoulder,c,u),leftLeg:$(o.lHip,l(.14,.055,.71),l(0,1,0),l(0,.96,.28)),rightLeg:$(o.rHip,l(-.14,.055,.71),l(0,1,0),l(0,.96,.28)),cameraPreset:"floor-three-quarter",matAxis:"z",prop:{kind:"none"}}}},"clam-shell":{id:"clam-shell",cameraPreset:"floor-three-quarter",computePose:i=>{const e=th(),t=L(.08,1.05,i),n=l(.14,Math.sin(t),Math.cos(t));return{...e,leftLeg:$(e.lHip,l(.34,.305,-.04),n,l(.2,Math.sin(t),Math.cos(t))),rightLeg:$(e.rHip,l(.32,.06,-.04),l(.15,-.05,1),l(.2,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"band",mode:"knees"}}}},swimming:{id:"swimming",cameraPreset:"floor-low",computePose:i=>{const e=l(-.04,.085,0),t=l(.415,.145,0),n=l(.62,.19,0),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,-1,0),chestForward:l(.13,-.99,0),headForward:l(.32,-.95,0)}),s=L(.11,.3,i),o=L(.3,.11,i),a=L(.27,.08,i),h=L(.08,.27,i);return{...r,leftArm:Q(r.lShoulder,l(.92,s,-.17),l(0,-.45,-.89)),rightArm:Q(r.rShoulder,l(.92,o,.17),l(0,-.45,.89)),leftLeg:$(r.lHip,l(-.835,a,-.11),l(0,-1,0),l(-.98,-.18,0)),rightLeg:$(r.rHip,l(-.835,h,.11),l(0,-1,0),l(-.98,-.18,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"cat-cow":{id:"cat-cow",cameraPreset:"floor-low",computePose:i=>{const e=l(L(-.26,-.24,i),L(.405,.412,i),0),t=L(-.14,-.02,i),n=l(e.x+Math.cos(t)*I.torsoLength,e.y+Math.sin(t)*I.torsoLength,0),r=L(.55,-.82,i),s=l(n.x+Math.cos(r)*I.neckHeadOffset,n.y+Math.sin(r)*I.neckHeadOffset,0),o=rt(l(.88,-.47,0),l(-.55,-.84,0),i),a=Ve({pelvis:e,chest:n,head:s,pelvisForward:l(0,-1,0),chestForward:l(Math.sin(t),-Math.cos(t),0),headForward:o});return{...a,leftArm:Q(a.lShoulder,l(.22,I.handFloorY,-.17),l(-.8,.1,-.55)),rightArm:Q(a.rShoulder,l(.22,I.handFloorY,.17),l(-.8,.1,.55)),leftLeg:$(a.lHip,l(-.7,.055,-.13),l(.85,-.52,0),l(-1,0,0)),rightLeg:$(a.rHip,l(-.7,.055,.13),l(.85,-.52,0),l(-1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"worlds-greatest-stretch":{id:"worlds-greatest-stretch",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(-.08,.29,-.02),t=L(.14,.24,i),n=l(e.x+Math.cos(t)*I.torsoLength,e.y+Math.sin(t)*I.torsoLength,-.02),r=l(n.x+Math.cos(t)*I.neckHeadOffset,n.y+Math.sin(t)*I.neckHeadOffset,-.02),s=l(Math.sin(t),-Math.cos(t),0),o=L(0,1.05,i),a=qe(Qe(s,Math.cos(o)),l(0,0,Math.sin(o))),h=qe(Qe(a,.85),l(0,L(0,.45,i),L(0,.25,i))),c=Ve({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:a,headForward:h}),u=L(-1.25,1.48,i),d=l(c.rShoulder.x+L(.02,-.04,i),Math.max(.16,c.rShoulder.y+Math.sin(u)*.48),c.rShoulder.z+Math.cos(u)*.46);return{...c,leftArm:Q(c.lShoulder,l(.3,I.handFloorY,-.16),l(-.4,.2,-.85)),rightArm:Q(c.rShoulder,d,l(-.92,-.25,-.25)),leftLeg:$(c.lHip,l(-.82,.06,-.14),l(.3,-.95,0),l(.2,-.98,0)),rightLeg:$(c.rHip,l(.34,I.footSoleY,.27),l(.62,.72,.32),l(.96,-.15,.2)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"childs-pose":{id:"childs-pose",cameraPreset:"floor-low",computePose:i=>{const e=L(0,.055,i),t=l(-.3,.255,0),n=l(t.x+.458,.26+e,0),r=l(n.x+.195,.225+e*.45,0),s=Ve({pelvis:t,chest:n,head:r,pelvisForward:l(0,-1,0),chestForward:l(.01,-1,0),headForward:l(-.18,-.98,0)});return{...s,leftArm:Q(s.lShoulder,l(L(.42,.45,i),I.handFloorY,-.18),l(0,-.25,-.97)),rightArm:Q(s.rShoulder,l(L(.42,.45,i),I.handFloorY,.18),l(0,-.25,.97)),leftLeg:$(s.lHip,l(-.34,.055,-.12),l(.96,-.26,0),l(-1,.02,0)),rightLeg:$(s.rHip,l(-.34,.055,.12),l(.96,-.26,0),l(-1,.02,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}},yx={"band-pull-apart":{id:"band-pull-apart",cameraPreset:"front",computePose:i=>{const e=L(.18,.64,i),t=L(.49,.22,i);return gn({leftHand:l(e,1.36,t),rightHand:l(-e,1.36,t),leftPole:l(.32,-.08,-.94),rightPole:l(-.32,-.08,-.94),cameraPreset:"front",prop:{kind:"band",mode:"hands"}})}},"band-row":{id:"band-row",cameraPreset:"three-quarter",computePose:i=>{const e=l(-.16,.8,0),t=l(.24,1.03,0),n=l(.41,1.15,0),r=tn(e,t,n,l(.85,-.45,0)),s=l(L(.2,-.02,i),L(.56,.86,i),-.22),o=l(L(.2,-.02,i),L(.56,.86,i),.22);return{...r,leftArm:Q(r.lShoulder,s,l(-.75,.65,-.25)),rightArm:Q(r.rShoulder,o,l(-.75,.65,.25)),leftLeg:$(r.lHip,l(.02,I.footSoleY,-.14),l(1,.1,0),l(1,0,0)),rightLeg:$(r.rHip,l(.02,I.footSoleY,.14),l(1,.1,0),l(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"band",mode:"feet-to-hands"}}}},"band-bicep-curl":{id:"band-bicep-curl",cameraPreset:"three-quarter",computePose:i=>{const e=L(.12,2.34,i),t=1.01,n=L(.01,.08,i),r=I.forearm,s=l(L(.24,.21,i),t-Math.cos(e)*r,n+Math.sin(e)*r),o=l(L(-.24,-.21,i),t-Math.cos(e)*r,n+Math.sin(e)*r);return gn({stanceHalfW:.2,leftHand:s,rightHand:o,leftPole:l(.25,-.65,-.7),rightPole:l(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"band",mode:"feet-to-hands"}})}},"band-kickback":{id:"band-kickback",cameraPreset:"floor-three-quarter",computePose:i=>{const e=l(-.22,.48,0),t=l(.24,.47,0),n=l(-.42,.53,0),r=Ve({pelvis:t,chest:e,head:n,pelvisForward:l(0,-1,0),headForward:l(-.4,-.9,0)}),s=rt(l(.56,I.footSoleY,-.12),l(1,.58,-.12),i);return{...r,leftArm:Q(r.lShoulder,l(-.22,I.handFloorY,.18),l(.5,0,.8)),rightArm:Q(r.rShoulder,l(-.22,I.handFloorY,-.18),l(.5,0,-.8)),leftLeg:$(r.lHip,l(.56,I.footSoleY,.12),l(-.25,-.95,0),l(1,0,0)),rightLeg:$(r.rHip,s,l(-.15,-.95,0),l(.15,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"band",mode:"ankles"}}}},"wall-sit":{id:"wall-sit",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(i*Math.PI)*.014,t=-.34,n=l(t+.11,.47+e,0),r=l(t+.1,.93+e,0),s=l(t+.12,1.14+e,0),o=tn(n,r,s,l(1,0,0));return{...o,leftArm:Q(o.lShoulder,l(.18,.84+e,-.16),l(0,-1,-.3)),rightArm:Q(o.rShoulder,l(.18,.84+e,.16),l(0,-1,.3)),leftLeg:$(o.lHip,l(.24,I.footSoleY,-.16),l(1,.25,0),l(1,0,0)),rightLeg:$(o.rHip,l(.24,I.footSoleY,.16),l(1,.25,0),l(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"wall",center:l(t,.95,0),normal:l(1,0,0)}}}},"wall-pushup":{id:"wall-pushup",cameraPreset:"three-quarter",computePose:i=>{const t=L(.22,.39,i),n=.25,r=l(n-Math.sin(t)*.82,I.footSoleY+Math.cos(t)*.82,0),s=l(r.x-Math.sin(t)*I.torsoLength,r.y+Math.cos(t)*I.torsoLength,0),o=l(s.x-Math.sin(t)*I.neckHeadOffset,s.y+Math.cos(t)*I.neckHeadOffset,0),a=Ve({pelvis:r,chest:s,head:o,pelvisForward:l(-1,0,0),chestForward:l(-1,0,0),headForward:l(-1,-.1,0)});return{...a,leftArm:Q(a.lShoulder,l(-.42+.03,1.22,.22),l(.4,-.5,.8)),rightArm:Q(a.rShoulder,l(-.42+.03,1.22,-.22),l(.4,-.5,-.8)),leftLeg:$(a.lHip,l(n,I.footSoleY,.14),l(-1,0,0),l(-1,0,0)),rightLeg:$(a.rHip,l(n,I.footSoleY,-.14),l(-1,0,0),l(-1,0,0)),cameraPreset:"three-quarter",prop:{kind:"wall",center:l(-.42,.95,0),normal:l(1,0,0)}}}},"wall-angels":{id:"wall-angels",cameraPreset:"front",computePose:i=>{const t=L(.45,.34,i),n=L(1.36,1.76,i);return gn({pelvisY:.83,pelvisZ:-.16+.11,stanceHalfW:.17,leftHand:l(t,n,-.16+.06),rightHand:l(-t,n,-.16+.06),leftPole:l(.85,-.55,-.15),rightPole:l(-.85,-.55,-.15),cameraPreset:"front",prop:{kind:"wall",center:l(0,.95,-.16),normal:l(0,0,1)}})}},"roller-thoracic":{id:"roller-thoracic",cameraPreset:"floor-three-quarter",computePose:i=>{const t=I.rollerRadius,n=L(.32,-.2,i),r=l(.14,.09,0),s=l(-.22-.1,t*2+.07+Math.sin(n)*.16,0),o=l(s.x-Math.cos(n)*I.neckHeadOffset,Math.max(.11,s.y+Math.sin(n)*I.neckHeadOffset),0),a=tn(r,s,o,l(Math.sin(n+.35),.95,0));return{...a,leftArm:Q(a.lShoulder,l(o.x+.04,o.y+.02,-.13),l(.2,.5,-.8)),rightArm:Q(a.rShoulder,l(o.x+.04,o.y+.02,.13),l(.2,.5,.8)),leftLeg:$(a.lHip,l(.62,I.footSoleY,-.15),l(0,1,0),l(1,0,0)),rightLeg:$(a.rHip,l(.62,I.footSoleY,.15),l(0,1,0),l(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:l(-.22,t,0),axis:"z",rollAngle:i*1.1}}}},"roller-quad":{id:"roller-quad",cameraPreset:"floor-low",computePose:i=>{const e=L(-.16,.16,i),t=I.rollerRadius,n=l(-.34+e,.31,0),r=l(.11+e,.23,0),s=l(-.52+e,.35,0),o=Ve({pelvis:r,chest:n,head:s,pelvisForward:l(0,-1,0),headForward:l(-.5,-.85,0)});return{...o,leftArm:Q(o.lShoulder,l(-.5+e,I.handFloorY,.16),l(.2,-1,.2)),rightArm:Q(o.rShoulder,l(-.5+e,I.handFloorY,-.16),l(.2,-1,-.2)),leftLeg:$(o.lHip,l(.86+e,.14,.13),l(0,-1,0),l(.4,-.9,0)),rightLeg:$(o.rHip,l(.86+e,.14,-.13),l(0,-1,0),l(.4,-.9,0)),cameraPreset:"floor-low",prop:{kind:"foam-roller",position:l(.32,t,0),axis:"z",rollAngle:-e/t}}}},"roller-glute":{id:"roller-glute",cameraPreset:"floor-three-quarter",computePose:i=>{const e=L(-.12,.12,i),t=I.rollerRadius,n=l(.02+e,t*2+.08,0),r=l(-.2+e,n.y+.4,0),s=l(-.28+e,r.y+.19,0),o=tn(n,r,s,l(.95,-.2,0));return{...o,leftArm:Q(o.lShoulder,l(-.34+e,I.handFloorY,-.18),l(-.5,.2,-.8)),rightArm:Q(o.rShoulder,l(-.34+e,I.handFloorY,.18),l(-.5,.2,.8)),leftLeg:$(o.lHip,l(.5+e,I.footSoleY,-.14),l(.1,1,0),l(1,0,0)),rightLeg:$(o.rHip,l(.34+e,.42,.04),l(.2,.7,.7),l(.85,.35,-.38)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:l(.02,t,0),axis:"z",rollAngle:e/t}}}}},bx={"overhead-press":{id:"overhead-press",cameraPreset:"front",computePose:i=>{const e=l(L(.32,.21,i),L(1.36,1.78,i),L(.12,.04,i)),t=l(L(-.32,-.21,i),L(1.36,1.78,i),L(.12,.04,i));return gn({leftHand:e,rightHand:t,leftPole:l(.75,-.5,.35),rightPole:l(-.75,-.5,.35),leftDumbbellAxis:l(1,0,0),rightDumbbellAxis:l(1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"bent-row":{id:"bent-row",cameraPreset:"three-quarter",computePose:i=>{const e=l(-.16,.8,0),t=l(.24,1.03,0),n=l(.41,1.15,0),r=tn(e,t,n,l(.85,-.45,0)),s=l(L(.24,.02,i),L(.55,.84,i),-.22),o=l(L(.24,.02,i),L(.55,.84,i),.22);return{...r,leftArm:Q(r.lShoulder,s,l(-.75,.65,-.2),l(1,0,0)),rightArm:Q(r.rShoulder,o,l(-.75,.65,.2),l(1,0,0)),leftLeg:$(r.lHip,l(-.04,I.footSoleY,-.14),l(1,.1,0),l(1,0,0)),rightLeg:$(r.rHip,l(-.04,I.footSoleY,.14),l(1,.1,0),l(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"bicep-curl":{id:"bicep-curl",cameraPreset:"three-quarter",computePose:i=>{const t=ax(.12,.82,i)*(Math.PI/2),n=L(.08,2.38,i),r=1.01,s=L(.01,.08,i),o=I.forearm,a=l(L(.26,.22,i),r-Math.cos(n)*o,s+Math.sin(n)*o),h=l(L(-.26,-.22,i),r-Math.cos(n)*o,s+Math.sin(n)*o),c=gn({leftHand:a,rightHand:h,leftPole:l(.25,-.65,-.7),rightPole:l(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}),u=(d,f)=>{const p=Ie(bt(d.hand,d.elbow),l(0,-1,0)),_=Ie(l(0,p.z,-p.y),l(0,0,1)),M=Ie(Qe(ci(_,p),f),l(f,0,0));return Ie(qe(Qe(M,Math.sin(t)),Qe(_,Math.cos(t))),l(f,0,0))};return c.leftArm.dumbbellAxis=u(c.leftArm,1),c.rightArm.dumbbellAxis=u(c.rightArm,-1),c}},"lateral-raise":{id:"lateral-raise",cameraPreset:"front",computePose:i=>{const e=L(.16,1.66,i),t=.51,n=l(.19+Math.sin(e)*t,1.32-Math.cos(e)*t,L(.05,.14,i)),r=l(-.19-Math.sin(e)*t,1.32-Math.cos(e)*t,L(.05,.14,i));return gn({leftHand:n,rightHand:r,leftPole:l(.2,-.08,-.96),rightPole:l(-.2,-.08,-.96),leftDumbbellAxis:l(0,0,1),rightDumbbellAxis:l(0,0,1),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"front-raise":{id:"front-raise",cameraPreset:"three-quarter",computePose:i=>{const e=l(-.04,.85,0),t=l(-.03,1.31,0),n=l(-.01,1.52,0),r=tn(e,t,n,l(1,0,0)),s=L(.18,1.66,i),o=.535,a=t.x+Math.sin(s)*o,h=t.y-Math.cos(s)*o;return{...r,leftArm:Q(r.lShoulder,l(a,h,-.18),l(0,-.18,-.96),l(0,0,1)),rightArm:Q(r.rShoulder,l(a,h,.18),l(0,-.18,.96),l(0,0,1)),leftLeg:$(r.lHip,l(-.02,I.footSoleY,-.14),l(1,0,0),l(1,0,0)),rightLeg:$(r.rHip,l(-.02,I.footSoleY,.14),l(1,0,0),l(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"tricep-extension":{id:"tricep-extension",cameraPreset:"three-quarter",computePose:i=>{const e=l(.06,L(1.44,1.82,i),L(-.16,.02,i)),t=l(-.06,L(1.44,1.82,i),L(-.16,.02,i));return gn({leftHand:e,rightHand:t,leftPole:l(.25,.7,.65),rightPole:l(-.25,.7,.65),leftDumbbellAxis:l(0,1,0),rightDumbbellAxis:l(0,1,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1}})}},squat:{id:"squat",cameraPreset:"three-quarter",computePose:i=>{const e=L(.85,.49,i),t=L(0,-.22,i),n=L(.02,.18,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=Math.max(.28,r-.45);return gn({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:l(.28,s,t+n+.08),rightHand:l(-.28,s,t+n+.08),leftPole:l(.45,-.2,-.85),rightPole:l(-.45,-.2,-.85),leftDumbbellAxis:l(0,0,1),rightDumbbellAxis:l(0,0,1),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},rdl:{id:"rdl",cameraPreset:"side",computePose:i=>{const e=L(.08,1.32,i),t=l(L(-.02,-.24,i),L(.85,.78,i),0),n=l(t.x+Math.sin(e)*I.torsoLength,t.y+Math.cos(e)*I.torsoLength,0),r=l(n.x+Math.sin(e)*I.neckHeadOffset,n.y+Math.cos(e)*I.neckHeadOffset,0),s=tn(t,n,r,l(Math.cos(e),-Math.sin(e)*.7,0)),o=L(.06,.14,i),a=Math.max(.27,n.y-.5);return{...s,leftArm:Q(s.lShoulder,l(o,a,-.17),l(-.5,.2,-.8),l(0,0,1)),rightArm:Q(s.rShoulder,l(o,a,.17),l(-.5,.2,.8),l(0,0,1)),leftLeg:$(s.lHip,l(0,I.footSoleY,-.13),l(1,.08,0),l(1,0,0)),rightLeg:$(s.rHip,l(0,I.footSoleY,.13),l(1,.08,0),l(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"reverse-lunge":{id:"reverse-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=l(L(.12,-.06,i),L(.85,.54,i),0),t=l(e.x+L(0,.05,i),e.y+.455,0),n=l(t.x+.02,t.y+I.neckHeadOffset,0),r=tn(e,t,n,l(1,0,0)),s=l(.16,I.footSoleY,.12),o=l(L(.06,-.46,i),L(I.footSoleY,.1,i),-.12),a=Math.max(.24,t.y-.48);return{...r,leftArm:Q(r.lShoulder,l(e.x+.03,a,-.24),l(-.4,0,-.9),l(1,0,0)),rightArm:Q(r.rShoulder,l(e.x+.03,a,.24),l(-.4,0,.9),l(1,0,0)),leftLeg:$(r.lHip,o,l(.65,-.75,0),l(.6,-.8,0)),rightLeg:$(r.rHip,s,l(1,.2,0),l(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}}},Tx={"arm-circles":{id:"arm-circles",cameraPreset:"three-quarter",computePose:i=>{const e=i*Math.PI*2,t=1.36,n=.27,r=I.shoulderHalfWidth+.42,s=t+Math.sin(e)*n,o=Math.cos(e)*n;return gn({stanceHalfW:.17,leftHand:l(r,s,o),rightHand:l(-r,s,o),leftPole:l(.28,-.08,-.94),rightPole:l(-.28,-.08,-.94),cameraPreset:"three-quarter",prop:{kind:"none"}})}},"torso-twist":{id:"torso-twist",cameraPreset:"three-quarter",computePose:i=>{const e=L(-.62,.62,i),t=Math.abs(e)/.62,n=l(0,.85,0),r=l(0,.85+I.torsoLength,0),s=l(0,r.y+I.neckHeadOffset,0),o=l(Math.sin(e),0,Math.cos(e)),a=l(Math.sin(e*.8),0,Math.cos(e*.8)),h=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,0,1),chestForward:o,headForward:a}),c=l(Math.cos(e),0,-Math.sin(e)),u=L(.24,.31,t),d=L(.26,.14,t),f=qe(h.lShoulder,qe(Qe(c,u),qe(Qe(o,d),l(0,.02,0)))),p=qe(h.rShoulder,qe(Qe(c,-u),qe(Qe(o,d),l(0,.02,0)))),_=qe(Qe(c,.52),qe(Qe(o,-.84),l(0,-.1,0))),M=qe(Qe(c,-.52),qe(Qe(o,-.84),l(0,-.1,0)));return{...h,leftArm:Q(h.lShoulder,f,_),rightArm:Q(h.rShoulder,p,M),leftLeg:$(h.lHip,l(.18,I.footSoleY,.02),l(.2,0,1),l(.15,0,.98)),rightLeg:$(h.rHip,l(-.18,I.footSoleY,.02),l(-.2,0,1),l(-.15,0,.98)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"overhead-reach":{id:"overhead-reach",cameraPreset:"front",computePose:i=>{const e=L(.16,2.94,i),t=.515,n=1.29,r=I.shoulderHalfWidth+Math.sin(e)*t,s=n-Math.cos(e)*t,o=L(.04,.08,i);return gn({stanceHalfW:.17,leftHand:l(r,s,o),rightHand:l(-r,s,o),leftPole:l(.45,-.35,-.82),rightPole:l(-.45,-.35,-.82),cameraPreset:"front",prop:{kind:"none"}})}},"cross-body-stretch":{id:"cross-body-stretch",cameraPreset:"front",computePose:i=>{const e=L(.06,.28,i),t=L(.32,.23,i);return gn({stanceHalfW:.16,leftHand:l(L(.14,.1,i),1.18,L(.32,.27,i)),rightHand:l(e,1.24,t),leftPole:l(.6,-.75,.25),rightPole:l(-.15,-.35,.92),cameraPreset:"front",prop:{kind:"none"}})}},"chest-opener":{id:"chest-opener",cameraPreset:"three-quarter",computePose:i=>{const e=L(.84,.98,i),t=L(-.18,-.34,i);return gn({stanceHalfW:.16,torsoForwardZ:L(0,.04,i),leftHand:l(.05,e,t),rightHand:l(-.05,e,t),leftPole:l(.45,-.25,-.86),rightPole:l(-.45,-.25,-.86),cameraPreset:"three-quarter",prop:{kind:"none"}})}},"hip-circles":{id:"hip-circles",cameraPreset:"three-quarter",computePose:i=>{const e=i*Math.PI*2,t=Math.cos(e)*.12,n=Math.sin(e)*.1,r=l(t,.84,n),s=l(t*.25,.84+I.torsoLength,n*.25),o=l(s.x,s.y+I.neckHeadOffset,s.z),a=Ve({pelvis:r,chest:s,head:o,pelvisForward:l(0,0,1),chestForward:l(0,0,1),headForward:l(0,0,1)});return{...a,leftArm:Q(a.lShoulder,l(r.x+.18,r.y+.06,r.z+.04),l(.92,-.15,-.35)),rightArm:Q(a.rShoulder,l(r.x-.18,r.y+.06,r.z+.04),l(-.92,-.15,-.35)),leftLeg:$(a.lHip,l(.21,I.footSoleY,0),l(.16,0,.98),l(.12,0,.99)),rightLeg:$(a.rHip,l(-.21,I.footSoleY,0),l(-.16,0,.98),l(-.12,0,.99)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"knee-hug-march":{id:"knee-hug-march",cameraPreset:"three-quarter",computePose:i=>{const e=l(.03,.85,0),t=l(.02,.85+I.torsoLength,0),n=l(.02,t.y+I.neckHeadOffset,0),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),chestForward:l(0,0,1),headForward:l(0,0,1)}),s=l(-.14,L(I.footSoleY,.44,i),L(.02,.24,i)),o=$(r.rHip,s,l(-.08,.22,.97),l(0,-.25,.96)),a=l(L(.24,o.knee.x+.06,i),L(.86,o.knee.y-.06,i),L(.05,o.knee.z+.06,i)),h=l(L(-.24,o.knee.x-.07,i),L(.86,o.knee.y-.06,i),L(.05,o.knee.z+.06,i));return{...r,leftArm:Q(r.lShoulder,a,l(.55,-.45,-.35)),rightArm:Q(r.rShoulder,h,l(-.55,-.45,-.35)),leftLeg:$(r.lHip,l(.14,I.footSoleY,0),l(.1,0,.99),l(.08,0,.99)),rightLeg:o,cameraPreset:"three-quarter",prop:{kind:"none"}}}},"quad-stretch":{id:"quad-stretch",cameraPreset:"three-quarter",computePose:i=>{const e=l(.04,.85,0),t=l(.03,.85+I.torsoLength,0),n=l(.03,t.y+I.neckHeadOffset,0),r=Ve({pelvis:e,chest:t,head:n,pelvisForward:l(0,0,1),chestForward:l(0,0,1),headForward:l(0,0,1)}),s=l(-.14,L(I.footSoleY,.54,i),L(-.02,-.25,i)),o=l(0,L(0,-.55,i),L(1,-.83,i)),a=$(r.rHip,s,l(0,-.15,.98),o);return{...r,leftArm:Q(r.lShoulder,l(L(.28,.42,i),L(.92,1.18,i),L(.08,.18,i)),l(.65,-.55,-.52)),rightArm:Q(r.rShoulder,l(s.x-.03,Math.max(.76,s.y+.14),s.z+.03),l(-.4,-.45,-.79)),leftLeg:$(r.lHip,l(.14,I.footSoleY,0),l(.08,0,.99),l(.06,0,.99)),rightLeg:a,cameraPreset:"three-quarter",prop:{kind:"none"}}}},"hamstring-fold":{id:"hamstring-fold",cameraPreset:"side",computePose:i=>{const e=L(.1,1.42,i),t=l(L(-.02,-.22,i),L(.85,.79,i),0),n=l(t.x+Math.sin(e)*I.torsoLength,t.y+Math.cos(e)*I.torsoLength,0),r=l(n.x+Math.sin(e)*I.neckHeadOffset,n.y+Math.cos(e)*I.neckHeadOffset,0),s=tn(t,n,r,l(Math.cos(e),-Math.sin(e),0)),o=L(.12,.24,i),a=L(.76,.34,i);return{...s,leftArm:Q(s.lShoulder,l(o,a,-.17),l(-.55,.25,-.79)),rightArm:Q(s.rShoulder,l(o,a,.17),l(-.55,.25,.79)),leftLeg:$(s.lHip,l(0,I.footSoleY,-.15),l(1,0,0),l(1,0,0)),rightLeg:$(s.rHip,l(0,I.footSoleY,.15),l(1,0,0),l(1,0,0)),cameraPreset:"side",prop:{kind:"none"}}}},"cobra-stretch":{id:"cobra-stretch",cameraPreset:"floor-low",computePose:i=>{const e=L(.1,.72,i),t=e+L(.06,.14,i),n=l(-.04,.085,0),r=l(n.x+Math.cos(e)*I.torsoLength,n.y+Math.sin(e)*I.torsoLength,0),s=l(r.x+Math.cos(t)*I.neckHeadOffset,r.y+Math.sin(t)*I.neckHeadOffset,0),o=Ve({pelvis:n,chest:r,head:s,pelvisForward:l(0,-1,0),chestForward:l(Math.sin(e),-Math.cos(e),0),headForward:l(Math.sin(t),-Math.cos(t),0)});return{...o,leftArm:Q(o.lShoulder,l(.31,I.handFloorY,-.2),l(-.85,.45,-.22)),rightArm:Q(o.rShoulder,l(.31,I.handFloorY,.2),l(-.85,.45,.22)),leftLeg:$(o.lHip,l(-.848,.055,-.11),l(0,-1,0),l(-1,-.1,0)),rightLeg:$(o.rHip,l(-.848,.055,.11),l(0,-1,0),l(-1,-.1,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"tricep-stretch":{id:"tricep-stretch",cameraPreset:"front",computePose:i=>gn({stanceHalfW:.16,leftHand:l(L(.06,-.1,i),L(1.54,1.62,i),L(.12,.02,i)),rightHand:l(L(-.14,-.02,i),L(1.48,1.32,i),L(-.04,-.16,i)),leftPole:l(.65,.45,.6),rightPole:l(-.35,.92,-.15),cameraPreset:"front",prop:{kind:"none"}})}},Ax={"overhead-press":"feet-planted","bent-row":"feet-planted","bicep-curl":"feet-planted","lateral-raise":"feet-planted","front-raise":"feet-planted","tricep-extension":"feet-planted",squat:"feet-planted",rdl:"feet-planted","reverse-lunge":"feet-planted","band-pull-apart":"feet-planted","band-row":"feet-planted","band-bicep-curl":"feet-planted","wall-sit":"feet-planted","wall-pushup":"feet-planted","wall-angels":"feet-planted","arm-circles":"feet-planted","torso-twist":"feet-planted","overhead-reach":"feet-planted","cross-body-stretch":"feet-planted","chest-opener":"feet-planted","hip-circles":"feet-planted","knee-hug-march":"feet-planted","quad-stretch":"feet-planted","hamstring-fold":"feet-planted","tricep-stretch":"feet-planted","push-up":"hands-and-toes","plank-tap":"hands-and-toes","bird-dog":"hands-and-knees","cat-cow":"hands-and-knees","band-kickback":"hands-and-knees","childs-pose":"hands-and-knees","floor-press":"supine-back","glute-bridge":"supine-back",crunch:"supine-back","leg-raise":"supine-back","dead-bug":"supine-back","pilates-hundred":"supine-back","single-leg-stretch":"supine-back","roller-thoracic":"supine-back","roller-core-march":"supine-back","russian-twist":"seated-mat","spine-twist":"seated-mat","roller-glute":"seated-mat",superman:"prone-floor","swan-prep":"prone-floor","cobra-stretch":"prone-floor",swimming:"prone-floor","roller-quad":"prone-floor","side-leg-lift":"side-lying","clam-shell":"side-lying","worlds-greatest-stretch":"lunge-floor","lunge-and-reach":"feet-planted","table-twist":"feet-planted","glute-stretch":"supine-back","leg-swings":"feet-planted","jumping-jacks":"feet-planted","forearm-plank":"hands-and-toes","knee-pushup":"hands-and-knees","diamond-pushup":"hands-and-toes","wide-pushup":"hands-and-toes","pike-pushup":"hands-and-toes","archer-pushup":"hands-and-toes","spiderman-pushup":"hands-and-toes","sphinx-pushup":"hands-and-toes",inchworm:"hands-and-toes","commando-plank":"hands-and-toes",burpee:"lunge-floor",sprawl:"lunge-floor","high-knees":"feet-planted","squat-jump":"feet-planted","forward-lunge":"feet-planted","split-lunge":"feet-planted","side-lunge":"feet-planted","cossack-squat":"feet-planted","pistol-squat":"feet-planted","calf-raise":"feet-planted",standup:"feet-planted","single-leg-bridge":"supine-back","mountain-climber":"hands-and-toes",situp:"seated-mat","bicycle-crunch":"supine-back",jackknife:"seated-mat","flutter-kicks":"supine-back","side-plank":"lunge-floor","side-plank-twist":"lunge-floor","hollow-hold":"supine-back","bear-crawl":"hands-and-toes","crab-reach":"feet-planted"};function Ex(i){return i?Ax[i]??"feet-planted":"feet-planted"}const kn={leftUpperArm:I.upperArm,leftForearm:I.forearm,rightUpperArm:I.upperArm,rightForearm:I.forearm,leftThigh:I.thigh,leftShin:I.shin,rightThigh:I.thigh,rightShin:I.shin,restSoleOffsetY:I.footSoleY,palmOffset:.075};function Os(i,e,t,n){const r=Ie(n,l(0,0,1)),s=bt(t,i),o=bt(e,i),a=mn(s,s);if(a<1e-6)return r;const h=mn(o,s)/a,c=qe(i,Qe(s,h)),u=bt(e,c),d=hi(u);if(d<=.006)return r;const f=Ie(u,r);if(d>=.048)return f;const p=(d-.006)/(.048-.006),_=p*p*(3-2*p);return Ie(qe(Qe(r,1-_),Qe(f,_)),f)}function Iu(i,e,t,n,r){const{mid:s,end:o}=_l(i,e,t,n,r),a=Ie(bt(s,i),l(0,-1,0)),h=Ie(bt(o,s),a);return{upperDir:a,lowerDir:h,mid:s,end:o}}function Du(i,e,t,n=1.1,r=!0){const s=Ie(i,l(0,-1,0)),o=bt(e,Qe(s,mn(e,s))),a=bt(t,Qe(s,mn(t,s)));if(hi(o)<.001||hi(a)<.001)return 0;const h=Ie(o,l(1,0,0));let c=Ie(a,h);const u=mn(h,c);let d=1;if(r){u<0&&(c=Qe(c,-1));const M=Math.abs(u);d=M<=.15?0:M>=.55?1:(M-.15)/.4}const f=Math.max(-1,Math.min(1,mn(h,c))),p=mn(ci(h,c),s),_=Math.atan2(p,f)*d;return Math.max(-n,Math.min(n,_))}const _r=.028;function Hs(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function nh(i,e,t){const n=mn(i,e.up),r=Math.abs(mn(i,e.forward)),s=mn(i,e.left)*t,o=Hs(-.3,-.58,n)*Hs(.68,.42,r),a=Hs(.6,.82,n)*Hs(.62,.38,r),h=Math.max(o,a),c=o>=a?.24:.26;if(h>.001&&s<c){const u=(c-s)*h;return Ie(qe(i,Qe(e.left,t*u)),i)}return i}function wx(i,e){return i.kind==="dumbbells"||i.kind==="band"&&(i.mode==="hands"||i.mode==="feet-to-hands")||e==="bicep-curl"||e==="bent-row"?"closed-grip":"open-flat"}function ih(i,e){const t=Ie(i,l(0,1,0)),n=Math.abs(t.y)<.9?l(0,1,0):l(1,0,0),r=Ie(e,n);let s=ci(r,t);hi(s)<1e-4&&(s=ci(n,t));const o=Ie(s,l(0,0,1));return{left:Ie(ci(t,o),l(1,0,0)),up:t,forward:o}}function Rx(i,e){const t=Ie(i,l(0,1,0)),n=Ie(e,l(0,0,1)),r=mn(n,t);let s=bt(n,Qe(t,r));hi(s)<1e-4&&(s=Math.abs(t.z)<.9?l(0,0,1):l(0,1,0));const o=Ie(s,l(0,0,1));return{left:Ie(ci(t,o),l(1,0,0)),up:t,forward:o}}function rh(i){return Math.max(.65,Math.min(1.15,i))}function Bs(i){if(i<=.04)return 1;if(i>=.14)return 0;const e=(.14-i)/(.14-.04);return e*e*(3-2*e)}function sh(i,e,t,n,r,s){const o=s?t.x+(i.x-e.x)*n:i.x,a=s?t.z+(i.z-e.z)*n:i.z;return l(o,i.y+(_r-i.y)*r,a)}function Px(i,e,t=kn){const n=Ex(e),r=(t.leftUpperArm+t.leftForearm+t.rightUpperArm+t.rightForearm)*.5,s=(t.leftThigh+t.leftShin+t.rightThigh+t.rightShin)*.5,o=rh(r/(I.upperArm+I.forearm)),a=rh(s/(I.thigh+I.shin)),h=Ie(bt(i.chest,i.pelvis),l(0,1,0)),c=bt(i.leftLeg.hip,i.rightLeg.hip),u=bt(i.leftArm.shoulder,i.rightArm.shoulder),d=Ie(bt(i.head,i.chest),h),f=ih(h,c),p=ih(h,u),_=Rx(d,i.headForward),M=Ie(bt(i.leftArm.elbow,i.leftArm.shoulder),l(.7,-.7,0)),g=Ie(bt(i.rightArm.elbow,i.rightArm.shoulder),l(-.7,-.7,0)),m=nh(M,p,1),S=nh(g,p,-1),w={leftUpperArm:m,leftForearm:Ie(bt(i.leftArm.hand,i.leftArm.elbow),m),rightUpperArm:S,rightForearm:Ie(bt(i.rightArm.hand,i.rightArm.elbow),S),leftThigh:Ie(bt(i.leftLeg.knee,i.leftLeg.hip),l(0,-1,0)),leftShin:Ie(bt(i.leftLeg.ankle,i.leftLeg.knee),l(0,-1,0)),leftFoot:Ie(bt(i.leftLeg.toe,i.leftLeg.ankle),l(0,-.25,.97)),rightThigh:Ie(bt(i.rightLeg.knee,i.rightLeg.hip),l(0,-1,0)),rightShin:Ie(bt(i.rightLeg.ankle,i.rightLeg.knee),l(0,-1,0)),rightFoot:Ie(bt(i.rightLeg.toe,i.rightLeg.ankle),l(0,-.25,.97))},v=Qe(p.forward,-1),T={leftArm:Os(i.leftArm.shoulder,i.leftArm.elbow,i.leftArm.hand,qe(v,Qe(p.left,.5))),rightArm:Os(i.rightArm.shoulder,i.rightArm.elbow,i.rightArm.hand,qe(v,Qe(p.left,-.5))),leftLeg:Os(i.leftLeg.hip,i.leftLeg.knee,i.leftLeg.ankle,f.forward),rightLeg:Os(i.rightLeg.hip,i.rightLeg.knee,i.rightLeg.ankle,f.forward)},E=Math.min(i.leftLeg.ankle.y-I.footSoleY,i.rightLeg.ankle.y-I.footSoleY,i.leftLeg.toe.y-I.footSoleY*.65,i.rightLeg.toe.y-I.footSoleY*.65),x=n==="hands-and-toes"||n==="hands-and-knees"||n==="prone-floor"||n==="lunge-floor",y=i.prop.kind==="wall"?Ie(i.prop.normal,l(0,0,1)):l(0,0,1),U=Ye=>i.prop.kind==="wall"?mn(bt(Ye,i.prop.center),y)-.03:10,R=(Ye,se)=>{if(i.prop.kind!=="wall"||se<=0)return Ye;const ze=U(Ye),Le=l(Ye.x,Ye.y*a,Ye.z);return qe(Le,Qe(y,(.025-ze)*se))},N=i.prop.kind==="wall"&&U(i.leftArm.hand)<.06&&U(i.rightArm.hand)<.06,H=x?Bs(i.leftArm.hand.y):N?Bs(Math.max(0,U(i.leftArm.hand))):0,C=x?Bs(i.rightArm.hand.y):N?Bs(Math.max(0,U(i.rightArm.hand))):0,D=H>.01,V=C>.01,G=n==="feet-planted"||n==="lunge-floor"||n==="supine-back"||n==="seated-mat",k=G&&Math.min(i.leftLeg.ankle.y,i.leftLeg.toe.y)<.14,ne=G&&Math.min(i.rightLeg.ankle.y,i.rightLeg.toe.y)<.14,W=n==="hands-and-knees"&&i.leftLeg.knee.y<.16,J=n==="hands-and-knees"&&i.rightLeg.knee.y<.16;let X=i.pelvis;if(n==="hands-and-toes"||n==="hands-and-knees"){const Ye=Math.max(.06,i.pelvis.y-I.handFloorY);X=l(i.pelvis.x,_r+Ye*o,i.pelvis.z)}else if(n==="lunge-floor"){const Ye=Math.min(o,a);X=l(i.pelvis.x,Math.max(.12,i.pelvis.y*Ye),i.pelvis.z)}else n==="feet-planted"&&(X=l(i.pelvis.x,i.pelvis.y*a,i.pelvis.z));const ae=o<.95?.88:1,be=o<.95?.16:I.shoulderHalfWidth,Y=qe(X,Qe(f.up,hi(bt(i.chest,i.pelvis))*ae)),he=qe(Y,Qe(p.left,be)),le=qe(Y,Qe(p.left,-be)),_e={leftHandPlanted:D,rightHandPlanted:V,leftHandPlantWeight:H,rightHandPlantWeight:C,leftFootPlanted:k,rightFootPlanted:ne,leftKneePlanted:W,rightKneePlanted:J,leftHandTarget:N?R(i.leftArm.hand,H):sh(i.leftArm.hand,i.leftArm.shoulder,he,o,H,x),rightHandTarget:N?R(i.rightArm.hand,C):sh(i.rightArm.hand,i.rightArm.shoulder,le,o,C,x),leftAnkleTarget:i.leftLeg.ankle,rightAnkleTarget:i.rightLeg.ankle},ce=n==="feet-planted",Pe=n==="hands-and-toes"||n==="hands-and-knees"&&(D||V);return{contactMode:n,pelvisPosition:X,pelvisBasis:f,chestBasis:p,headBasis:_,limbDirs:w,limbPoles:T,contacts:_e,leftDumbbellAxis:Ie(i.leftArm.dumbbellAxis,l(1,0,0)),rightDumbbellAxis:Ie(i.rightArm.dumbbellAxis,l(1,0,0)),handGrip:wx(i.prop,e),lowestSupportY:E,isStandingUpright:ce,isProneHandsOnFloor:Pe,armReachScale:o,legReachScale:a}}const Ya={...bx,...Mx,...mx,..._x,...xx,...gx,...yx,...Sx,...vx,...Tx};function Zo(i,e){const t=(e%1+1)%1,n=Ya[i]??Ya["overhead-press"],r=Wu(i),s=lx(t),o=n.computePose(s,t),a=cx(t),h=r[a];return{pose:o,cue:h,cueIndex:a,progress:s}}function Lx(i,e=18){return px(Ya,i,e)}const oh=["shoulders","upperArms","forearms","chestBack","core","glutes","thighs","calves"],ah={primary:{hex:"#10b981",peakHex:"#34d399",colorInt:1096065,emissiveInt:366185,baseEmissive:.16,peakEmissive:.52},secondary:{hex:"#f59e0b",peakHex:"#fbbf24",colorInt:16096779,emissiveInt:11817737,baseEmissive:.06,peakEmissive:.22}},Cx={shoulders:{hex:"#cbd5e1",peakHex:"#cbd5e1",colorInt:13358561,emissiveInt:0,baseEmissive:0,peakEmissive:0},upperArms:{hex:"#94a3b8",peakHex:"#94a3b8",colorInt:9741240,emissiveInt:0,baseEmissive:0,peakEmissive:0},forearms:{hex:"#64748b",peakHex:"#64748b",colorInt:6583435,emissiveInt:0,baseEmissive:0,peakEmissive:0},chestBack:{hex:"#cbd5e1",peakHex:"#cbd5e1",colorInt:14410991,emissiveInt:0,baseEmissive:0,peakEmissive:0},core:{hex:"#64748b",peakHex:"#64748b",colorInt:4674921,emissiveInt:0,baseEmissive:0,peakEmissive:0},glutes:{hex:"#475569",peakHex:"#475569",colorInt:3359061,emissiveInt:0,baseEmissive:0,peakEmissive:0},thighs:{hex:"#64748b",peakHex:"#64748b",colorInt:6583435,emissiveInt:0,baseEmissive:0,peakEmissive:0},calves:{hex:"#94a3b8",peakHex:"#94a3b8",colorInt:9741240,emissiveInt:0,baseEmissive:0,peakEmissive:0}},lh={"overhead-press":{primary:["shoulders"],secondary:["upperArms","core"]},"bent-row":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"floor-press":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"bicep-curl":{primary:["upperArms"],secondary:["forearms"]},"lateral-raise":{primary:["shoulders"],secondary:["upperArms"]},"front-raise":{primary:["shoulders"],secondary:["chestBack","upperArms"]},"tricep-extension":{primary:["upperArms"],secondary:["shoulders","core"]},squat:{primary:["thighs","glutes"],secondary:["core","calves"]},rdl:{primary:["thighs","glutes"],secondary:["core"]},"reverse-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"glute-bridge":{primary:["glutes"],secondary:["thighs","core"]},crunch:{primary:["core"],secondary:[]},"leg-raise":{primary:["core"],secondary:["thighs"]},"russian-twist":{primary:["core"],secondary:["shoulders"]},"plank-tap":{primary:["core"],secondary:["shoulders","chestBack"]},"band-pull-apart":{primary:["shoulders","chestBack"],secondary:["upperArms"]},"band-row":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"band-bicep-curl":{primary:["upperArms"],secondary:["forearms"]},"band-kickback":{primary:["glutes"],secondary:["thighs","core"]},"wall-sit":{primary:["thighs"],secondary:["glutes","calves"]},"wall-pushup":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"wall-angels":{primary:["chestBack","shoulders"],secondary:["upperArms"]},"push-up":{primary:["chestBack"],secondary:["upperArms","core"]},"bird-dog":{primary:["core","glutes"],secondary:["chestBack","shoulders"]},"dead-bug":{primary:["core"],secondary:["thighs","shoulders"]},superman:{primary:["core","glutes"],secondary:["chestBack"]},"roller-thoracic":{primary:["chestBack"],secondary:["shoulders"]},"roller-quad":{primary:["thighs"],secondary:["glutes"]},"roller-glute":{primary:["glutes"],secondary:["thighs"]},"roller-core-march":{primary:["core"],secondary:["thighs","glutes"]},"pilates-hundred":{primary:["core"],secondary:["shoulders","thighs"]},"single-leg-stretch":{primary:["core"],secondary:["thighs"]},"swan-prep":{primary:["chestBack"],secondary:["core","shoulders"]},"side-leg-lift":{primary:["glutes"],secondary:["thighs","core"]},"spine-twist":{primary:["core"],secondary:["chestBack","shoulders"]},"clam-shell":{primary:["glutes"],secondary:["thighs"]},swimming:{primary:["chestBack","glutes"],secondary:["core","shoulders"]},"cat-cow":{primary:["core","chestBack"],secondary:["shoulders"]},"worlds-greatest-stretch":{primary:["glutes","thighs"],secondary:["chestBack","core"]},"childs-pose":{primary:["chestBack","core"],secondary:["glutes","shoulders"]},"arm-circles":{primary:["shoulders"],secondary:["upperArms","chestBack"]},"torso-twist":{primary:["core","chestBack"],secondary:["shoulders"]},"overhead-reach":{primary:["shoulders","chestBack"],secondary:["upperArms","core"]},"cross-body-stretch":{primary:["shoulders"],secondary:["chestBack","upperArms"]},"chest-opener":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"hip-circles":{primary:["glutes","thighs"],secondary:["core"]},"knee-hug-march":{primary:["glutes","thighs"],secondary:["core","calves"]},"quad-stretch":{primary:["thighs"],secondary:["glutes","calves"]},"hamstring-fold":{primary:["thighs","glutes"],secondary:["calves","chestBack"]},"cobra-stretch":{primary:["core"],secondary:["chestBack","shoulders"]},"tricep-stretch":{primary:["upperArms"],secondary:["shoulders","chestBack"]},"lunge-and-reach":{primary:["thighs","glutes"],secondary:["shoulders","core"]},"table-twist":{primary:["glutes","shoulders"],secondary:["chestBack","core"]},"glute-stretch":{primary:["glutes"],secondary:["thighs","core"]},"leg-swings":{primary:["thighs","glutes"],secondary:["calves","core"]},"jumping-jacks":{primary:["calves","shoulders"],secondary:["thighs","core"]},"forearm-plank":{primary:["core"],secondary:["shoulders","glutes"]},"knee-pushup":{primary:["chestBack"],secondary:["upperArms","core"]},"diamond-pushup":{primary:["upperArms","chestBack"],secondary:["core","shoulders"]},"wide-pushup":{primary:["chestBack","shoulders"],secondary:["upperArms","core"]},"pike-pushup":{primary:["shoulders"],secondary:["upperArms","core"]},"archer-pushup":{primary:["chestBack","shoulders"],secondary:["upperArms","core"]},"spiderman-pushup":{primary:["chestBack","core"],secondary:["shoulders","upperArms"]},"sphinx-pushup":{primary:["upperArms","shoulders"],secondary:["chestBack","core"]},inchworm:{primary:["chestBack","core"],secondary:["shoulders","thighs"]},"commando-plank":{primary:["upperArms","core"],secondary:["shoulders","chestBack"]},burpee:{primary:["thighs","chestBack","core"],secondary:["shoulders","glutes"]},sprawl:{primary:["thighs","core"],secondary:["glutes","shoulders"]},"high-knees":{primary:["thighs","core"],secondary:["calves","glutes"]},"squat-jump":{primary:["thighs","glutes"],secondary:["calves","core"]},"forward-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"split-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"side-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"cossack-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"pistol-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"calf-raise":{primary:["calves"],secondary:["thighs","core"]},standup:{primary:["thighs","core"],secondary:["glutes","calves"]},"single-leg-bridge":{primary:["glutes","thighs"],secondary:["core"]},"mountain-climber":{primary:["core","thighs"],secondary:["shoulders","calves"]},situp:{primary:["core"],secondary:["thighs"]},"bicycle-crunch":{primary:["core"],secondary:["thighs"]},jackknife:{primary:["core"],secondary:["thighs","shoulders"]},"flutter-kicks":{primary:["core"],secondary:["thighs"]},"side-plank":{primary:["core"],secondary:["shoulders","glutes"]},"side-plank-twist":{primary:["core","shoulders"],secondary:["chestBack","glutes"]},"hollow-hold":{primary:["core"],secondary:["thighs","shoulders"]},"bear-crawl":{primary:["core","shoulders"],secondary:["thighs","upperArms"]},"crab-reach":{primary:["upperArms","glutes"],secondary:["shoulders","core"]}},Ix=[{pattern:/\b(lower\s*back|lumbar|abs?|abdominals?|core|obliques?|transverse|waist|spinal)\b/i,region:"core"},{pattern:/\b(shoulders?|deltoids?|delts?|traps?|rotator)\b/i,region:"shoulders"},{pattern:/\b(biceps?|triceps?|upper\s*arms?|arms?)\b/i,region:"upperArms"},{pattern:/\b(forearms?|wrists?|grip)\b/i,region:"forearms"},{pattern:/\b(chest|pectorals?|pecs?|lats?|upper\s*back|mid[- ]?back|rhomboids?|thoracic)\b/i,region:"chestBack"},{pattern:/\b(glutes?|piriformis|hips?|hip\s*flexors?|butt)\b/i,region:"glutes"},{pattern:/\b(quads?|quadriceps|hamstrings?|thighs?|it[- ]?band|legs?)\b/i,region:"thighs"},{pattern:/\b(calves|calf|shins?|ankles?)\b/i,region:"calves"}];function Dx(i){const e=[];for(const t of Ix)t.pattern.test(i)&&!e.includes(t.region)&&e.push(t.region);return e}function ch(i,e){const t={shoulders:"neutral",upperArms:"neutral",forearms:"neutral",chestBack:"neutral",core:"neutral",glutes:"neutral",thighs:"neutral",calves:"neutral"};for(const n of e)t[n]="secondary";for(const n of i)t[n]="primary";return t}function $o(i,e){if(e&&e.trim().length>0){const n=e.split(/[•,/+&]/g).map(o=>o.trim()).filter(Boolean),r=[],s=[];for(const o of n){const a=Dx(o);if(a.length!==0)if(r.length===0)for(const h of a)r.includes(h)||r.push(h);else for(const h of a)!r.includes(h)&&!s.includes(h)&&s.push(h)}if(r.length>0)return ch(r,s)}const t=lh[i]??lh["overhead-press"];return ch(t.primary,t.secondary)}function Jo(i,e){return e==="primary"?ah.primary:e==="secondary"?ah.secondary:Cx[i]}const Js=new F(0,1,0);function Nx(){const i=[],e=[];return{trackGeo(t){return i.push(t),t},trackMat(t){return e.push(t),t},disposeAll(){for(const t of i)t.dispose();for(const t of e)t.dispose()}}}function $t(i,e){return e.set(i.x,i.y,i.z)}function fn(i,e,t,n,r,s,o){r.subVectors(t,e);const a=r.length();if(a<1e-4){i.visible=!1;return}i.visible=!0,s.addVectors(e,t).multiplyScalar(.5),i.position.copy(s),r.divideScalar(a),o.setFromUnitVectors(Js,r),i.quaternion.copy(o),i.scale.set(n,a,n)}function Fx(i,e,t,n,r){const{trackGeo:s,trackMat:o}=e,a=new Ft;i.add(a);const h=He=>{const fe=Jo(He,"neutral");return o(new ft({color:new ue(fe.colorInt),emissive:new ue(0),emissiveIntensity:0,roughness:.38,metalness:.14}))},c={shoulders:h("shoulders"),upperArms:h("upperArms"),forearms:h("forearms"),chestBack:h("chestBack"),core:h("core"),glutes:h("glutes"),thighs:h("thighs"),calves:h("calves")},u=o(new ft({color:new ue(14870768),roughness:.36,metalness:.14})),d=o(new ft({color:new ue(3359061),roughness:.48,metalness:.18})),f=o(new ft({color:new ue(15857145),roughness:.38,metalness:.1})),p=o(new ft({color:new ue(16317180),roughness:.36,metalness:.1})),_=o(new ft({color:new ue(988970),emissive:new ue(1096065),emissiveIntensity:.28,roughness:.2,metalness:.5})),M=He=>{for(const fe of oh){const gt=He[fe],Oe=Jo(fe,gt),Xe=c[fe];Xe.color.setHex(Oe.colorInt),Xe.emissive.setHex(Oe.emissiveInt),Xe.emissiveIntensity=Oe.baseEmissive}},g=(He,fe)=>{for(const gt of oh){const Oe=He[gt];if(Oe==="neutral")continue;const Xe=Jo(gt,Oe);c[gt].emissiveIntensity=Xe.baseEmissive+(Xe.peakEmissive-Xe.baseEmissive)*fe}};M(r);const m=new Ft,S=s(new Ei(.105,24,18)),w=new Ge(S,u);w.castShadow=!0,m.add(w);const v=s(new Kr(.017,.085,6,12)),T=new Ge(v,_);T.rotation.z=Math.PI/2,T.position.set(0,.014,.09),m.add(T),a.add(m);const E=new Ge(t,u);E.castShadow=!0,a.add(E);const x=new Ft,y=s(new Kr(.106,.115,10,20)),U=new Ge(y,c.chestBack);U.scale.set(1.48,1,.84),U.castShadow=!0,x.add(U);const R=s(new yn(.108,.108,.022,24)),N=new Ge(R,d);N.scale.set(1.49,1,.85),N.position.set(0,.052,0),x.add(N),a.add(x);const H=new Ft,C=s(new yn(.104,.098,.165,20)),D=new Ge(C,c.core);D.scale.set(1.22,1,.78),D.castShadow=!0,H.add(D),a.add(H);const V=new Ft,G=s(new Kr(.088,.105,8,18)),k=new Ge(G,c.glutes);k.rotation.z=Math.PI/2,k.scale.set(1,1,.94),k.castShadow=!0,V.add(k),a.add(V);const ne=new Ge(t,c.shoulders);ne.castShadow=!0,a.add(ne);const W=He=>{const fe=new Ge(t,He);return fe.castShadow=!0,a.add(fe),fe},J=(He,fe)=>{const gt=new Ge(n,He);return gt.scale.setScalar(fe),gt.castShadow=!0,a.add(gt),gt},X={leftUpperArm:W(c.upperArms),leftForearm:W(c.forearms),rightUpperArm:W(c.upperArms),rightForearm:W(c.forearms),leftThigh:W(c.thighs),leftShin:W(c.calves),leftFoot:W(f),rightThigh:W(c.thighs),rightShin:W(c.calves),rightFoot:W(f)},ae={leftShoulder:J(c.shoulders,.062),rightShoulder:J(c.shoulders,.062),leftElbow:J(c.upperArms,.044),rightElbow:J(c.upperArms,.044),leftHand:J(p,.042),rightHand:J(p,.042),leftHip:J(c.glutes,.064),rightHip:J(c.glutes,.064),leftKnee:J(c.thighs,.052),rightKnee:J(c.thighs,.052),leftAnkle:J(f,.04),rightAnkle:J(f,.04)},be=new F,Y=new F,he=new F,le=new F,_e=new F,ce=new mt,Pe=new je,Ye=new F,se=new F,ze=new F,Le=new F,Fe=new F,tt=new F,st=new F,_t=new F,ge=new F,Ze=new F,lt=new F,Ct=new F,wt=new F,Ut=new F,z=new F,Wt=new F,yt=new F;return{setVisible(He){a.visible=He},syncHighlights:M,vectors:{vLHd:tt,vRHd:ge,vLKn:lt,vRKn:z,vLAn:Ct,vRAn:Wt,vLTo:wt,vRTo:yt},applyPose(He,fe,gt){g(fe,gt),$t(He.pelvis,Ye),$t(He.chest,se),$t(He.head,ze),$t(He.leftArm.shoulder,Le),$t(He.leftArm.elbow,Fe),$t(He.leftArm.hand,tt),$t(He.rightArm.shoulder,st),$t(He.rightArm.elbow,_t),$t(He.rightArm.hand,ge),$t(He.leftLeg.hip,Ze),$t(He.leftLeg.knee,lt),$t(He.leftLeg.ankle,Ct),$t(He.leftLeg.toe,wt),$t(He.rightLeg.hip,Ut),$t(He.rightLeg.knee,z),$t(He.rightLeg.ankle,Wt),$t(He.rightLeg.toe,yt),m.position.copy(ze),_e.set(He.headForward.x,He.headForward.y,He.headForward.z).normalize(),le.subVectors(ze,se).normalize(),Math.abs(_e.dot(le))>.96&&le.set(0,1,0),he.crossVectors(le,_e).normalize(),le.crossVectors(_e,he).normalize(),Pe.makeBasis(he,le,_e),m.quaternion.setFromRotationMatrix(Pe),le.subVectors(se,Ye).normalize(),he.subVectors(Le,st).normalize(),_e.crossVectors(he,le).normalize(),he.crossVectors(le,_e).normalize(),Pe.makeBasis(he,le,_e),x.position.lerpVectors(Ye,se,.72),x.quaternion.setFromRotationMatrix(Pe),H.position.lerpVectors(Ye,se,.34),H.quaternion.setFromRotationMatrix(Pe),he.subVectors(Ze,Ut).normalize(),_e.crossVectors(he,le).normalize(),he.crossVectors(le,_e).normalize(),Pe.makeBasis(he,le,_e),V.position.copy(Ye),V.quaternion.setFromRotationMatrix(Pe),fn(E,se,ze,.044,be,Y,ce),fn(ne,st,Le,.052,be,Y,ce),fn(X.leftUpperArm,Le,Fe,.044,be,Y,ce),fn(X.leftForearm,Fe,tt,.037,be,Y,ce),fn(X.rightUpperArm,st,_t,.044,be,Y,ce),fn(X.rightForearm,_t,ge,.037,be,Y,ce),fn(X.leftThigh,Ze,lt,.058,be,Y,ce),fn(X.leftShin,lt,Ct,.046,be,Y,ce),fn(X.leftFoot,Ct,wt,.036,be,Y,ce),fn(X.rightThigh,Ut,z,.058,be,Y,ce),fn(X.rightShin,z,Wt,.046,be,Y,ce),fn(X.rightFoot,Wt,yt,.036,be,Y,ce),ae.leftShoulder.position.copy(Le),ae.rightShoulder.position.copy(st),ae.leftElbow.position.copy(Fe),ae.rightElbow.position.copy(_t),ae.leftHand.position.copy(tt),ae.rightHand.position.copy(ge),ae.leftHip.position.copy(Ze),ae.rightHip.position.copy(Ut),ae.leftKnee.position.copy(lt),ae.rightKnee.position.copy(z),ae.leftAnkle.position.copy(Ct),ae.rightAnkle.position.copy(Wt)}}}function Ux(i,e,t){let n="front";const r=new F(0,.96,0),s=new F(0,.96,0),o=new F(.22,.28,2.85),a=new F(.22,.28,2.85),h=new F;let c=0,u=0,d=!1,f=!1,p=null,_=0,M=0;const g=v=>{v!==d&&(d=v,t==null||t(v))},m=v=>{var T;v.button!==0&&v.pointerType==="mouse"||(f=!0,p=v.pointerId,_=v.clientX,M=v.clientY,i.style.cursor="grabbing",(T=i.setPointerCapture)==null||T.call(i,v.pointerId))},S=v=>{if(!f||v.pointerId!==p)return;const T=v.clientX-_,E=v.clientY-M;_=v.clientX,M=v.clientY,c-=T*.0085,u=Math.max(-.55,Math.min(.8,u-E*.0065)),(Math.abs(c)>.04||Math.abs(u)>.04)&&g(!0)},w=v=>{var T;!f||v.pointerId!==p||(f=!1,p=null,i.style.cursor="grab",(T=i.hasPointerCapture)!=null&&T.call(i,v.pointerId)&&i.releasePointerCapture(v.pointerId))};return i.addEventListener("pointerdown",m),i.addEventListener("pointermove",S),i.addEventListener("pointerup",w),i.addEventListener("pointercancel",w),{getActivePreset(){return n},syncPreset(v,T){n=v;const E=hx[v];s.set(E.target.x,E.target.y,E.target.z),a.set(E.position.x-E.target.x,E.position.y-E.target.y,E.position.z-E.target.z),T&&(r.copy(s),o.copy(a))},updateCamera(v){const T=1-Math.exp(-Math.min(.1,v)*6.5);r.lerp(s,T),o.lerp(a,T);const E=o.length(),x=Math.atan2(o.x,o.z),y=Math.acos(Math.max(-.98,Math.min(.98,o.y/E))),U=x+c,R=Math.max(.32,Math.min(Math.PI/2-.05,y+u));h.set(r.x+E*Math.sin(R)*Math.sin(U),Math.max(.24,r.y+E*Math.cos(R)),r.z+E*Math.sin(R)*Math.cos(U)),e.position.copy(h),e.lookAt(r)},resetOrbit(){c=0,u=0,g(!1)},dispose(){i.removeEventListener("pointerdown",m),i.removeEventListener("pointermove",S),i.removeEventListener("pointerup",w),i.removeEventListener("pointercancel",w)}}}function Ox(i,e){const{trackGeo:t,trackMat:n}=e,r=t(new Nt(1,1,1)),s=n(new ft({color:new ue(3718648),emissive:new ue(165063),emissiveIntensity:.35,roughness:.45,metalness:.05})),o=[];for(let T=0;T<24;T+=1){const E=new Ge(r,s);E.visible=!1,i.add(E),o.push(E)}const a=new F,h=new F,c=new F,u=new F,d=new F,f=new F,p=new F,_=new F,M=new F,g=new F,m=new F,S=new mt,w=(T,E,x,y=.022,U=.005)=>{fn(T,E,x,1,g,m,S),T.visible&&T.scale.set(y,T.scale.y,U)},v=(T,E,x,y,U)=>{for(let R=0;R<E;R+=1){const N=R/E,H=(R+1)/E,C=1-N,D=1-H;a.set(C*C*x.x+2*C*N*y.x+N*N*U.x,C*C*x.y+2*C*N*y.y+N*N*U.y,C*C*x.z+2*C*N*y.z+N*N*U.z),h.set(D*D*x.x+2*D*H*y.x+H*H*U.x,D*D*x.y+2*D*H*y.y+H*H*U.y,D*D*x.z+2*D*H*y.z+H*H*U.z),w(o[T+R],a,h)}};return{applyBand(T,{vLHd:E,vRHd:x,vLKn:y,vRKn:U,vLAn:R,vRAn:N,vLTo:H,vRTo:C}){for(const G of o)G.visible=!1;if(T.kind!=="band")return;if(T.mode==="hands"){const G=E.distanceTo(x),k=Math.max(0,.12-G*.1);M.set(0,.017,0),d.copy(E).add(M),f.copy(x).add(M),c.addVectors(d,f).multiplyScalar(.5),c.y-=k,v(0,8,d,c,f),p.copy(E).sub(M),_.copy(x).sub(M),u.addVectors(p,_).multiplyScalar(.5),u.y-=k,v(8,8,p,u,_),w(o[16],d,p),w(o[17],f,_);return}if(T.mode==="feet-to-hands"){const G=d.lerpVectors(R,H,.42).setY(.015),k=f.lerpVectors(N,C,.42).setY(.015);M.subVectors(H,R).setY(0),M.lengthSq()<1e-4?M.set(0,0,1):M.normalize(),M.multiplyScalar(.018),p.copy(G).add(M),_.copy(E).addScaledVector(M,.45),c.addVectors(p,_).multiplyScalar(.5),v(0,5,p,c,_),p.copy(G).sub(M),_.copy(E).addScaledVector(M,-.45),c.addVectors(p,_).multiplyScalar(.5),v(5,5,p,c,_),p.copy(k).add(M),_.copy(x).addScaledVector(M,.45),u.addVectors(p,_).multiplyScalar(.5),v(10,5,p,u,_),p.copy(k).sub(M),_.copy(x).addScaledVector(M,-.45),u.addVectors(p,_).multiplyScalar(.5),v(15,5,p,u,_),p.copy(G).add(M),_.copy(k).add(M),w(o[20],p,_),p.copy(G).sub(M),_.copy(k).sub(M),w(o[21],p,_),p.copy(E).addScaledVector(M,.45),_.copy(E).addScaledVector(M,-.45),w(o[22],p,_),p.copy(x).addScaledVector(M,.45),_.copy(x).addScaledVector(M,-.45),w(o[23],p,_);return}const D=T.mode==="knees"?y:R,V=T.mode==="knees"?U:N;g.subVectors(V,D),M.set(-g.z,0,g.x),M.lengthSq()<1e-4?M.set(1,0,0):M.normalize(),M.multiplyScalar(.022),d.copy(D).add(M),f.copy(V).add(M),c.addVectors(d,f).multiplyScalar(.5),c.y+=.025,v(0,6,d,c,f),p.copy(D).sub(M),_.copy(V).sub(M),u.addVectors(p,_).multiplyScalar(.5),u.y+=.025,v(6,6,p,u,_),w(o[12],d,p),w(o[13],f,_)}}}function hh(i){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n&&(n.fillStyle="#0f172a",n.fillRect(0,0,128,128),n.strokeStyle="#34d399",n.lineWidth=9,n.beginPath(),n.arc(128/2,128/2,128*.43,0,Math.PI*2),n.stroke(),n.fillStyle="#f8fafc",n.font="900 40px Inter, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i.slice(0,6),128/2,128/2+2));const r=new fu(t);return r.colorSpace=Bt,r.needsUpdate=!0,r}function Qo(i,e,t,n,r,s){const o=new Ft,a=new Ge(i,n);a.castShadow=!0,o.add(a);const h=[-.095,.095],c=[];for(const u of h){const d=new Ge(e,r);d.position.y=u,d.castShadow=!0,o.add(d);const f=new ft({map:s,roughness:.45,metalness:.15});c.push(f);const p=new Ge(t,f);p.position.y=u+(u>0?.023:-.023),p.rotation.x=u>0?-Math.PI/2:Math.PI/2,o.add(p)}return{group:o,endCapMaterials:c}}function Hx(i,e,t,n,r,s="terrace",o="trainer"){const{trackGeo:a,trackMat:h}=e,c=a(new yn(.017,.017,.22,12)),u=a(new yn(.064,.064,.044,6)),d=a(new mr(.052,18)),f=h(new ft({color:new ue(9741240),roughness:.3,metalness:.7})),p=h(new ft({color:new ue(1976635),roughness:.45,metalness:.45}));let _=hh(n??"5kg");const M=Qo(c,u,d,f,p,_),g=Qo(c,u,d,f,p,_),m=Qo(c,u,d,f,p,_);i.add(M.group,g.group,m.group);const S=Ox(i,e),w=new Ft,v=a(new yn(I.rollerRadius,I.rollerRadius,.48,24)),T=h(new ft({color:new ue(959977),roughness:.65,metalness:.08})),E=new Ge(v,T);E.castShadow=!0,E.receiveShadow=!0,w.add(E);const x=a(new yn(.044,.044,.49,16)),y=h(new ft({color:new ue(988970),roughness:.7}));w.add(new Ge(x,y));const U=a(new Nt(.012,.46,.012)),R=h(new ft({color:new ue(3718648),roughness:.5}));for(let se=0;se<8;se+=1){const ze=se/8*Math.PI*2,Le=new Ge(U,R);Le.position.set(Math.cos(ze)*(I.rollerRadius-.002),0,Math.sin(ze)*(I.rollerRadius-.002)),Le.rotation.y=-ze,w.add(Le)}w.visible=!1,i.add(w);const N=new Ft,H=a(new Nt(1.9,2.05,.06)),C=h(new ft({color:new ue(16052456),roughness:.92,metalness:0,transparent:!1,opacity:1})),D=new Ge(H,C);D.castShadow=!1,D.receiveShadow=!0,N.add(D);const V=h(new ft({color:new ue(14603976),roughness:.82,metalness:.02})),G=new Ge(a(new Nt(1.96,.055,.095)),V);G.position.y=1.04,G.castShadow=!1,G.receiveShadow=!0,N.add(G);const k=h(new ft({color:new ue(13353908),roughness:.86,metalness:.02})),ne=new Ge(a(new Nt(1.94,.055,.08)),k);ne.position.y=-1,ne.receiveShadow=!0,N.add(ne);const W=new Ge(a(new Nt(1.92,.025,.07)),t);W.position.y=-1.01,N.add(W);const J=se=>{se==="terrace"?(C.color.setHex(16052456),C.roughness=.92,C.metalness=0,C.transparent=!1,C.opacity=1,C.needsUpdate=!0,V.color.setHex(14603976),V.roughness=.82,G.visible=!0,k.color.setHex(13353908),k.roughness=.86,ne.visible=!0,W.visible=!1):se==="zen-loft"?(C.color.setHex(13946307),C.roughness=.9,C.metalness=0,C.transparent=!1,C.opacity=1,C.needsUpdate=!0,V.color.setHex(10253905),V.roughness=.68,G.visible=!0,k.color.setHex(4928806),k.roughness=.72,ne.visible=!0,W.visible=!1):(C.color.setHex(1976635),C.roughness=.85,C.metalness=.08,C.transparent=!0,C.opacity=.88,C.needsUpdate=!0,G.visible=!1,ne.visible=!1,W.visible=!0)};J(s),N.visible=!1,i.add(N);const X=new Ft,ae=se=>{X.scale.setScalar(se==="trainer"?.9:1)};ae(o),i.add(X);const be=h(new Cf({color:new ue(1096065),dashSize:.045,gapSize:.032,transparent:!0,opacity:.45,depthWrite:!1})),Y=a(new Ei(.015,12,10)),he=h(new si({color:new ue(3462041),transparent:!0,opacity:.65,depthWrite:!1}));let le=[];const _e=se=>{for(const Le of le)Le.dispose();le=[],X.clear();const ze=Lx(se);for(const Le of ze){const Fe=new Float32Array(Le.length*3);for(let Ze=0;Ze<Le.length;Ze+=1){const lt=Le[Ze];Fe[Ze*3]=lt.x,Fe[Ze*3+1]=lt.y,Fe[Ze*3+2]=lt.z}const tt=new nn;tt.setAttribute("position",new Lt(Fe,3)),le.push(tt);const st=new fo(tt,be);st.computeLineDistances(),X.add(st);const _t=Le[Le.length-1],ge=new Ge(Y,he);ge.position.set(_t.x,_t.y,_t.z),X.add(ge)}};_e(r);const ce=new F,Pe=new mt,Ye=new F(0,0,1);return{applyProps(se,ze,Le){const{vLHd:Fe,vRHd:tt}=Le,st=ze!==null,_t=st&&se.prop.kind==="dumbbells"&&se.prop.count===1,ge=st&&!_t;M.group.visible=ge,g.group.visible=ge,m.group.visible=_t,ge?(M.group.position.copy(Fe),ce.set(se.leftArm.dumbbellAxis.x,se.leftArm.dumbbellAxis.y,se.leftArm.dumbbellAxis.z),M.group.quaternion.setFromUnitVectors(Js,ce.normalize()),g.group.position.copy(tt),ce.set(se.rightArm.dumbbellAxis.x,se.rightArm.dumbbellAxis.y,se.rightArm.dumbbellAxis.z),g.group.quaternion.setFromUnitVectors(Js,ce.normalize())):_t&&(m.group.position.addVectors(Fe,tt).multiplyScalar(.5),ce.subVectors(Fe,tt),ce.lengthSq()<1e-4?ce.set(1,0,0):ce.normalize(),m.group.quaternion.setFromUnitVectors(Js,ce)),S.applyBand(se.prop,Le),se.prop.kind==="foam-roller"?(w.visible=!0,w.position.set(se.prop.position.x,se.prop.position.y,se.prop.position.z),se.prop.axis==="z"?w.rotation.set(Math.PI/2,se.prop.rollAngle,0):w.rotation.set(0,se.prop.rollAngle,Math.PI/2)):w.visible=!1,se.prop.kind==="wall"?(N.visible=!0,N.position.set(se.prop.center.x,se.prop.center.y,se.prop.center.z),ce.set(se.prop.normal.x,se.prop.normal.y,se.prop.normal.z).normalize(),Pe.setFromUnitVectors(Ye,ce),N.quaternion.copy(Pe)):N.visible=!1},setWeightLabel(se){const ze=hh(se);for(const Le of[M,g,m])for(const Fe of Le.endCapMaterials)Fe.map=ze,Fe.needsUpdate=!0;_.dispose(),_=ze},setStageTheme:J,setAvatarStyle:ae,rebuildMotionGuides:_e,dispose(){_.dispose();for(const se of[M,g,m])for(const ze of se.endCapMaterials)ze.dispose();for(const se of le)se.dispose();le=[]}}}function uh(i,e){if(e===gd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===za||e===Jh){let t=i.getIndex();if(t===null){const s=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===za)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Bx(i){const e=new Map,t=new Map,n=i.clone();return Nu(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(h){return t.get(h)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Nu(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Nu(i.children[n],e.children[n],t)}class kx extends yr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xx(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new Zx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new Qx(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new dh(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dh(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new sM(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Zr.extractUrlBase(e);o=Zr.resolveURL(c,this.path)}else o=Zr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},h=new Mu(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},a={},h=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===Fu){try{o[ot.KHR_BINARY_GLTF]=new oM(e)}catch(d){r&&r(d);return}s=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else s=JSON.parse(h.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new MM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(d){case ot.KHR_MATERIALS_UNLIT:o[d]=new Vx;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[d]=new aM(s,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[d]=new lM;break;case ot.KHR_MESH_QUANTIZATION:o[d]=new cM;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function zx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Gx{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,h=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new ue(16777215);h.color!==void 0&&u.setRGB(h.color[0],h.color[1],h.color[2],xn);const d=h.range!==void 0?h.range:0;switch(h.type){case"directional":c=new Zs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jf(u),c.distance=d;break;case"spot":c=new Jf(u),c.distance=d,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,c.angle=h.spot.outerConeAngle,c.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return c.position.set(0,0,0),zn(c,h),h.intensity!==void 0&&(c.intensity=h.intensity),c.name=t.createUniqueName(h.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(h){return n._getNodeRef(t.cache,a,h)})}}class Vx{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return si}extendParams(e,t,n){const r=[];e.color=new ue(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Bt))}return Promise.all(r)}}class Wx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Xx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new at(s,s)}return Promise.all(r)}}class Yx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}}class qx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Kx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}}class Zx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}}class $x{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}}class Jx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(s[0],s[1],s[2],xn),Promise.all(r)}}class Qx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class jx{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(s[0],s[1],s[2],xn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(r)}}class eM{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}}class tM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}}class nM{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class iM{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let h=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(h=c)}return n.loadTextureImage(e,o.source,h)}}class rM{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let h=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(h=c)}return n.loadTextureImage(e,o.source,h)}}class dh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const h=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(a,h,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,r.mode,r.filter),p})})}else return null}}class sM{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const c of r.primitives)if(c.mode!==vn.TRIANGLES&&c.mode!==vn.TRIANGLE_STRIP&&c.mode!==vn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],h={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(h[c]=u,h[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,p=[];for(const _ of d){const M=new je,g=new F,m=new mt,S=new F(1,1,1),w=new hu(_.geometry,_.material,f);for(let T=0;T<f;T++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,T),h.ROTATION&&m.fromBufferAttribute(h.ROTATION,T),h.SCALE&&S.fromBufferAttribute(h.SCALE,T),w.setMatrixAt(T,M.compose(g,m,S));let v=null;for(const T in h)if(T==="_COLOR_0"){const E=h[T];w.instanceColor=new io(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){const x=w.geometry;v=new nn,v.name=x.name;for(const y in x.attributes)v.setAttribute(y,x.attributes[y]);for(const y in x.morphAttributes)v.morphAttributes[y]=x.morphAttributes[y];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(const y of x.groups)v.addGroup(y.start,y.count,y.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),w.geometry=v}const E=h[T];v.setAttribute(T,new io(E.array,E.itemSize,E.normalized))}Pt.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Fu="glTF",Hr=12,fh={JSON:1313821514,BIN:5130562};class oM{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Hr,s=new DataView(e,Hr);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const h=s.getUint32(o,!0);if(o+=4,h===fh.JSON){const c=new Uint8Array(e,Hr+o,a);this.content=n.decode(c)}else if(h===fh.BIN){const c=Hr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class aM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},h={},c={};for(const u in o){const d=qa[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=qa[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],p=hr[f.componentType];c[d]=p.name,h[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,f){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const M=p.attributes[_],g=h[_];g!==void 0&&(M.normalized=g)}d(p)},a,c,xn,f)})})}}class lM{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class cM{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Uu extends Mr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=a*2,c=a*3,u=r-t,d=(n-t)/u,f=d*d,p=f*d,_=e*c,M=_-c,g=-2*p+3*f,m=p-f,S=1-g,w=m-f+d;for(let v=0;v!==a;v++){const T=o[M+v+a],E=o[M+v+h]*u,x=o[_+v+a],y=o[_+v]*u;s[v]=S*T+w*E+g*x+m*y}return s}}const hM=new mt;class uM extends Uu{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return hM.fromArray(s).normalize().toArray(s),s}}const vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ph={9728:kt,9729:Kt,9984:Wh,9985:Ws,9986:Gr,9987:Pn},mh={33071:Wn,33648:Qs,10497:Ri},jo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dM={CUBICSPLINE:void 0,LINEAR:es,STEP:jr},ea={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),i.DefaultMaterial}function Bi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],a=[],h=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(f)}if(r){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(f)}if(s){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;h.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(h)]).then(function(c){const u=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function mM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gM(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ta(t.attributes):e=i.indices+":"+ta(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+ta(i.targets[n]);return e}function ta(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ka(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _M(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const xM=new je;class MM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const h=a.match(/Version\/(\d+)/);r=n&&h?parseInt(h[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?(this.textureLoader=new Kf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new np(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Bi(s,a,r),zn(a,r),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(a)})).then(function(){for(const h of a.scenes)h.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,h=o.length;a<h;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,a)=>{const h=this.associations.get(o);h!=null&&this.associations.set(a,h);for(const[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(Zr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=jo[r.type],a=hr[r.componentType],h=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new bn(c,o,h))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],h=jo[r.type],c=hr[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*h,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let M,g;if(p&&p!==d){const m=Math.floor(f/p),S="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let w=t.cache.get(S);w||(M=new c(a,m*p,r.count*p/u),w=new hf(M,p/u),t.cache.add(S,w)),g=new al(w,h,f%p/u,_)}else a===null?M=new c(r.count*h):M=new c(a,f,r.count*h),g=new bn(M,h,_);if(r.sparse!==void 0){const m=jo.SCALAR,S=hr[r.sparse.indices.componentType],w=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,T=new S(o[1],w,r.sparse.count*m),E=new c(o[2],v,r.sparse.count*h);a!==null&&(g=new bn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,y=T.length;x<y;x++){const U=T[x];if(g.setX(U,E[x*h]),h>=2&&g.setY(U,E[x*h+1]),h>=3&&g.setZ(U,E[x*h+2]),h>=4&&g.setW(U,E[x*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const h=n.manager.getHandler(o.uri);h!==null&&(a=h)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],a=s.images[t],h=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[h])return this.textureCache[h];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return u.magFilter=ph[f.magFilter]||Kt,u.minFilter=ph[f.minFilter]||Pn,u.wrapS=mh[f.wrapS]||Ri,u.wrapT=mh[f.wrapT]||Ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==Kt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[h]=c,c}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=r.images[e],a=self.URL||self.webkitURL;let h=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,_){t.parse(f,p,_)})});else{if(o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const p=new Blob([f],{type:o.mimeType});return h=a.createObjectURL(p),h});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(h).then(function(f){return new Promise(function(p,_){let M=p;t.isImageBitmapLoader===!0&&(M=function(g){const m=new zt(g);m.needsUpdate=!0,p(m)}),t.load(Zr.resolveURL(f,s.path),M,void 0,_)})})}const d=u.then(function(f){return c===!0&&a.revokeObjectURL(h),zn(f,o),f.userData.mimeType=o.mimeType||_M(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const h=s.associations.get(o);o=s.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,h)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let h=this.cache.get(a);h||(h=new uu,In.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(a,h)),n=h}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let h=this.cache.get(a);h||(h=new ul,In.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(a,h)),n=h}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let h=this.cache.get(a);h||(h=n.clone(),s&&(h.vertexColors=!0),o&&(h.flatShading=!0),r&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(a,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return ft}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const a={},h=s.extensions||{},c=[];if(h[ot.KHR_MATERIALS_UNLIT]){const d=r[ot.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Bt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Vn);const u=s.alphaMode||ea.OPAQUE;if(u===ea.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ea.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==si&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new at(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==si&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==si){const d=s.emissiveFactor;a.emissive=new ue().setRGB(d[0],d[1],d[2],xn)}return s.emissiveTexture!==void 0&&o!==si&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Bt)),Promise.all(c).then(function(){const d=new o(a);return s.name&&(d.name=s.name),zn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Bi(r,d,s),d})}createUniqueName(e){const t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(h){return gh(h,a,t)})}const o=[];for(let a=0,h=e.length;a<h;a++){const c=e[a],u=gM(c),d=r[u];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=gh(new nn,c,t),c.mode===vn.TRIANGLE_STRIP?f=f.then(p=>uh(p,Jh)):c.mode===vn.TRIANGLE_FAN&&(f=f.then(p=>uh(p,za))),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let h=0,c=o.length;h<c;h++){const u=o[h].material===void 0?fM(this.cache):this.getDependency("material",o[h].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(h){const c=h.slice(0,h.length-1),u=h[h.length-1],d=[];for(let p=0,_=u.length;p<_;p++){const M=u[p],g=o[p];let m;const S=c[p];if(g.mode===vn.TRIANGLES||g.mode===vn.TRIANGLE_STRIP||g.mode===vn.TRIANGLE_FAN||g.mode===void 0){const w=s.isSkinnedMesh===!0,v=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");w&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&v?new gf(M,S):new Ge(M,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===vn.LINES)m=new vf(M,S);else if(g.mode===vn.LINE_STRIP)m=new fo(M,S);else if(g.mode===vn.LINE_LOOP)m=new Sf(M,S);else if(g.mode===vn.POINTS)m=new yf(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&mM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),zn(m,s),g.extensions&&Bi(r,m,g),t.assignFinalMaterial(m),d.push(m)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Bi(r,d[0],s),d[0];const f=new Ft;s.extensions&&Bi(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,_=d.length;p<_;p++)f.add(d[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Xd.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new fl(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,a=[],h=[];for(let c=0,u=o.length;c<u;c++){const d=o[c];if(d){a.push(d);const f=new je;s!==null&&f.fromArray(s.array,c*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new cl(a,h)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],h=[],c=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){const p=r.channels[d],_=r.samplers[p.sampler],M=p.target,g=M.node,m=r.parameters!==void 0?r.parameters[_.input]:_.input,S=r.parameters!==void 0?r.parameters[_.output]:_.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),h.push(this.getDependency("accessor",S)),c.push(_),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(h),Promise.all(c),Promise.all(u)]).then(function(d){const f=d[0],p=d[1],_=d[2],M=d[3],g=d[4],m=[];for(let w=0,v=f.length;w<v;w++){const T=f[w],E=p[w],x=_[w],y=M[w],U=g[w];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const R=n._createAnimationTracks(T,E,x,y,U);if(R)for(let N=0;N<R.length;N++)m.push(R[N])}const S=new zf(s,void 0,m);return zn(S,r),S})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let h=0,c=r.weights.length;h<c;h++)a.morphTargetInfluences[h]=r.weights[h]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const h=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),h]).then(function(c){const u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,xM)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);if(u.userData.pivot!==void 0&&d.length>0){const p=u.userData.pivot,_=d[0];u.pivot=new F().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],h=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return h&&a.push(h),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new cu:c.length>1?u=new Ft:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),zn(u,s),s.extensions&&Bi(n,u,s),s.matrix!==void 0){const d=new je;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new Ft;n.name&&(s.name=r.createUniqueName(n.name)),zn(s,n),n.extensions&&Bi(t,s,n);const o=n.nodes||[],a=[];for(let h=0,c=o.length;h<c;h++)a.push(r.getDependency("node",o[h]));return Promise.all(a).then(function(h){for(let u=0,d=h.length;u<d;u++){const f=h[u];f.parent!==null?s.add(Bx(f)):s.add(f)}const c=u=>{const d=new Map;for(const[f,p]of r.associations)(f instanceof In||f instanceof zt)&&d.set(f,p);return u.traverse(f=>{const p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],a=e.name?e.name:e.uuid,h=[];function c(p){p.morphTargetInfluences&&h.push(p.name?p.name:p.uuid)}Mi[s.path]===Mi.weights?(c(e),e.isGroup&&e.children.forEach(c)):h.push(a);let u;switch(Mi[s.path]){case Mi.weights:u=rs;break;case Mi.rotation:u=ss;break;case Mi.translation:case Mi.scale:u=oo;break;default:switch(n.itemSize){case 1:u=rs;break;case 2:case 3:default:u=oo;break}break}const d=r.interpolation!==void 0?dM[r.interpolation]:es,f=this._getArrayFromAccessor(n);for(let p=0,_=h.length;p<_;p++){const M=new u(h[p]+"."+Mi[s.path],t.array,f,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ka(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof ss?uM:Uu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function vM(i,e,t){const n=e.attributes,r=new ui;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],h=a.min,c=a.max;if(h!==void 0&&c!==void 0){if(r.set(new F(h[0],h[1],h[2]),new F(c[0],c[1],c[2])),a.normalized){const u=Ka(hr[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new F,h=new F;for(let c=0,u=s.length;c<u;c++){const d=s[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const M=Ka(hr[f.componentType]);h.multiplyScalar(M)}a.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;const o=new $n;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function gh(i,e,t){const n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(h){i.setAttribute(a,h)})}for(const o in n){const a=qa[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return ct.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),zn(i,e),vM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?pM(i,e.targets,t):i})}function Ou(i,e){let t=Number.POSITIVE_INFINITY;const n=(r,s)=>{if(!r)return;r.getWorldPosition(e);const o=e.y-s;o<t&&(t=o)};return n(i.hips,.075),n(i.spine2,.075),n(i.head,.085),n(i.leftHand,_r),n(i.rightHand,_r),n(i.leftKnee,.045),n(i.rightKnee,.045),n(i.leftAnkle,i.restSoleOffsetY+.01),n(i.rightAnkle,i.restSoleOffsetY+.01),n(i.leftToe,i.restSoleOffsetY),n(i.rightToe,i.restSoleOffsetY),Number.isFinite(t)?t:0}function _h(i){if(i<=.055)return 1;if(i>=.095)return .05;const e=(.095-i)/(.095-.055);return .05+.95*e*e*(3-2*e)}function SM(i,e,t,n,r,s){const{tmpVx:o,tmpLocalPos:a,tmpDeltaWorldQ:h}=s;if((n.contactMode==="feet-planted"||n.contactMode==="lunge-floor")&&e.leftToe&&e.rightToe&&e.leftAnkle&&e.rightAnkle){e.leftAnkle.getWorldPosition(r.vLAn),e.rightAnkle.getWorldPosition(r.vRAn);const c=_h(t.leftLeg.ankle.y),u=_h(t.rightLeg.ankle.y),d=c+u,f=(r.vLAn.x*c+r.vRAn.x*u)/d,p=(r.vLAn.z*c+r.vRAn.z*u)/d,_=(t.leftLeg.ankle.x*c+t.rightLeg.ankle.x*u)/d,M=(t.leftLeg.ankle.z*c+t.rightLeg.ankle.z*u)/d;i.position.x+=_-f,i.position.z+=M-p,e.leftToe.getWorldPosition(r.vLTo),e.rightToe.getWorldPosition(r.vRTo);const g=Math.min(r.vLTo.y,r.vRTo.y)-e.restSoleOffsetY,m=Math.max(0,n.lowestSupportY);Math.abs(g-m)<.35&&(i.position.y+=m-g),i.updateMatrixWorld(!0)}else if(n.contactMode==="hands-and-toes"&&e.leftHand&&e.rightHand&&e.leftToe&&e.rightToe){e.leftHand.getWorldPosition(r.vLHd),e.rightHand.getWorldPosition(r.vRHd);const c=n.contacts.leftHandPlantWeight,u=n.contacts.rightHandPlantWeight,d=Math.max(1e-4,c+u),f=(r.vLHd.x*c+r.vRHd.x*u)/d,p=c>.5&&u>.5?Math.min(r.vLHd.y,r.vRHd.y):(r.vLHd.y*c+r.vRHd.y*u)/d,_=(r.vLHd.z*c+r.vRHd.z*u)/d,M=(n.contacts.leftHandTarget.x*c+n.contacts.rightHandTarget.x*u)/d,g=(n.contacts.leftHandTarget.z*c+n.contacts.rightHandTarget.z*u)/d;i.position.set(M-f,_r-p,g-_),i.updateMatrixWorld(!0),e.leftToe.getWorldPosition(r.vLTo),e.rightToe.getWorldPosition(r.vRTo);const m=(r.vLTo.x+r.vRTo.x)*.5,S=Math.min(r.vLTo.y,r.vRTo.y),w=(r.vLTo.z+r.vRTo.z)*.5,v=m-M,T=w-g,E=Math.hypot(v,T),y=Math.max(.042,e.restSoleOffsetY+.012)-S;if(E>.45&&Math.abs(y)>.004&&Math.abs(y)<.45){o.set(-T/E,0,v/E).normalize();const U=Math.max(-.45,Math.min(.45,y/E));h.setFromAxisAngle(o,Math.asin(U)),a.set(M,_r,g),i.quaternion.copy(h),i.position.sub(a).applyQuaternion(h).add(a),i.updateMatrixWorld(!0)}}else if(n.contactMode==="hands-and-knees"&&e.leftKnee&&e.rightKnee){e.leftKnee.getWorldPosition(r.vLKn),e.rightKnee.getWorldPosition(r.vRKn);const c=Math.min(r.vLKn.y,r.vRKn.y)-.045;Math.abs(c)<.35&&(i.position.y-=c),i.updateMatrixWorld(!0)}else if(t.prop.kind!=="foam-roller"&&(n.contactMode==="supine-back"||n.contactMode==="seated-mat"||n.contactMode==="prone-floor"||n.contactMode==="side-lying")&&e.hips){e.hips.getWorldPosition(a);let c=a.y-.075;n.contactMode==="supine-back"&&e.spine2&&(e.spine2.getWorldPosition(a),c=Math.min(c,a.y-.075)),Math.abs(c)<.35&&(i.position.y-=c),i.updateMatrixWorld(!0)}else{const c=Ou(e,a);t.prop.kind==="foam-roller"?c<0&&(i.position.y+=-c):Math.abs(c)<.35&&(i.position.y-=c),i.updateMatrixWorld(!0)}}const na=new F,xh=new F;function yM(i,e,t,n){const r=Ou(e,t);if(r<-.005&&(i.position.y+=-r,i.updateMatrixWorld(!0)),(n==null?void 0:n.kind)==="wall"){na.set(n.normal.x,n.normal.y,n.normal.z).normalize(),xh.set(n.center.x,n.center.y,n.center.z);let s=Number.POSITIVE_INFINITY;const o=(a,h)=>{if(!a)return;a.getWorldPosition(t);const c=t.sub(xh).dot(na)-.03-h;c<s&&(s=c)};o(e.hips,.075),o(e.spine2,.075),o(e.head,.08),o(e.leftHand,.025),o(e.rightHand,.025),o(e.leftToe,.03),o(e.rightToe,.03),s<-.005&&(i.position.addScaledVector(na,-s),i.updateMatrixWorld(!0))}}const Bn=new F,Br=new F,ri=new F,Mh=new F,vh=new F;function bM(i,e,t,n,r,s,o,a=!1){if(t||!i.hips||e!=="supine-back"&&e!=="seated-mat"&&e!=="prone-floor"&&e!=="side-lying")return null;const h=n?i.leftUpLeg:i.rightUpLeg,c=n?i.leftKnee:i.rightKnee,u=n?i.leftAnkle:i.rightAnkle;if(!h||!c||!u)return null;i.hips.getWorldPosition(Mh),h.getWorldPosition(Bn),c.getWorldPosition(Br),u.getWorldPosition(ri);let d=Mh.y-.075;e==="supine-back"&&i.spine2&&(i.spine2.getWorldPosition(vh),d=Math.min(d,vh.y-.075));const f=d+i.restSoleOffsetY+.015,p=d+i.restAnkleOffsetY,_=d+.05,M=ri.y<=f+.08,g=a&&s.y<-.2&&(e==="supine-back"||e==="seated-mat"),m=Math.max(0,_-Br.y);if(!g&&m===0&&ri.y>=f-.002)return{thighDir:r,shinDir:s,nearMat:M};if(!g&&m>0){const E=Br.x-Bn.x,x=Br.y+m-Bn.y,y=Br.z-Bn.z,U=Math.hypot(E,x,y)||1,R={x:E/U,y:x/U,z:y/U},N=n?i.boneLengths.leftThigh:i.boneLengths.rightThigh,H=Bn.y+R.y*N,C=ri.x-(Bn.x+R.x*N),D=Math.max(ri.y+m,f)-H,V=ri.z-(Bn.z+R.z*N),G=Math.hypot(C,D,V)||1;return{thighDir:R,shinDir:{x:C/G,y:D/G,z:V/G},nearMat:!0}}const S=n?i.boneLengths.leftThigh:i.boneLengths.rightThigh,w=n?i.boneLengths.leftShin:i.boneLengths.rightShin,v=g?p:Math.max(ri.y,f),T=Iu({x:Bn.x,y:Bn.y,z:Bn.z},{x:ri.x,y:v,z:ri.z},S,w,o);return{thighDir:T.upperDir,shinDir:T.lowerDir,nearMat:!0}}const TM=78*Math.PI/180;function AM(i,e,t=TM){if(!i||!e)return;const n=i.quaternion.angleTo(e);n>t&&n>1e-4&&(i.quaternion.slerpQuaternions(e,i.quaternion,t/n),i.updateMatrixWorld(!0))}const hn=new mt,xr=new mt,Dn=new mt,_n=new mt,cn=new mt,Kn=new mt,Ai=new F,lo=new F;function Hu(i,e,t,n,r,s){if(!i||!e)return;i.getWorldQuaternion(hn),xr.copy(e).invert().premultiply(hn),Ai.set(0,0,r).applyQuaternion(xr);const o=Du(t,{x:Ai.x,y:Ai.y,z:Ai.z},n,s,!1);Math.abs(o)<.02||(lo.set(t.x,t.y,t.z).normalize(),Dn.setFromAxisAngle(lo,o),_n.copy(Dn).multiply(hn),i.parent?(i.parent.getWorldQuaternion(cn),Kn.copy(cn).invert(),i.quaternion.copy(Kn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))}function Sh(i,e,t,n){Hu(i,e,t,n,1,2.4)}function yh(i,e,t,n){Hu(i,e,t,n,-1,Math.PI)}const EM=new mt,bh=new F,Th=new F;function wM(i,e,t,n,r){if(!i||!e)return;const s=t.get(e),o=t.get(i);if(!s||!o)return;const a=n.x*r.x+n.y*r.y+n.z*r.z,h=a<=-.45?0:a>=.05?1:(a+.45)/.5;i.position.copy(o.restLocalPos),h>.001&&(i.position.y+=.03*.97*h,i.position.z-=.03*.24*h);const c=a<=-.4?0:a>=0?.28:.28*((a+.4)/.4);if(c<=.001){i.quaternion.copy(o.restLocalQuat),i.updateMatrixWorld(!0);return}i.parent?(i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(cn)):cn.identity(),hn.copy(cn).multiply(o.restLocalQuat),xr.copy(o.restWorldQuat).invert().premultiply(hn),bh.copy(s.restWorldDir).applyQuaternion(xr).normalize(),Th.set(n.x,n.y,n.z).normalize(),Dn.setFromUnitVectors(bh,Th),Dn.slerp(EM,1-c),_n.copy(Dn).multiply(hn),Kn.copy(cn).invert(),i.quaternion.copy(Kn).multiply(_n),i.updateMatrixWorld(!0)}function RM(i,e,t){if(!i)return;i.getWorldQuaternion(hn),Ai.set(0,0,1).applyQuaternion(hn);const n=Du(e,{x:Ai.x,y:Ai.y,z:Ai.z},t,.95);Math.abs(n)<.02||(lo.set(e.x,e.y,e.z).normalize(),Dn.setFromAxisAngle(lo,n*.65),_n.copy(Dn).multiply(hn),i.parent?(i.parent.getWorldQuaternion(cn),Kn.copy(cn).invert(),i.quaternion.copy(Kn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))}function PM(i,e,t,n=!1){const r=i==="hands-and-knees"||i==="prone-floor";return r&&Math.abs(e.y)<.45?{dir:{x:e.x,y:0,z:e.z},weight:1,maxRomRad:118*Math.PI/180,flattenDir:{x:e.x,y:0,z:e.z}}:n&&e.y<-.2&&Math.abs(t.y)<.45&&(i==="supine-back"||i==="seated-mat")?{dir:{x:t.x,y:0,z:t.z},weight:1,maxRomRad:78*Math.PI/180,flattenDir:null}:{dir:t,weight:r?1:.9,maxRomRad:r?118*Math.PI/180:78*Math.PI/180,flattenDir:null}}const Ah=new F,Eh=new F,ks=new F,zs=new F;function LM(i,e,t){!i||!e||(i.updateMatrixWorld(!0),i.getWorldPosition(Ah),e.getWorldPosition(Eh),ks.subVectors(Eh,Ah),!(ks.lengthSq()<1e-6)&&(ks.normalize(),zs.set(t.x,0,t.z),!(zs.lengthSq()<1e-6)&&(zs.normalize(),Dn.setFromUnitVectors(ks,zs),i.getWorldQuaternion(hn),_n.copy(Dn).multiply(hn),i.parent?(i.parent.getWorldQuaternion(cn),Kn.copy(cn).invert(),i.quaternion.copy(Kn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))))}const Gs=new F,wh=new F,ki=new F,zi=new F,CM=new F;function IM(i,e,t,n,r=.9,s=72*Math.PI/180){if(!i||!e||(i.parent?(i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(cn)):cn.identity(),hn.copy(cn).multiply(e.restLocalQuat),xr.copy(e.restWorldQuat).invert().premultiply(hn),Gs.copy(e.restWorldDir).applyQuaternion(xr).normalize(),wh.set(t.x,t.y,t.z).normalize(),ki.crossVectors(wh,Gs),ki.lengthSq()<1e-4)||(ki.normalize(),zi.set(n.x,n.y,n.z),zi.addScaledVector(ki,-zi.dot(ki)),zi.lengthSq()<1e-4))return;zi.normalize();const o=Math.max(-1,Math.min(1,Gs.dot(zi))),a=CM.crossVectors(Gs,zi).dot(ki);let h=Math.atan2(a,o);h>105*Math.PI/180&&(h-=Math.PI*2);const c=38*Math.PI/180,u=Math.max(-s,Math.min(c,h))*r;Dn.setFromAxisAngle(ki,u),_n.copy(Dn).multiply(hn),Kn.copy(cn).invert(),i.quaternion.copy(Kn).multiply(_n),i.updateMatrixWorld(!0)}function DM(i,e,t,n,r,s,o){const a=PM(n,r,s,o);a.flattenDir?(LM(i,e,a.flattenDir),AM(i,t==null?void 0:t.restLocalQuat,a.maxRomRad)):IM(i,t,r,a.dir,a.weight,a.maxRomRad)}const NM=1.05,Rh=new mt,FM=new F(0,0,1);function UM(i,e,t){const n=t==="closed-grip"?NM:0;for(const[r,s]of[[i.leftFingers,-1],[i.rightFingers,1]])for(const o of r){const a=e.get(o);a&&(n===0?o.quaternion.copy(a.restLocalQuat):(Rh.setFromAxisAngle(FM,s*n),o.quaternion.copy(a.restLocalQuat).multiply(Rh)))}}function OM(i,e,t,n,r){if(!e)return null;const s=e.position.clone(),o=e.quaternion.clone(),a=new mt;e.getWorldQuaternion(a);const h=new F(n.x,n.y,n.z).normalize();if(r)h.set(r.x,r.y,r.z).normalize();else if(t){const u=new F,d=new F;e.getWorldPosition(u),t.getWorldPosition(d),d.distanceToSquared(u)>1e-6&&h.copy(d).sub(u).normalize()}const c={bone:e,restLocalPos:s,restLocalQuat:o,restWorldQuat:a,restWorldDir:h};return i.set(e,c),c}function HM(i,e,t,n){e.leftHand?(e.leftHand.getWorldPosition(i.vLHd),i.vLHd.x+=n.limbDirs.leftForearm.x*.075,i.vLHd.y+=n.limbDirs.leftForearm.y*.075,i.vLHd.z+=n.limbDirs.leftForearm.z*.075):i.vLHd.set(t.leftArm.hand.x,t.leftArm.hand.y,t.leftArm.hand.z),e.rightHand?(e.rightHand.getWorldPosition(i.vRHd),i.vRHd.x+=n.limbDirs.rightForearm.x*.075,i.vRHd.y+=n.limbDirs.rightForearm.y*.075,i.vRHd.z+=n.limbDirs.rightForearm.z*.075):i.vRHd.set(t.rightArm.hand.x,t.rightArm.hand.y,t.rightArm.hand.z),e.leftKnee?e.leftKnee.getWorldPosition(i.vLKn):i.vLKn.set(t.leftLeg.knee.x,t.leftLeg.knee.y,t.leftLeg.knee.z),e.rightKnee?e.rightKnee.getWorldPosition(i.vRKn):i.vRKn.set(t.rightLeg.knee.x,t.rightLeg.knee.y,t.rightLeg.knee.z),e.leftAnkle?e.leftAnkle.getWorldPosition(i.vLAn):i.vLAn.set(t.leftLeg.ankle.x,t.leftLeg.ankle.y,t.leftLeg.ankle.z),e.rightAnkle?e.rightAnkle.getWorldPosition(i.vRAn):i.vRAn.set(t.rightLeg.ankle.x,t.rightLeg.ankle.y,t.rightLeg.ankle.z),e.leftToe?e.leftToe.getWorldPosition(i.vLTo):i.vLTo.set(t.leftLeg.toe.x,t.leftLeg.toe.y,t.leftLeg.toe.z),e.rightToe?e.rightToe.getWorldPosition(i.vRTo):i.vRTo.set(t.rightLeg.toe.x,t.rightLeg.toe.y,t.rightLeg.toe.z)}function vi(i,e,t){if(!i||!e)return t;const n=new F,r=new F;i.getWorldPosition(n),e.getWorldPosition(r);const s=n.distanceTo(r);return s>.05&&s<1.2?s:t}function BM(i,e,t){const n=Rt(i,"Hips"),r=Rt(i,"Spine"),s=Rt(i,"Spine1"),o=Rt(i,"Spine2"),a=Rt(i,"Neck"),h=Rt(i,"Head"),c=Rt(i,"HeadTop_End"),u=Rt(i,"LeftShoulder"),d=Rt(i,"LeftArm"),f=Rt(i,"LeftForeArm"),p=Rt(i,"LeftHand"),_=Rt(i,"RightShoulder"),M=Rt(i,"RightArm"),g=Rt(i,"RightForeArm"),m=Rt(i,"RightHand"),S=Rt(i,"LeftUpLeg"),w=Rt(i,"LeftLeg"),v=Rt(i,"LeftFoot"),T=Rt(i,"LeftToeBase"),E=Rt(i,"RightUpLeg"),x=Rt(i,"RightLeg"),y=Rt(i,"RightFoot"),U=Rt(i,"RightToeBase");let R=.032,N=.115;if(n&&T){const G=new F,k=new F,ne=new F;n.getWorldPosition(G);const W=Math.max(.5,G.y);i.scale.setScalar(.88/W),e.updateMatrixWorld(!0),T.getWorldPosition(k),R=Math.max(.015,k.y),v&&(v.getWorldPosition(ne),N=Math.max(R+.04,ne.y))}const H={leftUpperArm:vi(d,f,kn.leftUpperArm),leftForearm:vi(f,p,kn.leftForearm),rightUpperArm:vi(M,g,kn.rightUpperArm),rightForearm:vi(g,m,kn.rightForearm),leftThigh:vi(S,w,kn.leftThigh),leftShin:vi(w,v,kn.leftShin),rightThigh:vi(E,x,kn.rightThigh),rightShin:vi(x,y,kn.rightShin),restSoleOffsetY:R,palmOffset:kn.palmOffset},C=(G,k,ne,W)=>OM(t,G,k,ne,W);C(n,r,{x:0,y:1,z:0}),C(r,s,{x:0,y:1,z:0}),C(s,o,{x:0,y:1,z:0}),C(o,a,{x:0,y:1,z:0}),C(a,h,{x:0,y:1,z:0}),C(h,c,{x:0,y:1,z:0}),C(u,d,{x:1,y:0,z:0}),C(d,f,{x:.7,y:-.7,z:0}),C(f,p,{x:.7,y:-.7,z:0}),C(p,null,{x:.7,y:-.7,z:0}),C(_,M,{x:-1,y:0,z:0}),C(M,g,{x:-.7,y:-.7,z:0}),C(g,m,{x:-.7,y:-.7,z:0}),C(m,null,{x:-.7,y:-.7,z:0}),C(S,w,{x:0,y:-1,z:0}),C(w,v,{x:0,y:-1,z:0}),C(v,T,{x:0,y:0,z:1},{x:0,y:0,z:1}),C(E,x,{x:0,y:-1,z:0}),C(x,y,{x:0,y:-1,z:0}),C(y,U,{x:0,y:0,z:1},{x:0,y:0,z:1});const D=[];for(const G of["Bone_025","Bone_024","Bone_029"]){const k=Rt(i,G);k&&(C(k,null,{x:1,y:0,z:0}),D.push(k))}const V=[];for(const G of["Bone_020","Bone_019","Bone_030"]){const k=Rt(i,G);k&&(C(k,null,{x:-1,y:0,z:0}),V.push(k))}return{hips:n,spine1:s,spine2:o,neck:a,head:h,leftShoulder:u,rightShoulder:_,leftArm:d,rightArm:M,leftForeArm:f,rightForeArm:g,leftHand:p,rightHand:m,leftUpLeg:S,rightUpLeg:E,leftKnee:w,rightKnee:x,leftAnkle:v,rightAnkle:y,leftToe:T,rightToe:U,leftFingers:D,rightFingers:V,restSoleOffsetY:R,restAnkleOffsetY:N,boneLengths:H}}let kr=null;function kM(){return kr||(kr=fetch(`${typeof import.meta<"u"?"/home-fitness/pr-preview/pr-109/":"/"}models/trainer-male.glb`).then(t=>{if(!t.ok)throw new Error(`Failed to fetch trainer model (${t.status})`);return t.arrayBuffer()}),kr.catch(()=>{kr=null})),kr}function Rt(i,e){let t=null;const n=e.toLowerCase();return i.traverse(r=>{if(!t&&r.isBone){const s=r.name.toLowerCase();(s===n||s.endsWith(`:${n}`)||s.endsWith(n))&&(t=r)}}),t}function ia(i,e,t,n,r,s){return n.set(i.left.x,i.left.y,i.left.z),r.set(i.up.x,i.up.y,i.up.z),s.set(i.forward.x,i.forward.y,i.forward.z),t.makeBasis(n,r,s),e.setFromRotationMatrix(t)}function Ph(i){i.traverse(e=>{var t,n,r,s,o,a;if(e.isMesh){const h=e;(t=h.geometry)==null||t.dispose();const c=Array.isArray(h.material)?h.material:[h.material];for(const u of c){if(!u)continue;const d=u;(n=d.map)==null||n.dispose(),(r=d.normalMap)==null||r.dispose(),(s=d.roughnessMap)==null||s.dispose(),(o=d.metalnessMap)==null||o.dispose(),(a=d.aoMap)==null||a.dispose(),u.dispose()}}})}function zM(i,e,t,n){const r=new je,s=new F,o=new F,a=new F,h=new F,c=new F,u=new mt,d=new mt,f=new mt,p=new mt,_=new mt,M=new mt,g=new mt,m=new mt,S=new mt,w=new mt,v=new mt,T=new F,E=new mt,x=(R,N)=>{const H=t.get(R);H&&(R.parent?(R.parent.updateWorldMatrix(!0,!1),R.parent.getWorldQuaternion(u)):u.identity(),f.copy(u).multiply(H.restLocalQuat),_.copy(N).multiply(f),d.copy(u).invert(),R.quaternion.copy(d).multiply(_),R.updateMatrixWorld(!0))},y=(R,N,H=1)=>{if(!R)return;const C=t.get(R);if(!C)return;R.parent?(R.parent.updateWorldMatrix(!0,!1),R.parent.getWorldQuaternion(u)):u.identity(),f.copy(u).multiply(C.restLocalQuat),E.copy(C.restWorldQuat).invert().premultiply(f),c.copy(C.restWorldDir).applyQuaternion(E).normalize(),h.set(N.x,N.y,N.z).normalize(),c.dot(h)<-.999?(s.set(0,0,1),Math.abs(c.z)>.9&&s.set(0,1,0),s.cross(c).normalize(),p.setFromAxisAngle(s,Math.PI*H)):(p.setFromUnitVectors(c,h),H<1&&p.slerp(v,1-H)),_.copy(p).multiply(f),d.copy(u).invert(),R.quaternion.copy(d).multiply(_),R.updateMatrixWorld(!0)},U=(R,N,H,C,D,V,G,k,ne)=>{var Pe;if(!R||!N)return;R.getWorldPosition(T);const W=Iu({x:T.x,y:T.y,z:T.z},H,C,D,V),J=ne,X=J>=.999?W.upperDir:{x:G.x+(W.upperDir.x-G.x)*J,y:G.y+(W.upperDir.y-G.y)*J,z:G.z+(W.upperDir.z-G.z)*J},ae=J>=.999?W.lowerDir:{x:k.x+(W.lowerDir.x-k.x)*J,y:k.y+(W.lowerDir.y-k.y)*J,z:k.z+(W.lowerDir.z-k.z)*J};y(R,X);const be=X.x*ae.x+X.y*ae.y+X.z*ae.z,Y=X.x*be-ae.x,he=X.y*be-ae.y,le=X.z*be-ae.z,_e=Math.hypot(Y,he,le),ce=_e>.12?{x:Y/_e,y:he/_e,z:le/_e}:V;yh(R,(Pe=t.get(R))==null?void 0:Pe.restWorldQuat,X,ce),y(N,ae)};return function(N,H){if(!e.hips)return;const C=Px(N,H,e.boneLengths);i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0);const D=ia(C.pelvisBasis,M,r,s,o,a);e.hips.parent?(e.hips.parent.updateWorldMatrix(!0,!1),T.set(C.pelvisPosition.x,C.pelvisPosition.y,C.pelvisPosition.z),e.hips.parent.worldToLocal(T),e.hips.position.copy(T)):e.hips.position.set(C.pelvisPosition.x,C.pelvisPosition.y,C.pelvisPosition.z),x(e.hips,D);const V=ia(C.chestBasis,g,r,s,o,a);S.copy(D).invert().premultiply(V),e.spine1&&(p.copy(v).slerp(S,.4),x(e.spine1,p)),e.spine2&&(p.copy(v).slerp(S,.6),x(e.spine2,p));const G=ia(C.headBasis,m,r,s,o,a);w.copy(V).invert().premultiply(G),e.neck&&(p.copy(v).slerp(w,.35),x(e.neck,p)),e.head&&(p.copy(v).slerp(w,.65),x(e.head,p));const k=(X,ae=!1)=>{var tt;if(!e)return;const be=X?e.leftShoulder:e.rightShoulder,Y=X?e.leftArm:e.rightArm,he=X?e.leftForeArm:e.rightForeArm,le=X?C.limbDirs.leftUpperArm:C.limbDirs.rightUpperArm,_e=X?C.limbDirs.leftForearm:C.limbDirs.rightForearm,ce=X?C.contacts.leftHandPlanted:C.contacts.rightHandPlanted,Pe=X?C.contacts.leftHandPlantWeight:C.contacts.rightHandPlantWeight,Ye=X?C.contacts.leftHandTarget:C.contacts.rightHandTarget,se=X?e.boneLengths.leftUpperArm:e.boneLengths.rightUpperArm,ze=X?e.boneLengths.leftForearm:e.boneLengths.rightForearm,Le=X?C.limbPoles.leftArm:C.limbPoles.rightArm,Fe=X?C.leftDumbbellAxis:C.rightDumbbellAxis;ae||wM(be,Y,t,le,C.chestBasis.up),ce?U(Y,he,Ye,se,ze,Le,le,_e,Pe):ae||(y(Y,le),yh(Y,Y?(tt=t.get(Y))==null?void 0:tt.restWorldQuat:void 0,le,Le),y(he,_e),C.handGrip==="closed-grip"&&RM(he,_e,Fe))};k(!0),k(!1);const ne=X=>{var ze,Le;const ae=X?e.leftUpLeg:e.rightUpLeg,be=X?e.leftKnee:e.rightKnee,Y=X?e.leftAnkle:e.rightAnkle,he=X?e.leftToe:e.rightToe,le=X?C.limbDirs.leftThigh:C.limbDirs.rightThigh,_e=X?C.limbDirs.leftShin:C.limbDirs.rightShin,ce=X?C.limbDirs.leftFoot:C.limbDirs.rightFoot,Pe=X?C.limbPoles.leftLeg:C.limbPoles.rightLeg,Ye=X?C.contacts.leftFootPlanted:C.contacts.rightFootPlanted;y(ae,le),Sh(ae,ae?(ze=t.get(ae))==null?void 0:ze.restWorldQuat:void 0,le,Pe),y(be,_e);const se=bM(e,C.contactMode,N.prop.kind==="foam-roller",X,le,_e,Pe,Ye);se&&(se.thighDir!==le||se.shinDir!==_e)&&(y(ae,se.thighDir),Sh(ae,ae?(Le=t.get(ae))==null?void 0:Le.restWorldQuat:void 0,se.thighDir,Pe),y(be,se.shinDir)),DM(Y,he,Y?t.get(Y):void 0,C.contactMode,se?se.shinDir:_e,ce,Ye)};ne(!0),ne(!1),UM(e,t,C.handGrip);const W=N.prop.kind==="wall"?{x:0,y:1,z:0}:{x:C.chestBasis.up.x,y:0,z:C.chestBasis.up.z},J=(X,ae,be)=>{if(!X)return;const Y=t.get(X);if(ae>.01){if(y(X,W,.85*ae),N.prop.kind!=="wall"&&Y&&(X.getWorldQuaternion(f),E.copy(Y.restWorldQuat).invert().premultiply(f),c.set(be?-Math.SQRT1_2:Math.SQRT1_2,-Math.SQRT1_2,0).applyQuaternion(E),h.set(W.x,W.y,W.z).normalize(),c.addScaledVector(h,-c.dot(h)),c.lengthSq()>1e-4)){c.normalize(),s.set(0,-1,0),o.crossVectors(c,s);const he=Math.atan2(o.dot(h),c.dot(s))*ae;Math.abs(he)>.01&&(p.setFromAxisAngle(h,he),x(X,p))}}else Y&&X.quaternion.copy(Y.restLocalQuat)};J(e.leftHand,C.contacts.leftHandPlantWeight,!0),J(e.rightHand,C.contacts.rightHandPlantWeight,!1),i.updateMatrixWorld(!0),SM(i,e,N,C,n,{tmpVx:s,tmpLocalPos:T,tmpDeltaWorldQ:p}),k(!0,!0),k(!1,!0),J(e.leftHand,C.contacts.leftHandPlantWeight,!0),J(e.rightHand,C.contacts.rightHandPlantWeight,!1),yM(i,e,T,N.prop),HM(n,e,N,C)}}function GM(i,e){const t=new Ft;t.visible=!1,i.add(t);const n={vLHd:new F,vRHd:new F,vLKn:new F,vRKn:new F,vLAn:new F,vRAn:new F,vLTo:new F,vRTo:new F};let r=!1,s=!1,o=e.initialVisible,a=null,h=null;const c=new Map;return kM().then(u=>{if(s)return;const d=new kx;return new Promise((f,p)=>{d.parse(u.slice(0),"",_=>{var m;if(s){Ph(_.scene),f();return}const M=_.scene;M.traverse(S=>{if(S.isMesh){const w=S;w.castShadow=!0,w.receiveShadow=!0,w.isSkinnedMesh&&(w.frustumCulled=!1)}}),t.add(M),t.updateMatrixWorld(!0);const g=BM(M,t,c);h=zM(t,g,c,n),a=M,r=!0,t.visible=o,(m=e.onReady)==null||m.call(e),f()},_=>p(_))})}).catch(()=>{var u;s||(u=e.onError)==null||u.call(e)}),{isReady:()=>r,setVisible(u){o=u,t.visible=r&&u},applyPose(u,d){!r||!h||h(u,d)},vectors:n,dispose(){s=!0,r=!1,h=null,a&&(Ph(a),t.remove(a),a=null),i.remove(t),c.clear()}}}function Tr(i,e=1,t=1,n=!0){const r=new fu(i);return r.colorSpace=Bt,r.generateMipmaps=n,r.minFilter=n?Pn:Kt,r.anisotropy=n?4:1,(e!==1||t!==1)&&(r.wrapS=Ri,r.wrapT=Ri,r.repeat.set(e,t)),r.needsUpdate=!0,r}function Ar(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Er(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Lh(i){const t=Ar(512,512),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;const r=Er(i==="cedar"?104729:224737),s=8,o=512/s,a=i==="cedar"?[[206,144,88],[194,132,78],[214,152,96],[186,124,72]]:[[122,82,54],[108,70,46],[130,88,58],[98,64,42]];for(let h=0;h<s;h+=1){const c=h*o,u=a[h%a.length]??[180,124,76],d=(r()-.5)*16,f=Math.min(255,Math.max(0,Math.round(u[0]+d))),p=Math.min(255,Math.max(0,Math.round(u[1]+d*.85))),_=Math.min(255,Math.max(0,Math.round(u[2]+d*.7))),M=n.createLinearGradient(0,c,0,c+o);M.addColorStop(0,`rgb(${Math.min(255,f+8)}, ${Math.min(255,p+6)}, ${Math.min(255,_+4)})`),M.addColorStop(.5,`rgb(${f}, ${p}, ${_})`),M.addColorStop(1,`rgb(${Math.max(0,f-10)}, ${Math.max(0,p-8)}, ${Math.max(0,_-6)})`),n.fillStyle=M,n.fillRect(0,c,512,o);for(let m=0;m<34;m+=1){const S=c+r()*o,w=r()>.42;n.fillStyle=w?"rgba(42, 22, 8, 0.085)":"rgba(255, 232, 200, 0.075)",n.fillRect(0,S,512,1+r()*2.2)}const g=Math.floor((h*197+91)%512*.88+20);n.fillStyle="rgba(26, 14, 6, 0.42)",n.fillRect(g,c,2,o),n.fillStyle="rgba(255, 235, 205, 0.1)",n.fillRect(g+2,c,1,o),n.fillStyle=i==="cedar"?"rgba(54, 28, 10, 0.48)":"rgba(18, 10, 4, 0.6)",n.fillRect(0,c,512,2.5),n.fillStyle="rgba(255, 236, 208, 0.12)",n.fillRect(0,c+2.5,512,1)}return Tr(t,i==="cedar"?2.4:3,i==="cedar"?2:2.6,!0)}function VM(){const e=Ar(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;t.fillStyle="#68993b",t.fillRect(0,0,512,512);const n=Er(73856);for(let r=0;r<120;r+=1){const s=n()*512,o=n()*512,a=18+n()*44;t.fillStyle=n()>.45?"rgba(154, 204, 72, 0.16)":"rgba(62, 108, 34, 0.15)",t.beginPath(),t.arc(s,o,a,0,Math.PI*2),t.fill()}for(let r=0;r<4200;r+=1){const s=n()*512,o=n()*512,a=1.5+n()*2.5,h=3+n()*7,c=n();t.fillStyle=c>.65?"rgba(176, 218, 88, 0.34)":c>.3?"rgba(72, 122, 38, 0.3)":"rgba(202, 232, 114, 0.22)",t.fillRect(s,o,a,h)}return Tr(e,8,8,!0)}function WM(){const t=Ar(512,256),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;const r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#1a68db"),r.addColorStop(.24,"#389af2"),r.addColorStop(.46,"#8ac7fa"),r.addColorStop(.56,"#d9eefc"),r.addColorStop(.61,"#f3f7f4"),r.addColorStop(.68,"#7ea082"),r.addColorStop(1,"#4d7c36"),n.fillStyle=r,n.fillRect(0,0,512,256);const s=n.createRadialGradient(512*.24,256*.34,4,512*.24,256*.34,96);s.addColorStop(0,"rgba(255, 253, 240, 0.92)"),s.addColorStop(.32,"rgba(254, 243, 199, 0.36)"),s.addColorStop(1,"rgba(254, 243, 199, 0)"),n.fillStyle=s,n.fillRect(0,0,512,256);const o=Er(99173);for(let h=0;h<18;h+=1){const c=o()*512,u=256*(.16+o()*.26),d=4+Math.floor(o()*4);for(let f=0;f<d;f+=1){const p=c+(f-d*.5)*(12+o()*10),_=u+(o()-.5)*9,M=18+o()*26,g=7+o()*9,m=n.createRadialGradient(p,_,1,p,_,M);m.addColorStop(0,"rgba(255, 255, 255, 0.34)"),m.addColorStop(.6,"rgba(241, 248, 255, 0.14)"),m.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=m,n.save(),n.translate(p,_),n.scale(1,g/M),n.beginPath(),n.arc(0,0,M,0,Math.PI*2),n.fill(),n.restore()}}const a=(h,c,u,d)=>{n.fillStyle=u,n.beginPath(),n.moveTo(0,256);for(let f=0;f<=512;f+=4){const p=f/512*Math.PI*2,_=h-(Math.sin(p*2+d)*.5+Math.sin(p*3-d*.7)*.32+Math.cos(p*5+d*1.3)*.18)*c;n.lineTo(f,_)}n.lineTo(512,256),n.closePath(),n.fill()};return a(256*.585,7,"rgba(138, 174, 194, 0.55)",.6),a(256*.605,5.5,"rgba(108, 148, 142, 0.62)",2.1),Tr(t,1,1,!1)}function XM(){const e=Ar(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#d8dfe6"),n.addColorStop(.55,"#e6ebf0"),n.addColorStop(1,"#cbd4dd"),t.fillStyle=n,t.fillRect(0,0,512,512);const r=Er(48611);for(let s=0;s<900;s+=1){const o=r()*512,a=r()*512,h=4+r()*24;t.fillStyle=r()>.5?"rgba(255, 255, 255, 0.03)":"rgba(30, 41, 59, 0.025)",t.beginPath(),t.arc(o,a,h,0,Math.PI*2),t.fill()}return Tr(e,1,1,!0)}function YM(){const t=Ar(128,256),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;n.fillStyle="#2d6336",n.fillRect(0,0,128,256);const r=Er(31337);for(let s=0;s<256;s+=12){const o=4+r()*5;n.fillStyle="rgba(134, 186, 108, 0.42)",n.fillRect(10,s+r()*3,108,o)}return n.fillStyle="#b7d46c",n.fillRect(0,0,10,256),n.fillRect(118,0,10,256),Tr(t,1,1,!0)}function qM(){const e=Ar(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;t.fillStyle="#bfb6a6",t.fillRect(0,0,512,512);const n=Er(60757),r=4,s=2,o=512/r,a=512/s,h=5,c=[[237,231,220],[231,224,211],[241,236,226],[226,219,206]];for(let u=0;u<r;u+=1){const d=u%2===1?a*.5:0;for(let f=-1;f<=s;f+=1){const p=f*a+d,_=u*o,M=p+h*.5,g=_+h*.5,m=a-h,S=o-h,w=c[(u*3+f+4)%c.length]??[234,228,216],v=(n()-.5)*10,T=Math.min(255,Math.max(0,Math.round(w[0]+v))),E=Math.min(255,Math.max(0,Math.round(w[1]+v*.95))),x=Math.min(255,Math.max(0,Math.round(w[2]+v*.9))),y=t.createLinearGradient(M,g,M+m,g+S);y.addColorStop(0,`rgb(${Math.min(255,T+5)}, ${Math.min(255,E+5)}, ${Math.min(255,x+4)})`),y.addColorStop(.55,`rgb(${T}, ${E}, ${x})`),y.addColorStop(1,`rgb(${Math.max(0,T-7)}, ${Math.max(0,E-7)}, ${Math.max(0,x-6)})`),t.fillStyle=y,t.fillRect(M,g,m,S);for(let U=0;U<14;U+=1){const R=g+n()*S,N=m*(.25+n()*.65),H=M+n()*(m-N);t.fillStyle=n()>.45?"rgba(160, 148, 132, 0.09)":"rgba(255, 253, 248, 0.14)",t.fillRect(H,R,N,1+n()*2.2)}for(let U=0;U<22;U+=1)t.fillStyle=n()>.5?"rgba(136, 124, 108, 0.08)":"rgba(255, 255, 252, 0.12)",t.fillRect(M+n()*m,g+n()*S,1.5+n()*3,1+n()*1.5);t.fillStyle="rgba(255, 253, 248, 0.28)",t.fillRect(M,g,m,1.5)}}return Tr(e,4,4,!0)}function Ch(i,e){const{trackGeo:t,trackMat:n}=i,r=new Ft,s=new Ge(t(new mr(.28,20)),n(new si({color:new ue(988970),transparent:!0,opacity:.26,depthWrite:!1})));s.rotation.x=-Math.PI/2,s.position.y=.002,r.add(s);const o=n(new ft({color:new ue(13203540),roughness:.8,metalness:.02})),a=new Ge(t(new yn(.21,.155,.35,18)),o);a.position.y=.175,r.add(a);const h=new Ge(t(new yn(.22,.21,.032,18)),o);h.position.y=.345,r.add(h);const c=new Ge(t(new mr(.195,16)),n(new ft({color:new ue(3548957),roughness:.96})));c.rotation.x=-Math.PI/2,c.position.y=.34,r.add(c);const u=n(new ft({...e?{map:e}:{},color:e?new ue(16777215):new ue(3568450),roughness:.44,metalness:.03})),d=n(new ft({...e?{map:e}:{},color:e?new ue(14676696):new ue(5410638),roughness:.42,metalness:.03})),f=t(new yn(.004,.038,1,5,1));return f.scale(1,1,.22),[[0,0,.7,.1,.04,-.03],[.05,.04,.62,.7,.12,-.09],[-.06,.03,.65,2.2,.1,.11],[.03,-.06,.6,3.8,-.11,-.06],[-.05,-.05,.58,5.1,-.1,.09],[.09,-.02,.51,1.4,.06,-.19],[-.09,0,.53,4.5,-.04,.18],[.01,.09,.48,.3,.21,.04],[-.02,-.09,.5,3.1,-.2,-.03],[.08,.08,.45,.9,.18,-.16],[-.08,-.08,.46,4.1,-.18,.15],[.07,-.08,.43,2.6,-.17,-.14],[-.07,.08,.44,5.5,.17,.14],[0,.02,.56,1.9,-.05,.06]].forEach(([_,M,g,m,S,w],v)=>{const T=new Ge(f,v%2===0?u:d);T.scale.y=g,T.position.set(_,.32+g*.46,M),T.rotation.set(S,m,w),r.add(T)}),r}function KM(i,e,t,n,r,s){const{trackGeo:o,trackMat:a}=e,h=[],c=v=>(v&&h.push(v),v);let u;const d=()=>(u===void 0&&(u=c(YM())),u);let f=null,p=null,_=null;const M=()=>{if(f)return f;const v=new Ft;i.add(v);const T=c(WM()),E=new Ge(o(new Ei(22,24,16)),a(new si({...T?{map:T}:{},color:T?new ue(16777215):new ue(8246268),side:an,depthWrite:!1})));v.add(E);const x=c(VM()),y=30,U=new Ge(o(new Ei(y,36,16,0,Math.PI*2,0,Math.PI*.24)),a(new ft({...x?{map:x}:{},color:x?new ue(16777215):new ue(6658363),roughness:.94,metalness:0})));U.position.y=-y-.09,v.add(U);const R=c(qM()),N=a(new ft({...R?{map:R}:{},color:R?new ue(16777215):new ue(15196113),roughness:.78,metalness:.02})),H=new Ge(o(new Nt(5,.072,3.9)),N);H.position.set(0,-.052,-.15),H.receiveShadow=!0,v.add(H);const C=a(new ft({color:new ue(9340797),roughness:.88,metalness:.02})),D=new Ge(o(new Nt(5.04,.035,3.94)),C);D.position.set(0,-.075,-.15),v.add(D);const V=c(Lh("cedar")),G=a(new ft({...V?{map:V}:{},color:V?new ue(16114383):new ue(11038784),roughness:.62,metalness:.04})),k=new Ge(o(new Nt(2.25,.065,.44)),G);k.position.set(-1.18,.36,-1.72),k.receiveShadow=!0,v.add(k);const ne=new Ge(o(new Nt(.14,.36,.4)),G);ne.position.set(-2.18,.17,-1.72),v.add(ne);const W=new Ge(o(new Nt(.14,.36,.4)),G);W.position.set(-.18,.17,-1.72),v.add(W);const J=a(new ft({color:new ue(10725550),roughness:.88,metalness:.03})),X=new Ge(o(new Nt(2.38,.5,.11)),J);X.position.set(-1.18,.23,-1.96),X.receiveShadow=!0,v.add(X);const ae=Ch(e,d());return ae.position.set(1.72,-.016,-1.25),v.add(ae),f=v,v},g=()=>{if(p)return p;const v=new Ft;i.add(v);const T=c(Lh("walnut")),E=new Ge(o(new Vi(8.5,7.5)),a(new ft({...T?{map:T}:{},color:T?new ue(16777215):new ue(7227953),roughness:.58,metalness:.06})));E.rotation.x=-Math.PI/2,E.position.y=-.016,E.receiveShadow=!0,v.add(E);const x=c(XM()),y=new Ft;v.add(y);const U=new Ge(o(new Vi(8.5,4.4)),a(new ft({...x?{map:x}:{},color:x?new ue(16777215):new ue(14476008),roughness:.9,metalness:.02})));U.position.set(0,2.18,-1.95),U.receiveShadow=!0,y.add(U);const R=a(new ft({color:new ue(3877408),roughness:.68,metalness:.05})),N=new Ge(o(new Nt(8.5,.1,.04)),R);N.position.set(0,.034,-1.93),y.add(N);const H=12,C=new Ge(o(new Nt(1.12,3.8,.025)),a(new ft({color:new ue(1578259),roughness:.95})));C.position.set(-3.35,1.88,-1.935),y.add(C);const D=o(new Nt(.045,3.8,.038)),V=new hu(D,R,H),G=new je;for(let ae=0;ae<H;ae+=1)G.makeTranslation(-3.84+ae*.09,1.88,-1.915),V.setMatrixAt(ae,G);V.instanceMatrix.needsUpdate=!0,y.add(V);const k=Ch(e,d());k.position.set(1.56,-.016,-1.38),v.add(k);const ne=a(new ft({color:new ue(6578267),roughness:.82,metalness:.04})),W=o(new Ei(.075,14,10)),J=new Ge(W,ne);J.scale.set(1.25,.55,.95),J.position.set(1.22,.02,-1.22),v.add(J);const X=new Ge(W,ne);return X.scale.set(.85,.48,.78),X.position.set(1.37,.016,-1.11),v.add(X),_=y,p=v,v};let m=r,S=!1;const w=()=>{m==="terrace"&&M(),m==="zen-loft"&&g(),f&&(f.visible=m==="terrace"),p&&(p.visible=m==="zen-loft"),_&&(_.visible=m==="zen-loft"&&!S),n.visible=m==="dark",s&&(s.visible=m==="dark"),m==="terrace"?(i.background=new ue(8900346),t.hemi.color.setHex(14742270),t.hemi.groundColor.setHex(7184695),t.hemi.intensity=1.25,t.ambient.color.setHex(16776171),t.ambient.intensity=.34,t.key.color.setHex(16775138),t.key.intensity=2.25,t.fill.color.setHex(12248829),t.fill.intensity=.6,t.rim.color.setHex(16707722),t.rim.intensity=.65):m==="zen-loft"?(i.background=new ue(2303530),t.hemi.color.setHex(16054266),t.hemi.groundColor.setHex(3813932),t.hemi.intensity=1.1,t.ambient.color.setHex(14870768),t.ambient.intensity=.32,t.key.color.setHex(16775147),t.key.intensity=2.05,t.fill.color.setHex(14412542),t.fill.intensity=.55,t.rim.color.setHex(14742270),t.rim.intensity=.9):(i.background=null,t.hemi.color.setHex(14870768),t.hemi.groundColor.setHex(988970),t.hemi.intensity=1.05,t.ambient.color.setHex(9741240),t.ambient.intensity=.35,t.key.color.setHex(16775922),t.key.intensity=1.9,t.fill.color.setHex(14412542),t.fill.intensity=.55,t.rim.color.setHex(3462041),t.rim.intensity=.95)};return w(),{setTheme(v){v!==m&&(m=v,w())},setWallExerciseActive(v){v!==S&&(S=v,_&&(_.visible=m==="zen-loft"&&!S))},dispose(){for(const v of h)v.dispose();h.length=0}}}function ZM(i){const{container:e}=i;let t=i.initialAnimation,n=i.initialMuscleGroup,r=$o(t,n),s=i.initialSpeed,o=i.initialWeightLabel,a=i.initialAvatarStyle??"trainer",h=i.initialStageTheme??"terrace",c=i.paused??!1,u=0,d="",f=-1;const p=Math.max(160,e.clientWidth||320),_=Math.max(160,e.clientHeight||280),M=new ox({antialias:!0,alpha:!0,powerPreference:"default"});M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.setSize(p,_,!1),M.shadowMap.enabled=!0,M.shadowMap.type=Ih,M.outputColorSpace=Bt;const g=M.domElement;g.style.width="100%",g.style.height="100%",g.style.display="block",g.style.touchAction="pan-y",g.style.cursor="grab",g.setAttribute("role","img"),g.setAttribute("data-testid","stage-3d-canvas"),g.setAttribute("aria-label","Interactive 3D exercise form demonstrator"),e.appendChild(g);const m=new of,S=new ln(38,p/_,.1,40),w=new Zf(14870768,988970,1.05);m.add(w);const v=new tp(9741240,.35);m.add(v);const T=new Zs(16775922,1.9);T.position.set(2.4,4.4,3.2),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),T.shadow.camera.near=.5,T.shadow.camera.far=12;const E=2.1;T.shadow.camera.left=-E,T.shadow.camera.right=E,T.shadow.camera.top=E,T.shadow.camera.bottom=-E,T.shadow.bias=-5e-4,m.add(T);const x=new Zs(14412542,.55);x.position.set(-2.2,2.2,2.8),m.add(x);const y=new Zs(3462041,.95);y.position.set(-2.6,2.5,-2.6),m.add(y);const U=Nx(),{trackGeo:R,trackMat:N}=U,H=new Ge(R(new Vi(6,6)),N(new bf({opacity:.42})));H.rotation.x=-Math.PI/2,H.position.y=-.001,H.receiveShadow=!0,m.add(H);const C=new Ge(R(new mr(1.28,48)),N(new ft({color:new ue(988970),roughness:.95,metalness:.05,transparent:!0,opacity:.3})));C.rotation.x=-Math.PI/2,C.position.y=-.016,C.receiveShadow=!0,m.add(C);const D=KM(m,U,{hemi:w,ambient:v,key:T,fill:x,rim:y},C,h,H),V=N(new ft({color:new ue(1778220),roughness:.92,metalness:.03})),G=new Ge(R(new Nt(2.05,.014,.88)),V);G.position.y=-.007,G.receiveShadow=!0,m.add(G);const k=N(new ft({color:new ue(1096065),emissive:new ue(413243),emissiveIntensity:.45,roughness:.6})),ne=new Ge(R(new Nt(2.07,.004,.9)),k);ne.position.y=-.013,m.add(ne);const W=ge=>{ge==="dark"?(V.color.setHex(1976635),k.color.setHex(1096065),k.emissive.setHex(413243),k.emissiveIntensity=.45):(V.color.setHex(1778220),k.color.setHex(3359061),k.emissive.setHex(0),k.emissiveIntensity=0)};W(h);const J=R(new yn(1,1,1,16,1)),X=R(new Ei(1,18,14)),ae=Fx(m,U,J,X,r),be=Hx(m,U,k,o,t,h,a),Y=Ux(g,S,i.onOrbitChange);let he=!1,le=null;const _e=()=>(le||(le=GM(m,{initialVisible:a==="trainer",onReady:()=>{he||(ce(),st())},onError:()=>{he||(ce(),st())}})),le),ce=()=>{a==="trainer"&&_e();const ge=a==="trainer"&&!!(le!=null&&le.isReady());le==null||le.setVisible(ge),ae.setVisible(!ge),be.setAvatarStyle(ge?"trainer":"mannequin")},Pe=ge=>{var Ze;ge.preventDefault(),(Ze=i.onContextLost)==null||Ze.call(i)};g.addEventListener("webglcontextlost",Pe);const Ye=(ge,Ze,lt,Ct)=>{var Ut,z;Ze!==d&&(d=Ze,(Ut=i.onCueChange)==null||Ut.call(i,Ze)),lt!==f&&(f=lt,(z=i.onCueIndexChange)==null||z.call(i,lt)),D.setWallExerciseActive(ge.prop.kind==="wall");const wt=ge.matAxis==="z"?Math.PI/2:0;G.rotation.y!==wt&&(G.rotation.y=wt,ne.rotation.y=wt),ge.cameraPreset!==Y.getActivePreset()&&Y.syncPreset(ge.cameraPreset,!1),a==="trainer"&&(le!=null&&le.isReady())?(le.applyPose(ge,t),be.applyProps(ge,o,le.vectors)):(ae.applyPose(ge,r,Ct),be.applyProps(ge,o,ae.vectors))};ce();const se=Zo(t,0);Y.syncPreset(se.pose.cameraPreset,!0),Ye(se.pose,se.cue,se.cueIndex,se.progress),Y.updateCamera(1),M.render(m,S);const ze=()=>{const ge=Math.max(120,e.clientWidth),Ze=Math.max(160,e.clientHeight);S.aspect=ge/Ze,S.updateProjectionMatrix(),M.setSize(ge,Ze,!1)};let Le=null;typeof ResizeObserver<"u"&&(Le=new ResizeObserver(ze),Le.observe(e));let Fe=null,tt=0;const st=()=>{const ge=3.2/Math.max(.5,s),Ze=Zo(t,u/ge);Ye(Ze.pose,Ze.cue,Ze.cueIndex,Ze.progress),M.render(m,S)},_t=ge=>{if(he)return;if(document.hidden||c){tt=0,Fe=requestAnimationFrame(_t);return}tt||(tt=ge);const Ze=Math.min(.1,Math.max(0,(ge-tt)/1e3));tt=ge;const lt=3.2/Math.max(.5,s);u=(u+Ze)%lt;const Ct=u/lt,wt=Zo(t,Ct);Ye(wt.pose,wt.cue,wt.cueIndex,wt.progress),Y.updateCamera(Ze),M.render(m,S),Fe=requestAnimationFrame(_t)};return Fe=requestAnimationFrame(_t),{setAnimation(ge,Ze){const lt=ge!==t;!lt&&!(Ze!==void 0&&Ze!==n)||(t=ge,Ze!==void 0&&(n=Ze),r=$o(t,n),ae.syncHighlights(r),lt&&(u=0,Y.resetOrbit(),be.rebuildMotionGuides(t)),st())},setMuscleGroup(ge){ge!==n&&(n=ge,r=$o(t,n),ae.syncHighlights(r),st())},setSpeed(ge){s=ge},setWeightLabel(ge){ge!==o&&(o=ge,ge&&be.setWeightLabel(ge),st())},setAvatarStyle(ge){ge!==a&&(a=ge,ce(),st())},setStageTheme(ge){ge!==h&&(h=ge,D.setTheme(ge),be.setStageTheme(ge),W(ge),st())},setPaused(ge){c=ge,c||(tt=0)},resetOrbit(){Y.resetOrbit()},dispose(){he=!0,Fe!==null&&cancelAnimationFrame(Fe),Le==null||Le.disconnect(),Y.dispose(),g.removeEventListener("webglcontextlost",Pe),le==null||le.dispose(),be.dispose(),D.dispose(),U.disposeAll(),M.dispose(),g.parentElement===e&&e.removeChild(g)}}}function JM({animationType:i,muscleGroup:e,speedMultiplier:t,weightLabel:n,avatarStyle:r="trainer",stageTheme:s="terrace",variant:o="default",paused:a=!1,onCueIndexChange:h,onFallback:c}){const u=Rr(null),d=Rr(null),f=Rr(h);f.current=h;const p=Rr(c);p.current=c;const[_,M]=Xu(!1),g=Rr({animationType:i,muscleGroup:e,speedMultiplier:t,weightLabel:n,avatarStyle:r,stageTheme:s,paused:a});Ni(()=>{const v=u.current;if(!v)return;let T=null;try{T=ZM({container:v,initialAnimation:g.current.animationType,initialMuscleGroup:g.current.muscleGroup,initialSpeed:g.current.speedMultiplier,initialWeightLabel:g.current.weightLabel,initialAvatarStyle:g.current.avatarStyle,initialStageTheme:g.current.stageTheme,paused:g.current.paused,onCueIndexChange:E=>{var x;(x=f.current)==null||x.call(f,E)},onOrbitChange:E=>{M(E)},onContextLost:()=>{p.current()}}),d.current=T}catch{p.current();return}return()=>{d.current=null,T==null||T.dispose()}},[]),Ni(()=>{var v;(v=d.current)==null||v.setAnimation(i,e)},[i,e]),Ni(()=>{var v;(v=d.current)==null||v.setSpeed(t)},[t]),Ni(()=>{var v;(v=d.current)==null||v.setWeightLabel(n)},[n]),Ni(()=>{var v;(v=d.current)==null||v.setAvatarStyle(r)},[r]),Ni(()=>{var v;(v=d.current)==null||v.setStageTheme(s)},[s]),Ni(()=>{var v;(v=d.current)==null||v.setPaused(a)},[a]);const m=o==="flex",S=r==="mannequin",w=s!=="dark";return Un(Dl,{children:[Un("div",{ref:u,"data-testid":"stage-3d-host",class:m?"w-full h-full min-h-0":"w-full h-[250px] sm:h-full sm:min-h-[340px]"}),_?Un("button",{type:"button","data-testid":"stage-3d-reset-view",onClick:()=>{var v;return(v=d.current)==null?void 0:v.resetOrbit()},class:m?"absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-lg bg-slate-950/90 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 shadow-lg transition whitespace-nowrap":"absolute bottom-3 left-3 sm:bottom-3.5 sm:left-4 z-20 px-2.5 py-1 rounded-lg bg-slate-950/85 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 transition whitespace-nowrap",children:"Reset View"}):!m&&Un(Dl,{children:[S&&Un("div",{"data-testid":"muscle-highlight-legend",class:w?"pointer-events-none absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 z-10 flex items-center gap-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 text-[10px] font-medium text-slate-100 shadow-sm":"pointer-events-none absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 z-10 flex items-center gap-2.5 text-[10px] font-medium text-slate-400",children:[Un("span",{class:"inline-flex items-center gap-1",children:[Un("span",{class:"w-2 h-2 rounded-full bg-emerald-400","aria-hidden":"true"}),"Primary"]}),Un("span",{class:"inline-flex items-center gap-1",children:[Un("span",{class:"w-2 h-2 rounded-full bg-amber-400","aria-hidden":"true"}),"Secondary"]})]}),Un("span",{class:w?"pointer-events-none absolute bottom-2.5 right-3 sm:bottom-3 sm:right-4 z-10 px-2 py-0.5 rounded-md bg-slate-950/75 text-[10px] font-medium text-slate-100 shadow-sm":"pointer-events-none absolute bottom-2.5 right-3 sm:bottom-3 sm:right-4 z-10 text-[10px] font-medium text-slate-500",children:"Drag to orbit"})]})]})}export{JM as Stage3D};
