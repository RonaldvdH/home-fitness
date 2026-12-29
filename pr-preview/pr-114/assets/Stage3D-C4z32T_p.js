import{K as od,d as Ir,s as ad,y as Ui,b as On,$ as Xl}from"./index-XfRBEgc8.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ol="188",ld=0,Yl=1,cd=2,$s=1,Kh=2,Yr=3,Pi=0,an=1,Yn=2,dr=0,Zr=1,ql=2,Kl=3,Zl=4,hd=5,hr=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,_d=202,xd=203,Zh=204,$h=205,Md=206,vd=207,Sd=208,yd=209,bd=210,Ad=211,Td=212,wd=213,Ed=214,pa=0,ma=1,ga=2,es=3,_a=4,xa=5,Ma=6,va=7,Jh=0,Rd=1,Pd=2,hi=0,Qh=1,jh=2,eu=3,tu=4,nu=5,iu=6,ru=7,$l="attached",Ld="detached",su=300,Li=301,Xi=302,Js=303,Qs=304,Ci=1e3,qn=1001,oo=1002,Ct=1003,js=1004,Sa=1005,$t=1006,ou=1007,fi=1008,pn=1009,au=1010,lu=1011,ts=1012,al=1013,Zn=1014,mn=1015,$n=1016,ll=1017,cl=1018,mr=1020,cu=35902,hu=35899,uu=1021,du=1022,Pn=1023,pi=1026,ai=1027,hl=1028,ul=1029,Yi=1030,dl=1031,fl=1033,eo=33776,to=33777,no=33778,io=33779,ya=35840,ba=35841,Aa=35842,Ta=35843,wa=36196,Ea=37492,Ra=37496,Pa=37488,La=37489,ao=37490,Ca=37491,Ia=37808,Da=37809,Na=37810,Fa=37811,Ua=37812,Oa=37813,Ha=37814,Ba=37815,ka=37816,za=37817,Ga=37818,Va=37819,Wa=37820,Xa=37821,Ya=36492,qa=36494,Ka=36495,Za=36283,$a=36284,lo=36285,Ja=36286,ns=2300,is=2301,Ro=2302,Jl=2303,Ql=2400,jl=2401,ec=2402,Cd=2500,Id=0,fu=1,Qa=2,Dd=3200,ja=0,Nd=1,Ti="",Gt="srgb",xn="srgb-linear",co="linear",vt="srgb",Po=7680,Fd=519,Ud=512,Od=513,Hd=514,pu=515,Bd=516,kd=517,mu=518,gu=519,_u=35044,tc="300 es",Ln=2e3,rs=2001;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=ss("canvas");return i.style.display="block",i}const nc={};function ho(...i){const e="THREE."+i.shift();console.log(e,...i)}function xu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=xu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=xu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cn(...i){const e=i.join(" ");e in nc||(nc[e]=!0,ke(...i))}function Wd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Xd={[pa]:pa,[ga]:Ma,[_a]:_a,[es]:xa,[ma]:ma,[Ma]:ga,[va]:va,[xa]:es};class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const $r=Math.PI/180,gr=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function pl(i,e){return(i%e+e)%e}function Yd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function qd(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function Kd(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function Zd(i,e=1){return e-Math.abs(pl(i,e*2)-e)}function $d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jd(i,e){return i+Math.random()*(e-i)}function ef(i){return i*(.5-Math.random())}function tf(i){i!==void 0&&(ic=i);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nf(i){return i*$r}function rf(i){return i*gr}function sf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function of(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function af(i,e,t,n,r){const s=Math.cos,o=Math.sin,l=s(t/2),c=o(t/2),h=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(l*u,c*d,c*f,l*h);break;case"YZY":i.set(c*f,l*u,c*d,l*h);break;case"ZXZ":i.set(c*d,c*f,l*u,l*h);break;case"XZX":i.set(l*u,c*_,c*p,l*h);break;case"YXY":i.set(c*p,l*u,c*_,l*h);break;case"ZYZ":i.set(c*_,c*p,l*u,l*h);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function So(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ml(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=So(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=So(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const lf={DEG2RAD:$r,RAD2DEG:gr,generateUUID:Qn,clamp:lt,euclideanModulo:pl,mapLinear:Yd,inverseLerp:qd,lerp:Jr,damp:Kd,pingpong:Zd,smoothstep:$d,smootherstep:Jd,randInt:Qd,randFloat:jd,randFloatSpread:ef,seededRandom:tf,degToRad:nf,radToDeg:rf,isPowerOfTwo:sf,ceilPowerOfTwo:of,floorPowerOfTwo:uo,setQuaternionFromProperEuler:af,normalize:gl,denormalize:ml},Ll=class Ll{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ll.prototype.isVector2=!0;let tt=Ll;class mt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,l){let c=n[r+0],h=n[r+1],u=n[r+2],d=n[r+3],f=s[o+0],p=s[o+1],_=s[o+2],M=s[o+3];if(d!==M||c!==f||h!==p||u!==_){let g=c*f+h*p+u*_+d*M;g<0&&(f=-f,p=-p,_=-_,M=-M,g=-g);let m=1-l;if(g<.9995){const A=Math.acos(g),R=Math.sin(A);m=Math.sin(m*A)/R,l=Math.sin(l*A)/R,c=c*m+f*l,h=h*m+p*l,u=u*m+_*l,d=d*m+M*l}else{c=c*m+f*l,h=h*m+p*l,u=u*m+_*l,d=d*m+M*l;const A=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=A,h*=A,u*=A,d*=A}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const l=n[r],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o],f=s[o+1],p=s[o+2],_=s[o+3];return e[t]=l*_+u*d+c*p-h*f,e[t+1]=c*_+u*f+h*d-l*p,e[t+2]=h*_+u*p+l*f-c*d,e[t+3]=u*_-l*d-c*f-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,h=l(n/2),u=l(r/2),d=l(s/2),f=c(n/2),p=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*u*d+h*p*_,this._y=h*p*d-f*u*_,this._z=h*u*_+f*p*d,this._w=h*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+h*p*_,this._y=h*p*d-f*u*_,this._z=h*u*_-f*p*d,this._w=h*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-h*p*_,this._y=h*p*d+f*u*_,this._z=h*u*_+f*p*d,this._w=h*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-h*p*_,this._y=h*p*d+f*u*_,this._z=h*u*_-f*p*d,this._w=h*u*d+f*p*_;break;case"YZX":this._x=f*u*d+h*p*_,this._y=h*p*d+f*u*_,this._z=h*u*_-f*p*d,this._w=h*u*d-f*p*_;break;case"XZY":this._x=f*u*d-h*p*_,this._y=h*p*d-f*u*_,this._z=h*u*_+f*p*d,this._w=h*u*d+f*p*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],l=t[5],c=t[9],h=t[2],u=t[6],d=t[10],f=n+l+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-h)*p,this._z=(o-r)*p}else if(n>l&&n>d){const p=2*Math.sqrt(1+n-l-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+h)/p}else if(l>d){const p=2*Math.sqrt(1+l-n-d);this._w=(s-h)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-n-l);this._w=(o-r)/p,this._x=(s+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,l=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+o*l+r*h-s*c,this._y=r*u+o*c+s*l-n*h,this._z=s*u+o*h+n*c-r*l,this._w=o*u-n*l-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-t;if(l<.9995){const h=Math.acos(l),u=Math.sin(h);c=Math.sin(c*h)/u,t=Math.sin(t*h)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cl=class Cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,h=2*(o*r-l*n),u=2*(l*t-s*r),d=2*(s*n-o*t);return this.x=t+c*h+o*d-l*u,this.y=n+c*u+l*h-s*d,this.z=r+c*d+s*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cl.prototype.isVector3=!0;let N=Cl;const Lo=new N,rc=new mt,Il=class Il{constructor(e,t,n,r,s,o,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,c,h)}set(e,t,n,r,s,o,l,c,h){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[3],c=n[6],h=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],M=r[0],g=r[3],m=r[6],A=r[1],R=r[4],v=r[7],b=r[2],S=r[5],x=r[8];return s[0]=o*M+l*A+c*b,s[3]=o*g+l*R+c*S,s[6]=o*m+l*v+c*x,s[1]=h*M+u*A+d*b,s[4]=h*g+u*R+d*S,s[7]=h*m+u*v+d*x,s[2]=f*M+p*A+_*b,s[5]=f*g+p*R+_*S,s[8]=f*m+p*v+_*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*l*h-n*s*u+n*l*c+r*s*h-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],h=e[7],u=e[8],d=u*o-l*h,f=l*c-u*s,p=h*s-o*c,_=t*d+n*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=d*M,e[1]=(r*h-u*n)*M,e[2]=(l*n-r*o)*M,e[3]=f*M,e[4]=(u*t-r*c)*M,e[5]=(r*s-l*t)*M,e[6]=p*M,e[7]=(n*c-h*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,l){const c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*o+h*l)+o+e,-r*h,r*c,-r*(-h*o+c*l)+l+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Il.prototype.isMatrix3=!0;let $e=Il;const Co=new $e,sc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){const i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ti?co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:co,toXYZ:sc,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:sc,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const ct=cf();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class hf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=ss("canvas")),$i.width=e.width,$i.height=e.height;const r=$i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ss("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uf=0;class _l{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Io(r[o].image)):s.push(Io(r[o]))}else s=Io(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let df=0;const Do=new N;class Xt extends Zi{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=qn,r=qn,s=$t,o=fi,l=Pn,c=pn,h=Xt.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Qn(),this.name="",this.source=new _l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=su;Xt.DEFAULT_ANISOTROPY=1;const Dl=class Dl{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=lt(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,h=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],M=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,v=(p+1)/2,b=(m+1)/2,S=(u+f)/4,x=(d+M)/4,y=(_+g)/4;return R>v&&R>b?R<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(R),r=S/n,s=x/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=S/r,s=y/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=x/s,r=y/s),this.set(n,r,s,t),this}let A=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(d-M)/A,this.z=(f-u)/A,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dl.prototype.isVector4=!0;let Mt=Dl;class ff extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Xt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){const l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new _l(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Mu extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vo=class vo{constructor(e,t,n,r,s,o,l,c,h,u,d,f,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,c,h,u,d,f,p,_,M,g)}set(e,t,n,r,s,o,l,c,h,u,d,f,p,_,M,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=l,m[13]=c,m[2]=h,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Ji.setFromMatrixColumn(e,0).length(),s=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*d,_=l*u,M=l*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=p+_*h,t[5]=f-M*h,t[9]=-l*c,t[2]=M-f*h,t[6]=_+p*h,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,p=c*d,_=h*u,M=h*d;t[0]=f+M*l,t[4]=_*l-p,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=p*l-_,t[6]=M+f*l,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,p=c*d,_=h*u,M=h*d;t[0]=f-M*l,t[4]=-o*d,t[8]=_+p*l,t[1]=p+_*l,t[5]=o*u,t[9]=M-f*l,t[2]=-o*h,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,p=o*d,_=l*u,M=l*d;t[0]=c*u,t[4]=_*h-p,t[8]=f*h+M,t[1]=c*d,t[5]=M*h+f,t[9]=p*h-_,t[2]=-h,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*h,_=l*c,M=l*h;t[0]=c*u,t[4]=M-f*d,t[8]=_*d+p,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-h*u,t[6]=p*d+_,t[10]=f-M*d}else if(e.order==="XZY"){const f=o*c,p=o*h,_=l*c,M=l*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=f*d+M,t[5]=o*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=l*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,gf)}lookAt(e,t,n){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),ds.crossVectors(un,xi),r[0]=xi.x,r[4]=ds.x,r[8]=un.x,r[1]=xi.y,r[5]=ds.y,r[9]=un.y,r[2]=xi.z,r[6]=ds.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[4],c=n[8],h=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],M=n[6],g=n[10],m=n[14],A=n[3],R=n[7],v=n[11],b=n[15],S=r[0],x=r[4],y=r[8],D=r[12],P=r[1],F=r[5],O=r[9],L=r[13],B=r[2],W=r[6],q=r[10],k=r[14],j=r[3],X=r[7],J=r[11],ee=r[15];return s[0]=o*S+l*P+c*B+h*j,s[4]=o*x+l*F+c*W+h*X,s[8]=o*y+l*O+c*q+h*J,s[12]=o*D+l*L+c*k+h*ee,s[1]=u*S+d*P+f*B+p*j,s[5]=u*x+d*F+f*W+p*X,s[9]=u*y+d*O+f*q+p*J,s[13]=u*D+d*L+f*k+p*ee,s[2]=_*S+M*P+g*B+m*j,s[6]=_*x+M*F+g*W+m*X,s[10]=_*y+M*O+g*q+m*J,s[14]=_*D+M*L+g*k+m*ee,s[3]=A*S+R*P+v*B+b*j,s[7]=A*x+R*F+v*W+b*X,s[11]=A*y+R*O+v*q+b*J,s[15]=A*D+R*L+v*k+b*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],h=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],M=e[7],g=e[11],m=e[15],A=c*p-h*f,R=l*p-h*d,v=l*f-c*d,b=o*p-h*u,S=o*f-c*u,x=o*d-l*u;return t*(M*A-g*R+m*v)-n*(_*A-g*b+m*S)+r*(_*R-M*b+m*x)-s*(_*v-M*S+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10];return t*(o*u-l*h)-n*(s*u-l*c)+r*(s*h-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],h=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],M=e[13],g=e[14],m=e[15],A=t*l-n*o,R=t*c-r*o,v=t*h-s*o,b=n*c-r*l,S=n*h-s*l,x=r*h-s*c,y=u*M-d*_,D=u*g-f*_,P=u*m-p*_,F=d*g-f*M,O=d*m-p*M,L=f*m-p*g,B=A*L-R*O+v*F+b*P-S*D+x*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/B;return e[0]=(l*L-c*O+h*F)*W,e[1]=(r*O-n*L-s*F)*W,e[2]=(M*x-g*S+m*b)*W,e[3]=(f*S-d*x-p*b)*W,e[4]=(c*P-o*L-h*D)*W,e[5]=(t*L-r*P+s*D)*W,e[6]=(g*v-_*x-m*R)*W,e[7]=(u*x-f*v+p*R)*W,e[8]=(o*O-l*P+h*y)*W,e[9]=(n*P-t*O-s*y)*W,e[10]=(_*S-M*v+m*A)*W,e[11]=(d*v-u*S-p*A)*W,e[12]=(l*D-o*F-c*y)*W,e[13]=(t*F-n*D+r*y)*W,e[14]=(M*R-_*b-g*A)*W,e[15]=(u*b-d*R+f*A)*W,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,l=e.y,c=e.z,h=s*o,u=s*l;return this.set(h*o+n,h*l-r*c,h*c+r*l,0,h*l+r*c,u*l+n,u*c-r*o,0,h*c-r*l,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,h=s+s,u=o+o,d=l+l,f=s*h,p=s*u,_=s*d,M=o*u,g=o*d,m=l*d,A=c*h,R=c*u,v=c*d,b=n.x,S=n.y,x=n.z;return r[0]=(1-(M+m))*b,r[1]=(p+v)*b,r[2]=(_-R)*b,r[3]=0,r[4]=(p-v)*S,r[5]=(1-(f+m))*S,r[6]=(g+A)*S,r[7]=0,r[8]=(_+R)*x,r[9]=(g-A)*x,r[10]=(1-(f+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ji.set(r[0],r[1],r[2]).length();const l=Ji.set(r[4],r[5],r[6]).length(),c=Ji.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Tn.copy(this);const h=1/o,u=1/l,d=1/c;return Tn.elements[0]*=h,Tn.elements[1]*=h,Tn.elements[2]*=h,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,t.setFromRotationMatrix(Tn),n.x=o,n.y=l,n.z=c,this}makePerspective(e,t,n,r,s,o,l=Ln,c=!1){const h=this.elements,u=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r);let _,M;if(c)_=s/(o-s),M=o*s/(o-s);else if(l===Ln)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(l===rs)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,r,s,o,l=Ln,c=!1){const h=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,M;if(c)_=1/(o-s),M=o/(o-s);else if(l===Ln)_=-2/(o-s),M=-(o+s)/(o-s);else if(l===rs)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vo.prototype.isMatrix4=!0;let je=vo;const Ji=new N,Tn=new je,mf=new N(0,0,0),gf=new N(1,1,1),xi=new N,ds=new N,un=new N,ac=new je,lc=new mt;class Ii{constructor(e=0,t=0,n=0,r=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],h=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class vu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _f=0;const cc=new N,Qi=new mt,ei=new je,fs=new N,Dr=new N,xf=new N,Mf=new mt,hc=new N(1,0,0),uc=new N(0,1,0),dc=new N(0,0,1),fc={type:"added"},vf={type:"removed"},ji={type:"childadded",child:null},No={type:"childremoved",child:null};let Fo=!0,Uo=!0;class Vt extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new N,t=new Ii,n=new mt,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new $e}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Fo,this.matrixWorldAutoUpdate=Uo,this.matrixWorldNeedsUpdate=!1,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fs.copy(e):fs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Dr,fs,this.up):ei.lookAt(fs,Dr,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Qi.setFromRotationMatrix(ei),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),ji.child=e,this.dispatchEvent(ji),ji.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){const d=c[h];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){const c=[];for(const h in l){const u=l[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo=e}}Vt.DEFAULT_UP=new N(0,1,0);class Ot extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sf={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,n),m=this._getHandJoint(h,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;h.inputState.pinching&&f>p+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=p-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function Ho(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=pl(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ho(o,s,e+1/3),this.g=Ho(o,s,e),this.b=Ho(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=Su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return ct.workingToColorSpace(tn.copy(this),e),Math.round(lt(tn.r*255,0,255))*65536+Math.round(lt(tn.g*255,0,255))*256+Math.round(lt(tn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(tn.copy(this),t);const n=tn.r,r=tn.g,s=tn.b,o=Math.max(n,r,s),l=Math.min(n,r,s);let c,h;const u=(l+o)/2;if(l===o)c=0,h=0;else{const d=o-l;switch(h=u<=.5?d/(o+l):d/(2-o-l),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Gt){ct.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,r=tn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Oi),wn.s===0&&(wn.h=Oi.h),Oi.s===0&&(Oi.h=wn.h);const n=Jr(wn.h,Oi.h,t),r=Jr(wn.s,Oi.s,t),s=Jr(wn.l,Oi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new pe;pe.NAMES=Su;class yf extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const En=new N,ti=new N,Bo=new N,ni=new N,er=new N,tr=new N,pc=new N,ko=new N,zo=new N,Go=new N,Vo=new Mt,Wo=new Mt,Xo=new Mt;class wi{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){En.subVectors(r,t),ti.subVectors(n,t),Bo.subVectors(e,t);const o=En.dot(En),l=En.dot(ti),c=En.dot(Bo),h=ti.dot(ti),u=ti.dot(Bo),d=o*h-l*l;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(h*c-l*u)*f,_=(o*u-l*c)*f;return s.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,r,s,o,l,c){return this.getBarycoord(e,t,n,r,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(l,ni.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Vo.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Vo.fromBufferAttribute(e,t),Wo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vo,s.x),o.addScaledVector(Wo,s.y),o.addScaledVector(Xo,s.z),o}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),ti.subVectors(e,t),En.cross(ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),En.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,l;er.subVectors(r,n),tr.subVectors(s,n),ko.subVectors(e,n);const c=er.dot(ko),h=tr.dot(ko);if(c<=0&&h<=0)return t.copy(n);zo.subVectors(e,r);const u=er.dot(zo),d=tr.dot(zo);if(u>=0&&d<=u)return t.copy(r);const f=c*d-u*h;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(er,o);Go.subVectors(e,s);const p=er.dot(Go),_=tr.dot(Go);if(_>=0&&p<=_)return t.copy(s);const M=p*h-c*_;if(M<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(tr,l);const g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return pc.subVectors(s,r),l=(d-u)/(d-u+(p-_)),t.copy(r).addScaledVector(pc,l);const m=1/(g+M+f);return o=M*m,l=f*m,t.copy(n).addScaledVector(er,o).addScaledVector(tr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Nr),ms.subVectors(this.max,Nr),nr.subVectors(e.a,Nr),ir.subVectors(e.b,Nr),rr.subVectors(e.c,Nr),!Yo(bf,nr,ir,rr,ms)))return!1;Mi.subVectors(ir,nr),vi.subVectors(rr,ir),Hi.subVectors(nr,rr);let t=[0,-Mi.z,Mi.y,0,-vi.z,vi.y,0,-Hi.z,Hi.y,Mi.z,0,-Mi.x,vi.z,0,-vi.x,Hi.z,0,-Hi.x,-Mi.y,Mi.x,0,-vi.y,vi.x,0,-Hi.y,Hi.x,0];return Yo(t,nr,ir,rr,ms)?(gs.crossVectors(Mi,vi),t=[gs.x,gs.y,gs.z],Yo(t,nr,ir,rr,ms)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ii=[new N,new N,new N,new N,new N,new N,new N,new N],Rn=new N,ps=new gi,nr=new N,ir=new N,rr=new N,Mi=new N,vi=new N,Hi=new N,Nr=new N,ms=new N,gs=new N,Bi=new N,bf=[1,0,0,0,1,0,0,0,1];function Yo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Bi.fromArray(i,s);const l=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),c=e.dot(Bi),h=t.dot(Bi),u=n.dot(Bi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}const zt=new N,_s=new tt;let Af=0;class Sn extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?So(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ml(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gl(e,this.array)}}class yu extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bu extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class It extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Tf=new gi,Fr=new N,qo=new N;class jn{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Tf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(qo)),this.expandByPoint(Fr.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wf=0;const Mn=new je,Ko=new Vt,sr=new N,dn=new gi,Ur=new gi,Hn=new N,xs=new N,Ms=new N;class nn extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?bu:yu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(xs.addVectors(this.boundingBox.min,dn.min),Ms.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(xs),this.boundingBox.expandByPoint(Ms)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Ur.setFromBufferAttribute(l),this.morphTargetsRelative?(xs.addVectors(dn.min,Ur.min),Ms.addVectors(dn.max,Ur.max),dn.expandByPoint(xs),dn.expandByPoint(Ms)):(dn.expandByPoint(Ur.min),dn.expandByPoint(Ur.max))}dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Hn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Hn));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)Hn.fromBufferAttribute(l,h),c&&(sr.fromBufferAttribute(e,h),Hn.add(sr)),r=Math.max(r,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const l=[],c=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new N,c[D]=new N;const u=new N,d=new N,f=new N,p=new tt,_=new tt,M=new tt,g=new N,m=new N;function A(D,P,F){h[D]=h[P]=h[F]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,F),p.fromBufferAttribute(s,D),_.fromBufferAttribute(s,P),M.fromBufferAttribute(s,F),d.sub(u),f.sub(u),_.sub(p),M.sub(p);const O=1/(_.x*M.y-M.x*_.y);isFinite(O)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(O),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(O),l[D].add(g),l[P].add(g),l[F].add(g),c[D].add(m),c[P].add(m),c[F].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,P=R.length;D<P;++D){const F=R[D],O=F.start,L=F.count;for(let B=O,W=Math.min(e.count,O+L);B<W;B+=3)A(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const v=new N,b=new N,S=new N,x=new N;function y(D){S.fromBufferAttribute(r,D),x.copy(S);const P=l[D];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,P);const O=b.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,O)}for(let D=0,P=n.count;D<P;++D)h[D]&&y(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new N,s=new N,o=new N,l=new N,c=new N,h=new N,u=new N,d=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),l.add(u),c.add(u),h.add(u),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(l,c){const h=l.array,u=l.itemSize,d=l.normalized,f=new h.constructor(c.length*u);let p=0,_=0;for(let M=0,g=c.length;M<g;M++){l.isInterleavedBufferAttribute?p=c[M]*l.data.stride+l.offset:p=c[M]*u;for(let m=0;m<u;m++)f[_++]=h[p++]}return new Sn(f,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,r=this.attributes;for(const l in r){const c=r[l],h=e(c,n);t.setAttribute(l,h)}const s=this.morphAttributes;for(const l in s){const c=[],h=s[l];for(let u=0,d=h.length;u<d;u++){const f=h[u],p=e(f,n);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const h=n[c];e.data.attributes[c]=h.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){const p=h[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],d=s[h];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,u=o.length;h<u;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ef{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=mc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=mc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function mc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const sn=new N;class xl{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?So(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ml(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gl(e,this.data.array)}}const Zo=new N,Rf=new N,Pf=new $e;class bi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Zo.subVectors(n,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Zo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Pf.getNormalMatrix(e),r=this.coplanarPoint(Zo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Lf=0;class In extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Zr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=$h,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ri=new N,$o=new N,vs=new N,Ss=new N;class yo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$o.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub($o);const s=e.distanceTo(t)*.5,o=-this.direction.dot(vs),l=Ss.dot(this.direction),c=-Ss.dot(vs),h=Ss.lengthSq(),u=Math.abs(1-o*o);let d,f,p,_;if(u>0)if(d=o*c-l,f=o*l-c,_=s*u,d>=0)if(f>=-_)if(f<=_){const M=1/u;d*=M,f*=M,p=d*(d+o*f+2*l)+f*(o*d+f+2*c)+h}else f=s,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*c)+h;else f=-s,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*c)+h;else f<=-_?(d=Math.max(0,-(-o*s+l)),f=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+h):f<=_?(d=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+h):(d=Math.max(0,-(o*s+l)),f=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+h);else f=o>0?-s:s,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($o).addScaledVector(vs,f),p}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),r=ri.dot(ri)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,l,c;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,r=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,r=(e.min.x-f.x)*h),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(l=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,l=this.direction,c=l.x,h=l.y,u=l.z,d=e.x-o.x,f=e.y-o.y,p=e.z-o.z,_=t.x-o.x,M=t.y-o.y,g=t.z-o.z,m=n.x-o.x,A=n.y-o.y,R=n.z-o.z,v=Math.abs(c),b=Math.abs(h),S=Math.abs(u);let x,y,D,P,F,O,L,B,W,q,k,j;if(v>=b&&v>=S?(D=c,O=d,W=_,j=m,c>=0?(x=h,y=u,P=f,F=p,L=M,B=g,q=A,k=R):(x=u,y=h,P=p,F=f,L=g,B=M,q=R,k=A)):b>=S?(D=h,O=f,W=M,j=A,h>=0?(x=u,y=c,P=p,F=d,L=g,B=_,q=R,k=m):(x=c,y=u,P=d,F=p,L=_,B=g,q=m,k=R)):(D=u,O=p,W=g,j=R,u>=0?(x=c,y=h,P=d,F=f,L=_,B=M,q=m,k=A):(x=h,y=c,P=f,F=d,L=M,B=_,q=A,k=m)),D===0)return null;const X=x/D,J=y/D,ee=1/D,se=P-X*O,ce=F-J*O,Y=L-X*W,re=B-J*W,ae=q-X*j,ge=k-J*j,le=ae*re-ge*Y,Pe=se*ge-ce*ae,Ve=Y*ce-re*se;if(r){if(le<0||Pe<0||Ve<0)return null}else if((le<0||Pe<0||Ve<0)&&(le>0||Pe>0||Ve>0))return null;const xe=le+Pe+Ve;if(xe===0)return null;const Ze=ee*(le*O+Pe*W+Ve*j);return(xe>0?Ze<0:Ze>0)?null:this.at(Ze/xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class li extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gc=new je,ki=new yo,ys=new jn,_c=new N,bs=new N,As=new N,Ts=new N,xc=new N,Mc=new N,vc=new N,ws=new tt,Es=new tt,Rs=new tt,Jo=new Mt,Ps=new Mt,Sc=new N,Ls=new N;class Be extends Vt{constructor(e=new nn,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],l=r.morphTargetsRelative;n.fromBufferAttribute(s,t);const c=this.morphTargetInfluences;if(o&&c){Ps.setScalar(0);for(let h=0,u=o.length;h<u;h++){const d=c[h];d!==0&&(Jo.fromBufferAttribute(o[h],t),l?Ps.addScaledVector(Jo,d):Ps.addScaledVector(Jo.sub(n),d))}n.add(Ps)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),ki.copy(e.ray).recast(e.near),!(ys.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ys,_c)===null||ki.origin.distanceToSquared(_c)>(e.far-e.near)**2))&&(gc.copy(s).invert(),ki.copy(e.ray).applyMatrix4(gc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],m=o[g.materialIndex],A=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=A,b=R;v<b;v+=3){const S=l.getX(v),x=l.getX(v+1),y=l.getX(v+2);r=Cs(this,m,e,n,h,u,d,S,x,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){const A=l.getX(g),R=l.getX(g+1),v=l.getX(g+2);r=Cs(this,o,e,n,h,u,d,A,R,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],m=o[g.materialIndex],A=Math.max(g.start,p.start),R=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=A,b=R;v<b;v+=3){const S=v,x=v+1,y=v+2;r=Cs(this,m,e,n,h,u,d,S,x,y),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let g=_,m=M;g<m;g+=3){const A=g,R=g+1,v=g+2;r=Cs(this,o,e,n,h,u,d,A,R,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Cf(i,e,t,n,r,s,o,l){let c;if(e.side===an?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,e.side===Pi,l),c===null)return null;Ls.copy(l),Ls.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Ls);return h<t.near||h>t.far?null:{distance:h,point:Ls.clone(),object:i}}function Cs(i,e,t,n,r,s,o,l,c,h){i.getVertexAttribute("position",l,bs),i.getVertexAttribute("position",c,As),i.getVertexAttribute("position",h,Ts);const u=Cf(i,e,t,n,bs,As,Ts,Sc);if(u){const d=new N;wi.getBarycoord(Sc,bs,As,Ts,d),r&&(i.getVertexAttribute("uv",l,ws),i.getVertexAttribute("uv",c,Es),i.getVertexAttribute("uv",h,Rs),u.uv=new tt().addScaledVector(ws,d.x).addScaledVector(Es,d.y).addScaledVector(Rs,d.z)),s&&(i.getVertexAttribute("uv1",l,ws),i.getVertexAttribute("uv1",c,Es),i.getVertexAttribute("uv1",h,Rs),u.uv1=new tt().addScaledVector(ws,d.x).addScaledVector(Es,d.y).addScaledVector(Rs,d.z)),o&&(i.getVertexAttribute("normal",l,xc),i.getVertexAttribute("normal",c,Mc),i.getVertexAttribute("normal",h,vc),u.normal=new N().addScaledVector(xc,d.x).addScaledVector(Mc,d.y).addScaledVector(vc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:h,normal:new N,materialIndex:0};wi.getNormal(bs,As,Ts,f.normal),u.face=f,u.barycoord=d}return u}const Or=new Mt,yc=new Mt,bc=new Mt,Ac=new Mt,Hr=new Mt,Is=new N,Qo=new jn,Tc=new je,jo=new yo;class If extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$l,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Is),this.boundingBox.expandByPoint(Is)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Is),this.boundingSphere.expandByPoint(Is)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(r),e.ray.intersectsSphere(Qo)!==!1&&(Tc.copy(r).invert(),jo.copy(e.ray).applyMatrix4(Tc),!(this.boundingBox!==null&&jo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jo)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Hr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Hr),n.x=Hr.x,n.y=Hr.y,n.z=Hr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;yc.fromBufferAttribute(r.attributes.skinIndex,e),bc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Or.copy(t),t.set(0,0,0,0)):(Or.set(t.x,t.y,t.z,1),t.set(0,0,0)),Or.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const o=bc.getComponent(s);if(o!==0){const l=yc.getComponent(s);Ac.copy(Or).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(Ac,o)}}return t.isVector4&&(t.w=Or.w),t.applyMatrix4(this.bindMatrixInverse)}}class Au extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ml extends Xt{constructor(e=null,t=1,n=1,r,s,o,l,c,h=Ct,u=Ct,d,f){super(null,o,l,c,h,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wc=new je,Df=new je;class vl{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const l=e[s]?e[s].matrixWorld:Df;wc.multiplyMatrices(l,t[s]),wc.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new vl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ml(t,e,e,Pn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(ke("Skeleton: No bone found with UUID:",s),o=new Au),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const l=n[r];e.boneInverses.push(l.toArray())}return e}}class fo extends Sn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const or=new je,Ec=new je,Ds=[],Rc=new gi,Nf=new je,Br=new Be,kr=new jn;class Tu extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Nf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Rc.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Rc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),kr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,or),Ec.multiplyMatrices(n,or),Br.matrixWorld=Ec,Br.raycast(e,Ds);for(let o=0,l=Ds.length;o<l;o++){const c=Ds[o];c.instanceId=s,c.object=this,t.push(c)}Ds.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(r*this.count),r,this.count,hl,mn));const s=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const l=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const zi=new jn,Ff=new tt(.5,.5),Ns=new N;class os{constructor(e=new bi,t=new bi,n=new bi,r=new bi,s=new bi,o=new bi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const r=this.planes,s=e.elements,o=s[0],l=s[1],c=s[2],h=s[3],u=s[4],d=s[5],f=s[6],p=s[7],_=s[8],M=s[9],g=s[10],m=s[11],A=s[12],R=s[13],v=s[14],b=s[15];if(r[0].setComponents(h-o,p-u,m-_,b-A).normalize(),r[1].setComponents(h+o,p+u,m+_,b+A).normalize(),r[2].setComponents(h+l,p+d,m+M,b+R).normalize(),r[3].setComponents(h-l,p-d,m-M,b-R).normalize(),n)r[4].setComponents(c,f,g,v).normalize(),r[5].setComponents(h-c,p-f,m-g,b-v).normalize();else if(r[4].setComponents(h-c,p-f,m-g,b-v).normalize(),t===Ln)r[5].setComponents(h+c,p+f,m+g,b+v).normalize();else if(t===rs)r[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);const t=Ff.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ns.x=r.normal.x>0?e.max.x:e.min.x,Ns.y=r.normal.y>0?e.max.y:e.min.y,Ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pc=new je;class Sl{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Pc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new os),n[r].setFromProjectionMatrix(Pc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new os),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Sl().copy(this)}}class yl extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const po=new N,mo=new N,Lc=new je,zr=new yo,Fs=new jn,ea=new N,Cc=new N;class bo extends Vt{constructor(e=new nn,t=new yl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)po.fromBufferAttribute(t,r-1),mo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=po.distanceTo(mo);e.setAttribute("lineDistance",new It(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),Fs.radius+=s,e.ray.intersectsSphere(Fs)===!1)return;Lc.copy(r).invert(),zr.copy(e.ray).applyMatrix4(Lc);const l=s/r.getMaxScaleOnAxis(),c=l*l,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=h){const m=u.getX(M),A=u.getX(M+1),R=Us(this,e,zr,c,m,A,M);R&&t.push(R)}if(this.isLineLoop){const M=u.getX(_-1),g=u.getX(p),m=Us(this,e,zr,c,M,g,_-1);m&&t.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let M=p,g=_-1;M<g;M+=h){const m=Us(this,e,zr,c,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Us(this,e,zr,c,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Us(i,e,t,n,r,s,o){const l=i.geometry.attributes.position;if(po.fromBufferAttribute(l,r),mo.fromBufferAttribute(l,s),t.distanceSqToSegment(po,mo,ea,Cc)>n)return;ea.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(ea);if(!(h<e.near||h>e.far))return{distance:h,point:Cc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ic=new N,Dc=new N;class Uf extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ic.fromBufferAttribute(t,r),Dc.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ic.distanceTo(Dc);e.setAttribute("lineDistance",new It(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Of extends bo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wu extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nc=new je,el=new yo,Os=new jn,Hs=new N;class Hf extends Vt{constructor(e=new nn,t=new wu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),Os.radius+=s,e.ray.intersectsSphere(Os)===!1)return;Nc.copy(r).invert(),el.copy(e.ray).applyMatrix4(Nc);const l=s/r.getMaxScaleOnAxis(),c=l*l,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,M=p;_<M;_++){const g=h.getX(_);Hs.fromBufferAttribute(d,g),Fc(Hs,g,c,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,M=p;_<M;_++)Hs.fromBufferAttribute(d,_),Fc(Hs,_,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Fc(i,e,t,n,r,s,o){const l=el.distanceSqToPoint(i);if(l<t){const c=new N;el.closestPointToPoint(i,c),c.applyMatrix4(n);const h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Eu extends Xt{constructor(e=[],t=Li,n,r,s,o,l,c,h,u){super(e,t,n,r,s,o,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ru extends Xt{constructor(e,t,n,r,s,o,l,c,h){super(e,t,n,r,s,o,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _r extends Xt{constructor(e,t,n=Zn,r,s,o,l=Ct,c=Ct,h,u=pi,d=1){if(u!==pi&&u!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,l,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Pu extends _r{constructor(e,t=Zn,n=Li,r,s,o=Ct,l=Ct,c,h=pi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lu extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends nn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],h=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function _(M,g,m,A,R,v,b,S,x,y,D){const P=v/x,F=b/y,O=v/2,L=b/2,B=S/2,W=x+1,q=y+1;let k=0,j=0;const X=new N;for(let J=0;J<q;J++){const ee=J*F-L;for(let se=0;se<W;se++){const ce=se*P-O;X[M]=ce*A,X[g]=ee*R,X[m]=B,h.push(X.x,X.y,X.z),X[M]=0,X[g]=0,X[m]=S>0?1:-1,u.push(X.x,X.y,X.z),d.push(se/x),d.push(1-J/y),k+=1}}for(let J=0;J<y;J++)for(let ee=0;ee<x;ee++){const se=f+ee+W*J,ce=f+ee+W*(J+1),Y=f+(ee+1)+W*(J+1),re=f+(ee+1)+W*J;c.push(se,ce,re),c.push(ce,Y,re),j+=6}l.addGroup(p,j,D),p+=j,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qr extends nn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],l=[],c=[],h=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,_=n*2+s,M=r+1,g=new N,m=new N;for(let A=0;A<=_;A++){let R=0,v=0,b=0,S=0;if(A<=n){const D=A/n,P=D*Math.PI/2;v=-u-e*Math.cos(P),b=e*Math.sin(P),S=-e*Math.cos(P),R=D*d}else if(A<=n+s){const D=(A-n)/s;v=-u+D*t,b=e,S=0,R=d+D*f}else{const D=(A-n-s)/n,P=D*Math.PI/2;v=u+e*Math.sin(P),b=e*Math.cos(P),S=e*Math.sin(P),R=d+f+D*d}const x=Math.max(0,Math.min(1,R/p));let y=0;A===0?y=-.5/r:A===_&&(y=.5/r);for(let D=0;D<=r;D++){const P=D/r,F=P*Math.PI*2,O=Math.sin(F),L=Math.cos(F);m.x=-b*L,m.y=v,m.z=b*O,l.push(m.x,m.y,m.z),g.set(-b*L,S,b*O),g.normalize(),c.push(g.x,g.y,g.z),h.push(P+y,x)}if(A>0){const D=(A-1)*M;for(let P=0;P<r;P++){const F=D+P,O=D+P+1,L=A*M+P,B=A*M+P+1;o.push(F,O,L),o.push(O,B,L)}}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class xr extends nn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],l=[],c=[],h=new N,u=new tt;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*r;h.x=e*Math.cos(p),h.y=e*Math.sin(p),o.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yn extends nn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const h=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],p=[];let _=0;const M=[],g=n/2;let m=0;A(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(p,2));function A(){const v=new N,b=new N;let S=0;const x=(t-e)/n;for(let y=0;y<=s;y++){const D=[],P=y/s,F=P*(t-e)+e;for(let O=0;O<=r;O++){const L=O/r,B=L*c+l,W=Math.sin(B),q=Math.cos(B);b.x=F*W,b.y=-P*n+g,b.z=F*q,d.push(b.x,b.y,b.z),v.set(W,x,q).normalize(),f.push(v.x,v.y,v.z),p.push(L,1-P),D.push(_++)}M.push(D)}for(let y=0;y<r;y++)for(let D=0;D<s;D++){const P=M[D][y],F=M[D+1][y],O=M[D+1][y+1],L=M[D][y+1];(e>0||D!==0)&&(u.push(P,F,L),S+=3),(t>0||D!==s-1)&&(u.push(F,O,L),S+=3)}h.addGroup(m,S,0),m+=S}function R(v){const b=_,S=new tt,x=new N;let y=0;const D=v===!0?e:t,P=v===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,g*P,0),f.push(0,P,0),p.push(.5,.5),_++;const F=_;for(let O=0;O<=r;O++){const B=O/r*c+l,W=Math.cos(B),q=Math.sin(B);x.x=D*q,x.y=g*P,x.z=D*W,d.push(x.x,x.y,x.z),f.push(0,P,0),S.x=W*.5+.5,S.y=q*.5*P+.5,p.push(S.x,S.y),_++}for(let O=0;O<r;O++){const L=b+O,B=F+O;v===!0?u.push(B,B+1,L):u.push(B+1,B,L),y+=3}h.addGroup(m,y,v===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qi extends nn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(n),c=Math.floor(r),h=l+1,u=c+1,d=e/l,f=t/c,p=[],_=[],M=[],g=[];for(let m=0;m<u;m++){const A=m*f-o;for(let R=0;R<h;R++){const v=R*d-s;_.push(v,-A,0),M.push(0,0,1),g.push(R/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<l;A++){const R=A+h*m,v=A+h*(m+1),b=A+1+h*(m+1),S=A+1+h*m;p.push(R,v,S),p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new It(_,3)),this.setAttribute("normal",new It(M,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ri extends nn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+l,Math.PI);let h=0;const u=[],d=new N,f=new N,p=[],_=[],M=[],g=[];for(let m=0;m<=n;m++){const A=[],R=m/n,v=o+R*l,b=e*Math.cos(v),S=Math.sqrt(e*e-b*b);let x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const D=y/t,P=r+D*s;d.x=-S*Math.cos(P),d.y=b,d.z=S*Math.sin(P),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(D+x,1-R),A.push(h++)}u.push(A)}for(let m=0;m<n;m++)for(let A=0;A<t;A++){const R=u[m][A+1],v=u[m][A],b=u[m+1][A],S=u[m+1][A+1];(m!==0||o>0)&&p.push(R,v,S),(m!==n-1||c<Math.PI)&&p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new It(_,3)),this.setAttribute("normal",new It(M,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bf extends In{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Mr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Uc(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Uc(r[0])){const s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Mr(i[t]);for(const r in n)e[r]=n[r]}return e}function Uc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const zf={clone:Mr,merge:on};var Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(r.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new N().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Wf extends Ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dt extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nn extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Xf extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yf extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qf extends yl{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Ai(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Kf(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Oc(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const l=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[l+c]}return r}function Zf(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class yr{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){const l=t[1];e<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){const l=n+o>>>1;e<t[l]?o=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class $f extends yr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case jl:s=e,l=2*t-n;break;case ec:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jl:o=e,c=2*n-t;break;case ec:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}const h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(r-t),M=_*_,g=M*_,m=-f*g+2*f*M-f*_,A=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*_+1,R=(-1-p)*g+(1.5+p)*M+.5*_,v=p*g-p*M;for(let b=0;b!==l;++b)s[b]=m*o[u+b]+A*o[h+b]+R*o[c+b]+v*o[d+b];return s}}class Jf extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=(n-t)/(r-t),d=1-u;for(let f=0;f!==l;++f)s[f]=o[h+f]*d+o[c+f]*u;return s}}class Qf extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class jf extends yr{interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,u=this.inTangents,d=this.outTangents;if(!u||!d){const _=(n-t)/(r-t),M=1-_;for(let g=0;g!==l;++g)s[g]=o[h+g]*M+o[c+g]*_;return s}const f=l*2,p=e-1;for(let _=0;_!==l;++_){const M=o[h+_],g=o[c+_],m=p*f+_*2,A=d[m],R=d[m+1],v=e*f+_*2,b=u[v],S=u[v+1],x=tp(n,t,A,b,r);s[_]=Iu(x,M,R,S,g)}return s}}function Iu(i,e,t,n,r){const s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function ep(i,e,t,n,r){const s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function tp(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){const l=Iu(s,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;const c=ep(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}class Fn{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ai(t,this.TimeBufferType),this.values=Ai(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ai(e.times,Array),values:Ai(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),qr(e.settings)&&(n.settings={inTangents:Ai(e.settings.inTangents,Array),outTangents:Ai(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new jf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qr(this.settings)&&(Hc(this.settings.inTangents,e),Hc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qr(this.settings)&&(Bc(this.settings.inTangents,e),Bc(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){const c=n[l];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(r!==void 0&&Gd(r))for(let l=0,c=r.length;l!==c;++l){const h=r[l];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ro,s=e.length-1;let o=1;for(let l=1;l<s;++l){let c=!1;const h=e[l],u=e[l+1];if(h!==u&&(l!==1||h!==e[0]))if(r)c=!0;else{const d=l*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){const M=t[d+_];if(M!==t[f+_]||M!==t[p+_]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];const d=l*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let l=s*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,qr(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function Hc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=is;class br extends Fn{constructor(e,t,n){super(e,t,n)}}br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=ns;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class Du extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}Du.prototype.ValueTypeName="color";class as extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}as.prototype.ValueTypeName="number";class np extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-t)/(r-t);let h=e*l;for(let u=h+l;h!==u;h+=4)mt.slerpFlat(s,0,o,h-l,o,h,c);return s}}class ls extends Fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}}ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Ar extends Fn{constructor(e,t,n){super(e,t,n)}}Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ns;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class go extends Fn{constructor(e,t,n,r){super(e,t,n,r)}}go.prototype.ValueTypeName="vector";class ip{constructor(e="",t=-1,n=[],r=Cd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(sp(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Fn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let l=0;l<s;l++){let c=[],h=[];c.push((l+s-1)%s,l,(l+1)%s),h.push(0,1,0);const u=Kf(c);c=Oc(c,1,u),h=Oc(h,1,u),!r&&c[0]===0&&(c.push(s),h.push(h[0])),o.push(new as(".morphTargetInfluences["+t[l].name+"]",c,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,c=e.length;l<c;l++){const h=e[l],u=h.name.match(s);if(u&&u.length>1){const d=u[1];let f=r[d];f||(r[d]=f=[]),f.push(h)}}const o=[];for(const l in r)o.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function rp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return go;case"color":return Du;case"quaternion":return ls;case"bool":case"boolean":return br;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rp(i.type);if(i.times===void 0){const n=[],r=[];Zf(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),qr(i.settings)&&(t.settings={inTangents:Ai(i.settings.inTangents,Float32Array),outTangents:Ai(i.settings.outTangents,Float32Array)}),t}const ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class op{constructor(e,t,n){const r=this;let s=!1,o=0,l=0,c;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){const d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){const p=h[d],_=h[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ap=new op;class Tr{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";const si={};class lp extends Error{constructor(e,t){super(e),this.response=t}}class Nu extends Tr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ci.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:r});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const u=si[e],d=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let M=0;const g=new ReadableStream({start(m){A();function A(){d.read().then(({done:R,value:v})=>{if(R)m.close();else{M+=v.byteLength;const b=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:p});for(let S=0,x=u.length;S<x;S++){const y=u[S];y.onProgress&&y.onProgress(b)}m.enqueue(v),A()}},R=>{m.error(R)})}}});return new Response(g)}else throw new lp(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return h.json();default:if(l==="")return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(l),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return h.arrayBuffer().then(_=>p.decode(_))}}}).then(h=>{ci.add(`file:${e}`,h);const u=si[e];delete si[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onLoad&&p.onLoad(h)}}).catch(h=>{const u=si[e];if(u===void 0)throw this.manager.itemError(e),h;delete si[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ar=new WeakMap;class cp extends Tr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=ar.get(o);d===void 0&&(d=[],ar.set(o,d)),d.push({onLoad:t,onError:r})}return o}const l=ss("img");function c(){u(),t&&t(this);const d=ar.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}ar.delete(this),s.manager.itemEnd(e)}function h(d){u(),r&&r(d),ci.remove(`image:${e}`);const f=ar.get(this)||[];for(let p=0;p<f.length;p++){const _=f[p];_.onError&&_.onError(d)}ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}}class hp extends Tr{constructor(e){super(e)}load(e,t,n,r){const s=new Xt,o=new cp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class cs extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class up extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ta=new je,zc=new N,Gc=new N;class bl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ta,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,h=r?r.y/s.y:0;e.coordinateSystem===rs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),t.multiply(ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bs=new N,ks=new mt,Bn=new N;class Fu extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bs,ks,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bs,ks,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Bs,ks,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bs,ks,Bn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const Si=new N,Vc=new tt,Wc=new tt;class ln extends Fu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Wc),t.subVectors(Wc,Vc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/h,r*=o.width/c,n*=o.height/h}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dp extends bl{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=gr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class fp extends cs{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new dp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class pp extends bl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class mp extends cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Al extends Fu{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gp extends bl{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ro extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new gp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class _p extends cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class jr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const na=new WeakMap;class xp extends Tr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(h=>{na.has(o)===!0?(r&&r(na.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(h),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}const l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(h){return ci.add(`image-bitmap:${e}`,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),na.set(c,h),ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const lr=-90,cr=1;class Tl extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ln(lr,cr,e,t);r.layers=this.layers,this.add(r);const s=new ln(lr,cr,e,t);s.layers=this.layers,this.add(s);const o=new ln(lr,cr,e,t);o.layers=this.layers,this.add(o);const l=new ln(lr,cr,e,t);l.layers=this.layers,this.add(l);const c=new ln(lr,cr,e,t);c.layers=this.layers,this.add(c);const h=new ln(lr,cr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,l,c]=t;for(const h of t)this.remove(h);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Mp extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const wl="\\[\\]\\.:\\/",vp=new RegExp("["+wl+"]","g"),El="[^"+wl+"]",Sp="[^"+wl.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",El),bp=/(WCOD+)?/.source.replace("WCOD",Sp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),wp=new RegExp("^"+yp+bp+Ap+Tp+"$"),Ep=["material","materials","bones","map"],zs=["__proto__","constructor","prototype"];class Rp{constructor(e,t,n){const r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){const t=wp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Ep.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const l=s[o];if(l.name===t||l.uuid===t)return l;const c=n(l.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(zs.includes(n)||zs.includes(t.objectIndex)||zs.includes(r)||zs.includes(s)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const o=e[r];if(o===void 0){const h=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=Rp;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Xc(i,e,t,n){const r=Pp(n);switch(t){case uu:return i*e;case hl:return i*e/r.components*r.byteLength;case ul:return i*e/r.components*r.byteLength;case Yi:return i*e*2/r.components*r.byteLength;case dl:return i*e*2/r.components*r.byteLength;case du:return i*e*3/r.components*r.byteLength;case Pn:return i*e*4/r.components*r.byteLength;case fl:return i*e*4/r.components*r.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(e,8)/4;case ya:case Aa:return Math.max(i,8)*Math.max(e,8)/2;case wa:case Ea:case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case ao:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case qa:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Za:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(i){switch(i){case pn:case au:return{byteLength:1,components:1};case ts:case lu:case $n:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case Zn:case al:case mn:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Lp(i){const e=new WeakMap;function t(c,h){const u=c.array,d=c.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,h,u){const d=h.array,f=h.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,d);else{f.sort(r);let p=0;for(let _=1;_<f.length;_++){const M=f[p],g=f[_];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++p,f[p]=g)}f.length=p+1;for(let _=0,M=f.length;_<M;_++){const g=f[_];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=e.get(c);if(u===void 0)e.set(c,t(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:s,remove:o,update:l}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,y0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,R0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,P0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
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
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,rg=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Cp,alphahash_pars_fragment:Ip,alphamap_fragment:Dp,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Up,aomap_fragment:Op,aomap_pars_fragment:Hp,batching_pars_vertex:Bp,batching_vertex:kp,begin_vertex:zp,beginnormal_vertex:Gp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Zp,color_fragment:$p,color_pars_fragment:Jp,color_pars_vertex:Qp,color_vertex:jp,common:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:r0,emissivemap_pars_fragment:s0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:y0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:x0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:v0,lights_pars_begin:S0,lights_toon_fragment:b0,lights_toon_pars_fragment:A0,lights_phong_fragment:T0,lights_phong_pars_fragment:w0,lights_physical_fragment:E0,lights_physical_pars_fragment:R0,lights_fragment_begin:P0,lights_fragment_maps:L0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:U0,map_fragment:O0,map_pars_fragment:H0,map_particle_fragment:B0,map_particle_pars_fragment:k0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:G0,morphinstance_vertex:V0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:Y0,morphtarget_vertex:q0,normal_fragment_begin:K0,normal_fragment_maps:Z0,normal_pars_fragment:$0,normal_pars_vertex:J0,normal_vertex:Q0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:rm,packing:sm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:_m,skinning_vertex:xm,skinnormal_vertex:Mm,specularmap_fragment:vm,specularmap_pars_fragment:Sm,tonemapping_fragment:ym,tonemapping_pars_fragment:bm,transmission_fragment:Am,transmission_pars_fragment:Tm,uv_pars_fragment:wm,uv_pars_vertex:Em,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:Lm,background_frag:Cm,backgroundCube_vert:Im,backgroundCube_frag:Dm,cube_vert:Nm,cube_frag:Fm,depth_vert:Um,depth_frag:Om,distance_vert:Hm,distance_frag:Bm,equirect_vert:km,equirect_frag:zm,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:Ym,meshlambert_frag:qm,meshmatcap_vert:Km,meshmatcap_frag:Zm,meshnormal_vert:$m,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:jm,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:rg,points_frag:sg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg};class Rl extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Eu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ft(5,5,5),s=new Ki({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:dr});s.uniforms.tEquirect.value=t;const o=new Be(r,s),l=t.minFilter;return t.minFilter===fi&&(t.minFilter=$t),new Tl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Ou{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tl(1,10,null),this._boxMesh=new Be(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function _o(i,e,t){return new Rl(i,{minFilter:fi,generateMipmaps:e,type:$n,colorSpace:xn,depthBuffer:t})}function wr(i,e,t){return new Ki({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:an,blending:dr,depthTest:!1,depthWrite:!1})}function Yc(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qc(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const hg=256,Kc=256,ug=512;class dg{constructor(e){this._cubeMapGenerator=new Ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(uo(6/s),16),hg),l=Math.min(2*o,Kc),c=2/l,h=2/o,u=Math.max(Math.sqrt(Math.max(s*s-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=_o(o,!1,!1),n.texture.minFilter=$t);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fg());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===Li||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(uo(r),Kc),ug);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_o(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function fg(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Ee={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xn={basic:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:on([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:on([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new pe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:on([Ee.points,Ee.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:on([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:on([Ee.common,Ee.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:on([Ee.sprite,Ee.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:on([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:on([Ee.lights,Ee.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Xn.physical={uniforms:on([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Gs={r:0,b:0,g:0},pg=new je,Hu=new $e;Hu.set(-1,0,0,0,1,0,0,0,1);function mg(i,e,t,n,r,s){const o=new pe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null,p=new WeakMap,_=null;function M(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){const x=S.mapping;(x===Li||x===Xi||x===Js||x===Qs)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(b):S=e.get(S)}return S}function g(b){const S=b.background;let x=p.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(b,x));const y=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==y){const D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new dg(i)),x.renderTarget=_.fromTexture(S,y,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(b){let S=!1;const x=M(b);x===null?R(o,l):x&&x.isColor&&(R(x,1),S=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(b,S){const x=M(S);x&&x.isCubeTexture?(h===void 0&&(h=new Be(new Ft(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Mr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Hu),h.material.toneMapped=ct.getTransfer(x.colorSpace)!==vt,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Be(new qi(2,2),new Ki({name:"BackgroundMaterial",uniforms:Mr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ct.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function R(b,S){b.getRGB(Gs,Cu(i)),t.buffers.color.setClear(Gs.r,Gs.g,Gs.b,S,s)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),l=S,R(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,R(o,l)},render:m,addToRenderList:A,dispose:v}}function gg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function l(F,O,L,B,W){let q=!1;const k=d(F,B,L,O);s!==k&&(s=k,h(s.object)),q=p(F,B,L,W),q&&_(F,B,L,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(F,O,L,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function h(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,O,L,B){const W=B.wireframe===!0;let q=n[O.id];q===void 0&&(q={},n[O.id]=q);const k=F.isInstancedMesh===!0?F.id:0;let j=q[k];j===void 0&&(j={},q[k]=j);let X=j[L.id];X===void 0&&(X={},j[L.id]=X);let J=X[W];return J===void 0&&(J=f(c()),X[W]=J),J}function f(F){const O=[],L=[],B=[];for(let W=0;W<t;W++)O[W]=0,L[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:F,attributes:{},index:null}}function p(F,O,L,B){const W=s.attributes,q=O.attributes;let k=0;const j=L.getAttributes();for(const X in j)if(j[X].location>=0){const ee=W[X];let se=q[X];if(se===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(se=F.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;k++}return s.attributesNum!==k||s.index!==B}function _(F,O,L,B){const W={},q=O.attributes;let k=0;const j=L.getAttributes();for(const X in j)if(j[X].location>=0){let ee=q[X];ee===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor));const se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),W[X]=se,k++}s.attributes=W,s.attributesNum=k,s.index=B}function M(){const F=s.newAttributes;for(let O=0,L=F.length;O<L;O++)F[O]=0}function g(F){m(F,0)}function m(F,O){const L=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;L[F]=1,B[F]===0&&(i.enableVertexAttribArray(F),B[F]=1),W[F]!==O&&(i.vertexAttribDivisor(F,O),W[F]=O)}function A(){const F=s.newAttributes,O=s.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==F[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function R(F,O,L,B,W,q,k){k===!0?i.vertexAttribIPointer(F,O,L,W,q):i.vertexAttribPointer(F,O,L,B,W,q)}function v(F,O,L,B){M();const W=B.attributes,q=L.getAttributes(),k=O.defaultAttributeValues;for(const j in q){const X=q[j];if(X.location>=0){let J=W[j];if(J===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){const ee=J.normalized,se=J.itemSize,ce=e.get(J);if(ce===void 0)continue;const Y=ce.buffer,re=ce.type,ae=ce.bytesPerElement,ge=re===i.INT||re===i.UNSIGNED_INT||J.gpuType===al;if(J.isInterleavedBufferAttribute){const le=J.data,Pe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ve=J.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)m(X.location+xe,le.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let xe=0;xe<X.locationSize;xe++)g(X.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let xe=0;xe<X.locationSize;xe++)R(X.location+xe,se/X.locationSize,re,ee,Pe*ae,(Ve+se/X.locationSize*xe)*ae,ge)}else{if(J.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)m(X.location+le,J.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let le=0;le<X.locationSize;le++)g(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let le=0;le<X.locationSize;le++)R(X.location+le,se/X.locationSize,re,ee,se*ae,se/X.locationSize*le*ae,ge)}}else if(k!==void 0){const ee=k[j];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(X.location,ee);break;case 3:i.vertexAttrib3fv(X.location,ee);break;case 4:i.vertexAttrib4fv(X.location,ee);break;default:i.vertexAttrib1fv(X.location,ee)}}}}A()}function b(){D();for(const F in n){const O=n[F];for(const L in O){const B=O[L];for(const W in B){const q=B[W];for(const k in q)u(q[k].object),delete q[k];delete B[W]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;const O=n[F.id];for(const L in O){const B=O[L];for(const W in B){const q=B[W];for(const k in q)u(q[k].object),delete q[k];delete B[W]}}delete n[F.id]}function x(F){for(const O in n){const L=n[O];for(const B in L){const W=L[B];if(W[F.id]===void 0)continue;const q=W[F.id];for(const k in q)u(q[k].object),delete q[k];delete W[F.id]}}}function y(F){for(const O in n){const L=n[O],B=F.isInstancedMesh===!0?F.id:0,W=L[B];if(W!==void 0){for(const q in W){const k=W[q];for(const j in k)u(k[j].object),delete k[j];delete W[q]}delete L[B],Object.keys(L).length===0&&delete n[O]}}}function D(){P(),o=!0,s!==r&&(s=r,h(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:D,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:A}}function _g(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function xg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Pn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){const y=x===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==mn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=c(h);u!==h&&(ke("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:v,maxSamples:b,samples:S}}function Mg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new bi,l=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||r;return r=f,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||_===null||_.length===0||s&&!g)s?u(null):h();else{const A=s?0:n,R=A*4;let v=m.clippingState||null;c.value=v,v=u(_,f,R,p);for(let b=0;b!==R;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,_){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=c.value,_!==!0||g===null){const m=p+M*4,A=f.matrixWorldInverse;l.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,v=p;R!==M;++R,v+=4)o.copy(d[R]).applyMatrix4(A,l),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}const Zc=256,vg=3,Sg=20,Bu=256,ku=16,yg=3,bg=new N,Ag=new pe;class xo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:l=bg}=s,c=this._renderer;this._setSize(o);const h=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Ag));const g=new Tl(n,r,u);return g.position.copy(l),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,uo(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===Xi?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=_o(e,!1,!1),n=Math.log2(e)-vg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_o(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=wg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ku);for(let o=0;o<=n;o++){const l=xo.lodToRoughness(o,n);if(o>n-yg)s.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(Bu*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Tg(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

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
	`)}function wg(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function Eg(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function Rg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Js||p===Qs)if(e.has(f)){const _=e.get(f).texture;return l(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new Rl(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",h),l(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,_=p===Js||p===Qs,M=p===Li||p===Xi;if(_||M){let g=t.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new xo(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const A=f.image;return _&&A&&A.height>0||M&&A&&c(A)?(n===null&&(n=new xo(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function l(f,p){return p===Js?f.mapping=Li:p===Qs&&(f.mapping=Xi),f}function c(f){let p=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&p++;return p===_}function h(f){const p=f.target;p.removeEventListener("dispose",h);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Pg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Cn("WebGLRenderer: "+n+" extension not supported."),r}}}function Lg(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",l),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const g in M)e.update(M[g],i.ARRAY_BUFFER)}function d(_){const M=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const A=M!==null?M.count:g.count-1,R=g.count>=65535?bu:yu,v=new R(Math.ceil(A/3)*6,1),b=v.array;if(M!==null){const x=M.array;m=M.version;for(let y=0,D=0;y<A;y+=3){const P=x[y+0],F=x[y+1],O=x[y+2];b[D++]=P,b[D++]=F,b[D++]=F,b[D++]=O,b[D++]=O,b[D++]=P}}else{m=g.version;for(let x=0,y=0;x<A;x+=3){const D=x+0,P=x+1,F=x+2;b[y++]=D,b[y++]=P,b[y++]=P,b[y++]=F,b[y++]=F,b[y++]=D}}v.version=m;const S=s.get(_);S&&e.remove(S),s.set(_,v)}function f(_){const M=s.get(_);if(M){const g=_.index;g!==null&&M.version<g.version&&d(_)}else d(_);return s.get(_)}function p(){for(const _ in r){const M=r[_].deref();M!==void 0&&c(M)}}return{get:h,update:u,getWireframeAttribute:f,dispose:p}}function Cg(i,e,t){let n;function r(d){n=d}let s,o;function l(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function h(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*o,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=f[g];t.update(M,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function Ig(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Dg(i,e,t){const n=new WeakMap,r=new Mt;function s(o,l,c){const h=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==d){let D=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();const p=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],A=l.morphAttributes.color||[];let R=0;p===!0&&(R=1),_===!0&&(R=2),M===!0&&(R=3);let v=l.attributes.position.count*R,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const S=new Float32Array(v*b*4*d),x=new Mu(S,v,b,d);x.type=mn,x.needsUpdate=!0;const y=R*4;for(let P=0;P<d;P++){const F=g[P],O=m[P],L=A[P],B=v*b*4*P;for(let W=0;W<F.count;W++){const q=W*y;p===!0&&(r.fromBufferAttribute(F,W),S[B+q+0]=r.x,S[B+q+1]=r.y,S[B+q+2]=r.z,S[B+q+3]=0),_===!0&&(r.fromBufferAttribute(O,W),S[B+q+4]=r.x,S[B+q+5]=r.y,S[B+q+6]=r.z,S[B+q+7]=0),M===!0&&(r.fromBufferAttribute(L,W),S[B+q+8]=r.x,S[B+q+9]=r.y,S[B+q+10]=r.z,S[B+q+11]=L.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new tt(v,b)},n.set(l,f),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<h.length;M++)p+=h[M];const _=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ng(i,e,t,n,r){let s=new WeakMap;function o(h){const u=r.render.frame,d=h.geometry,f=e.get(h,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const p=h.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function l(){s=new WeakMap}function c(h){const u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}const Fg={[Qh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function Ug(i,e,t,n,r,s){const o=new Kn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,h=null;const u=new nn;u.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new It([0,2,0,0,2,0],2));const d=new Wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(u,d),p=new Al(-1,1,1,-1,0,1);let _=null,M=null,g=!1,m,A=null,R=[],v=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),l!==null&&l.setSize(S,x),c!==null&&c.setSize(S,x);for(let y=0;y<R.length;y++){const D=R[y];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){R=S,v=R.length>0&&R[0].isRenderPass===!0;const x=o.width,y=o.height;R.length>0&&l===null&&(l=new Kn(x,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new Kn(x,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}));const D=r===!0&&R.some(P=>P.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&h===null&&(h=new _r(x,y),s===!0&&(h.format=ai,h.type=mr)),o.dispose(),o.depthTexture=D?h:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let P=0;P<R.length;P++){const F=R[P];F.setSize&&F.setSize(x,y),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(S,x){if(g||S.toneMapping===hi&&R.length===0)return!1;if(A=x,x!==null){const y=x.width,D=x.height;(o.width!==y||o.height!==D)&&this.setSize(y,D)}return v===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=m,g=!0;const x=performance.now(),y=(x-b)/1e3;b=x;let D=o,P=l;for(let F=0;F<R.length;F++){const O=R[F];O.enabled!==!1&&(O.render(S,P,D,y),O.needsSwap!==!1&&(D=P,P=P===l?c:l))}if(_!==S.outputColorSpace||M!==S.toneMapping){_=S.outputColorSpace,M=S.toneMapping,d.defines={},ct.getTransfer(_)===vt&&(d.defines.SRGB_TRANSFER="");const F=Fg[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(A),S.render(f,p),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}const zu=new Xt,Gu=new _r(1,1),Vu=new Pu(1),Wu=new Mu,Xu=new pf,Yu=new Eu,$c=[],Jc=[],Qc=new Float32Array(16),jc=new Float32Array(9),eh=new Float32Array(4);function Er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=$c[r];if(s===void 0&&(s=new Float32Array(r),$c[r]=s),e!==0){n.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(s,l)}return s}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ao(i,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function zg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),qt(t,n)}}function Gg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;jc.set(n),i.uniformMatrix3fv(this.addr,!1,jc),qt(t,n)}}function Vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),qt(t,n)}}function Wg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Kg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function $g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function To(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function Qg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=To(Gu):s=zu,t.setTexture2D(e||s,r)}function jg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xu,r)}function e_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=To(Vu):s=Yu,t.setTextureCube(e||s,r)}function t_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wu,r)}function n_(i){switch(i){case 5126:return Og;case 35664:return Hg;case 35665:return Bg;case 35666:return kg;case 35674:return zg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return qg;case 5125:return Kg;case 36294:return Zg;case 36295:return $g;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function r_(i,e){const t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function s_(i,e){const t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){const t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){const t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l_(i,e){const t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c_(i,e){const t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h_(i,e){i.uniform1iv(this.addr,e)}function u_(i,e){i.uniform2iv(this.addr,e)}function d_(i,e){i.uniform3iv(this.addr,e)}function f_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function g_(i,e){i.uniform3uiv(this.addr,e)}function __(i,e){i.uniform4uiv(this.addr,e)}function x_(i,e,t){const n=this.cache,r=e.length,s=Ao(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=To(Gu):o=zu;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||o,s[l])}function M_(i,e,t){const n=this.cache,r=e.length,s=Ao(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xu,s[o])}function v_(i,e,t){const n=this.cache,r=e.length,s=Ao(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=To(Vu):o=Yu;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||o,s[l])}function S_(i,e,t){const n=this.cache,r=e.length,s=Ao(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wu,s[o])}function y_(i){switch(i){case 5126:return i_;case 35664:return r_;case 35665:return s_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return S_}}class b_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}}class A_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}}class T_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function w_(i,e,t){const n=i.name,r=n.length;for(ia.lastIndex=0;;){const s=ia.exec(n),o=ia.lastIndex;let l=s[1];const c=s[2]==="]",h=s[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===r){th(t,h===void 0?new b_(l,i,e):new A_(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new T_(l),th(t,d)),t=d}}}class so{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);w_(l,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const E_=37297;let R_=0;function P_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}const ih=new $e;function L_(i){ct._getMatrix(ih,ct.workingColorSpace,i);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+P_(i.getShaderSource(e),l)}else return s}function C_(i,e){const t=L_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const I_={[Qh]:"Linear",[jh]:"Reinhard",[eu]:"Cineon",[tu]:"ACESFilmic",[iu]:"AgX",[ru]:"Neutral",[nu]:"Custom"};function D_(i,e){const t=I_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vs=new N;function N_(){ct.getLuminanceCoefficients(Vs);const i=Vs.x.toFixed(4),e=Vs.y.toFixed(4),t=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function U_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Kr(i){return i!==""}function sh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace(H_,B_)}function B_(i,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tl(t)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(i){return i.replace(k_,z_)}function z_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const G_={[$s]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function V_(i){return G_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const W_={[Xi]:"ENVMAP_MODE_REFRACTION"};function X_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y_={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y_[i.combine]||"ENVMAP_BLENDING_NONE"}function K_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=V_(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=X_(t),d=q_(t),f=F_(t),p=U_(s),_=r.createProgram();let M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Kr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Kr).join(`
`),g.length>0&&(g+=`
`)):(M=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),g=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?rt.tonemapping_pars_fragment:"",t.toneMapping!==hi?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,C_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),o=tl(o),o=sh(o,t),o=oh(o,t),l=tl(l),l=sh(l,t),l=oh(l,t),o=ah(o),l=ah(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=m+M+o,R=m+g+l,v=nh(r,r.VERTEX_SHADER,A),b=nh(r,r.FRAGMENT_SHADER,R);r.attachShader(_,v),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(P){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(v)||"",L=r.getShaderInfoLog(b)||"",B=F.trim(),W=O.trim(),q=L.trim();let k=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,v,b);else{const X=rh(r,v,"vertex"),J=rh(r,b,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+X+`
`+J)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(W===""||q==="")&&(j=!1);j&&(P.diagnostics={runnable:k,programLog:B,vertexShader:{log:W,prefix:M},fragmentShader:{log:q,prefix:g}})}r.deleteShader(v),r.deleteShader(b),x=new so(r,_),y=O_(r,_)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(_,E_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=b,this}let Z_=0;class $_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new J_(e),t.set(e,n)),n}}class J_{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}}function Q_(i){return i===Yi||i===ao||i===lo}function j_(i,e,t,n,r,s){const o=new vu,l=new $_,c=new Set,h=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,y,D,P,F,O){const L=P.fog,B=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||W,q),j=f[x.type];let X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));const J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ee=J!==void 0?J.length:0;let se=0;B.morphAttributes.position!==void 0&&(se=1),B.morphAttributes.normal!==void 0&&(se=2),B.morphAttributes.color!==void 0&&(se=3);let ce,Y,re,ae;if(j){const we=Xn[j];ce=we.vertexShader,Y=we.fragmentShader}else{ce=x.vertexShader,Y=x.fragmentShader;const we=l.getVertexShaderStage(x),it=l.getFragmentShaderStage(x);l.update(x,we,it),re=we.id,ae=it.id}const ge=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,Ve=F.isBatchedMesh===!0,xe=!!x.map,Ze=!!x.matcap,Je=!!k,Xe=Je&&k.isPMREMTexture===!0,gt=!!x.aoMap,ht=!!x.lightMap,Ut=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,st=!!x.displacementMap,ft=!!x.emissiveMap,Lt=!!x.metalnessMap,Et=!!x.roughnessMap,Bt=x.anisotropy>0,z=x.clearcoat>0,Kt=x.diffuseRoughness>0,bt=x.dispersion>0,Oe=x.retroreflectivity>0,fe=x.iridescence>0,_t=x.sheen>0,He=x.transmission>0,Ge=Bt&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,K=z&&!!x.clearcoatRoughnessMap,he=Kt&&!!x.diffuseRoughnessMap,oe=fe&&!!x.iridescenceMap,_e=fe&&!!x.iridescenceThicknessMap,ve=_t&&!!x.sheenColorMap,ne=_t&&!!x.sheenRoughnessMap,ie=!!x.specularMap,Me=!!x.specularColorMap,Ce=!!x.specularIntensityMap,U=He&&!!x.transmissionMap,te=He&&!!x.thicknessMap,ue=!!x.gradientMap,me=!!x.alphaMap,Ae=x.alphaTest>0,Te=!!x.alphaHash,Ye=!!x.extensions;let de=hi;x.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(de=i.toneMapping);const nt=Xe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ue={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:Y,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ve,batchingColor:Ve&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xe,matcap:Ze,envMap:Je,envMapMode:Je&&k.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?nt.length-1:null,envMapSize:Xe?nt[0].width:null,aoMap:gt,lightMap:ht,bumpMap:Ut,normalMap:be,displacementMap:st,emissiveMap:ft,normalMapObjectSpace:be&&x.normalMapType===Nd,normalMapTangentSpace:be&&x.normalMapType===ja,packedNormalMap:be&&x.normalMapType===ja&&Q_(x.normalMap.format),metalnessMap:Lt,roughnessMap:Et,anisotropy:Bt,anisotropyMap:Ge,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Kt,diffuseRoughnessMap:he,dispersion:bt,retroreflection:Oe,iridescence:fe,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:_t,sheenColorMap:ve,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Me,specularIntensityMap:Ce,transmission:He,transmissionMap:U,thicknessMap:te,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Ae,alphaHash:Te,combine:x.combine,mapUv:xe&&p(x.map.channel),aoMapUv:gt&&p(x.aoMap.channel),lightMapUv:ht&&p(x.lightMap.channel),bumpMapUv:Ut&&p(x.bumpMap.channel),normalMapUv:be&&p(x.normalMap.channel),displacementMapUv:st&&p(x.displacementMap.channel),emissiveMapUv:ft&&p(x.emissiveMap.channel),metalnessMapUv:Lt&&p(x.metalnessMap.channel),roughnessMapUv:Et&&p(x.roughnessMap.channel),anisotropyMapUv:Ge&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(x.sheenRoughnessMap.channel),specularMapUv:ie&&p(x.specularMap.channel),specularColorMapUv:Me&&p(x.specularColorMap.channel),specularIntensityMapUv:Ce&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:te&&p(x.thicknessMap.channel),alphaMapUv:me&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(be||Bt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(xe||me),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:se,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:xe&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function M(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function A(x){const y=f[x.type];let D;if(y){const P=Xn[y];D=zf.clone(P.uniforms)}else D=x.uniforms;return D}function R(x,y){let D=u.get(y);return D!==void 0?++D.usedTimes:(D=new K_(i,y,x,r),h.push(D),u.set(y,D)),D}function v(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){l.remove(x)}function S(){l.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:A,acquireProgram:R,releaseProgram:v,releaseShaderCache:b,programs:h,dispose:S}}function ex(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,_,M,g,m){let A=i[e];return A===void 0?(A={id:f.id,object:f,geometry:p,material:_,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:m},i[e]=A):(A.id=f.id,A.object=f,A.geometry=p,A.material=_,A.materialVariant=o(f),A.groupOrder=M,A.renderOrder=f.renderOrder,A.z=g,A.group=m),e++,A}function c(f,p,_,M,g,m,A){A.reversedDepth===!0&&(g=-g);const R=l(f,p,_,M,g,m);_.transmission>0?n.push(R):_.transparent===!0?r.push(R):t.push(R)}function h(f,p,_,M,g,m){const A=l(f,p,_,M,g,m);_.transmission>0?n.unshift(A):_.transparent===!0?r.unshift(A):t.unshift(A)}function u(f,p){t.length>1&&t.sort(f||tx),n.length>1&&n.sort(p||ch),r.length>1&&r.sort(p||ch)}function d(){for(let f=e,p=i.length;f<p;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:h,finish:d,sort:u}}function nx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new hh,i.set(n,[o])):r>=s.length?(o=new hh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ix(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new pe};break;case"SpotLight":t={position:new N,direction:new N,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function rx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let sx=0;function ox(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ax(i){const e=new ix,t=rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new N,s=new je,o=new je;function l(h){let u=0,d=0,f=0,p=0,_=0,M=0,g=0,m=0,A=0,R=0,v=0,b=0,S=0,x=0,y=0,D=0;h.sort(ox);for(let F=0,O=h.length;F<O;F++){const L=h[F],B=L.color,W=L.intensity,q=L.distance;let k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yi?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*W,d+=B.g*W,f+=B.b*W;else if(L.isSunLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,J=t.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=J,n.sunShadowMap[_]=k;const ee=X.getViewportCount();for(let se=0;se<ee;se++)n.sunShadowMatrix[M+se]=X.getMatrix(se),n.sunShadowCascade[M+se]=X._cascadeData[se];M+=ee,_++}n.sun[p]=j,p++}else if(L.isDirectionalLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,J=t.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=L.shadow.matrix,b++}n.directional[g]=j,g++}else if(L.isSpotLight){const j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(B).multiplyScalar(W),j.distance=q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[A]=j;const X=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,X.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[A]=X.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[A]=J,n.spotShadowMap[A]=k,x++}A++}else if(L.isRectAreaLight){const j=e.get(L);j.color.copy(B).multiplyScalar(W),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=j,R++}else if(L.isPointLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){const X=L.shadow,J=t.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=j,m++}else if(L.isHemisphereLight){const j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(W),j.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[v]=j,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==A||P.rectAreaLength!==R||P.hemiLength!==v||P.numSunShadows!==_||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=A,n.rectArea.length=R,n.point.length=m,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=A,P.rectAreaLength=R,P.hemiLength=v,P.numSunShadows=_,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=y,n.version=sx++)}function c(h,u){let d=0,f=0,p=0,_=0,M=0,g=0;const m=u.matrixWorldInverse;for(let A=0,R=h.length;A<R;A++){const v=h[A];if(v.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),d++}else if(v.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(v.isSpotLight){const b=n.spot[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),_++}else if(v.isRectAreaLight){const b=n.rectArea[M];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){const b=n.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:n}}function uh(i){const e=new ax(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function l(d){n.push(d)}function c(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function lx(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new uh(i),e.set(r,[l])):s>=o.length?(l=new uh(i),o.push(l)):l=o[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ux=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],dx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],dh=new je,Gr=new N,ra=new N;function fx(i,e,t){let n=new os;const r=new tt,s=new tt,o=new Mt,l=new Xf,c=new Yf,h={},u=t.maxTextureSize,d={[Pi]:an,[an]:Pi,[Yn]:Yn},f=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Be(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let m=this.type;this.render=function(S,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Kh&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);const D=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(dr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const L=m!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=S.length;B<W;B++){const q=S[B],k=q.shadow;if(k===void 0){ke("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const j=k.getFrameExtents();r.multiply(j),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,k.mapSize.y=s.y));const X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Yr){if(q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Kn(r.x,r.y,{format:Yi,type:$n,minFilter:$t,magFilter:$t,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new _r(r.x,r.y,mn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ct,k.map.depthTexture.magFilter=Ct}else q.isPointLight?(k.map=new Rl(r.x),k.map.depthTexture=new Pu(r.x,Zn)):(k.map=new Kn(r.x,r.y),k.map.depthTexture=new _r(r.x,r.y,Zn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=pi,this.type===$s?(k.map.depthTexture.compareFunction=X?mu:pu,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ct,k.map.depthTexture.magFilter=Ct);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,y);const ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let se=0;se<J;se++){const ce=k.getCamera(se);if(q.isPointLight){const Y=k.camera,re=k.matrix,ae=q.distance||Y.far;ae!==Y.far&&(Y.far=ae,Y.updateProjectionMatrix()),Gr.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Gr),ra.copy(Y.position),ra.add(ux[se]),Y.up.copy(dx[se]),Y.lookAt(ra),Y.updateMatrixWorld(),re.makeTranslation(-Gr.x,-Gr.y,-Gr.z),dh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(dh,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,se),i.clear();else{se===0&&(i.setRenderTarget(k.map),i.clear());const Y=k.getViewport(se);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),O.viewport(o)}n=k.getFrustum(se),v(x,y,ce,q,ee,this.type)}k.isPointLightShadow!==!0&&this.type===Yr&&A(k,y),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,P,F)};function A(S,x){const y=e.update(M);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kn(r.x,r.y,{format:Yi,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,M,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,y,p,M,null)}function R(S,x,y,D){let P=null;const F=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)P=F;else if(P=y.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=P.uuid,L=x.uuid;let B=h[O];B===void 0&&(B={},h[O]=B);let W=B[L];W===void 0&&(W=P.clone(),B[L]=W,x.addEventListener("dispose",b)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Yr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const O=i.properties.get(P);O.light=y}return P}function v(S,x,y,D,P,F){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const B=e.update(S),W=S.material;if(Array.isArray(W)){const q=B.groups;for(let k=0,j=q.length;k<j;k++){const X=q[k],J=W[X.materialIndex];if(J&&J.visible){const ee=R(S,J,D,F);S.onBeforeShadow(i,S,x,y,B,ee,X),i.renderBufferDirect(y,null,B,ee,S,X),S.onAfterShadow(i,S,x,y,B,ee,X)}}}else if(W.visible){const q=R(S,W,D,F);S.onBeforeShadow(i,S,x,y,B,q,null),i.renderBufferDirect(y,null,B,q,S,null),S.onAfterShadow(i,S,x,y,B,q,null)}}const L=S.children;for(let B=0,W=L.length;B<W;B++)v(L[B],x,y,D,P,F)}function b(S){S.target.removeEventListener("dispose",b);for(const y in h){const D=h[y],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function px(i,e){function t(){let U=!1;const te=new Mt;let ue=null;const me=new Mt(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!U&&(i.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,Te,Ye,de,nt){nt===!0&&(Ae*=de,Te*=de,Ye*=de),te.set(Ae,Te,Ye,de),me.equals(te)===!1&&(i.clearColor(Ae,Te,Ye,de),me.copy(te))},reset:function(){U=!1,ue=null,me.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,ue=null,me=null,Ae=null;return{setReversed:function(Te){if(te!==Te){const Ye=e.get("EXT_clip_control");Te?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),te=Te;const de=Ae;Ae=null,this.setClear(de)}},getReversed:function(){return te},setTest:function(Te){Te?le(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Te){ue!==Te&&!U&&(i.depthMask(Te),ue=Te)},setFunc:function(Te){if(te&&(Te=Xd[Te]),me!==Te){switch(Te){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Te}},setLocked:function(Te){U=Te},setClear:function(Te){Ae!==Te&&(Ae=Te,te&&(Te=1-Te),i.clearDepth(Te))},reset:function(){U=!1,ue=null,me=null,Ae=null,te=!1}}}function r(){let U=!1,te=null,ue=null,me=null,Ae=null,Te=null,Ye=null,de=null,nt=null;return{setTest:function(Ue){U||(Ue?le(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!U&&(i.stencilMask(Ue),te=Ue)},setFunc:function(Ue,we,it){(ue!==Ue||me!==we||Ae!==it)&&(i.stencilFunc(Ue,we,it),ue=Ue,me=we,Ae=it)},setOp:function(Ue,we,it){(Te!==Ue||Ye!==we||de!==it)&&(i.stencilOp(Ue,we,it),Te=Ue,Ye=we,de=it)},setLocked:function(Ue){U=Ue},setClear:function(Ue){nt!==Ue&&(i.clearStencil(Ue),nt=Ue)},reset:function(){U=!1,te=null,ue=null,me=null,Ae=null,Te=null,Ye=null,de=null,nt=null}}}const s=new t,o=new n,l=new r;let c={};const h=new WeakMap;let u={},d={},f={},p=new WeakMap,_=[],M=null,g=!1,m=null,A=null,R=null,v=null,b=null,S=null,x=null,y=new pe(0,0,0),D=0,P=!1,F=null,O=null,L=null,B=null,W=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,j=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=j>=2);let J=null,ee={};const se=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Y=new Mt().fromArray(se),re=new Mt().fromArray(ce);function ae(U,te,ue,me){const Ae=new Uint8Array(4),Te=i.createTexture();i.bindTexture(U,Te),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ue;Ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(te+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Te}const ge={};ge[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),le(i.DEPTH_TEST),o.setFunc(es),be(!1),st(Yl),le(i.CULL_FACE),ht(dr);function le(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Pe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ve(U,te){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===te&&f[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),f[i.DRAW_FRAMEBUFFER]=te,f[i.READ_FRAMEBUFFER]=te,!0):f[U]===te?!1:(i.bindFramebuffer(U,te),f[U]=te,!0)}function xe(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Ze(U,te){let ue=_,me=!1;if(U){ue=p.get(te),ue===void 0&&(ue=[],p.set(te,ue));const Ae=U.textures;if(ue.length!==Ae.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ye=Ae.length;Te<Ye;Te++)ue[Te]=i.COLOR_ATTACHMENT0+Te;ue.length=Ae.length,me=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,me=!0);me&&i.drawBuffers(ue)}function Je(U){return M!==U?(i.useProgram(U),M=U,!0):!1}const Xe={[hr]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Xe[fd]=i.MIN,Xe[pd]=i.MAX;const gt={[md]:i.ZERO,[gd]:i.ONE,[_d]:i.SRC_COLOR,[Zh]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[$h]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(U,te,ue,me,Ae,Te,Ye,de,nt,Ue){if(U===dr){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(le(i.BLEND),g=!0),U!==hd){if(U!==m||Ue!==P){if((A!==hr||b!==hr)&&(i.blendEquation(i.FUNC_ADD),A=hr,b=hr),Ue)switch(U){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",U);break}else switch(U){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",U);break}R=null,v=null,S=null,x=null,y.set(0,0,0),D=0,m=U,P=Ue}return}Ae=Ae||te,Te=Te||ue,Ye=Ye||me,(te!==A||Ae!==b)&&(i.blendEquationSeparate(Xe[te],Xe[Ae]),A=te,b=Ae),(ue!==R||me!==v||Te!==S||Ye!==x)&&(i.blendFuncSeparate(gt[ue],gt[me],gt[Te],gt[Ye]),R=ue,v=me,S=Te,x=Ye),(de.equals(y)===!1||nt!==D)&&(i.blendColor(de.r,de.g,de.b,nt),y.copy(de),D=nt),m=U,P=!1}function Ut(U,te){U.side===Yn?Pe(i.CULL_FACE):le(i.CULL_FACE);let ue=U.side===an;te&&(ue=!ue),be(ue),U.blending===Zr&&U.transparent===!1?ht(dr):ht(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const me=U.stencilWrite;l.setTest(me),me&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(U){F!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),F=U)}function st(U){U!==ld?(le(i.CULL_FACE),U!==O&&(U===Yl?i.cullFace(i.BACK):U===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),O=U}function ft(U){U!==L&&(k&&i.lineWidth(U),L=U)}function Lt(U,te,ue){U?(le(i.POLYGON_OFFSET_FILL),(B!==te||W!==ue)&&(B=te,W=ue,o.getReversed()&&(te=-te,ue=-ue),i.polygonOffset(te,ue))):Pe(i.POLYGON_OFFSET_FILL)}function Et(U){U?le(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Bt(U){U===void 0&&(U=i.TEXTURE0+q-1),J!==U&&(i.activeTexture(U),J=U)}function z(U,te,ue){ue===void 0&&(J===null?ue=i.TEXTURE0+q-1:ue=J);let me=ee[ue];me===void 0&&(me={type:void 0,texture:void 0},ee[ue]=me),(me.type!==U||me.texture!==te)&&(J!==ue&&(i.activeTexture(ue),J=ue),i.bindTexture(U,te||ge[U]),me.type=U,me.texture=te)}function Kt(){const U=ee[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function fe(){try{i.texSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function _t(){try{i.texSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function K(){try{i.texImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function he(){try{i.texImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function oe(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function _e(U,te){d[U]!==te&&(i.pixelStorei(U,te),d[U]=te)}function ve(U){Y.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function ne(U){re.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),re.copy(U))}function ie(U,te){let ue=h.get(te);ue===void 0&&(ue=new WeakMap,h.set(te,ue));let me=ue.get(U);me===void 0&&(me=i.getUniformBlockIndex(te,U.name),i.uniformBlockBinding(te,me,me),ue.set(U,me))}function Me(U,te,ue){const Ae=h.get(te).get(U);c[Ae]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ue),c[Ae]=ue)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,ee={},f={},c={},p=new WeakMap,_=[],M=null,g=!1,m=null,A=null,R=null,v=null,b=null,S=null,x=null,y=new pe(0,0,0),D=0,P=!1,F=null,O=null,L=null,B=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:le,disable:Pe,bindFramebuffer:Ve,getBoundFramebuffer:xe,drawBuffers:Ze,useProgram:Je,setBlending:ht,setMaterial:Ut,setFlipSided:be,setCullFace:st,setLineWidth:ft,setPolygonOffset:Lt,setScissorTest:Et,activeTexture:Bt,bindTexture:z,unbindTexture:Kt,compressedTexImage2D:bt,compressedTexImage3D:Oe,texImage2D:K,texImage3D:he,pixelStorei:_e,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:Me,texStorage2D:I,texStorage3D:T,texSubImage2D:fe,texSubImage3D:_t,compressedTexSubImage2D:He,compressedTexSubImage3D:Ge,scissor:ve,viewport:ne,reset:Ce}}function mx(i,e,t,n,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new tt,u=new WeakMap,d=new Set;let f;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(I=>_.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return g?new OffscreenCanvas(I,T):ss("canvas")}function A(I,T,K){let he=1;const oe=Ge(I);if((oe.width>K||oe.height>K)&&(he=K/Math.max(oe.width,oe.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const _e=Math.floor(he*oe.width),ve=Math.floor(he*oe.height);f===void 0&&(f=m(_e,ve));const ne=T?m(_e,ve):f;return ne.width=_e,ne.height=ve,ne.getContext("2d").drawImage(I,0,0,_e,ve),ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+ve+")."),ne}else return"data"in I&&ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function R(I){return I.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,K,he,oe,_e=!1){if(I!==null){if(i[I]!==void 0)return i[I];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;he&&(ve=e.get("EXT_texture_norm16"),ve||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===i.RED&&(K===i.FLOAT&&(ne=i.R32F),K===i.HALF_FLOAT&&(ne=i.R16F),K===i.UNSIGNED_BYTE&&(ne=i.R8),K===i.UNSIGNED_SHORT&&ve&&(ne=ve.R16_EXT),K===i.SHORT&&ve&&(ne=ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ne=i.R8UI),K===i.UNSIGNED_SHORT&&(ne=i.R16UI),K===i.UNSIGNED_INT&&(ne=i.R32UI),K===i.BYTE&&(ne=i.R8I),K===i.SHORT&&(ne=i.R16I),K===i.INT&&(ne=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ne=i.RG32F),K===i.HALF_FLOAT&&(ne=i.RG16F),K===i.UNSIGNED_BYTE&&(ne=i.RG8),K===i.UNSIGNED_SHORT&&ve&&(ne=ve.RG16_EXT),K===i.SHORT&&ve&&(ne=ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ne=i.RG8UI),K===i.UNSIGNED_SHORT&&(ne=i.RG16UI),K===i.UNSIGNED_INT&&(ne=i.RG32UI),K===i.BYTE&&(ne=i.RG8I),K===i.SHORT&&(ne=i.RG16I),K===i.INT&&(ne=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),K===i.UNSIGNED_INT&&(ne=i.RGB32UI),K===i.BYTE&&(ne=i.RGB8I),K===i.SHORT&&(ne=i.RGB16I),K===i.INT&&(ne=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),K===i.UNSIGNED_INT&&(ne=i.RGBA32UI),K===i.BYTE&&(ne=i.RGBA8I),K===i.SHORT&&(ne=i.RGBA16I),K===i.INT&&(ne=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&ve&&(ne=ve.RGB16_EXT),K===i.SHORT&&ve&&(ne=ve.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),T===i.RGBA){const ie=_e?co:ct.getTransfer(oe);K===i.FLOAT&&(ne=i.RGBA32F),K===i.HALF_FLOAT&&(ne=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ne=ie===vt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&ve&&(ne=ve.RGBA16_EXT),K===i.SHORT&&ve&&(ne=ve.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(I,T){let K;return I?T===null||T===Zn||T===mr?K=i.DEPTH24_STENCIL8:T===mn?K=i.DEPTH32F_STENCIL8:T===ts&&(K=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zn||T===mr?K=i.DEPTH_COMPONENT24:T===mn?K=i.DEPTH_COMPONENT32F:T===ts&&(K=i.DEPTH_COMPONENT16),K}function y(I,T){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ct&&I.minFilter!==$t?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function D(I){const T=new WeakRef(I);n.get(I).__ref=T,_.add(T),M.register(I,T,T)}function P(I){const T=n.get(I).__ref;T!==void 0&&(_.delete(T),M.unregister(T))}function F(I){L(I.target)}function O(I){B(I.target)}function L(I){I.removeEventListener("dispose",F),P(I),q(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function B(I){I.removeEventListener("dispose",O),P(I),j(I)}function W(){for(const I of _){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}_.clear(),d.clear()}function q(I){const T=n.get(I);if(T.__webglInit===void 0)return;const K=I.source,he=p.get(K);if(he){const oe=he[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(I),Object.keys(he).length===0&&p.delete(K)}n.remove(I)}function k(I){const T=n.get(I);i.deleteTexture(T.__webglTexture);const K=I.source,he=p.get(K);delete he[T.__cacheKey],o.memory.textures--}function j(I){const T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=I.depthTexture;if(K&&K.renderTarget===I&&L(K),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let _e=0;_e<T.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(T.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=I.textures;for(let oe=0,_e=he.length;oe<_e;oe++){const ve=n.get(he[oe]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(he[oe])}n.remove(I)}let X=0;function J(){X=0}function ee(){return X}function se(I){X=I}function ce(){const I=X;return I>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,I}function Y(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function re(I,T){const K=n.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){const he=I.image;if(he===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(K,I,T);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function ae(I,T){const K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){ht(K,I,T);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function ge(I,T){const K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){ht(K,I,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function le(I,T){const K=n.get(I);if(I.version>0&&K.__version!==I.version){Ut(K,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const Pe={[Ci]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},Ve={[Ct]:i.NEAREST,[js]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[ou]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},xe={[Ud]:i.NEVER,[gu]:i.ALWAYS,[Od]:i.LESS,[pu]:i.LEQUAL,[Hd]:i.EQUAL,[mu]:i.GEQUAL,[Bd]:i.GREATER,[kd]:i.NOTEQUAL};function Ze(I,T){let K=T.magFilter,he=T.minFilter;if(T.type===mn&&T.format!==pi&&T.format!==ai&&e.has("OES_texture_float_linear")===!1&&((K!==Ct||he!==Ct&&he!==js)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ct,he=he!==Ct&&he!==$t&&T.mipmaps.length>0?js:Ct),i.texParameteri(I,i.TEXTURE_WRAP_S,Pe[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Pe[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Pe[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ve[K]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ve[he]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ct||T.minFilter!==Sa&&T.minFilter!==fi||T.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Je(I,T){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",F),D(T));const he=T.source;let oe=p.get(he);oe===void 0&&(oe={},p.set(he,oe));const _e=Y(T);if(_e!==I.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),oe[_e].usedTimes++;const ve=oe[I.__cacheKey];ve!==void 0&&(oe[I.__cacheKey].usedTimes--,ve.usedTimes===0&&k(T)),I.__cacheKey=_e,I.__webglTexture=oe[_e].texture}return K}function Xe(I,T,K){return Math.floor(Math.floor(I/K)/T)}function gt(I,T,K,he){const _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,he,T.data);else{_e.sort((Ce,U)=>Ce.start-U.start);let ve=0;for(let Ce=1;Ce<_e.length;Ce++){const U=_e[ve],te=_e[Ce],ue=U.start+U.count,me=Xe(te.start,T.width,4),Ae=Xe(U.start,T.width,4);te.start<=ue+1&&me===Ae&&Xe(te.start+te.count-1,T.width,4)===me?U.count=Math.max(U.count,te.start+te.count-U.start):(++ve,_e[ve]=te)}_e.length=ve+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ce=0,U=_e.length;Ce<U;Ce++){const te=_e[Ce],ue=Math.floor(te.start/4),me=Math.ceil(te.count/4),Ae=ue%T.width,Te=Math.floor(ue/T.width),Ye=me,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Te,Ye,de,K,he,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ht(I,T,K){let he=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=i.TEXTURE_3D);const oe=Je(I,T),_e=T.source;t.bindTexture(he,I.__webglTexture,i.TEXTURE0+K);const ve=n.get(_e);if(_e.version!==ve.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const de=ct.getPrimaries(ct.workingColorSpace),nt=T.colorSpace===Ti?null:ct.getPrimaries(T.colorSpace),Ue=T.colorSpace===Ti||de===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=A(T.image,!1,r.maxTextureSize);ie=He(T,ie);const Me=s.convert(T.format,T.colorSpace),Ce=s.convert(T.type);let U=S(T.internalFormat,Me,Ce,T.normalized,T.colorSpace,T.isVideoTexture);Ze(he,T);let te;const ue=T.mipmaps,me=T.isVideoTexture!==!0,Ae=ve.__version===void 0||oe===!0,Te=_e.dataReady,Ye=y(T,ie);if(T.isDepthTexture)U=x(T.format===ai,T.type),Ae&&(me?t.texStorage2D(i.TEXTURE_2D,1,U,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,U,ie.width,ie.height,0,Me,Ce,null));else if(T.isDataTexture)if(ue.length>0){me&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ye,U,ue[0].width,ue[0].height);for(let de=0,nt=ue.length;de<nt;de++)te=ue[de],me?Te&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,Me,Ce,te.data):t.texImage2D(i.TEXTURE_2D,de,U,te.width,te.height,0,Me,Ce,te.data);T.generateMipmaps=!1}else me?(Ae&&t.texStorage2D(i.TEXTURE_2D,Ye,U,ie.width,ie.height),Te&&gt(T,ie,Me,Ce)):t.texImage2D(i.TEXTURE_2D,0,U,ie.width,ie.height,0,Me,Ce,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,U,ue[0].width,ue[0].height,ie.depth);for(let de=0,nt=ue.length;de<nt;de++)if(te=ue[de],T.format!==Pn)if(Me!==null)if(me){if(Te)if(T.layerUpdates.size>0){const Ue=Xc(te.width,te.height,T.format,T.type);for(const we of T.layerUpdates){const it=te.data.subarray(we*Ue/te.data.BYTES_PER_ELEMENT,(we+1)*Ue/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,we,te.width,te.height,1,Me,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,ie.depth,Me,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,U,te.width,te.height,ie.depth,0,te.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,ie.depth,Me,Ce,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,U,te.width,te.height,ie.depth,0,Me,Ce,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{me&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ye,U,ue[0].width,ue[0].height);for(let de=0,nt=ue.length;de<nt;de++)te=ue[de],T.format!==Pn?Me!==null?me?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,U,te.width,te.height,0,te.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Te&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,Me,Ce,te.data):t.texImage2D(i.TEXTURE_2D,de,U,te.width,te.height,0,Me,Ce,te.data)}else if(T.isDataArrayTexture)if(me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,U,ie.width,ie.height,ie.depth),Te)if(T.layerUpdates.size>0){const de=Xc(ie.width,ie.height,T.format,T.type);for(const nt of T.layerUpdates){const Ue=ie.data.subarray(nt*de/ie.data.BYTES_PER_ELEMENT,(nt+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ie.width,ie.height,1,Me,Ce,Ue)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Ce,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ie.width,ie.height,ie.depth,0,Me,Ce,ie.data);else if(T.isData3DTexture)me?(Ae&&t.texStorage3D(i.TEXTURE_3D,Ye,U,ie.width,ie.height,ie.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Ce,ie.data)):t.texImage3D(i.TEXTURE_3D,0,U,ie.width,ie.height,ie.depth,0,Me,Ce,ie.data);else if(T.isFramebufferTexture){if(Ae)if(me)t.texStorage2D(i.TEXTURE_2D,Ye,U,ie.width,ie.height);else{let de=ie.width,nt=ie.height;for(let Ue=0;Ue<Ye;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,U,de,nt,0,Me,Ce,null),de>>=1,nt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==de){de.appendChild(ie),d.add(T),de.onpaint=it=>{const kt=it.changedElements;for(const bn of d)kt.includes(bn.image)&&(bn.needsUpdate=!0)},de.requestPaint();return}let nt;try{nt=de.getElementImageDefaultSize(ie)}catch(it){if(it.name!=="InvalidStateError")throw it;de.requestPaint();return}const Ue=Math.ceil(nt.width),we=Math.ceil(nt.height);if(Ue===0||we===0)return;(Ae||I.__width!==Ue||I.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,we,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ue,I.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ue,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(me&&Ae){const de=Ge(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ye,U,de.width,de.height)}for(let de=0,nt=ue.length;de<nt;de++)te=ue[de],me?Te&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Me,Ce,te):t.texImage2D(i.TEXTURE_2D,de,U,Me,Ce,te);T.generateMipmaps=!1}else if(me){if(Ae){const de=Ge(ie);t.texStorage2D(i.TEXTURE_2D,Ye,U,de.width,de.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ce,ie)}else t.texImage2D(i.TEXTURE_2D,0,U,Me,Ce,ie);R(T)&&T.mipmapsAutoUpdate===!0&&v(he),ve.__version=_e.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ut(I,T,K){if(T.image.length!==6)return;const he=Je(I,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);const _e=n.get(oe);if(oe.version!==_e.__version||he===!0){t.activeTexture(i.TEXTURE0+K);const ve=ct.getPrimaries(ct.workingColorSpace),ne=T.colorSpace===Ti?null:ct.getPrimaries(T.colorSpace),ie=T.colorSpace===Ti||ve===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const Me=T.isCompressedTexture||T.image[0].isCompressedTexture,Ce=T.image[0]&&T.image[0].isDataTexture,U=[];for(let we=0;we<6;we++)!Me&&!Ce?U[we]=A(T.image[we],!0,r.maxCubemapSize):U[we]=Ce?T.image[we].image:T.image[we],U[we]=He(T,U[we]);const te=U[0],ue=s.convert(T.format,T.colorSpace),me=s.convert(T.type);let Ae=S(T.internalFormat,ue,me,T.normalized,T.colorSpace);const Te=T.isVideoTexture!==!0,Ye=_e.__version===void 0||he===!0,de=oe.dataReady;let nt=y(T,te);Ze(i.TEXTURE_CUBE_MAP,T);let Ue;if(T.isDepthTexture){if(Ae=x(T.format===ai,T.type),Ye)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,te.width,te.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,te.width,te.height,0,ue,me,null)}else if(Me){Te&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ae,te.width,te.height);for(let we=0;we<6;we++){Ue=U[we].mipmaps;for(let it=0;it<Ue.length;it++){const kt=Ue[it];T.format!==Pn?ue!==null?Te?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,kt.width,kt.height,ue,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,Ae,kt.width,kt.height,0,kt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,kt.width,kt.height,ue,me,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,Ae,kt.width,kt.height,0,ue,me,kt.data)}}}else{if(Ue=T.mipmaps,Te&&Ye){Ue.length>0&&nt++;const we=Ge(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ae,we.width,we.height)}for(let we=0;we<6;we++)if(Ce){Te?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,U[we].width,U[we].height,ue,me,U[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,U[we].width,U[we].height,0,ue,me,U[we].data);for(let it=0;it<Ue.length;it++){const bn=Ue[it].image[we].image;Te?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,bn.width,bn.height,ue,me,bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,Ae,bn.width,bn.height,0,ue,me,bn.data)}}else{Te?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ue,me,U[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,ue,me,U[we]);for(let it=0;it<Ue.length;it++){const kt=Ue[it];Te?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,ue,me,kt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,Ae,ue,me,kt.image[we])}}}R(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_e.__version=oe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function be(I,T,K,he,oe,_e){const ve=s.convert(K.format,K.colorSpace),ne=s.convert(K.type),ie=S(K.internalFormat,ve,ne,K.normalized,K.colorSpace),Me=n.get(T),Ce=n.get(K);if(Ce.__renderTarget=T,!Me.__hasExternalTextures){const U=Math.max(1,T.width>>_e),te=Math.max(1,T.height>>_e);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,ie,U,te,T.depth,0,ve,ne,null):t.texImage2D(oe,_e,ie,U,te,0,ve,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),fe(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,Ce.__webglTexture,0,Oe(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,Ce.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(I,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){const he=T.depthTexture,oe=he&&he.isDepthTexture?he.type:null,_e=x(T.stencilBuffer,oe),ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),_e,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),_e,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,_e,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{const he=T.textures;for(let oe=0;oe<he.length;oe++){const _e=he[oe],ve=s.convert(_e.format,_e.colorSpace),ne=s.convert(_e.type),ie=S(_e.internalFormat,ve,ne,_e.normalized,_e.colorSpace);fe(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),ie,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ie,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(I,T,K){const he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(T.depthTexture);oe.__renderTarget=T;const _e=he?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),he?le(T.depthTexture,0):re(T.depthTexture,0);const ve=oe.__webglTexture,ne=Oe(T),ie=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Me=T.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)fe(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,ve,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,ve,0);else if(T.depthTexture.format===ai)fe(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,ve,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(I){const T=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const he=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",oe)};he.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=he}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let he=0;he<6;he++)ft(T.__webglFramebuffer[he],I,he);else I.texture.mipmaps.length>0?ft(T.__webglFramebuffer[0],I,0):ft(T.__webglFramebuffer,I,0);else if(K){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=i.createRenderbuffer(),st(T.__webglDepthbuffer[he],I,!1);else{const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),st(T.__webglDepthbuffer,I,!1);else{const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(I,T,K){const he=n.get(I);T!==void 0&&be(he.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Lt(I)}function Bt(I){const T=I.texture,K=n.get(I),he=n.get(T);I.addEventListener("dispose",O),D(I);const oe=I.textures,_e=I.isWebGLCubeRenderTarget===!0,ve=oe.length>1;if(ve||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=T.version,o.memory.textures++),_e){K.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){K.__webglFramebuffer[ne]=[];for(let ie=0;ie<T.mipmaps.length;ie++)K.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else K.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)K.__webglFramebuffer[ne]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ne=0,ie=oe.length;ne<ie;ne++){const Me=n.get(oe[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){const ie=oe[ne];K.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ne]);const Me=s.convert(ie.format,ie.colorSpace),Ce=s.convert(ie.type),U=S(ie.internalFormat,Me,Ce,ie.normalized,ie.colorSpace,I.isXRRenderTarget===!0),te=Oe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,K.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),st(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)be(K.__webglFramebuffer[ne][ie],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else be(K.__webglFramebuffer[ne],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);R(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ne=0,ie=oe.length;ne<ie;ne++){const Me=oe[ne],Ce=n.get(Me);let U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ce.__webglTexture),Ze(U,Me),be(K.__webglFramebuffer,I,Me,i.COLOR_ATTACHMENT0+ne,U,0),R(Me)&&v(U)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,he.__webglTexture),Ze(ne,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)be(K.__webglFramebuffer[ie],I,T,i.COLOR_ATTACHMENT0,ne,ie);else be(K.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ne,0);R(T)?v(ne):T.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Lt(I)}function z(I){const T=I.textures;for(let K=0,he=T.length;K<he;K++){const oe=T[K];if(R(oe)&&oe.mipmapsAutoUpdate===!0){const _e=b(I),ve=n.get(oe).__webglTexture;t.bindTexture(_e,ve),v(_e),t.unbindTexture()}}}const Kt=[];function bt(I){if(I.samples>0){if(fe(I)===!1){const T=I.textures,K=I.width,he=I.height;let oe=i.COLOR_BUFFER_BIT;const _e=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),ne=T.length>1;if(ne)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);const Ce=n.get(T[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,K,he,0,0,K,he,oe,i.NEAREST),c===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Kt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Me]);const Ce=n.get(T[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Oe(I){return Math.min(r.maxSamples,I.samples)}function fe(I){const T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function He(I,T){const K=I.colorSpace,he=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==xn&&K!==Ti&&(ct.getTransfer(K)===vt?(he!==Pn||oe!==pn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",K)),T}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=ce,this.resetTextureUnits=J,this.getTextureUnits=ee,this.setTextureUnits=se,this.setTexture2D=re,this.setTexture2DArray=ae,this.setTexture3D=ge,this.setTextureCube=le,this.rebindTextures=Et,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=fe,this.dispose=W}function gx(i,e){function t(n,r=Ti){let s;const o=ct.getTransfer(r);if(n===pn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===lu)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===Pn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===ba||n===Aa||n===Ta)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ea||n===Ra||n===Pa||n===La||n===ao||n===Ca)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wa||n===Ea)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return s.COMPRESSED_R11_EAC;if(n===La)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return s.COMPRESSED_RG11_EAC;if(n===Ca)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===Da||n===Na||n===Fa||n===Ua||n===Oa||n===Ha||n===Ba||n===ka||n===za||n===Ga||n===Va||n===Wa||n===Xa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ia)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===qa||n===Ka)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ya)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===$a||n===lo||n===Ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Za)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`;class Mx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ki({vertexShader:_x,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vx extends Zi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,l="local-floor",c=1,h=null,u=null,d=null,f=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",g=new Mx,m={},A=t.getContextAttributes();let R=null,v=null;const b=[],S=[],x=new tt;let y=null,D=null;const P=new ln;P.viewport=new Mt;const F=new ln;F.viewport=new Mt;const O=[P,F],L=new Mp;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=b[Y];return re===void 0&&(re=new Oo,b[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=b[Y];return re===void 0&&(re=new Oo,b[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=b[Y];return re===void 0&&(re=new Oo,b[Y]=re),re.getHandSpace()};function q(Y){const re=S.indexOf(Y.inputSource);if(re===-1)return;const ae=b[re];ae!==void 0&&(ae.update(Y.inputSource,Y.frame,h||o),ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",j);for(let Y=0;Y<b.length;Y++){const re=S[Y];re!==null&&(S[Y]=null,b[Y].disconnect(re))}B=null,W=null,g.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(R),p=null,f=null,d=null,r=null,v=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",k),r.addEventListener("inputsourceschange",j),A.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ge=null,le=null;A.depth&&(le=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=A.stencil?ai:pi,ge=A.stencil?mr:Zn);const Pe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Kn(f.textureWidth,f.textureHeight,{format:Pn,type:pn,depthTexture:new _r(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ae={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(l),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let re=0;re<Y.removed.length;re++){const ae=Y.removed[re],ge=S.indexOf(ae);ge>=0&&(S[ge]=null,b[ge].disconnect(ae))}for(let re=0;re<Y.added.length;re++){const ae=Y.added[re];let ge=S.indexOf(ae);if(ge===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=S.length){S.push(ae),ge=Pe;break}else if(S[Pe]===null){S[Pe]=ae,ge=Pe;break}if(ge===-1)break}const le=b[ge];le&&le.connect(ae)}}function X(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let re=Y.near,ae=Y.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),L.near=F.near=P.near=re,L.far=F.far=P.far=ae,(B!==L.near||W!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,W=L.far),L.layers.mask=Y.layers.mask|6,P.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;const ge=Y.parent,le=L.cameras;X(L,ge);for(let Pe=0;Pe<le.length;Pe++)X(le[Pe],ge);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,L,ge)};function J(Y,re,ae){ae===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let ee=null;function se(Y,re){if(u=re.getViewerPose(h||o),_=re,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ge=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,ge=!0);for(let xe=0;xe<ae.length;xe++){const Ze=ae[xe];let Je=null;if(p!==null)Je=p.getViewport(Ze);else{const gt=d.getViewSubImage(f,Ze);Je=gt.viewport,xe===0&&(e.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(v))}let Xe=O[xe];Xe===void 0&&(Xe=new ln,Xe.layers.enable(xe),Xe.viewport=new Mt,O[xe]=Xe),Xe.matrix.fromArray(Ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Je.x,Je.y,Je.width,Je.height),xe===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ge===!0&&L.cameras.push(Xe)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const xe=d.getDepthInformation(ae[0]);xe&&xe.isValid&&xe.texture&&g.init(xe,r.renderState)}if(le&&le.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let xe=0;xe<ae.length;xe++){const Ze=ae[xe].camera;if(Ze){let Je=m[Ze];Je||(Je=new Lu,m[Ze]=Je);const Xe=d.getCameraImage(Ze);Je.sourceTexture=Xe}}}}for(let ae=0;ae<b.length;ae++){const ge=S[ae],le=b[ae];ge!==null&&le!==void 0&&le.update(ge,re,h||o)}ee&&ee(Y,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}const ce=new Uu;ce.setAnimationLoop(se),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}}const Sx=new je,qu=new $e;qu.set(-1,0,0,0,1,0,0,0,1);function yx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,A,R,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),M(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,A,R):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const A=e.get(m),R=A.envMap,v=A.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,A,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,A){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const A=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bx(i,e,t,n){let r={},s={};function o(A,R){const v=R.program;n.uniformBlockBinding(A,v,r[A.id])}function l(A,R){let v=r[A.id];v===void 0&&(_(A),v=c(A),r[A.id]=v,A.addEventListener("dispose",g));const b=R.program;n.updateUBOMapping(A,b);const S=e.render.frame;s[A.id]!==S&&(h(A),s[A.id]=S)}function c(A){const R=i.createBuffer(),v=A.__size,b=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function h(A){const R=r[A.id],v=A.uniforms,b=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,x=v.length;S<x;S++){const y=v[S];if(Array.isArray(y))for(let D=0,P=y.length;D<P;D++)u(y[D],S,D,b);else u(y,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(A,R,v,b){if(f(A,R,v,b)===!0){const S=A.__offset,x=A.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){const P=x[D],F=M(P,!0);d(P,A.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,A.__data)}}function d(A,R,v){typeof A=="number"||typeof A=="boolean"?R[v]=A:A.isMatrix3?(R[v]=A.elements[0],R[v+1]=A.elements[1],R[v+2]=A.elements[2],R[v+3]=0,R[v+4]=A.elements[3],R[v+5]=A.elements[4],R[v+6]=A.elements[5],R[v+7]=0,R[v+8]=A.elements[6],R[v+9]=A.elements[7],R[v+10]=A.elements[8],R[v+11]=0):ArrayBuffer.isView(A)?R.set(A.subarray(0,R.length-v),v):A.toArray(R,v)}function f(A,R,v,b){const S=A.value,x=R+"_"+v;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);const y=b[x];let D=!1;for(let P=0;P<S.length;P++)p(S[P],y,P)===!0&&(D=!0);return D}return p(S,b,x)}function p(A,R,v){if(R[v]===void 0)return typeof A=="number"||typeof A=="boolean"?R[v]=A:ArrayBuffer.isView(A)?R[v]=A.slice():R[v]=A.clone(),!0;{const b=R[v];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return R[v]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(b.equals(A)===!1)return b.copy(A),!0}}return!1}function _(A){const R=A.uniforms;let v=0;const b=16;for(let x=0,y=R.length;x<y;x++){const D=Array.isArray(R[x])?R[x]:[R[x]];for(let P=0,F=D.length;P<F;P++){const O=D[P],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(R[x])||Array.isArray(O.value);let W=v;for(let k=0,j=L.length;k<j;k++){const X=L[k],J=M(X,B),ee=v%b,se=ee%J.boundary,ce=ee+se;v+=se,ce!==0&&b-ce<J.storage&&(v+=b-ce),k===0&&(W=v),v+=J.storage}const q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((v-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}const S=v%b;return S>0&&(v+=b-S),A.__size=v,A.__cache={},this}function M(A,R){const v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=16,v.storage=48):A.isMatrix4?(v.boundary=16,v.storage=64):A.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(v.boundary=16,v.storage=A.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",A),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(A){const R=A.target;R.removeEventListener("dispose",g),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function m(){for(const A in r)i.deleteBuffer(r[A]);r={},s={}}return{bind:o,update:l,dispose:m}}const Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function Tx(){return kn===null&&(kn=new Ml(Ax,16,16,Yi,$n),kn.name="DFG_LUT",kn.minFilter=$t,kn.magFilter=$t,kn.wrapS=qn,kn.wrapT=qn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class wx{constructor(e={}){const{canvas:t=Vd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const M=p,g=new Set([fl,dl,ul]),m=new Set([pn,Zn,ts,mr,ll,cl]),A=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,S=null;const x=[],y=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,O=null,L=null,B=null,W=null;this._outputColorSpace=Gt;let q=0,k=0,j=null,X=-1,J=null;const ee=new Mt,se=new Mt;let ce=null;const Y=new pe(0);let re=0,ae=t.width,ge=t.height,le=1,Pe=null,Ve=null;const xe=new Mt(0,0,ae,ge),Ze=new Mt(0,0,ae,ge);let Je=!1;const Xe=new os,gt=new Sl;let ht=!1,Ut=!1;const be=new je,st=new N,ft=new Mt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Bt(){return j===null?le:1}let z=n;function Kt(w,H){return t.getContext(w,H)}let bt,Oe,fe,_t,He,Ge,I,T,K,he,oe,_e,ve,ne,ie,Me,Ce,U,te,ue,me,Ae,Te;try{const w={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ol}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){const H="webgl2";if(z=Kt(H,w),z===null)throw Kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ke("WebGLRenderer: "+w.message),w}function Ye(){bt=new Pg(z),bt.init(),me=new gx(z,bt),Oe=new xg(z,bt,e,me),fe=new px(z,bt),Oe.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),L=z.createFramebuffer(),B=z.createFramebuffer(),W=z.createFramebuffer(),_t=new Ig(z),He=new ex,Ge=new mx(z,bt,fe,He,Oe,me,_t),I=new Rg(P),T=new Lp(z),Ae=new gg(z,T),K=new Lg(z,T,_t,Ae),he=new Ng(z,K,T,Ae,_t),U=new Dg(z,Oe,Ge),ie=new Mg(He),oe=new j_(P,I,bt,Oe,Ae,ie),_e=new yx(P,He),ve=new nx,ne=new lx(bt),Ce=new mg(P,I,fe,he,_,c),Me=new fx(P,he,Oe),Te=new bx(z,_t,Oe,fe),te=new _g(z,bt,_t),ue=new Cg(z,bt,_t),_t.programs=oe.programs,P.capabilities=Oe,P.extensions=bt,P.properties=He,P.renderLists=ve,P.shadowMap=Me,P.state=fe,P.info=_t}M!==pn&&(D=new Ug(M,t.width,t.height,l,r,s));const de=new vx(P,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w===void 0||w===le||(le=w,this.setSize(ae,ge,!1))},this.getSize=function(w){return w.set(ae,ge)},this.setSize=function(w,H,Q=!0){if(de.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=w,ge=H,t.width=Math.floor(w*le),t.height=Math.floor(H*le),Q===!0&&(t.style.width=w+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(ae*le,ge*le).floor()},this.setDrawingBufferSize=function(w,H,Q){ae=w,ge=H,le=Q,t.width=Math.floor(w*Q),t.height=Math.floor(H*Q),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(M===pn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(xe)},this.setViewport=function(w,H,Q,Z){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,H,Q,Z),fe.viewport(ee.copy(xe).multiplyScalar(Bt()).round())},this.getScissor=function(w){return w.copy(Ze)},this.setScissor=function(w,H,Q,Z){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,H,Q,Z),fe.scissor(se.copy(Ze).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(w){fe.setScissorTest(Je=w)},this.setOpaqueSort=function(w){Pe=w},this.setTransparentSort=function(w){Ve=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,Q=!0){let Z=0;if(w){let $=!1;if(j!==null){const Se=j.texture.format;$=g.has(Se)}if($){const Se=j.texture.type,Ie=m.has(Se),ye=Ce.getClearColor(),Re=Ce.getClearAlpha(),ze=ye.r,qe=ye.g,ut=ye.b;Ie?(A[0]=ze,A[1]=qe,A[2]=ut,A[3]=Re,z.clearBufferuiv(z.COLOR,0,A)):(R[0]=ze,R[1]=qe,R[2]=ut,R[3]=Re,z.clearBufferiv(z.COLOR,0,R))}else Z|=z.COLOR_BUFFER_BIT}H&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",we,!1),D!==null&&D.dispose(),Ce.dispose(),ve.dispose(),ne.dispose(),Ge.dispose(),He.dispose(),I.dispose(),he.dispose(),K.dispose(),Ae.dispose(),Te.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",Fl),de.removeEventListener("sessionend",Ul),Di.stop()};function nt(w){w.preventDefault(),ho("WebGLRenderer: Context Lost."),F=!0}function Ue(){ho("WebGLRenderer: Context Restored."),F=!1;const w=_t.autoReset,H=Me.enabled,Q=Me.autoUpdate,Z=Me.needsUpdate,$=Me.type;Ye(),_t.autoReset=w,Me.enabled=H,Me.autoUpdate=Q,Me.needsUpdate=Z,Me.type=$}function we(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){const H=w.target;H.removeEventListener("dispose",it),kt(H)}function kt(w){bn(w),He.remove(w)}function bn(w){const H=He.get(w).programs;H!==void 0&&(H.forEach(function(Q){oe.releaseProgram(Q)}),(w.isShaderMaterial||w.isNodeMaterial)&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Q,Z,$,Se){H===null&&(H=Lt);const Ie=$.isMesh&&$.matrixWorld.determinantAffine()<0,ye=id(w,H,Q,Z,$);fe.setMaterial(Z,Ie);let Re=Q.index,ze=1;if(Z.wireframe===!0){if(Re=K.getWireframeAttribute(Q),Re===void 0)return;ze=2}const qe=Q.drawRange,ut=Q.attributes.position;let Ne=qe.start*ze,at=(qe.start+qe.count)*ze;Se!==null&&(Ne=Math.max(Ne,Se.start*ze),at=Math.min(at,(Se.start+Se.count)*ze)),Re!==null?(Ne=Math.max(Ne,0),at=Math.min(at,Re.count)):ut!=null&&(Ne=Math.max(Ne,0),at=Math.min(at,ut.count));const Nt=at-Ne;if(Nt<0||Nt===1/0)return;Ae.setup($,Z,ye,Q,Re);let Tt,At=te;if(Re!==null&&(Tt=T.get(Re),At=ue,At.setIndex(Tt)),$.isMesh)Z.wireframe===!0?(fe.setLineWidth(Z.wireframeLinewidth*Bt()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if($.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),fe.setLineWidth(Qt*Bt()),$.isLineSegments?At.setMode(z.LINES):$.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else $.isPoints?At.setMode(z.POINTS):$.isSprite&&At.setMode(z.TRIANGLES);if($.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))At.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Qt=$._multiDrawStarts,De=$._multiDrawCounts,rn=$._multiDrawCount,xt=Re?T.get(Re).bytesPerElement:1,Ni=He.get(Z).currentProgram.getUniforms();for(let jt=0;jt<rn;jt++)Ni.setValue(z,"_gl_DrawID",jt),At.render(Qt[jt]/xt,De[jt])}else if($.isInstancedMesh)At.renderInstances(Ne,Nt,$.count);else if(Q.isInstancedBufferGeometry){const Qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,Qt);At.renderInstances(Ne,Nt,De)}else At.render(Ne,Nt)};function Nl(w,H,Q,Z){O!==null&&w.isNodeMaterial&&O.setObject(Z,w),ht===!0&&ie.setState(w,Q,!1),w.transparent===!0&&w.side===Yn&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,Cr(w,H,Z),w.side=Pi,w.needsUpdate=!0,Cr(w,H,Z),w.side=Yn):Cr(w,H,Z)}this.compile=function(w,H,Q=null){Q===null&&(Q=w),O!==null&&O.renderStart(w,H,Q),S=ne.get(Q),S.init(H),y.push(S),Q.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),w!==Q&&w.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,ht=ie.init(this.clippingPlanes,Ut),ht===!0&&ie.setGlobalState(this.clippingPlanes,H),O!==null&&Me.render(S.state.shadowsArray,Q,H);const Z=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Se=$.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){const ye=Se[Ie];Nl(ye,Q,H,$),Z.add(ye)}else Nl(Se,Q,H,$),Z.add(Se)}),S=y.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(w,H,Q=null){const Z=this.compile(w,H,Q);return new Promise($=>{function Se(){if(Z.forEach(function(Ie){const Re=He.get(Ie).currentProgram;(Re===void 0||Re.isReady())&&Z.delete(Ie)}),Z.size===0){$(w);return}setTimeout(Se,10)}bt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let wo=null;function td(w){wo&&wo(w)}function Fl(){Di.stop()}function Ul(){Di.start()}const Di=new Uu;Di.setAnimationLoop(td),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(w){wo=w,de.setAnimationLoop(w),w===null?Di.stop():Di.start()},de.addEventListener("sessionstart",Fl),de.addEventListener("sessionend",Ul),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(w,H);const Q=de.enabled===!0&&de.isPresenting===!0,Z=D!==null&&(j===null||Q)&&D.begin(P,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,H,j),S=ne.get(w,y.length),S.init(H),S.state.textureUnits=Ge.getTextureUnits(),y.push(S),be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?gt.setFromArrayCamera(H):Xe.setFromProjectionMatrix(be,Ln,H.reversedDepth),Ut=this.localClippingEnabled,ht=ie.init(this.clippingPlanes,Ut),b=ve.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Ie=P.xr.getDepthSensingMesh();Ie!==null&&Eo(Ie,H,-1/0,P.sortObjects)}Eo(w,H,0,P.sortObjects),b.finish(),O!==null&&O.updateLights(S.state.lightsArray),P.sortObjects===!0&&b.sort(Pe,Ve),Et=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Et&&Ce.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&ie.beginShadows();const $=S.state.shadowsArray;if(Me.render($,w,H),ht===!0&&ie.endShadows(),(Z&&D.hasRenderPass())===!1){const Ie=b.opaque,ye=b.transmissive;if(S.setupLights(),H.isArrayCamera){const Re=H.cameras;if(ye.length>0)for(let ze=0,qe=Re.length;ze<qe;ze++){const ut=Re[ze];Hl(Ie,ye,w,ut)}Et&&Ce.render(w);for(let ze=0,qe=Re.length;ze<qe;ze++){const ut=Re[ze];Ol(b,w,ut,ut.viewport)}}else ye.length>0&&Hl(Ie,ye,w,H),Et&&Ce.render(w),Ol(b,w,H)}j!==null&&k===0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j)),Z&&D.end(P),w.isScene===!0&&w.onAfterRender(P,w,H),Ae.resetDefaultState(),X=-1,J=null,y.pop(),y.length>0?(S=y[y.length-1],Ge.setTextureUnits(S.state.textureUnits),ht===!0&&ie.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function Eo(w,H,Q,Z){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const Ie=H.isArrayCamera?gt:Xe;if(!w.frustumCulled||w.intersectsFrustum(Ie)){Z&&ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);const ye=he.update(w),Re=w.material;Re.visible&&b.push(w,ye,Re,Q,ft.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){const Ie=H.isArrayCamera?gt:Xe;if(!w.frustumCulled||w.intersectsFrustum(Ie)){const ye=he.update(w),Re=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ft.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ft.copy(ye.boundingSphere.center)),ft.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(Re)){const ze=ye.groups;for(let qe=0,ut=ze.length;qe<ut;qe++){const Ne=ze[qe],at=Re[Ne.materialIndex];at&&at.visible&&b.push(w,ye,at,Q,ft.z,Ne,H)}}else Re.visible&&b.push(w,ye,Re,Q,ft.z,null,H)}}}const Se=w.children;for(let Ie=0,ye=Se.length;Ie<ye;Ie++)Eo(Se[Ie],H,Q,Z)}function Ol(w,H,Q,Z){const{opaque:$,transmissive:Se,transparent:Ie}=w;S.setupLightsView(Q),ht===!0&&ie.setGlobalState(P.clippingPlanes,Q),Z&&fe.viewport(ee.copy(Z)),$.length>0&&hs($,H,Q),Se.length>0&&hs(Se,H,Q),Ie.length>0&&hs(Ie,H,Q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Hl(w,H,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const Ne=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Kn(1,1,{generateMipmaps:!0,type:Ne?$n:pn,minFilter:fi,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Se=S.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||ee;Se.setSize(Ie.z*P.transmissionResolutionScale,Ie.w*P.transmissionResolutionScale);const ye=P.getRenderTarget(),Re=P.getActiveCubeFace(),ze=P.getActiveMipmapLevel();P.setRenderTarget(Se),P.getClearColor(Y),re=P.getClearAlpha(),re<1&&P.setClearColor(16777215,.5),P.clear(),Et&&Ce.render(Q);const qe=P.toneMapping;P.toneMapping=hi;const ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),ht===!0&&ie.setGlobalState(P.clippingPlanes,Z),hs(w,Q,Z),Ge.updateMultisampleRenderTarget(Se),Ge.updateRenderTargetMipmap(Se),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let at=0,Nt=H.length;at<Nt;at++){const Tt=H[at],{object:At,geometry:Qt,material:De,group:rn}=Tt;if(De.side===Yn&&At.layers.test(Z.layers)){const xt=De.side;De.side=an,De.needsUpdate=!0,Bl(At,Q,Z,Qt,De,rn),De.side=xt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ge.updateMultisampleRenderTarget(Se),Ge.updateRenderTargetMipmap(Se))}P.setRenderTarget(ye,Re,ze),P.setClearColor(Y,re),ut!==void 0&&(Z.viewport=ut),P.toneMapping=qe}function hs(w,H,Q){const Z=H.isScene===!0?H.overrideMaterial:null;for(let $=0,Se=w.length;$<Se;$++){const Ie=w[$],{object:ye,geometry:Re,group:ze}=Ie;let qe=Ie.material;qe.allowOverride===!0&&Z!==null&&(qe=Z),ye.layers.test(Q.layers)&&Bl(ye,H,Q,Re,qe,ze)}}function Bl(w,H,Q,Z,$,Se){O!==null&&$.isNodeMaterial&&O.setObject(w,$),w.onBeforeRender(P,H,Q,Z,$,Se),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(P,H,Q,Z,w,Se),$.transparent===!0&&$.side===Yn&&$.forceSinglePass===!1?($.side=an,$.needsUpdate=!0,P.renderBufferDirect(Q,H,Z,$,w,Se),$.side=Pi,$.needsUpdate=!0,P.renderBufferDirect(Q,H,Z,$,w,Se),$.side=Yn):P.renderBufferDirect(Q,H,Z,$,w,Se),w.onAfterRender(P,H,Q,Z,$,Se)}function kl(w){let H=0;for(const Q of w)Q.texture!==null&&H++;return H}function Cr(w,H,Q){H.isScene!==!0&&(H=Lt);const Z=He.get(w),$=S.state.lights,Se=S.state.shadowsArray,Ie=$.state.version,ye=oe.getParameters(w,$.state,Se,H,Q,S.state.lightProbeGridArray),Re=oe.getProgramCacheKey(ye);let ze=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;const qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=I.get(w.envMap||Z.environment,qe),Z.envMapRotation=Z.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",it),ze=new Map,Z.programs=ze,Z.programVariants=new Map);let ut=ze.get(Re);if(ut!==void 0){if(Z.currentProgram===ut&&Z.lightsStateVersion===Ie)return Gl(w,ye),ut}else ye.uniforms=oe.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,Q,ye),w.onBeforeCompile(ye,P),ut=oe.acquireProgram(ye,Re),ze.set(Re,ut),Z.uniforms=ye.uniforms;const Ne=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=ie.uniform),Gl(w,ye),Z.needsLights=sd(w),Z.lightsStateVersion=Ie,Z.needsLights&&(Ne.ambientLightColor.value=$.state.ambient,Ne.sunLights.value=$.state.sun,Ne.sunLightShadows.value=$.state.sunShadow,Ne.directionalLights.value=$.state.directional,Ne.directionalLightShadows.value=$.state.directionalShadow,Ne.spotLights.value=$.state.spot,Ne.spotLightShadows.value=$.state.spotShadow,Ne.rectAreaLights.value=$.state.rectArea,Ne.ltc_1.value=$.state.rectAreaLTC1,Ne.ltc_2.value=$.state.rectAreaLTC2,Ne.pointLights.value=$.state.point,Ne.pointLightShadows.value=$.state.pointShadow,Ne.hemisphereLights.value=$.state.hemi,Ne.sunShadowMatrix.value=$.state.sunShadowMatrix,Ne.sunShadowCascade.value=$.state.sunShadowCascade,Ne.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ne.spotLightMatrix.value=$.state.spotLightMatrix,Ne.spotLightMap.value=$.state.spotLightMap,Ne.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=kl(S.state.lightProbeGridArray),Z.currentProgram=ut,Z.uniformsList=null,ut}function nd(w,H,Q,Z,$){const Se=He.get(w),Ie=Se.currentProgram.id+","+Z+","+$;let ye=Se.programVariants.get(Ie);return ye===void 0?(ye=Cr(w,H,Q),Se.programVariants.set(Ie,ye)):(Se.currentProgram=ye,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=$),ye}function zl(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=so.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Gl(w,H){const Q=He.get(w);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function id(w,H,Q,Z,$){H.isScene!==!0&&(H=Lt),Ge.resetTextureUnits();const Se=H.fog,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,ye=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ze=I.get(Z.envMap||Ie,Re),qe=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ut=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,Nt=!!Q.morphAttributes.color;let Tt=hi;Z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Tt=P.toneMapping);const At=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qt=At!==void 0?At.length:0,De=He.get(Z),rn=S.state.lights;if(ht===!0&&(Ut===!0||w!==J)){const Rt=w===J&&Z.id===X;ie.setState(Z,w,Rt)}let xt=!1,Ni=!1;Z.version===De.__version?De.needsLights&&De.lightsStateVersion!==rn.state.version||$.isBatchedMesh&&De.batching===!1||!$.isBatchedMesh&&De.batching===!0||$.isBatchedMesh&&De.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&De.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&De.instancing===!1||!$.isInstancedMesh&&De.instancing===!0||$.isSkinnedMesh&&De.skinning===!1||!$.isSkinnedMesh&&De.skinning===!0||$.isInstancedMesh&&De.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&De.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&De.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&De.instancingMorph===!1&&$.morphTexture!==null||De.envMap!==ze||Z.fog===!0&&De.fog!==Se||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ie.numPlanes||De.numIntersection!==ie.numIntersection)||De.vertexAlphas!==qe||De.vertexTangents!==ut||De.morphTargets!==Ne||De.morphNormals!==at||De.morphColors!==Nt||De.morphTargetsCount!==Qt||De.numLightProbeGrids!==kl(S.state.lightProbeGridArray)?xt=!0:(De.outputColorSpace!==ye||De.toneMapping!==Tt)&&(Ni=!0):(xt=!0,De.__version=Z.version);let jt=De.currentProgram;(xt===!0||Ni===!0)&&(jt=Ni===!0?nd(Z,H,$,ye,Tt):Cr(Z,H,$),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,jt,De));let us=!1,_i=!1,Fi=!1;const pt=jt.getUniforms(),Zt=De.uniforms;if(fe.useProgram(jt.program)&&(us=!0,_i=!0,Fi=!0),Z.id!==X&&(X=Z.id,_i=!0),us||J!==w){fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(z,"projectionMatrix",w.projectionMatrix),pt.setValue(z,"viewMatrix",w.matrixWorldInverse);const Wt=pt.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,st.setFromMatrixPosition(w.matrixWorld)),Oe.logarithmicDepthBuffer&&pt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,_i=!0,Fi=!0)}if(De.needsLights&&(rn.state.sunShadowMap.length>0&&pt.setValue(z,"sunShadowMap",rn.state.sunShadowMap,Ge),rn.state.directionalShadowMap.length>0&&pt.setValue(z,"directionalShadowMap",rn.state.directionalShadowMap,Ge),rn.state.spotShadowMap.length>0&&pt.setValue(z,"spotShadowMap",rn.state.spotShadowMap,Ge),rn.state.pointShadowMap.length>0&&pt.setValue(z,"pointShadowMap",rn.state.pointShadowMap,Ge)),$.isSkinnedMesh){pt.setOptional(z,$,"bindMatrix"),pt.setOptional(z,$,"bindMatrixInverse");const Rt=$.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),pt.setValue(z,"boneTexture",Rt.boneTexture,Ge))}$.isBatchedMesh&&(pt.setOptional(z,$,"batchingTexture"),pt.setValue(z,"batchingTexture",$._matricesTexture,Ge),pt.setOptional(z,$,"batchingIdTexture"),pt.setValue(z,"batchingIdTexture",$._indirectTexture,Ge),pt.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&pt.setValue(z,"batchingColorTexture",$._colorsTexture,Ge));const An=Q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&U.update($,Q,jt),(_i||De.receiveShadow!==$.receiveShadow)&&(De.receiveShadow=$.receiveShadow,pt.setValue(z,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(Zt.envMapIntensity.value=H.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Tx()),_i){if(pt.setValue(z,"toneMappingExposure",P.toneMappingExposure),De.needsLights&&rd(Zt,Fi),Se&&Z.fog===!0&&_e.refreshFogUniforms(Zt,Se),_e.refreshMaterialUniforms(Zt,Z,le,ge,S.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){const Rt=v;let Wt=0;for(const Un of S.state.lightProbeGridArray)Un.texture!==null&&(Rt.textures[Wt]=Un.texture,Rt.min[Wt]=Un.boundingBox.min,Rt.max[Wt]=Un.boundingBox.max,Rt.resolution[Wt]=Un.resolution,Rt.intensity[Wt]=Un.intensity,Wt++);for(const Un in Rt)Rt[Un].length=Wt;Zt.probesSH.value=Rt.textures,Zt.probesMin.value=Rt.min,Zt.probesMax.value=Rt.max,Zt.probesResolution.value=Rt.resolution,Zt.probesIntensity.value=Rt.intensity}so.upload(z,zl(De),Zt,Ge)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(so.upload(z,zl(De),Zt,Ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pt.setValue(z,"center",$.center),pt.setValue(z,"modelViewMatrix",$.modelViewMatrix),pt.setValue(z,"normalMatrix",$.normalMatrix),pt.setValue(z,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){const Rt=Z.uniformsGroups;for(let Wt=0,Un=Rt.length;Wt<Un;Wt++){const Wl=Rt[Wt];Te.update(Wl,jt),Te.bind(Wl,jt)}}return jt}function rd(w,H){w.ambientLightColor.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function sd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,H,Q){const Z=He.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=H,He.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){const Q=He.get(w);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Q=0){j=w,q=H,k=Q;let Z=null,$=!1,Se=!1;if(w){const ye=He.get(w);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(z.FRAMEBUFFER,ye.__webglFramebuffer),ee.copy(w.viewport),se.copy(w.scissor),ce=w.scissorTest,fe.viewport(ee),fe.scissor(se),fe.setScissorTest(ce),X=-1;return}else if(ye.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(ye.__hasExternalTextures)Ge.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const qe=w.depthTexture;if(ye.__boundDepthTexture!==qe){if(qe!==null&&He.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}const Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);const ze=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[H])?Z=ze[H][Q]:Z=ze[H],$=!0):w.samples>0&&Ge.useMultisampledRTT(w)===!1?Z=He.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?Z=ze[Q]:Z=ze,ee.copy(w.viewport),se.copy(w.scissor),ce=w.scissorTest}else ee.copy(xe).multiplyScalar(le).round(),se.copy(Ze).multiplyScalar(le).round(),ce=Je;if(Q!==0&&(Z=L),fe.bindFramebuffer(z.FRAMEBUFFER,Z)&&fe.drawBuffers(w,Z),fe.viewport(ee),fe.scissor(se),fe.setScissorTest(ce),$){const ye=He.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,Q)}else if(Se){const ye=H;for(let Re=0;Re<w.textures.length;Re++){const ze=He.get(w.textures[Re]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Re,ze.__webglTexture,Q,ye)}}else if(w!==null&&Q!==0){const ye=He.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,Q)}X=-1};function Vl(w){const H=He.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=Oe.textureFormatReadable(w.format),H.__typeReadable=Oe.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,Q,Z,$,Se,Ie,ye=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Re=Re[Ie]),Array.isArray(Re)&&(Re=Re[0]),Re){const ze=fe.getBoundFramebuffer(z.READ_FRAMEBUFFER);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Re);try{const qe=w.textures[ye],ut=qe.format,Ne=qe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ye);const at=Vl(qe);if(at.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Z&&Q>=0&&Q<=w.height-$&&z.readPixels(H,Q,Z,$,me.convert(ut),me.convert(Ne),Se)}finally{fe.bindFramebuffer(z.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,H,Q,Z,$,Se,Ie,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(Re=Re[Ie]),Array.isArray(Re)&&(Re=Re[0]),Re)if(H>=0&&H<=w.width-Z&&Q>=0&&Q<=w.height-$){const ze=fe.getBoundFramebuffer(z.READ_FRAMEBUFFER);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Re);const qe=w.textures[ye],ut=qe.format,Ne=qe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ye);const at=Vl(qe);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(H,Q,Z,$,me.convert(ut),me.convert(Ne),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(z.READ_FRAMEBUFFER,ze);const Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wd(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Nt),z.deleteSync(Tt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,Q=0){const Z=Math.pow(2,-Q),$=Math.floor(w.image.width*Z),Se=Math.floor(w.image.height*Z),Ie=H!==null?H.x:0,ye=H!==null?H.y:0;Ge.setTexture2D(w,0),fe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ie,ye,$,Se),fe.unbindTexture()},this.copyTextureToTexture=function(w,H,Q=null,Z=null,$=0,Se=0){let Ie,ye,Re,ze,qe,ut,Ne,at,Nt;const Tt=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(Q!==null)Ie=Q.max.x-Q.min.x,ye=Q.max.y-Q.min.y,Re=Q.isBox3?Q.max.z-Q.min.z:1,ze=Q.min.x,qe=Q.min.y,ut=Q.isBox3?Q.min.z:0;else{const pt=Math.pow(2,-$);Ie=Math.floor(w.width*pt),ye=Math.floor(w.height*pt),w.isDataArrayTexture?Re=Tt.depth:w.isData3DTexture?Re=Math.floor(Tt.depth*pt):Re=1,ze=0,qe=0,ut=0}Z!==null?(Ne=Z.x,at=Z.y,Nt=Z.z):(Ne=0,at=0,Nt=0);const At=me.convert(H.format),Qt=me.convert(H.type);let De;H.isData3DTexture?(Ge.setTexture3D(H,0),De=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ge.setTexture2DArray(H,0),De=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(H,0),De=z.TEXTURE_2D),fe.activeTexture(z.TEXTURE0),fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),fe.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const rn=fe.getParameter(z.UNPACK_ROW_LENGTH),xt=fe.getParameter(z.UNPACK_IMAGE_HEIGHT),Ni=fe.getParameter(z.UNPACK_SKIP_PIXELS),jt=fe.getParameter(z.UNPACK_SKIP_ROWS),us=fe.getParameter(z.UNPACK_SKIP_IMAGES);fe.pixelStorei(z.UNPACK_ROW_LENGTH,Tt.width),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt.height),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),fe.pixelStorei(z.UNPACK_SKIP_ROWS,qe),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,ut);const _i=w.isDataArrayTexture||w.isData3DTexture,Fi=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){const pt=He.get(w),Zt=He.get(H),An=He.get(pt.__renderTarget),Rt=He.get(Zt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,An.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Wt=0;Wt<Re;Wt++)_i&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(w).__webglTexture,$,ut+Wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(H).__webglTexture,Se,Nt+Wt)),z.blitFramebuffer(ze,qe,ze+Ie,qe+ye,Ne,at,Ne+Ie,at+ye,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||He.has(w)){const pt=He.get(w),Zt=He.get(H);fe.bindFramebuffer(z.READ_FRAMEBUFFER,B),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let An=0;An<Re;An++)_i?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pt.__webglTexture,$,ut+An):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,$),Fi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.__webglTexture,Se,Nt+An):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Zt.__webglTexture,Se),$!==0?z.blitFramebuffer(ze,qe,ze+Ie,qe+ye,Ne,at,Ne+Ie,at+ye,z.COLOR_BUFFER_BIT,z.NEAREST):Fi?z.copyTexSubImage3D(De,Se,Ne,at,Nt+An,ze,qe,Ie,ye):z.copyTexSubImage2D(De,Se,Ne,at,ze,qe,Ie,ye);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(De,Se,Ne,at,Nt,Ie,ye,Re,At,Qt,Tt.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(De,Se,Ne,at,Nt,Tt.width,Tt.height,Re,At,Tt.data):z.texSubImage3D(De,Se,Ne,at,Nt,Ie,ye,Re,At,Qt,Tt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,Ne,at,Ie,ye,At,Qt,Tt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,Ne,at,Tt.width,Tt.height,At,Tt.data):z.texSubImage2D(z.TEXTURE_2D,Se,Ne,at,Ie,ye,At,Qt,Tt);fe.pixelStorei(z.UNPACK_ROW_LENGTH,rn),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ni),fe.pixelStorei(z.UNPACK_SKIP_ROWS,jt),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,us),Se===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&z.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ge.setTextureCube(w,0):w.isData3DTexture?Ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ge.setTexture2DArray(w,0):Ge.setTexture2D(w,0),fe.unbindTexture()},this.resetState=function(){q=0,k=0,j=null,fe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}function E(i,e,t){return i+(e-i)*t}function nl(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function Ex(i){const e=(i%1+1)%1;if(e<.45){const t=e/.45;return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}if(e<.55)return 1;if(e<.95){const t=(e-.55)/.4;return 1-(t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2)}return 0}function Rx(i){const e=(i%1+1)%1;return e<.45?0:e<.55?1:e<.95?2:3}const Px={front:{position:{x:.24,y:1.24,z:3.15},target:{x:0,y:.96,z:0}},"three-quarter":{position:{x:1.98,y:1.32,z:2.76},target:{x:0,y:.86,z:0}},side:{position:{x:.22,y:1.15,z:2.95},target:{x:0,y:.88,z:0}},"floor-low":{position:{x:.15,y:.86,z:2.52},target:{x:0,y:.34,z:0}},"floor-three-quarter":{position:{x:1.42,y:1.08,z:2.25},target:{x:0,y:.38,z:0}}},C={torsoLength:.46,neckHeadOffset:.21,shoulderHalfWidth:.19,hipHalfWidth:.11,upperArm:.28,forearm:.26,thigh:.42,shin:.4,footLength:.16,footSoleY:.045,handFloorY:.045,rollerRadius:.075};function a(i,e,t){return{x:i,y:e,z:t}}function We(i,e){return{x:i.x+e.x,y:i.y+e.y,z:i.z+e.z}}function St(i,e){return{x:i.x-e.x,y:i.y-e.y,z:i.z-e.z}}function Qe(i,e){return{x:i.x*e,y:i.y*e,z:i.z*e}}function gn(i,e){return i.x*e.x+i.y*e.y+i.z*e.z}function di(i,e){return{x:i.y*e.z-i.z*e.y,y:i.z*e.x-i.x*e.z,z:i.x*e.y-i.y*e.x}}function mi(i){return Math.hypot(i.x,i.y,i.z)}function Lx(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function Le(i,e={x:0,y:1,z:0}){const t=mi(i);return t<1e-6?e:{x:i.x/t,y:i.y/t,z:i.z/t}}function et(i,e,t){return{x:E(i.x,e.x,t),y:E(i.y,e.y,t),z:E(i.z,e.z,t)}}function fh(i,e,t){return Math.max(e,Math.min(t,i))}function Pl(i,e,t,n,r){const s=St(e,i),o=mi(s),l=Math.abs(t-n)+.01,c=t+n-.008,h=fh(o,l,c),u=Le(s,a(0,-1,0)),d=gn(r,u);let f=St(r,Qe(u,d));if(mi(f)<1e-4){const R=Math.abs(u.y)<.9?a(0,1,0):a(0,0,1);f=di(u,R)}const p=Le(f,a(0,0,1)),_=fh((t*t+h*h-n*n)/(2*t*h),-1,1),M=t*_,g=Math.sqrt(Math.max(0,t*t-M*M)),m=We(We(i,Qe(u,M)),Qe(p,g)),A=We(i,Qe(u,h));return{mid:m,end:A}}function V(i,e,t,n=a(1,0,0)){const{mid:r,end:s}=Pl(i,e,C.upperArm,C.forearm,t);return{shoulder:i,elbow:r,hand:s,dumbbellAxis:Le(n,a(1,0,0))}}function G(i,e,t,n){const{mid:r,end:s}=Pl(i,e,C.thigh,C.shin,t),o=Le(n,a(0,0,1)),l=We(s,Qe(o,C.footLength));return{hip:i,knee:r,ankle:s,toe:{x:l.x,y:Math.max(.02,l.y),z:l.z}}}function Ht(i){const e=i.pelvisY??.85,t=i.pelvisZ??0,n=i.torsoForwardZ??0,r=i.stanceHalfW??.16,s=a(0,e,t),o=a(0,e+Math.sqrt(Math.max(.04,C.torsoLength**2-n**2)),t+n),l=a(0,o.y+C.neckHeadOffset,o.z+n*.2),c=a(C.shoulderHalfWidth,o.y-.02,o.z),h=a(-.19,o.y-.02,o.z),u=a(C.hipHalfWidth,s.y-.02,s.z),d=a(-.11,s.y-.02,s.z),f=a(r,C.footSoleY,.02),p=a(-r,C.footSoleY,.02);return{pelvis:s,chest:o,head:l,headForward:a(0,0,1),leftArm:V(c,i.leftHand,i.leftPole,i.leftDumbbellAxis),rightArm:V(h,i.rightHand,i.rightPole,i.rightDumbbellAxis),leftLeg:G(u,f,a(.25,0,1),a(.18,0,.98)),rightLeg:G(d,p,a(-.25,0,1),a(-.18,0,.98)),cameraPreset:i.cameraPreset,prop:i.prop}}function wt(i,e,t,n){return{pelvis:i,chest:e,head:t,headForward:Le(n,a(1,0,0)),lShoulder:a(e.x,e.y-.01,e.z-C.shoulderHalfWidth),rShoulder:a(e.x,e.y-.01,e.z+C.shoulderHalfWidth),lHip:a(i.x,i.y-.01,i.z-C.hipHalfWidth),rHip:a(i.x,i.y-.01,i.z+C.hipHalfWidth)}}function Fe(i){const{pelvis:e,chest:t,head:n}=i,r=Le(St(t,e),a(0,1,0)),s=Le(i.pelvisForward,a(0,0,1)),o=Le(i.chestForward??s,s),l=Le(i.headForward??o,o),c=Le(di(r,s),a(0,0,-1)),h=Le(di(r,o),c),u=C.shoulderHalfWidth,d=C.hipHalfWidth;return{pelvis:e,chest:t,head:n,headForward:l,lShoulder:We(t,Qe(h,u)),rShoulder:We(t,Qe(h,-u)),lHip:We(e,Qe(c,d)),rHip:We(e,Qe(c,-d))}}const Cx={"overhead-press":["leftHand","rightHand"],"bent-row":["leftHand","rightHand"],"bicep-curl":["leftHand","rightHand"],"lateral-raise":["leftHand","rightHand"],"front-raise":["leftHand","rightHand"],"tricep-extension":["midHand"],squat:["pelvis"],rdl:["leftHand","rightHand"],"reverse-lunge":["pelvis","leftAnkle"],"floor-press":["leftHand","rightHand"],"glute-bridge":["pelvis"],crunch:["chest"],"leg-raise":["leftAnkle","rightAnkle"],"russian-twist":["midHand"],"dead-bug":["rightHand","leftAnkle"],"plank-tap":["leftHand","rightHand"],"push-up":["chest"],"bird-dog":["rightHand","leftAnkle"],superman:["rightHand","rightAnkle"],"band-pull-apart":["leftHand","rightHand"],"band-row":["leftHand","rightHand"],"band-bicep-curl":["leftHand","rightHand"],"band-kickback":["rightAnkle"],"wall-sit":[],"wall-pushup":["chest"],"wall-angels":["leftHand","rightHand"],"roller-thoracic":["head"],"roller-quad":["pelvis"],"roller-glute":["pelvis"],"roller-core-march":["leftKnee","rightKnee"],"pilates-hundred":["leftHand","rightHand"],"single-leg-stretch":["leftAnkle","rightAnkle"],"swan-prep":["chest"],"side-leg-lift":["leftAnkle"],"spine-twist":["leftHand","rightHand"],"clam-shell":["leftKnee"],swimming:["rightHand","leftAnkle"],"cat-cow":["chest"],"worlds-greatest-stretch":["rightHand"],"childs-pose":["chest"],"arm-circles":["leftHand","rightHand"],"torso-twist":["leftHand","rightHand"],"overhead-reach":["leftHand","rightHand"],"cross-body-stretch":["rightHand"],"chest-opener":["leftHand","rightHand"],"hip-circles":["pelvis"],"knee-hug-march":["rightKnee"],"quad-stretch":["rightAnkle"],"hamstring-fold":["leftHand","rightHand"],"cobra-stretch":["chest"],"tricep-stretch":["leftHand","rightHand"],"lunge-and-reach":["leftHand","rightHand"],"table-twist":["rightHand","pelvis"],"glute-stretch":["leftKnee","rightAnkle"],"leg-swings":["rightAnkle"],"jumping-jacks":["leftHand","rightHand"],"forearm-plank":[],"knee-pushup":["chest"],"diamond-pushup":["chest"],"wide-pushup":["chest"],"pike-pushup":["head"],"archer-pushup":["chest"],"spiderman-pushup":["chest","rightKnee"],"sphinx-pushup":["chest"],inchworm:["leftHand","pelvis"],"commando-plank":["chest"],burpee:["leftHand","pelvis"],sprawl:["pelvis","leftHand"],"high-knees":["rightKnee","leftHand"],"squat-jump":["pelvis","leftHand"],"forward-lunge":["pelvis","rightKnee"],"split-lunge":["pelvis","leftHand"],"side-lunge":["pelvis","rightKnee"],"cossack-squat":["pelvis","rightKnee"],"pistol-squat":["pelvis","rightAnkle"],"calf-raise":["head","pelvis"],standup:["chest","pelvis"],"single-leg-bridge":["pelvis","rightAnkle"],"mountain-climber":["rightKnee","rightAnkle"],situp:["chest","head"],"bicycle-crunch":["leftAnkle","rightAnkle"],jackknife:["leftHand","leftAnkle"],"flutter-kicks":["leftAnkle","rightAnkle"],"side-plank":[],"side-plank-twist":["leftHand"],"hollow-hold":[],"bear-crawl":["leftHand","rightHand"],"crab-reach":["rightHand","pelvis"],"hammer-curl":["leftHand","rightHand"],"arnold-press":["leftHand","rightHand"],"db-push-press":["leftHand","rightHand"],"floor-fly":["leftHand","rightHand"],"db-pullover":["midHand"],"rear-delt-fly":["leftHand","rightHand"],"upright-row":["leftHand","rightHand"],"db-shrug":["leftHand","rightHand"],"tricep-kickback":["leftHand","rightHand"],"skull-crusher":["leftHand","rightHand"],"single-arm-row":["rightHand"],"renegade-row":["leftHand","rightHand"],"goblet-squat":["pelvis"],"sumo-squat":["pelvis"],"db-front-squat":["pelvis"],"db-forward-lunge":["pelvis","rightAnkle"],"db-side-lunge":["pelvis"],"split-squat":["pelvis"],"single-leg-rdl":["leftAnkle","rightHand"],"db-calf-raise":["pelvis"],"db-thruster":["leftHand","rightHand","pelvis"],woodchopper:["midHand"]};function Ix(i,e){switch(e){case"leftHand":return i.leftArm.hand;case"rightHand":return i.rightArm.hand;case"midHand":return Qe(We(i.leftArm.hand,i.rightArm.hand),.5);case"leftKnee":return i.leftLeg.knee;case"rightKnee":return i.rightLeg.knee;case"leftAnkle":return i.leftLeg.ankle;case"rightAnkle":return i.rightLeg.ankle;case"pelvis":return i.pelvis;case"chest":return i.chest;case"head":return i.head}}function Dx(i,e,t=18){const n=i[e]??i["overhead-press"],r=Cx[e]??[];if(r.length===0||t<2)return[];const s=r.map(()=>[]);for(let o=0;o<t;o+=1){const l=o/(t-1),c=n.computePose(l,l*.5);for(let h=0;h<r.length;h+=1)s[h].push(Ix(c,r[h]))}return s.filter(o=>{let l=0;for(let c=1;c<o.length;c+=1)l+=Lx(o[c-1],o[c]);return l>=.05})}const Nx={"forearm-plank":{id:"forearm-plank",cameraPreset:"floor-low",computePose:i=>{const e=E(0,.008,i),t=.095,n=a(-.06,.281+e,0),r=a(n.x+Math.cos(t)*C.torsoLength,n.y+Math.sin(t)*C.torsoLength,0),s=a(r.x+Math.cos(t-.04)*C.neckHeadOffset,r.y+Math.sin(t-.04)*C.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(Math.sin(t),-Math.cos(t),0),headForward:a(Math.sin(t-.04),-Math.cos(t-.04),0)}),l=o.lShoulder.x+C.forearm,c=n.x-.81;return{...o,leftArm:V(o.lShoulder,a(l,C.handFloorY,-.19),a(-.7,-.7,0)),rightArm:V(o.rShoulder,a(l,C.handFloorY,C.shoulderHalfWidth),a(-.7,-.7,0)),leftLeg:G(o.lHip,a(c,.075,-.11),a(0,-1,0),a(-.25,-.97,0)),rightLeg:G(o.rHip,a(c,.075,.11),a(0,-1,0),a(-.25,-.97,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"single-leg-bridge":{id:"single-leg-bridge",cameraPreset:"floor-low",computePose:i=>{const e=a(-.4,.1,0),t=a(E(.06,.04,i),E(.09,.33,i),0),n=a(E(-.6,-.57,i),E(.108,.26,i),0),r=wt(t,e,n,a(.2,.98,0)),s=et(a(.54,C.footSoleY,.15),a(.56,.78,.15),i),o=Le(et(a(1,0,0),a(.7,.71,0),i));return{...r,leftArm:V(r.lShoulder,a(.06,.06,-.26),a(0,-.3,-1)),rightArm:V(r.rShoulder,a(.06,.06,.26),a(0,-.3,1)),leftLeg:G(r.lHip,a(.54,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,s,a(-.2,.98,0),o),cameraPreset:"floor-low",prop:{kind:"none"}}}},"mountain-climber":{id:"mountain-climber",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.32,.53,0),t=a(.13,.48,0),n=a(-.52,.58,0),r=Fe({pelvis:t,chest:e,head:n,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),s=a(E(.86,.32,i),E(.08,.3,i)+.06*Math.sin(Math.PI*i),-.15),o=a(-.96,-.25,0),l=Le(et(a(-.2,-.98,0),a(-.4,-.92,0),i));return{...r,leftArm:V(r.lShoulder,a(-.32,C.handFloorY,.23),a(.65,.35,.7)),rightArm:V(r.rShoulder,a(-.32,C.handFloorY,-.23),a(.65,.35,-.7)),leftLeg:G(r.lHip,a(.86,.08,.14),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(r.rHip,s,o,l),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},situp:{id:"situp",cameraPreset:"floor-low",computePose:i=>{const e=E(Math.PI-.14,Math.PI/2+.25,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=a(.05,.1,0),l=a(o.x+.45*t,o.y+.45*n,0),c=a(l.x+.2*t,l.y+.2*n,0),h=Fe({pelvis:o,chest:l,head:c,pelvisForward:a(r,s,0),headForward:a(r,s,0)}),u=l.x+E(.22,.48,i),d=l.y+E(.26,.02,i);return{...h,leftArm:V(h.lShoulder,a(u,d,-.22),a(-.25,-.1,-.96)),rightArm:V(h.rShoulder,a(u,d,.22),a(-.25,-.1,.96)),leftLeg:G(h.lHip,a(.54,C.footSoleY,-.16),a(0,1,0),a(1,0,0)),rightLeg:G(h.rHip,a(.54,C.footSoleY,.16),a(0,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"bicycle-crunch":{id:"bicycle-crunch",cameraPreset:"floor-low",computePose:i=>{const e=a(.05,.09,0),t=a(-.37,.24,0),n=a(-.54,.35,0),r=E(-.36,.36,i),s=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(.32,.94,0),chestForward:Le(a(.32,.94,r)),headForward:Le(a(.32,.94,r*.85))}),o=a(-.48,.37,-.22+r*.12),l=a(-.48,.37,.22+r*.12),c=et(a(.84,.24,-.14),a(.36,.44,-.14),i),h=et(a(.36,.44,.14),a(.84,.24,.14),i);return{...s,leftArm:V(s.lShoulder,o,a(.15,.25,-.95)),rightArm:V(s.rShoulder,l,a(.15,.25,.95)),leftLeg:G(s.lHip,c,a(-.2,.98,0),a(.5,.86,0)),rightLeg:G(s.rHip,h,a(-.2,.98,0),a(.5,.86,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},jackknife:{id:"jackknife",cameraPreset:"floor-low",computePose:i=>{const e=E(Math.PI-.14,Math.PI/2+.42,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=a(.05,.09,0),l=a(o.x+.45*t,o.y+.45*n,0),c=a(l.x+.2*t,l.y+.2*n,0),h=Fe({pelvis:o,chest:l,head:c,pelvisForward:a(r,s,0),headForward:a(r,s,0)}),u=E(Math.PI-.28,.42,i),d=l.x+Math.cos(u)*.48,f=l.y+Math.sin(u)*.48,p=E(.84,.5,i),_=E(.18,.74,i),M=Le(et(a(.25,.97,0),a(.7,.71,0),i));return{...h,leftArm:V(h.lShoulder,a(d,f,-.2),a(-.2,.1,-.97)),rightArm:V(h.rShoulder,a(d,f,.2),a(-.2,.1,.97)),leftLeg:G(h.lHip,a(p,_,-.13),a(-.2,.98,0),M),rightLeg:G(h.rHip,a(p,_,.13),a(-.2,.98,0),M),cameraPreset:"floor-low",prop:{kind:"none"}}}},"flutter-kicks":{id:"flutter-kicks",cameraPreset:"floor-low",computePose:i=>{const e=a(.05,.09,0),t=a(-.4,.1,0),n=a(-.58,.16,0),r=wt(e,t,n,a(.15,.99,0)),s=a(.84,E(.16,.44,i),-.14),o=a(.84,E(.44,.16,i),.14);return{...r,leftArm:V(r.lShoulder,a(.08,.06,-.25),a(0,-.3,-1)),rightArm:V(r.rShoulder,a(.08,.06,.25),a(0,-.3,1)),leftLeg:G(r.lHip,s,a(-.1,.99,0),a(.35,.94,0)),rightLeg:G(r.rHip,o,a(-.1,.99,0),a(.35,.94,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"side-plank":{id:"side-plank",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,.015,i),t=.28,n=a(.02,.34+e,0),r=a(n.x-Math.cos(t)*C.torsoLength,n.y+Math.sin(t)*C.torsoLength,0),s=a(r.x-Math.cos(t)*C.neckHeadOffset,r.y+Math.sin(t)*C.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),headForward:a(0,0,1)});return{...o,leftArm:V(o.lShoulder,a(o.lShoulder.x,o.lShoulder.y+.5,.02),a(.2,.1,-.95)),rightArm:V(o.rShoulder,a(o.rShoulder.x,C.handFloorY,.25),a(0,-.95,-.3)),leftLeg:G(o.lHip,a(.75,.14,.12),a(0,0,1),a(.05,0,1)),rightLeg:G(o.rHip,a(.77,.06,-.02),a(0,0,1),a(.05,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"side-plank-twist":{id:"side-plank-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const t=a(.02,.35,0),n=a(t.x-Math.cos(.28)*C.torsoLength,t.y+Math.sin(.28)*C.torsoLength,0),r=a(n.x-Math.cos(.28)*C.neckHeadOffset,n.y+Math.sin(.28)*C.neckHeadOffset,0),s=E(0,1.02,i),o=s*.65,l=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),chestForward:a(0,-Math.sin(s),Math.cos(s)),headForward:a(0,-Math.sin(o),Math.cos(o))}),c=Math.sin(Math.PI*i)*.34,h=a(E(l.lShoulder.x,-.05,i),E(l.lShoulder.y+.46,.2,i),E(.04,-.18,i)+c);return{...l,leftArm:V(l.lShoulder,h,a(-.2,.4,.9)),rightArm:V(l.rShoulder,a(l.rShoulder.x,C.handFloorY,.22),a(0,-.95,-.3)),leftLeg:G(l.lHip,a(.75,.14,.12),a(0,0,1),a(.05,0,1)),rightLeg:G(l.rHip,a(.77,.06,-.02),a(0,0,1),a(.05,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"hollow-hold":{id:"hollow-hold",cameraPreset:"floor-low",computePose:i=>{const e=E(.32,.36,i),t=e+.3,n=a(.04,.09,0),r=a(n.x-Math.cos(e)*C.torsoLength,n.y+Math.sin(e)*C.torsoLength,0),s=a(r.x-Math.cos(t)*C.neckHeadOffset,r.y+Math.sin(t)*C.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(Math.sin(e),Math.cos(e),0),headForward:a(.72,.69,0)}),l=E(.28,.32,i);return{...o,leftArm:V(o.lShoulder,a(o.lShoulder.x-.44,o.lShoulder.y+.23,-.17),a(0,-.8,-.6)),rightArm:V(o.rShoulder,a(o.rShoulder.x-.44,o.rShoulder.y+.23,.17),a(0,-.8,.6)),leftLeg:G(o.lHip,a(.81,l,-.1),a(-.2,.98,0),a(.95,.3,0)),rightLeg:G(o.rHip,a(.81,l,.1),a(-.2,.98,0),a(.95,.3,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"bear-crawl":{id:"bear-crawl",cameraPreset:"floor-low",computePose:i=>{const e=E(-.04,.04,i),t=a(-.22+e,.51,0),n=a(t.x+C.torsoLength,.52,0),r=a(n.x+C.neckHeadOffset,.51,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,-1,0),headForward:a(.15,-.98,0)}),o=Math.sin(Math.PI*i)*.045,l=E(.19,.31,i),c=E(.28,.2,i),h=E(-.52,-.6,i),u=E(-.6,-.5,i);return{...s,leftArm:V(s.lShoulder,a(l,C.handFloorY+o,-.19),a(-.7,.35,-.6)),rightArm:V(s.rShoulder,a(c,C.handFloorY,.19),a(-.7,.35,.6)),leftLeg:G(s.lHip,a(h,.08,-.13),a(.95,-.3,0),a(-.2,-.98,0)),rightLeg:G(s.rHip,a(u,.08+o,.13),a(.95,-.3,0),a(-.2,-.98,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}},Fx={"split-lunge":{id:"split-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=.56+e*.31,n=a(0,t,.02),r=a(0,t+.45,n.z+E(.04,.04,i)-e*.03),s=a(0,r.y+.2,r.z+.02),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),l=a(.24,t+E(.32,.08,i),E(.3,-.2,i)),c=a(-.24,t+E(.08,.32,i),E(-.2,.3,i)),h=E(-.32,.34,i),u=E(.34,-.32,i),d=e*.048,f=C.footSoleY+d+(1-i)*.055,p=C.footSoleY+d+i*.055,_=-e*.35;return{...o,matAxis:"z",leftArm:V(o.lShoulder,l,a(.2,-.45,-.86)),rightArm:V(o.rShoulder,c,a(-.2,-.45,-.86)),leftLeg:G(o.lHip,a(.15,f,h),a(.05,.1,1),a(0,_,.94)),rightLeg:G(o.rHip,a(-.15,p,u),a(-.05,.1,1),a(0,_,.94)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"side-lunge":{id:"side-lunge",cameraPreset:"front",computePose:i=>{const e=et(a(0,.8,0),a(-.26,.56,-.08),i),t=a(e.x,e.y+.44,e.z+E(.01,.12,i)),n=a(t.x,t.y+.2,t.z+E(.01,.05,i)),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=t.z+E(.2,.36,i),o=t.y-.12;return{...r,leftArm:V(r.lShoulder,a(e.x+.16,o,s),a(.45,-.65,-.6)),rightArm:V(r.rShoulder,a(e.x-.16,o,s),a(-.45,-.65,-.6)),leftLeg:G(r.lHip,a(.4,C.footSoleY,0),a(.15,.1,1),a(.1,0,.99)),rightLeg:G(r.rHip,a(-.4,C.footSoleY,0),a(-.2,.1,1),a(-.1,0,.99)),cameraPreset:"front",prop:{kind:"none"}}}},"cossack-squat":{id:"cossack-squat",cameraPreset:"front",computePose:i=>{const e=et(a(0,.77,0),a(-.33,.47,-.1),i),t=a(e.x,e.y+.44,e.z+E(.01,.14,i)),n=a(t.x,t.y+.2,t.z+E(.01,.05,i)),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=t.z+E(.22,.46,i),o=t.y-.08;return{...r,leftArm:V(r.lShoulder,a(e.x+.18,o,s),a(.45,-.6,-.65)),rightArm:V(r.rShoulder,a(e.x-.18,o,s),a(-.45,-.6,-.65)),leftLeg:G(r.lHip,a(.45,C.footSoleY,0),a(.2,.1,1),a(.2,0,.98)),rightLeg:G(r.rHip,a(-.45,C.footSoleY,0),a(-.25,.1,1),a(-.2,0,.98)),cameraPreset:"front",prop:{kind:"none"}}}},"pistol-squat":{id:"pistol-squat",cameraPreset:"three-quarter",computePose:i=>{const e=et(a(.06,.86,0),a(.08,.48,-.1),i),t=a(e.x,e.y+.44,e.z+E(.02,.14,i)),n=a(t.x,t.y+.2,t.z+E(.01,.05,i)),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=t.z+E(.32,.5,i),o=t.y-.06,l=et(a(-.14,.14,.22),a(-.14,.36,.66),i);return{...r,leftArm:V(r.lShoulder,a(e.x+.18,o,s),a(.4,-.6,-.68)),rightArm:V(r.rShoulder,a(e.x-.18,o,s),a(-.4,-.6,-.68)),leftLeg:G(r.lHip,a(.12,C.footSoleY,0),a(.05,.1,1),a(0,0,1)),rightLeg:G(r.rHip,l,a(0,.35,.94),a(0,.75,.66)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"calf-raise":{id:"calf-raise",cameraPreset:"three-quarter",computePose:i=>{const e=E(.84,.91,i),t=a(0,e,0),n=a(0,e+.45,0),r=a(0,e+.65,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),o=E(C.footSoleY,.09,i),l=Le(et(a(0,0,1),a(0,-.35,.94),i));return{...s,leftArm:V(s.lShoulder,a(.24,e+.04,.08),a(.7,-.3,-.65)),rightArm:V(s.rShoulder,a(-.24,e+.04,.08),a(-.7,-.3,-.65)),leftLeg:G(s.lHip,a(.14,o,0),a(0,.1,1),l),rightLeg:G(s.rHip,a(-.14,o,0),a(0,.1,1),l),cameraPreset:"three-quarter",prop:{kind:"none"}}}},standup:{id:"standup",cameraPreset:"three-quarter",computePose:i=>{const e=E(Math.PI-.35,Math.PI/2,i),t=Math.cos(e),n=Math.sin(e),r=Math.sin(e),s=-Math.cos(e),o=et(a(-.02,.14,0),a(.42,.86,0),i),l=a(o.x+.45*t,o.y+.45*n,0),c=a(l.x+.2*t,l.y+.2*n,0),h=Fe({pelvis:o,chest:l,head:c,pelvisForward:a(r,s,0),headForward:a(r,s,0)}),u=l.x+E(.28,.34,i),d=l.y+E(.12,-.1,i),f=Le(a(r,s,0));return{...h,leftArm:V(h.lShoulder,a(u,d,-.2),a(-.4,-.5,-.75)),rightArm:V(h.rShoulder,a(u,d,.2),a(-.4,-.5,.75)),leftLeg:G(h.lHip,a(.42,C.footSoleY,-.16),f,a(1,0,0)),rightLeg:G(h.rHip,a(.42,C.footSoleY,.16),f,a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"crab-reach":{id:"crab-reach",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(E(-.02,.06,i),E(.19,.42,i),0),t=E(.7,.12,i),n=a(e.x-Math.cos(t)*C.torsoLength,e.y+Math.sin(t)*C.torsoLength,0),r=a(n.x-Math.cos(t)*C.neckHeadOffset*.45,n.y+Math.max(.16,Math.sin(t)*C.neckHeadOffset),0),s=a(Math.sin(t),Math.cos(t),0),o=E(0,.36,i),l=We(Qe(s,Math.cos(o)),a(0,0,Math.sin(o))),c=We(Qe(l,.8),a(.32,.22,.14)),h=Fe({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:l,headForward:c}),u=a(E(-.36,-.42,i),C.handFloorY,-.18),d=E(-.38,1.5,i),f=a(h.rShoulder.x+Math.cos(d)*.36,h.rShoulder.y+Math.sin(d)*.44,h.rShoulder.z+E(.16,-.08,i));return{...h,leftArm:V(h.lShoulder,u,a(-.75,.1,-.65)),rightArm:V(h.rShoulder,f,a(-.25,-.35,.9)),leftLeg:G(h.lHip,a(.54,C.footSoleY,-.14),a(.35,.94,0),a(1,0,0)),rightLeg:G(h.rHip,a(.54,C.footSoleY,.14),a(.35,.94,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}}},Ux={"knee-pushup":{id:"knee-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.04,i),t=E(.5,.22,i),n=E(.32,.19,i),r=a(-.28+e,t,0),s=a(.14+e,n,0),o=a(-.48+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),c=E(.84,.86,i),h=E(.16,.18,i);return{...l,leftArm:V(l.lShoulder,a(-.28,C.handFloorY,.24),a(.65,.35,.7)),rightArm:V(l.rShoulder,a(-.28,C.handFloorY,-.24),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(c,h,.13),a(-.15,-.98,0),a(.95,.25,0)),rightLeg:G(l.rHip,a(c,h,-.13),a(-.15,-.98,0),a(.95,.25,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"diamond-pushup":{id:"diamond-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.06,i),t=E(.53,.24,i),n=E(.42,.2,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:V(l.lShoulder,a(-.3,C.handFloorY,.08),a(.82,.35,.45)),rightArm:V(l.rShoulder,a(-.3,C.handFloorY,-.08),a(.82,.35,-.45)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"wide-pushup":{id:"wide-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.07,i),t=E(.52,.24,i),n=E(.42,.2,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:V(l.lShoulder,a(-.32,C.handFloorY,.32),a(.45,.35,.82)),rightArm:V(l.rShoulder,a(-.32,C.handFloorY,-.32),a(.45,.35,-.82)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"pike-pushup":{id:"pike-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(.58,.86,i),t=a(E(.16,.04,i),E(.76,.66,i),0),n=a(t.x-Math.cos(e)*C.torsoLength,t.y-Math.sin(e)*C.torsoLength,0),r=a(n.x-Math.cos(e)*C.neckHeadOffset,n.y-Math.sin(e)*C.neckHeadOffset,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(Math.sin(e),-Math.cos(e),0),headForward:a(Math.sin(e),-Math.cos(e),0)});return{...s,leftArm:V(s.lShoulder,a(-.3,C.handFloorY,.24),a(.72,.35,.58)),rightArm:V(s.rShoulder,a(-.3,C.handFloorY,-.24),a(.72,.35,-.58)),leftLeg:G(s.lHip,a(.62,.08,.13),a(-.5,-.85,0),a(-.5,-.86,0)),rightLeg:G(s.rHip,a(.62,.08,-.13),a(-.5,-.85,0),a(-.5,-.86,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"archer-pushup":{id:"archer-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.05,i),t=E(0,-.2,i),n=E(.52,.29,i),r=E(.42,.25,i),s=a(-.32+e,n,t),o=a(.13+e,r,t*.72),l=a(-.52+e,n+.05,t),c=Fe({pelvis:o,chest:s,head:l,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...c,leftArm:V(c.lShoulder,a(-.32,C.handFloorY,.4),a(.85,.45,.25)),rightArm:V(c.rShoulder,a(-.32,C.handFloorY,-.4),a(.65,.35,-.7)),leftLeg:G(c.lHip,a(.86,.08,.16),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(c.rHip,a(.86,.08,-.16),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"spiderman-pushup":{id:"spiderman-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.06,i),t=E(.55,.26,i),n=E(.43,.22,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),c=et(a(.86,.08,-.13),a(.24,.16,-.22),i),h=Le(et(a(0,-.35,-.94),a(-.62,.25,-.74),i)),u=Le(et(a(-.2,-.98,0),a(.7,-.4,-.58),i));return{...l,leftArm:V(l.lShoulder,a(-.32,C.handFloorY,.24),a(.65,.35,.7)),rightArm:V(l.rShoulder,a(-.32,C.handFloorY,-.24),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,c,h,u),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"sphinx-pushup":{id:"sphinx-pushup",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.07,i),t=E(.52,.26,i),n=E(.41,.21,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:V(l.lShoulder,a(-.37,C.handFloorY,.2),a(.92,.2,.2)),rightArm:V(l.rShoulder,a(-.37,C.handFloorY,-.2),a(.92,.2,-.2)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},inchworm:{id:"inchworm",cameraPreset:"floor-three-quarter",computePose:i=>{const e=et(a(.46,.77,0),a(.06,.3,0),i),t=E(.52,-.14,i),n=-Math.cos(t),r=-Math.sin(t),s=a(e.x+.45*n,e.y+.45*r,0),o=a(s.x+.2*n,s.y+.2*r,0),l=Fe({pelvis:e,chest:s,head:o,pelvisForward:a(-r,n,0),headForward:a(-r,n,0)}),c=s.x;return{...l,leftArm:V(l.lShoulder,a(c,C.handFloorY,.23),a(.65,.35,.7)),rightArm:V(l.rShoulder,a(c,C.handFloorY,-.23),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(.8,.08,.16),a(-.3,-.95,0),a(-.3,-.95,0)),rightLeg:G(l.rHip,a(.8,.08,-.16),a(-.3,-.95,0),a(-.3,-.95,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"commando-plank":{id:"commando-plank",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.05,i),t=E(.52,.28,i),n=E(.41,.23,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)}),c=E(-.32,-.39,Math.pow(i,1.15)),h=E(-.32,-.39,Math.pow(i,.85));return{...l,leftArm:V(l.lShoulder,a(c,C.handFloorY,.21),a(.92,.2,.2)),rightArm:V(l.rShoulder,a(h,C.handFloorY,-.21),a(.92,.2,-.2)),leftLeg:G(l.lHip,a(.86,.08,.14),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.14),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}}},Ox={"jumping-jacks":{id:"jumping-jacks",cameraPreset:"front",computePose:i=>{const e=Math.sin(Math.PI*i)*.065,t=E(.84,.79,i)+e*1.35,n=a(0,t,0),r=a(0,t+.45,0),s=a(0,t+.65,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),l=E(-1.28,1.28,i),c=.5,h=a(o.lShoulder.x+Math.cos(l)*c,o.lShoulder.y+Math.sin(l)*c,.07),u=a(o.rShoulder.x-Math.cos(l)*c,o.rShoulder.y+Math.sin(l)*c,.07),d=E(.13,.33,i),f=C.footSoleY+e,p=-Math.sin(Math.PI*i)*.35;return{...o,leftArm:V(o.lShoulder,h,a(.25,-.2,-.95)),rightArm:V(o.rShoulder,u,a(-.25,-.2,-.95)),leftLeg:G(o.lHip,a(d,f,0),a(.2,.1,1),a(.15,p,.92)),rightLeg:G(o.rHip,a(-d,f,0),a(-.2,.1,1),a(-.15,p,.92)),cameraPreset:"front",prop:{kind:"none"}}}},burpee:{id:"burpee",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=E(Math.PI/2,Math.PI-.14,i),n=Math.cos(t),r=Math.sin(t),s=-Math.sin(t),o=Math.cos(t),l=et(a(-.08,.87,0),a(.08,.32,0),i),c=a(l.x+.45*n,l.y+.45*r,0),h=a(c.x+.2*n,c.y+.2*r,0),u=Fe({pelvis:l,chest:c,head:h,pelvisForward:a(s,o,0),headForward:a(s,o,0)}),d=E(-.22,-.36,i)-.14*e,f=E(1.28,C.handFloorY,i),p=E(.19,.23,i),_=E(-.08,.74,i),M=E(C.footSoleY,.08,i),g=Le(a(s,o,0)),m=Le(et(a(-1,0,0),a(-.2,-.98,0),i));return{...u,leftArm:V(u.lShoulder,a(d,f,p),a(.55,.25,.8)),rightArm:V(u.rShoulder,a(d,f,-p),a(.55,.25,-.8)),leftLeg:G(u.lHip,a(_,M,.15),g,m),rightLeg:G(u.rHip,a(_,M,-.15),g,m),cameraPreset:"three-quarter",prop:{kind:"none"}}}},sprawl:{id:"sprawl",cameraPreset:"three-quarter",computePose:i=>{const e=1-(1-i)*(1-i),t=i*i,n=Math.PI/2-.08+e*.66+t*(Math.PI-.14-(Math.PI/2-.08+.66)),r=Math.cos(n),s=Math.sin(n),o=-Math.sin(n),l=Math.cos(n),c=a(-.08+e*.12+t*.04,.84-e*.36-t*.14,0),h=a(c.x+.45*r,c.y+.45*s,0),u=a(h.x+.2*r,h.y+.2*s,0),d=Fe({pelvis:c,chest:h,head:u,pelvisForward:a(o,l,0),headForward:a(o,l,0)}),f=E(-.22,-.34,e),p=E(1.08,C.handFloorY,i),_=E(.2,.23,e),M=E(-.08,.74,t),g=E(C.footSoleY,.08,t),m=Le(et(a(-.95,.3,0),a(-.25,-.97,0),t)),A=Le(et(a(-1,0,0),a(-.2,-.98,0),t));return{...d,leftArm:V(d.lShoulder,a(f,p,_),a(.55,.25,.8)),rightArm:V(d.rShoulder,a(f,p,-_),a(.55,.25,-.8)),leftLeg:G(d.lHip,a(M,g,.16),m,A),rightLeg:G(d.rHip,a(M,g,-.16),m,A),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"high-knees":{id:"high-knees",cameraPreset:"three-quarter",computePose:i=>{const e=E(.86,.87,i),t=a(0,e,0),n=a(0,e+.45,.02),r=a(0,e+.65,.03),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),o=a(.24,E(.92,1.24,i),E(-.12,.28,i)),l=a(-.24,E(1.18,.92,i),E(.24,-.14,i)),c=et(a(-.13,C.footSoleY,-.02),a(-.13,.42,.24),i),h=Le(et(a(0,0,1),a(0,-.35,.94),i));return{...s,leftArm:V(s.lShoulder,o,a(.18,-.5,-.85)),rightArm:V(s.rShoulder,l,a(-.18,-.5,-.85)),leftLeg:G(s.lHip,a(.13,C.footSoleY,0),a(0,.1,1),a(0,0,1)),rightLeg:G(s.rHip,c,a(0,.25,1),h),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"squat-jump":{id:"squat-jump",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(Math.PI*i),t=et(a(0,.52,-.14),a(0,.89,0),i),n=et(a(0,.92,.04),a(0,1.34,0),i),r=et(a(0,1.11,.11),a(0,1.54,0),i),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),o=E(.24,.22,i),l=E(.68,1.72,i),c=E(-.08,.1,i)+.22*e,h=C.footSoleY+e*.042,u=-e*.3;return{...s,leftArm:V(s.lShoulder,a(o,l,c),a(.35,-.25,-.9)),rightArm:V(s.rShoulder,a(-o,l,c),a(-.35,-.25,-.9)),leftLeg:G(s.lHip,a(.18,h,0),a(.15,.1,1),a(.1,u,.94)),rightLeg:G(s.rHip,a(-.18,h,0),a(-.15,.1,1),a(-.1,u,.94)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"forward-lunge":{id:"forward-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=et(a(0,.79,0),a(0,.56,.08),i),t=a(0,e.y+.45,e.z+E(.01,.04,i)),n=a(0,t.y+.2,t.z+.02),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),headForward:a(0,0,1)}),s=a(.24,E(.95,.86,i),E(.06,.24,i)),o=a(-.24,E(.95,.86,i),E(.06,.24,i));return{...r,leftArm:V(r.lShoulder,s,a(.22,-.5,-.85)),rightArm:V(r.rShoulder,o,a(-.22,-.5,-.85)),leftLeg:G(r.lHip,a(.15,E(C.footSoleY,.11,i),-.32),a(.05,.1,1),a(0,0,1)),rightLeg:G(r.rHip,a(-.15,C.footSoleY,.34),a(-.05,.15,1),a(0,0,1)),cameraPreset:"three-quarter",prop:{kind:"none"}}}}},Hx={"goblet-squat":{id:"goblet-squat",cameraPreset:"three-quarter",computePose:i=>{const e=E(.85,.48,i),t=E(0,-.2,i),n=E(.02,.13,i),s=e+Math.sqrt(Math.max(.04,.46**2-n**2))-.1,o=t+n+.24;return Ht({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.22,leftHand:a(.075,s,o),rightHand:a(-.075,s,o),leftPole:a(.42,-.82,.36),rightPole:a(-.42,-.82,.36),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1}})}},"sumo-squat":{id:"sumo-squat",cameraPreset:"front",computePose:i=>{const e=E(.81,.48,i),t=E(0,-.15,i),n=E(.02,.14,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=Math.max(.28,r-.48),o=t+n+.18;return Ht({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.34,leftHand:a(.08,s,o),rightHand:a(-.08,s,o),leftPole:a(.75,-.15,-.62),rightPole:a(-.75,-.15,-.62),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:1}})}},"db-front-squat":{id:"db-front-squat",cameraPreset:"three-quarter",computePose:i=>{const e=E(.85,.48,i),t=E(0,-.2,i),n=E(.02,.13,i),s=e+Math.sqrt(Math.max(.04,.46**2-n**2))+.04,o=t+n+.18;return Ht({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:a(.22,s,o),rightHand:a(-.22,s,o),leftPole:a(.32,-.58,.74),rightPole:a(-.32,-.58,.74),leftDumbbellAxis:a(0,0,1),rightDumbbellAxis:a(0,0,1),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},"db-forward-lunge":{id:"db-forward-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(-.18,.08,i),E(.85,.54,i),0),t=a(e.x+E(0,.05,i),e.y+.455,0),n=a(t.x+.02,t.y+C.neckHeadOffset,0),r=wt(e,t,n,a(1,0,0)),s=a(-.24,E(C.footSoleY,.09,i),-.12),o=a(E(-.12,.36,i),C.footSoleY+Math.sin(i*Math.PI)*.05,.12),l=Math.max(.24,t.y-.48);return{...r,leftArm:V(r.lShoulder,a(e.x+.03,l,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:V(r.rShoulder,a(e.x+.03,l,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(r.lHip,s,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,o,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"db-side-lunge":{id:"db-side-lunge",cameraPreset:"front",computePose:i=>{const e=E(0,-.28,i),t=E(.8,.56,i),n=E(0,-.14,i),r=E(.02,.16,i),s=t+Math.sqrt(Math.max(.04,.46**2-r**2)),o=a(e,t,n),l=a(e,s,n+r),c=a(e,s+C.neckHeadOffset,n+r+.02),h=Fe({pelvis:o,chest:l,head:c,pelvisForward:a(0,0,1)}),u=Math.max(.32,s-.46),d=n+r+.14;return{...h,leftArm:V(h.lShoulder,a(e+.24,u,d),a(.45,-.2,-.85),a(0,0,1)),rightArm:V(h.rShoulder,a(e-.24,u,d),a(-.45,-.2,-.85),a(0,0,1)),leftLeg:G(h.lHip,a(.41,C.footSoleY,0),a(.25,.08,.96),a(0,0,1)),rightLeg:G(h.rHip,a(-.41,C.footSoleY,0),a(-.25,.08,.96),a(0,0,1)),cameraPreset:"front",prop:{kind:"dumbbells",count:2}}}},"split-squat":{id:"split-squat",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(-.02,-.04,i),E(.8,.5,i),0),t=a(e.x+.03,e.y+.455,0),n=a(t.x+.02,t.y+C.neckHeadOffset,0),r=wt(e,t,n,a(1,0,0)),s=a(.26,C.footSoleY,.13),o=a(-.34,E(.09,.1,i),-.13),l=Math.max(.24,t.y-.48);return{...r,leftArm:V(r.lShoulder,a(e.x+.03,l,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:V(r.rShoulder,a(e.x+.03,l,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(r.lHip,o,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,s,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"single-leg-rdl":{id:"single-leg-rdl",cameraPreset:"side",computePose:i=>{const e=E(.08,1.32,i),t=a(E(-.02,-.1,i),E(.85,.8,i),0),n=a(t.x+Math.sin(e)*C.torsoLength,t.y+Math.cos(e)*C.torsoLength,0),r=a(n.x+Math.sin(e)*C.neckHeadOffset,n.y+Math.cos(e)*C.neckHeadOffset,0),s=wt(t,n,r,a(Math.cos(e),-Math.sin(e)*.7,0)),o=E(.08,1.3,i),l=.8,c=a(s.lHip.x-Math.sin(o)*l,Math.max(C.footSoleY+.02,s.lHip.y-Math.cos(o)*l),-.12),h=a(Math.cos(o),-Math.sin(o),0),u=n.x+.02,d=Math.max(.28,n.y-.5);return{...s,leftArm:V(s.lShoulder,a(u,d,-.19),a(-.5,.2,-.8),a(0,0,1)),rightArm:V(s.rShoulder,a(u,d,.19),a(-.5,.2,.8),a(0,0,1)),leftLeg:G(s.lHip,c,h,h),rightLeg:G(s.rHip,a(0,C.footSoleY,.12),a(1,.08,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"db-calf-raise":{id:"db-calf-raise",cameraPreset:"side",computePose:i=>{const e=E(0,.075,i),t=e*.25,n=a(-.02+t,.85+e,0),r=a(-.01+t,1.31+e,0),s=a(t,1.52+e,0),o=wt(n,r,s,a(1,0,0)),l=E(0,.02,i),c=C.footSoleY+e,h=i*.52,u=a(Math.cos(h),-Math.sin(h),0),d=r.y-.5;return{...o,leftArm:V(o.lShoulder,a(n.x+.02,d,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:V(o.rShoulder,a(n.x+.02,d,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(o.lHip,a(l,c,-.13),a(1,.05,0),u),rightLeg:G(o.rHip,a(l,c,.13),a(1,.05,0),u),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"db-thruster":{id:"db-thruster",cameraPreset:"three-quarter",computePose:i=>{const e=E(.5,.85,i),t=E(-.19,0,i),n=E(.13,.02,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=E(.26,.22,i),o=E(r+.04,r+.47,i),l=E(t+n+.16,.04,i);return Ht({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:a(s,o,l),rightHand:a(-s,o,l),leftPole:a(.7,-.55,.42),rightPole:a(-.7,-.55,.42),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},woodchopper:{id:"woodchopper",cameraPreset:"front",computePose:i=>{const e=E(.74,.85,i),t=E(-.08,0,i),n=E(.1,.02,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=E(-.42,.42,i),o=a(0,e,t),l=a(0,r,t+n),c=a(0,r+C.neckHeadOffset,t+n+.02),h=Fe({pelvis:o,chest:l,head:c,pelvisForward:Le(a(Math.sin(s*.35),0,Math.cos(s*.35))),chestForward:Le(a(Math.sin(s),0,Math.cos(s))),headForward:Le(a(Math.sin(s*.85),E(-.12,.12,i),Math.cos(s*.85)))}),u=a(E(-.24,.24,i),E(.84,1.52,i),.28),d=We(u,a(.06,.03,.01)),f=We(u,a(-.06,-.03,-.01));return{...h,leftArm:V(h.lShoulder,d,a(.45,-.8,.25),a(1,0,0)),rightArm:V(h.rShoulder,f,a(-.45,-.8,.25),a(1,0,0)),leftLeg:G(h.lHip,a(.24,C.footSoleY,0),a(.15,.08,.98),a(0,0,1)),rightLeg:G(h.rHip,a(-.24,C.footSoleY,0),a(-.15,.08,.98),a(0,0,1)),cameraPreset:"front",prop:{kind:"dumbbells",count:1}}}}};function ph(i){const e=Le(St(i.hand,i.elbow),a(0,-1,0));return Le(a(0,e.z,-e.y),a(0,0,1))}const Bx={"hammer-curl":{id:"hammer-curl",cameraPreset:"three-quarter",computePose:i=>{const e=E(.18,2.38,i),t=1.01,n=E(.01,.08,i),r=C.forearm,s=a(E(.26,.23,i),t-Math.cos(e)*r,n+Math.sin(e)*r),o=a(E(-.26,-.23,i),t-Math.cos(e)*r,n+Math.sin(e)*r),l=Ht({leftHand:s,rightHand:o,leftPole:a(.25,-.65,-.7),rightPole:a(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}});return l.leftArm.dumbbellAxis=ph(l.leftArm),l.rightArm.dumbbellAxis=ph(l.rightArm),l}},"arnold-press":{id:"arnold-press",cameraPreset:"three-quarter",computePose:i=>{const e=nl(0,.55,i),t=nl(.25,1,i),n=E(.21,.34,e)-t*.1,r=E(1.36,1.81,t),s=E(.26,.04,e),o=e*Math.PI*.42,l=a(Math.cos(o),0,Math.sin(o)),c=a(-Math.cos(o),0,Math.sin(o));return Ht({leftHand:a(n,r,s),rightHand:a(-n,r,s),leftPole:a(E(.28,.72,e),-.78,E(.35,-.25,e)),rightPole:a(E(-.28,-.72,e),-.78,E(.35,-.25,e)),leftDumbbellAxis:l,rightDumbbellAxis:c,cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},"db-push-press":{id:"db-push-press",cameraPreset:"three-quarter",computePose:i=>{const e=E(.73,.85,i),t=E(.27,.22,i),n=E(1.24,1.81,i),r=E(.09,.04,i);return Ht({pelvisY:e,stanceHalfW:.17,leftHand:a(t,n,r),rightHand:a(-t,n,r),leftPole:a(E(.65,.55,i),-.78,E(.15,-.25,i)),rightPole:a(E(-.65,-.55,i),-.78,E(.15,-.25,i)),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(-1,0,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},"floor-fly":{id:"floor-fly",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(.22,1.46,i),o=.5,l=t.y+.06+Math.sin(s)*o,c=.16+Math.cos(s)*o;return{...r,leftArm:V(r.lShoulder,a(-.37,l,-c),a(.1,-.92,-.35),a(1,0,0)),rightArm:V(r.rShoulder,a(-.37,l,c),a(.1,-.92,.35),a(1,0,0)),leftLeg:G(r.lHip,a(.54,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,C.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"db-pullover":{id:"db-pullover",cameraPreset:"floor-low",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(1.45,2.72,i),o=.525,l=t.x+Math.cos(s)*o,c=Math.max(.24,t.y+.06+Math.sin(s)*o);return{...r,leftArm:V(r.lShoulder,a(l,c,-.08),a(.2,-.45,-.86),a(0,0,1)),rightArm:V(r.rShoulder,a(l,c,.08),a(.2,-.45,.86),a(0,0,1)),leftLeg:G(r.lHip,a(.54,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,C.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"dumbbells",count:1}}}},"rear-delt-fly":{id:"rear-delt-fly",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.16,.81,0),t=a(.24,1.04,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=E(.16,1.48,i),o=.49,l=E(.24,.2,i),c=t.y-Math.cos(s)*o,h=.17+Math.sin(s)*o;return{...r,leftArm:V(r.lShoulder,a(l,c,-h),a(-.4,.82,-.4),a(1,0,0)),rightArm:V(r.rShoulder,a(l,c,h),a(-.4,.82,.4),a(1,0,0)),leftLeg:G(r.lHip,a(.02,C.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.02,C.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"upright-row":{id:"upright-row",cameraPreset:"front",computePose:i=>{const e=E(.15,.17,i),t=E(.79,1.24,i),n=E(.15,.19,i);return Ht({leftHand:a(e,t,n),rightHand:a(-e,t,n),leftPole:a(.86,E(.05,.55,i),-.22),rightPole:a(-.86,E(.05,.55,i),-.22),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(-1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"db-shrug":{id:"db-shrug",cameraPreset:"front",computePose:i=>{const e=E(0,.036,i),t=a(0,.85,0),n=a(0,1.31+e,0),r=a(0,1.52,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)}),o=.78+E(0,.075,i);return{...s,leftArm:V(s.lShoulder,a(.27,o,.02),a(.3,-.5,-.8),a(0,0,1)),rightArm:V(s.rShoulder,a(-.27,o,.02),a(-.3,-.5,-.8),a(0,0,1)),leftLeg:G(s.lHip,a(.16,C.footSoleY,0),a(0,0,1),a(0,0,1)),rightLeg:G(s.rHip,a(-.16,C.footSoleY,0),a(0,0,1),a(0,0,1)),cameraPreset:"front",prop:{kind:"dumbbells",count:2}}}},"tricep-kickback":{id:"tricep-kickback",cameraPreset:"side",computePose:i=>{const e=a(-.16,.81,0),t=a(.24,1.04,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=E(.12,1.48,i),o=-.02,l=.96,c=C.forearm,h=o-Math.sin(s)*c,u=l-Math.cos(s)*c;return{...r,leftArm:V(r.lShoulder,a(h,u,-.22),a(-.78,.62,-.18),a(0,0,1)),rightArm:V(r.rShoulder,a(h,u,.22),a(-.78,.62,.18),a(0,0,1)),leftLeg:G(r.lHip,a(.02,C.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.02,C.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"skull-crusher":{id:"skull-crusher",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(-.56,-.4,i),o=E(.28,.61,i),l=E(.2,.18,i);return{...r,leftArm:V(r.lShoulder,a(s,o,-l),a(.92,.34,-.16),a(1,0,0)),rightArm:V(r.rShoulder,a(s,o,l),a(.92,.34,.16),a(1,0,0)),leftLeg:G(r.lHip,a(.54,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,C.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"single-arm-row":{id:"single-arm-row",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.14,.78,0),t=a(.24,1.04,0),n=a(.41,1.16,0),r=wt(e,t,n,a(.82,-.5,0)),s=a(.22,.62,-.22),o=a(E(.24,.02,i),E(.54,.84,i),.24);return{...r,leftArm:V(r.lShoulder,s,a(-.4,.35,-.85),a(1,0,0)),rightArm:V(r.rShoulder,o,a(-.75,.65,.22),a(1,0,0)),leftLeg:G(r.lHip,a(.18,C.footSoleY,-.15),a(1,.15,0),a(1,0,0)),rightLeg:G(r.rHip,a(-.34,C.footSoleY,.16),a(1,.15,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1,hand:"right"}}}},"renegade-row":{id:"renegade-row",cameraPreset:"floor-three-quarter",computePose:(i,e)=>{const t=a(-.32,.54,0),n=a(.12,.44,0),r=a(-.52,.6,0),s=Fe({pelvis:n,chest:t,head:r,pelvisForward:a(0,-1,0),headForward:a(-.4,-.9,0)}),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,l=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,c=et(a(-.32,C.handFloorY,.2),a(-.08,.44,.25),o),h=et(a(-.32,C.handFloorY,-.2),a(-.08,.44,-.25),l);return{...s,leftArm:V(s.lShoulder,c,a(.82,.35,.3),a(1,0,0)),rightArm:V(s.rShoulder,h,a(.82,.35,-.3),a(1,0,0)),leftLeg:G(s.lHip,a(.86,.08,.22),a(0,-.5,.2),a(-.2,-.98,0)),rightLeg:G(s.rHip,a(.86,.08,-.22),a(0,-.5,-.2),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}}},kx={"floor-press":{id:"floor-press",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(.05,.09,0),t=a(-.41,.095,0),n=a(-.61,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(.32,.59,i),o=E(.26,.18,i);return{...r,leftArm:V(r.lShoulder,a(-.37,s,-o),a(.2,-.9,-.5),a(0,0,1)),rightArm:V(r.rShoulder,a(-.37,s,o),a(.2,-.9,.5),a(0,0,1)),leftLeg:G(r.lHip,a(.54,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,C.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"dumbbells",count:2}}}},"glute-bridge":{id:"glute-bridge",cameraPreset:"floor-low",computePose:i=>{const e=a(-.4,.1,0),t=a(E(.06,.04,i),E(.09,.33,i),0),n=a(E(-.6,-.57,i),E(.108,.26,i),0),r=wt(t,e,n,a(.2,.98,0));return{...r,leftArm:V(r.lShoulder,a(t.x-.04,t.y+.22,-.14),a(.05,-.9,-.4),a(0,0,1)),rightArm:V(r.rShoulder,a(t.x-.04,t.y+.22,.14),a(.05,-.9,.4),a(0,0,1)),leftLeg:G(r.lHip,a(.54,C.footSoleY,-.14),a(.15,1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.54,C.footSoleY,.14),a(.15,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"dumbbells",count:1}}}},crunch:{id:"crunch",cameraPreset:"floor-low",computePose:i=>{const e=E(.02,.72,i),t=a(.06,.09,0),n=a(t.x-Math.cos(e)*C.torsoLength,t.y+Math.sin(e)*C.torsoLength,0),r=a(n.x-Math.cos(e+.35)*C.neckHeadOffset,Math.max(.108,n.y+Math.sin(e+.35)*C.neckHeadOffset),0),s=wt(t,n,r,a(Math.sin(e+.3),.9,0));return{...s,leftArm:V(s.lShoulder,a(r.x+.03,r.y+.02,-.14),a(.3,.5,-.8)),rightArm:V(s.rShoulder,a(r.x+.03,r.y+.02,.14),a(.3,.5,.8)),leftLeg:G(s.lHip,a(.54,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(s.rHip,a(.54,C.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"leg-raise":{id:"leg-raise",cameraPreset:"floor-low",computePose:i=>{const e=a(-.08,.09,0),t=a(-.54,.095,0),n=a(-.74,.108,0),r=wt(e,t,n,a(0,1,0)),s=E(.12,1.46,i),o=.8,l=e.x+Math.cos(s)*o,c=Math.max(.11,e.y+Math.sin(s)*o),h=a(-Math.sin(s)*.4,Math.cos(s),0);return{...r,leftArm:V(r.lShoulder,a(-.05,C.handFloorY,-.22),a(0,.1,-1)),rightArm:V(r.rShoulder,a(-.05,C.handFloorY,.22),a(0,.1,1)),leftLeg:G(r.lHip,a(l,c,-.1),a(-.6,.8,0),h),rightLeg:G(r.rHip,a(l,c,.1),a(-.6,.8,0),h),cameraPreset:"floor-low",prop:{kind:"none"}}}},"russian-twist":{id:"russian-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(-.85,.85,i),t=a(0,.09,-.05),n=a(0,.42,-.36),r=a(0,.61,-.42),s=Le(a(0,.685,.728)),o=Le(We(a(Math.sin(e),0,0),a(0,s.y*Math.cos(e),s.z*Math.cos(e)))),l=Fe({pelvis:t,chest:n,head:r,pelvisForward:s,chestForward:o,headForward:Le(a(Math.sin(e*.6),-.1,Math.cos(e*.6)))}),c=a(Math.sin(e)*.32,.44,-.09+Math.cos(e)*.08),h=We(c,a(.06,.01,0)),u=We(c,a(-.06,-.01,0));return{...l,leftArm:V(l.lShoulder,h,a(.55,-.75,-.35),a(0,1,0)),rightArm:V(l.rShoulder,u,a(-.55,-.75,-.35),a(0,1,0)),leftLeg:G(l.lHip,a(.14,C.footSoleY,.56),a(.1,1,0),a(0,.75,.66)),rightLeg:G(l.rHip,a(-.14,C.footSoleY,.56),a(-.1,1,0),a(0,.75,.66)),cameraPreset:"floor-three-quarter",matAxis:"z",prop:{kind:"dumbbells",count:1}}}},"dead-bug":{id:"dead-bug",cameraPreset:"floor-low",computePose:i=>{const e=a(.06,.09,0),t=a(-.4,.095,0),n=a(-.6,.108,0),r=wt(e,t,n,a(0,1,0)),s=a(E(-.38,-.84,i),E(.6,.18,i),.18),o=a(-.38,.6,-.18),l=a(E(.42,.84,i),E(.42,.14,i),-.12),c=a(.42,.42,.12);return{...r,leftArm:V(r.lShoulder,o,a(.2,.3,-.9)),rightArm:V(r.rShoulder,s,a(-.1,-.4,.8)),leftLeg:G(r.lHip,l,a(-.15,1,0),a(.2,.98,0)),rightLeg:G(r.rHip,c,a(-.3,1,0),a(.8,.5,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"plank-tap":{id:"plank-tap",cameraPreset:"floor-three-quarter",computePose:(i,e)=>{const t=a(-.32,.54,0),n=a(.12,.44,0),r=a(-.52,.6,0),s=Fe({pelvis:n,chest:t,head:r,pelvisForward:a(0,-1,0),headForward:a(-.4,-.9,0)}),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,l=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,c=et(a(-.32,C.handFloorY,.19),a(-.34,.46,-.11),o),h=et(a(-.32,C.handFloorY,-.19),a(-.34,.46,.11),l);return{...s,leftArm:V(s.lShoulder,c,a(.45,-.82,.35)),rightArm:V(s.rShoulder,h,a(.45,-.82,-.35)),leftLeg:G(s.lHip,a(.86,.08,.16),a(0,-.5,.2),a(-.2,-.98,0)),rightLeg:G(s.rHip,a(.86,.08,-.16),a(0,-.5,-.2),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"push-up":{id:"push-up",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(0,-.07,i),t=E(.54,.22,i),n=E(.42,.18,i),r=a(-.32+e,t,0),s=a(.13+e,n,0),o=a(-.52+e,t+.05,0),l=Fe({pelvis:s,chest:r,head:o,pelvisForward:a(0,-1,0),headForward:a(-.3,-.95,0)});return{...l,leftArm:V(l.lShoulder,a(-.32,C.handFloorY,.24),a(.65,.35,.7)),rightArm:V(l.rShoulder,a(-.32,C.handFloorY,-.24),a(.65,.35,-.7)),leftLeg:G(l.lHip,a(.86,.08,.13),a(0,-1,0),a(-.2,-.98,0)),rightLeg:G(l.rHip,a(.86,.08,-.13),a(0,-1,0),a(-.2,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"bird-dog":{id:"bird-dog",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.22,.48,0),t=a(.24,.47,0),n=a(-.42,.53,0),r=Fe({pelvis:t,chest:e,head:n,pelvisForward:a(0,-1,0),headForward:a(-.5,-.85,0)}),s=et(a(-.22,C.handFloorY,-.18),a(-.74,.52,-.16),i),o=et(a(.56,C.footSoleY,.12),a(1.02,.5,.11),i);return{...r,leftArm:V(r.lShoulder,a(-.22,C.handFloorY,.18),a(.5,0,.8)),rightArm:V(r.rShoulder,s,a(.2,-.9,-.4)),leftLeg:G(r.lHip,o,a(-.2,-.95,0),a(.95,-.25,0)),rightLeg:G(r.rHip,a(.56,C.footSoleY,-.12),a(-.25,-.95,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},superman:{id:"superman",cameraPreset:"floor-low",computePose:i=>{const e=E(0,.17,i),t=a(.08,.09,0),n=a(-.37,.095+e,0),r=a(-.56,.115+e*1.35,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,-1,0),headForward:a(-.65,-.76,0)}),o=Math.max(C.handFloorY,.05+e*1.9),l=Math.max(C.footSoleY,.05+e*1.5);return{...s,leftArm:V(s.lShoulder,a(-.84,o,.22),a(0,-.3,.95)),rightArm:V(s.rShoulder,a(-.84,o,-.22),a(0,-.3,-.95)),leftLeg:G(s.lHip,a(.89,l,.13),a(0,-.9,.2),a(1,.2,0)),rightLeg:G(s.rHip,a(.89,l,-.13),a(0,-.9,-.2),a(1,.2,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}};function mh(i,e,t,n){return Fe({pelvis:i,chest:e,head:t,pelvisForward:n,chestForward:n,headForward:n})}const zx={"lunge-and-reach":{id:"lunge-and-reach",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(.12,-.05,i),E(.85,.56,i),0),t=a(e.x+E(0,-.02,i),e.y+.455,0),n=a(t.x+E(.02,-.01,i),t.y+C.neckHeadOffset,0),r=mh(e,t,n,a(1,E(0,.16,i),0)),s=a(.18,C.footSoleY,.12),o=a(E(.06,-.45,i),E(C.footSoleY,.095,i),-.12),l=E(-1.42,1.48,i),c=.48,h=t.x+Math.cos(l)*c*.72,u=t.y+Math.sin(l)*c;return{...r,leftArm:V(r.lShoulder,a(h,u,-.22),a(.2,-.35,-.92)),rightArm:V(r.rShoulder,a(h,u,.22),a(.2,-.35,.92)),leftLeg:G(r.lHip,o,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,s,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"table-twist":{id:"table-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(E(0,.05,i),E(.22,.38,i),0),t=E(.62,.18,i),n=a(e.x-Math.cos(t)*C.torsoLength,e.y+Math.sin(t)*C.torsoLength,0),r=a(n.x-Math.cos(t)*C.neckHeadOffset*.45,n.y+Math.max(.16,Math.sin(t)*C.neckHeadOffset),0),s=a(Math.sin(t),Math.cos(t),0),o=E(0,.42,i),l=We(Qe(s,Math.cos(o)),a(0,0,Math.sin(o))),c=We(Qe(l,.8),a(.35,.2,.15)),h=Fe({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:l,headForward:c}),u=a(E(-.38,-.42,i),C.handFloorY,-.18),d=E(-.55,1.32,i),f=a(h.rShoulder.x+Math.cos(d)*.34,h.rShoulder.y+Math.sin(d)*.42,h.rShoulder.z+E(.18,-.06,i));return{...h,leftArm:V(h.lShoulder,u,a(-.75,.1,-.65)),rightArm:V(h.rShoulder,f,a(-.25,-.35,.9)),leftLeg:G(h.lHip,a(.54,C.footSoleY,-.14),a(.35,.94,0),a(1,0,0)),rightLeg:G(h.rHip,a(.54,C.footSoleY,.14),a(.35,.94,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"glute-stretch":{id:"glute-stretch",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.04,.08,0),t=a(e.x-C.torsoLength,.08,0),n=a(t.x-C.neckHeadOffset,.09,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,1,0),chestForward:a(0,1,0),headForward:a(.22,.97,0)}),s=a(E(.52,.38,i),E(.14,.42,i),-.14),o=a(E(.18,.06,i),E(.46,.56,i),-.08),l=a(E(-.02,-.08,i),E(.24,.36,i),-.2),c=a(E(-.02,-.08,i),E(.24,.36,i),.08);return{...r,leftArm:V(r.lShoulder,l,a(.1,-.45,-.88)),rightArm:V(r.rShoulder,c,a(.1,-.45,.88)),leftLeg:G(r.lHip,s,a(.15,.98,-.08),a(.92,.38,0)),rightLeg:G(r.rHip,o,a(.12,.32,.94),a(.2,.95,-.2)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"leg-swings":{id:"leg-swings",cameraPreset:"side",computePose:(i,e)=>{const t=Math.sin(e*Math.PI*2),n=a(0,.86,0),r=a(-t*.025,1.32,0),s=a(r.x+.01,r.y+C.neckHeadOffset,0),o=mh(n,r,s,a(1,0,0)),l=t*.78,c=.77,h=a(o.rHip.x+Math.sin(l)*c,Math.max(.09,o.rHip.y-Math.cos(l)*c),.12);return{...o,leftArm:V(o.lShoulder,a(.04,.92,-.28),a(-.35,-.1,-.93)),rightArm:V(o.rShoulder,a(.04,.92,.28),a(-.35,-.1,.93)),leftLeg:G(o.lHip,a(0,C.footSoleY,-.12),a(1,.08,0),a(1,0,0)),rightLeg:G(o.rHip,h,a(Math.cos(l),Math.sin(l)*.3+.15,0),a(Math.cos(l),Math.sin(l)*.5,0)),cameraPreset:"side",prop:{kind:"none"}}}}};function gh(){const t=a(.04,.09,0),n=a(t.x-Math.cos(.36)*C.torsoLength,t.y+Math.sin(.36)*C.torsoLength,0),r=a(n.x-Math.cos(.68)*C.neckHeadOffset,n.y+Math.sin(.68)*C.neckHeadOffset,0);return Fe({pelvis:t,chest:n,head:r,pelvisForward:a(Math.sin(.36),Math.cos(.36),0),headForward:a(.72,.69,0)})}function _h(){const i=a(.02,.175,0),e=a(-.435,.24,0),t=a(-.64,.27,0),n=Fe({pelvis:i,chest:e,head:t,pelvisForward:a(0,0,1),headForward:a(0,0,1)});return{...n,leftArm:V(n.lShoulder,a(-.24,C.handFloorY,.22),a(.1,.7,.7)),rightArm:V(n.rShoulder,a(-.66,.16,.02),a(-.75,.25,.6))}}const Gx={"roller-core-march":{id:"roller-core-march",cameraPreset:"floor-three-quarter",computePose:i=>{const e=C.rollerRadius,t=e*2+.065,n=a(.03,t,0),r=a(n.x-C.torsoLength,t+.005,0),s=a(r.x-C.neckHeadOffset,t+.015,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,1,0),headForward:a(.15,.99,0)}),l=et(a(.5,C.footSoleY,-.14),a(.42,.52,-.13),i),c=et(a(.42,.52,.13),a(.5,C.footSoleY,.14),i);return{...o,leftArm:V(o.lShoulder,a(-.04,C.handFloorY,-.3),a(.1,.2,-1)),rightArm:V(o.rShoulder,a(-.04,C.handFloorY,.3),a(.1,.2,1)),leftLeg:G(o.lHip,l,a(-.15,1,0),a(.95,.25,0)),rightLeg:G(o.rHip,c,a(-.15,1,0),a(.95,.25,0)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:a(-.2,e,0),axis:"x",rollAngle:0}}}},"pilates-hundred":{id:"pilates-hundred",cameraPreset:"floor-low",computePose:i=>{const e=gh(),t=E(.14,.28,i);return{...e,leftArm:V(e.lShoulder,a(.13,t,-.22),a(0,-1,-.25)),rightArm:V(e.rShoulder,a(.13,t,.22),a(0,-1,.25)),leftLeg:G(e.lHip,a(.65,.62,-.09),a(-.6,.8,0),a(.76,.65,0)),rightLeg:G(e.rHip,a(.65,.62,.09),a(-.6,.8,0),a(.76,.65,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"single-leg-stretch":{id:"single-leg-stretch",cameraPreset:"floor-low",computePose:i=>{const e=gh(),t=a(E(.18,.76,i),E(.34,.45,i),-.11),n=a(E(.76,.18,i),E(.45,.34,i),.11),r=G(e.lHip,t,a(-.5,.86,0),a(.95,.3,0)),s=G(e.rHip,n,a(-.5,.86,0),a(.95,.3,0)),o=We(et(r.knee,r.ankle,.35),a(0,.09,-.09)),l=We(et(r.knee,r.ankle,.12),a(0,.11,.08)),c=We(et(s.knee,s.ankle,.12),a(0,.11,-.08)),h=We(et(s.knee,s.ankle,.35),a(0,.09,.09)),u=a(0,Math.sin(i*Math.PI)*.1,0),d=We(et(o,c,i),u),f=We(et(l,h,i),u);return{...e,leftArm:V(e.lShoulder,d,a(-.2,-.4,-.9)),rightArm:V(e.rShoulder,f,a(-.2,-.4,.9)),leftLeg:r,rightLeg:s,cameraPreset:"floor-low",prop:{kind:"none"}}}},"swan-prep":{id:"swan-prep",cameraPreset:"floor-low",computePose:i=>{const e=E(.05,.56,i),t=e+E(.05,.18,i),n=a(-.04,.085,0),r=a(n.x+Math.cos(e)*C.torsoLength,n.y+Math.sin(e)*C.torsoLength,0),s=a(r.x+Math.cos(t)*C.neckHeadOffset,r.y+Math.sin(t)*C.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,-1,0),chestForward:a(Math.sin(e),-Math.cos(e),0),headForward:a(Math.sin(t),-Math.cos(t),0)});return{...o,leftArm:V(o.lShoulder,a(.35,C.handFloorY,-.23),a(-.85,.45,-.25)),rightArm:V(o.rShoulder,a(.35,C.handFloorY,.23),a(-.85,.45,.25)),leftLeg:G(o.lHip,a(-.848,.055,-.11),a(0,-1,0),a(-1,-.1,0)),rightLeg:G(o.rHip,a(-.848,.055,.11),a(0,-1,0),a(-1,-.1,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"side-leg-lift":{id:"side-leg-lift",cameraPreset:"floor-three-quarter",computePose:i=>{const e=_h(),t=.805,n=E(-.04,.62,i),r=a(e.lHip.x+Math.cos(n)*t,e.lHip.y+Math.sin(n)*t,.02);return{...e,leftLeg:G(e.lHip,r,a(0,0,1),a(.05,0,1)),rightLeg:G(e.rHip,a(.81,.055,.02),a(0,0,1),a(.1,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"spine-twist":{id:"spine-twist",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(-.62,.62,i),t=a(0,.09,-.1),n=a(0,t.y+C.torsoLength,-.1),r=a(0,n.y+C.neckHeadOffset,-.1),s=a(Math.sin(e),0,Math.cos(e)),o=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,0,1),chestForward:s,headForward:s}),l=a(Math.cos(e),0,-Math.sin(e)),c=We(o.lShoulder,We(Qe(l,.525),a(0,.08,0))),h=We(o.rShoulder,We(Qe(l,-.525),a(0,.08,0))),u=a(-Math.sin(e)*.96,-.08,-Math.cos(e)*.96);return{...o,leftArm:V(o.lShoulder,c,u),rightArm:V(o.rShoulder,h,u),leftLeg:G(o.lHip,a(.14,.055,.71),a(0,1,0),a(0,.96,.28)),rightLeg:G(o.rHip,a(-.14,.055,.71),a(0,1,0),a(0,.96,.28)),cameraPreset:"floor-three-quarter",matAxis:"z",prop:{kind:"none"}}}},"clam-shell":{id:"clam-shell",cameraPreset:"floor-three-quarter",computePose:i=>{const e=_h(),t=E(.08,1.05,i),n=a(.14,Math.sin(t),Math.cos(t));return{...e,leftLeg:G(e.lHip,a(.34,.305,-.04),n,a(.2,Math.sin(t),Math.cos(t))),rightLeg:G(e.rHip,a(.32,.06,-.04),a(.15,-.05,1),a(.2,0,1)),cameraPreset:"floor-three-quarter",prop:{kind:"band",mode:"knees"}}}},swimming:{id:"swimming",cameraPreset:"floor-low",computePose:i=>{const e=a(-.04,.085,0),t=a(.415,.145,0),n=a(.62,.19,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,-1,0),chestForward:a(.13,-.99,0),headForward:a(.32,-.95,0)}),s=E(.11,.3,i),o=E(.3,.11,i),l=E(.27,.08,i),c=E(.08,.27,i);return{...r,leftArm:V(r.lShoulder,a(.92,s,-.17),a(0,-.45,-.89)),rightArm:V(r.rShoulder,a(.92,o,.17),a(0,-.45,.89)),leftLeg:G(r.lHip,a(-.835,l,-.11),a(0,-1,0),a(-.98,-.18,0)),rightLeg:G(r.rHip,a(-.835,c,.11),a(0,-1,0),a(-.98,-.18,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"cat-cow":{id:"cat-cow",cameraPreset:"floor-low",computePose:i=>{const e=a(E(-.26,-.24,i),E(.405,.412,i),0),t=E(-.14,-.02,i),n=a(e.x+Math.cos(t)*C.torsoLength,e.y+Math.sin(t)*C.torsoLength,0),r=E(.55,-.82,i),s=a(n.x+Math.cos(r)*C.neckHeadOffset,n.y+Math.sin(r)*C.neckHeadOffset,0),o=et(a(.88,-.47,0),a(-.55,-.84,0),i),l=Fe({pelvis:e,chest:n,head:s,pelvisForward:a(0,-1,0),chestForward:a(Math.sin(t),-Math.cos(t),0),headForward:o});return{...l,leftArm:V(l.lShoulder,a(.22,C.handFloorY,-.17),a(-.8,.1,-.55)),rightArm:V(l.rShoulder,a(.22,C.handFloorY,.17),a(-.8,.1,.55)),leftLeg:G(l.lHip,a(-.7,.055,-.13),a(.85,-.52,0),a(-1,0,0)),rightLeg:G(l.rHip,a(-.7,.055,.13),a(.85,-.52,0),a(-1,0,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"worlds-greatest-stretch":{id:"worlds-greatest-stretch",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.08,.29,-.02),t=E(.14,.24,i),n=a(e.x+Math.cos(t)*C.torsoLength,e.y+Math.sin(t)*C.torsoLength,-.02),r=a(n.x+Math.cos(t)*C.neckHeadOffset,n.y+Math.sin(t)*C.neckHeadOffset,-.02),s=a(Math.sin(t),-Math.cos(t),0),o=E(0,1.05,i),l=We(Qe(s,Math.cos(o)),a(0,0,Math.sin(o))),c=We(Qe(l,.85),a(0,E(0,.45,i),E(0,.25,i))),h=Fe({pelvis:e,chest:n,head:r,pelvisForward:s,chestForward:l,headForward:c}),u=E(-1.25,1.48,i),d=a(h.rShoulder.x+E(.02,-.04,i),Math.max(.16,h.rShoulder.y+Math.sin(u)*.48),h.rShoulder.z+Math.cos(u)*.46);return{...h,leftArm:V(h.lShoulder,a(.3,C.handFloorY,-.16),a(-.4,.2,-.85)),rightArm:V(h.rShoulder,d,a(-.92,-.25,-.25)),leftLeg:G(h.lHip,a(-.82,.06,-.14),a(.3,-.95,0),a(.2,-.98,0)),rightLeg:G(h.rHip,a(.34,C.footSoleY,.27),a(.62,.72,.32),a(.96,-.15,.2)),cameraPreset:"floor-three-quarter",prop:{kind:"none"}}}},"childs-pose":{id:"childs-pose",cameraPreset:"floor-low",computePose:i=>{const e=E(0,.055,i),t=a(-.3,.255,0),n=a(t.x+.458,.26+e,0),r=a(n.x+.195,.225+e*.45,0),s=Fe({pelvis:t,chest:n,head:r,pelvisForward:a(0,-1,0),chestForward:a(.01,-1,0),headForward:a(-.18,-.98,0)});return{...s,leftArm:V(s.lShoulder,a(E(.42,.45,i),C.handFloorY,-.18),a(0,-.25,-.97)),rightArm:V(s.rShoulder,a(E(.42,.45,i),C.handFloorY,.18),a(0,-.25,.97)),leftLeg:G(s.lHip,a(-.34,.055,-.12),a(.96,-.26,0),a(-1,.02,0)),rightLeg:G(s.rHip,a(-.34,.055,.12),a(.96,-.26,0),a(-1,.02,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}}},Vx={"band-pull-apart":{id:"band-pull-apart",cameraPreset:"front",computePose:i=>{const e=E(.18,.64,i),t=E(.49,.22,i);return Ht({leftHand:a(e,1.36,t),rightHand:a(-e,1.36,t),leftPole:a(.32,-.08,-.94),rightPole:a(-.32,-.08,-.94),cameraPreset:"front",prop:{kind:"band",mode:"hands"}})}},"band-row":{id:"band-row",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.16,.8,0),t=a(.24,1.03,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=a(E(.2,-.02,i),E(.56,.86,i),-.22),o=a(E(.2,-.02,i),E(.56,.86,i),.22);return{...r,leftArm:V(r.lShoulder,s,a(-.75,.65,-.25)),rightArm:V(r.rShoulder,o,a(-.75,.65,.25)),leftLeg:G(r.lHip,a(.02,C.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(.02,C.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"band",mode:"feet-to-hands"}}}},"band-bicep-curl":{id:"band-bicep-curl",cameraPreset:"three-quarter",computePose:i=>{const e=E(.12,2.34,i),t=1.01,n=E(.01,.08,i),r=C.forearm,s=a(E(.24,.21,i),t-Math.cos(e)*r,n+Math.sin(e)*r),o=a(E(-.24,-.21,i),t-Math.cos(e)*r,n+Math.sin(e)*r);return Ht({stanceHalfW:.2,leftHand:s,rightHand:o,leftPole:a(.25,-.65,-.7),rightPole:a(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"band",mode:"feet-to-hands"}})}},"band-kickback":{id:"band-kickback",cameraPreset:"floor-three-quarter",computePose:i=>{const e=a(-.22,.48,0),t=a(.24,.47,0),n=a(-.42,.53,0),r=Fe({pelvis:t,chest:e,head:n,pelvisForward:a(0,-1,0),headForward:a(-.4,-.9,0)}),s=et(a(.56,C.footSoleY,-.12),a(1,.58,-.12),i);return{...r,leftArm:V(r.lShoulder,a(-.22,C.handFloorY,.18),a(.5,0,.8)),rightArm:V(r.rShoulder,a(-.22,C.handFloorY,-.18),a(.5,0,-.8)),leftLeg:G(r.lHip,a(.56,C.footSoleY,.12),a(-.25,-.95,0),a(1,0,0)),rightLeg:G(r.rHip,s,a(-.15,-.95,0),a(.15,-.98,0)),cameraPreset:"floor-three-quarter",prop:{kind:"band",mode:"ankles"}}}},"wall-sit":{id:"wall-sit",cameraPreset:"three-quarter",computePose:i=>{const e=Math.sin(i*Math.PI)*.014,t=-.34,n=a(t+.11,.47+e,0),r=a(t+.1,.93+e,0),s=a(t+.12,1.14+e,0),o=wt(n,r,s,a(1,0,0));return{...o,leftArm:V(o.lShoulder,a(.18,.84+e,-.16),a(0,-1,-.3)),rightArm:V(o.rShoulder,a(.18,.84+e,.16),a(0,-1,.3)),leftLeg:G(o.lHip,a(.24,C.footSoleY,-.16),a(1,.25,0),a(1,0,0)),rightLeg:G(o.rHip,a(.24,C.footSoleY,.16),a(1,.25,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"wall",center:a(t,.95,0),normal:a(1,0,0)}}}},"wall-pushup":{id:"wall-pushup",cameraPreset:"three-quarter",computePose:i=>{const t=E(.22,.39,i),n=.25,r=a(n-Math.sin(t)*.82,C.footSoleY+Math.cos(t)*.82,0),s=a(r.x-Math.sin(t)*C.torsoLength,r.y+Math.cos(t)*C.torsoLength,0),o=a(s.x-Math.sin(t)*C.neckHeadOffset,s.y+Math.cos(t)*C.neckHeadOffset,0),l=Fe({pelvis:r,chest:s,head:o,pelvisForward:a(-1,0,0),chestForward:a(-1,0,0),headForward:a(-1,-.1,0)});return{...l,leftArm:V(l.lShoulder,a(-.42+.03,1.22,.22),a(.4,-.5,.8)),rightArm:V(l.rShoulder,a(-.42+.03,1.22,-.22),a(.4,-.5,-.8)),leftLeg:G(l.lHip,a(n,C.footSoleY,.14),a(-1,0,0),a(-1,0,0)),rightLeg:G(l.rHip,a(n,C.footSoleY,-.14),a(-1,0,0),a(-1,0,0)),cameraPreset:"three-quarter",prop:{kind:"wall",center:a(-.42,.95,0),normal:a(1,0,0)}}}},"wall-angels":{id:"wall-angels",cameraPreset:"front",computePose:i=>{const t=E(.45,.34,i),n=E(1.36,1.76,i);return Ht({pelvisY:.83,pelvisZ:-.16+.11,stanceHalfW:.17,leftHand:a(t,n,-.16+.06),rightHand:a(-t,n,-.16+.06),leftPole:a(.85,-.55,-.15),rightPole:a(-.85,-.55,-.15),cameraPreset:"front",prop:{kind:"wall",center:a(0,.95,-.16),normal:a(0,0,1)}})}},"roller-thoracic":{id:"roller-thoracic",cameraPreset:"floor-three-quarter",computePose:i=>{const t=C.rollerRadius,n=E(.32,-.2,i),r=a(.14,.09,0),s=a(-.22-.1,t*2+.07+Math.sin(n)*.16,0),o=a(s.x-Math.cos(n)*C.neckHeadOffset,Math.max(.11,s.y+Math.sin(n)*C.neckHeadOffset),0),l=wt(r,s,o,a(Math.sin(n+.35),.95,0));return{...l,leftArm:V(l.lShoulder,a(o.x+.04,o.y+.02,-.13),a(.2,.5,-.8)),rightArm:V(l.rShoulder,a(o.x+.04,o.y+.02,.13),a(.2,.5,.8)),leftLeg:G(l.lHip,a(.62,C.footSoleY,-.15),a(0,1,0),a(1,0,0)),rightLeg:G(l.rHip,a(.62,C.footSoleY,.15),a(0,1,0),a(1,0,0)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:a(-.22,t,0),axis:"z",rollAngle:i*1.1}}}},"roller-quad":{id:"roller-quad",cameraPreset:"floor-low",computePose:i=>{const e=E(-.16,.16,i),t=C.rollerRadius,n=a(-.34+e,.31,0),r=a(.11+e,.23,0),s=a(-.52+e,.35,0),o=Fe({pelvis:r,chest:n,head:s,pelvisForward:a(0,-1,0),headForward:a(-.5,-.85,0)});return{...o,leftArm:V(o.lShoulder,a(-.5+e,C.handFloorY,.16),a(.2,-1,.2)),rightArm:V(o.rShoulder,a(-.5+e,C.handFloorY,-.16),a(.2,-1,-.2)),leftLeg:G(o.lHip,a(.86+e,.14,.13),a(0,-1,0),a(.4,-.9,0)),rightLeg:G(o.rHip,a(.86+e,.14,-.13),a(0,-1,0),a(.4,-.9,0)),cameraPreset:"floor-low",prop:{kind:"foam-roller",position:a(.32,t,0),axis:"z",rollAngle:-e/t}}}},"roller-glute":{id:"roller-glute",cameraPreset:"floor-three-quarter",computePose:i=>{const e=E(-.12,.12,i),t=C.rollerRadius,n=a(.02+e,t*2+.08,0),r=a(-.2+e,n.y+.4,0),s=a(-.28+e,r.y+.19,0),o=wt(n,r,s,a(.95,-.2,0));return{...o,leftArm:V(o.lShoulder,a(-.34+e,C.handFloorY,-.18),a(-.5,.2,-.8)),rightArm:V(o.rShoulder,a(-.34+e,C.handFloorY,.18),a(-.5,.2,.8)),leftLeg:G(o.lHip,a(.5+e,C.footSoleY,-.14),a(.1,1,0),a(1,0,0)),rightLeg:G(o.rHip,a(.34+e,.42,.04),a(.2,.7,.7),a(.85,.35,-.38)),cameraPreset:"floor-three-quarter",prop:{kind:"foam-roller",position:a(.02,t,0),axis:"z",rollAngle:e/t}}}}},Wx={"overhead-press":{id:"overhead-press",cameraPreset:"front",computePose:i=>{const e=a(E(.32,.21,i),E(1.36,1.78,i),E(.12,.04,i)),t=a(E(-.32,-.21,i),E(1.36,1.78,i),E(.12,.04,i));return Ht({leftHand:e,rightHand:t,leftPole:a(.75,-.5,.35),rightPole:a(-.75,-.5,.35),leftDumbbellAxis:a(1,0,0),rightDumbbellAxis:a(1,0,0),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"bent-row":{id:"bent-row",cameraPreset:"three-quarter",computePose:i=>{const e=a(-.16,.8,0),t=a(.24,1.03,0),n=a(.41,1.15,0),r=wt(e,t,n,a(.85,-.45,0)),s=a(E(.24,.02,i),E(.55,.84,i),-.22),o=a(E(.24,.02,i),E(.55,.84,i),.22);return{...r,leftArm:V(r.lShoulder,s,a(-.75,.65,-.2),a(1,0,0)),rightArm:V(r.rShoulder,o,a(-.75,.65,.2),a(1,0,0)),leftLeg:G(r.lHip,a(-.04,C.footSoleY,-.14),a(1,.1,0),a(1,0,0)),rightLeg:G(r.rHip,a(-.04,C.footSoleY,.14),a(1,.1,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"bicep-curl":{id:"bicep-curl",cameraPreset:"three-quarter",computePose:i=>{const t=nl(.12,.82,i)*(Math.PI/2),n=E(.08,2.38,i),r=1.01,s=E(.01,.08,i),o=C.forearm,l=a(E(.26,.22,i),r-Math.cos(n)*o,s+Math.sin(n)*o),c=a(E(-.26,-.22,i),r-Math.cos(n)*o,s+Math.sin(n)*o),h=Ht({leftHand:l,rightHand:c,leftPole:a(.25,-.65,-.7),rightPole:a(-.25,-.65,-.7),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}),u=(d,f)=>{const p=Le(St(d.hand,d.elbow),a(0,-1,0)),_=Le(a(0,p.z,-p.y),a(0,0,1)),M=Le(Qe(di(_,p),f),a(f,0,0));return Le(We(Qe(M,Math.sin(t)),Qe(_,Math.cos(t))),a(f,0,0))};return h.leftArm.dumbbellAxis=u(h.leftArm,1),h.rightArm.dumbbellAxis=u(h.rightArm,-1),h}},"lateral-raise":{id:"lateral-raise",cameraPreset:"front",computePose:i=>{const e=E(.16,1.66,i),t=.51,n=a(.19+Math.sin(e)*t,1.32-Math.cos(e)*t,E(.05,.14,i)),r=a(-.19-Math.sin(e)*t,1.32-Math.cos(e)*t,E(.05,.14,i));return Ht({leftHand:n,rightHand:r,leftPole:a(.2,-.08,-.96),rightPole:a(-.2,-.08,-.96),leftDumbbellAxis:a(0,0,1),rightDumbbellAxis:a(0,0,1),cameraPreset:"front",prop:{kind:"dumbbells",count:2}})}},"front-raise":{id:"front-raise",cameraPreset:"three-quarter",computePose:(i,e)=>{const t=a(-.04,.85,0),n=a(-.03,1.31,0),r=a(-.01,1.52,0),s=wt(t,n,r,a(1,0,0)),o=e<.5?.5-.5*Math.cos(e*4*Math.PI):0,l=e>=.5?.5-.5*Math.cos((e-.5)*4*Math.PI):0,c=.535,h=E(.18,1.66,o),u=E(.18,1.66,l),d=n.x+Math.sin(h)*c,f=n.y-Math.cos(h)*c,p=n.x+Math.sin(u)*c,_=n.y-Math.cos(u)*c;return{...s,leftArm:V(s.lShoulder,a(d,f,-.18),a(0,-.18,-.96),a(0,0,1)),rightArm:V(s.rShoulder,a(p,_,.18),a(0,-.18,.96),a(0,0,1)),leftLeg:G(s.lHip,a(-.02,C.footSoleY,-.14),a(1,0,0),a(1,0,0)),rightLeg:G(s.rHip,a(-.02,C.footSoleY,.14),a(1,0,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}},"tricep-extension":{id:"tricep-extension",cameraPreset:"three-quarter",computePose:i=>{const e=a(.06,E(1.44,1.82,i),E(-.16,.02,i)),t=a(-.06,E(1.44,1.82,i),E(-.16,.02,i));return Ht({leftHand:e,rightHand:t,leftPole:a(.25,.7,.65),rightPole:a(-.25,.7,.65),leftDumbbellAxis:a(0,1,0),rightDumbbellAxis:a(0,1,0),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:1}})}},squat:{id:"squat",cameraPreset:"three-quarter",computePose:i=>{const e=E(.85,.49,i),t=E(0,-.22,i),n=E(.02,.18,i),r=e+Math.sqrt(Math.max(.04,.46**2-n**2)),s=Math.max(.28,r-.45);return Ht({pelvisY:e,pelvisZ:t,torsoForwardZ:n,stanceHalfW:.21,leftHand:a(.28,s,t+n+.08),rightHand:a(-.28,s,t+n+.08),leftPole:a(.45,-.2,-.85),rightPole:a(-.45,-.2,-.85),leftDumbbellAxis:a(0,0,1),rightDumbbellAxis:a(0,0,1),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}})}},rdl:{id:"rdl",cameraPreset:"side",computePose:i=>{const e=E(.08,1.32,i),t=a(E(-.02,-.24,i),E(.85,.78,i),0),n=a(t.x+Math.sin(e)*C.torsoLength,t.y+Math.cos(e)*C.torsoLength,0),r=a(n.x+Math.sin(e)*C.neckHeadOffset,n.y+Math.cos(e)*C.neckHeadOffset,0),s=wt(t,n,r,a(Math.cos(e),-Math.sin(e)*.7,0)),o=E(.06,.14,i),l=Math.max(.27,n.y-.5);return{...s,leftArm:V(s.lShoulder,a(o,l,-.17),a(-.5,.2,-.8),a(0,0,1)),rightArm:V(s.rShoulder,a(o,l,.17),a(-.5,.2,.8),a(0,0,1)),leftLeg:G(s.lHip,a(0,C.footSoleY,-.13),a(1,.08,0),a(1,0,0)),rightLeg:G(s.rHip,a(0,C.footSoleY,.13),a(1,.08,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"dumbbells",count:2}}}},"reverse-lunge":{id:"reverse-lunge",cameraPreset:"three-quarter",computePose:i=>{const e=a(E(.12,-.06,i),E(.85,.54,i),0),t=a(e.x+E(0,.05,i),e.y+.455,0),n=a(t.x+.02,t.y+C.neckHeadOffset,0),r=wt(e,t,n,a(1,0,0)),s=a(.16,C.footSoleY,.12),o=a(E(.06,-.46,i),E(C.footSoleY,.1,i),-.12),l=Math.max(.24,t.y-.48);return{...r,leftArm:V(r.lShoulder,a(e.x+.03,l,-.24),a(-.4,0,-.9),a(1,0,0)),rightArm:V(r.rShoulder,a(e.x+.03,l,.24),a(-.4,0,.9),a(1,0,0)),leftLeg:G(r.lHip,o,a(.65,-.75,0),a(.6,-.8,0)),rightLeg:G(r.rHip,s,a(1,.2,0),a(1,0,0)),cameraPreset:"three-quarter",prop:{kind:"dumbbells",count:2}}}}},Xx={"arm-circles":{id:"arm-circles",cameraPreset:"three-quarter",computePose:i=>{const e=i*Math.PI*2,t=1.36,n=.27,r=C.shoulderHalfWidth+.42,s=t+Math.sin(e)*n,o=Math.cos(e)*n;return Ht({stanceHalfW:.17,leftHand:a(r,s,o),rightHand:a(-r,s,o),leftPole:a(.28,-.08,-.94),rightPole:a(-.28,-.08,-.94),cameraPreset:"three-quarter",prop:{kind:"none"}})}},"torso-twist":{id:"torso-twist",cameraPreset:"three-quarter",computePose:i=>{const e=E(-.62,.62,i),t=Math.abs(e)/.62,n=a(0,.85,0),r=a(0,.85+C.torsoLength,0),s=a(0,r.y+C.neckHeadOffset,0),o=a(Math.sin(e),0,Math.cos(e)),l=a(Math.sin(e*.8),0,Math.cos(e*.8)),c=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,0,1),chestForward:o,headForward:l}),h=a(Math.cos(e),0,-Math.sin(e)),u=E(.24,.31,t),d=E(.26,.14,t),f=We(c.lShoulder,We(Qe(h,u),We(Qe(o,d),a(0,.02,0)))),p=We(c.rShoulder,We(Qe(h,-u),We(Qe(o,d),a(0,.02,0)))),_=We(Qe(h,.52),We(Qe(o,-.84),a(0,-.1,0))),M=We(Qe(h,-.52),We(Qe(o,-.84),a(0,-.1,0)));return{...c,leftArm:V(c.lShoulder,f,_),rightArm:V(c.rShoulder,p,M),leftLeg:G(c.lHip,a(.18,C.footSoleY,.02),a(.2,0,1),a(.15,0,.98)),rightLeg:G(c.rHip,a(-.18,C.footSoleY,.02),a(-.2,0,1),a(-.15,0,.98)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"overhead-reach":{id:"overhead-reach",cameraPreset:"front",computePose:i=>{const e=E(.16,2.94,i),t=.515,n=1.29,r=C.shoulderHalfWidth+Math.sin(e)*t,s=n-Math.cos(e)*t,o=E(.04,.08,i);return Ht({stanceHalfW:.17,leftHand:a(r,s,o),rightHand:a(-r,s,o),leftPole:a(.45,-.35,-.82),rightPole:a(-.45,-.35,-.82),cameraPreset:"front",prop:{kind:"none"}})}},"cross-body-stretch":{id:"cross-body-stretch",cameraPreset:"front",computePose:i=>{const e=E(.06,.28,i),t=E(.32,.23,i);return Ht({stanceHalfW:.16,leftHand:a(E(.14,.1,i),1.18,E(.32,.27,i)),rightHand:a(e,1.24,t),leftPole:a(.6,-.75,.25),rightPole:a(-.15,-.35,.92),cameraPreset:"front",prop:{kind:"none"}})}},"chest-opener":{id:"chest-opener",cameraPreset:"three-quarter",computePose:i=>{const e=E(.84,.98,i),t=E(-.18,-.34,i);return Ht({stanceHalfW:.16,torsoForwardZ:E(0,.04,i),leftHand:a(.05,e,t),rightHand:a(-.05,e,t),leftPole:a(.45,-.25,-.86),rightPole:a(-.45,-.25,-.86),cameraPreset:"three-quarter",prop:{kind:"none"}})}},"hip-circles":{id:"hip-circles",cameraPreset:"three-quarter",computePose:i=>{const e=i*Math.PI*2,t=Math.cos(e)*.12,n=Math.sin(e)*.1,r=a(t,.84,n),s=a(t*.25,.84+C.torsoLength,n*.25),o=a(s.x,s.y+C.neckHeadOffset,s.z),l=Fe({pelvis:r,chest:s,head:o,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)});return{...l,leftArm:V(l.lShoulder,a(r.x+.18,r.y+.06,r.z+.04),a(.92,-.15,-.35)),rightArm:V(l.rShoulder,a(r.x-.18,r.y+.06,r.z+.04),a(-.92,-.15,-.35)),leftLeg:G(l.lHip,a(.21,C.footSoleY,0),a(.16,0,.98),a(.12,0,.99)),rightLeg:G(l.rHip,a(-.21,C.footSoleY,0),a(-.16,0,.98),a(-.12,0,.99)),cameraPreset:"three-quarter",prop:{kind:"none"}}}},"knee-hug-march":{id:"knee-hug-march",cameraPreset:"three-quarter",computePose:i=>{const e=a(.03,.85,0),t=a(.02,.85+C.torsoLength,0),n=a(.02,t.y+C.neckHeadOffset,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)}),s=a(-.14,E(C.footSoleY,.44,i),E(.02,.24,i)),o=G(r.rHip,s,a(-.08,.22,.97),a(0,-.25,.96)),l=a(E(.24,o.knee.x+.06,i),E(.86,o.knee.y-.06,i),E(.05,o.knee.z+.06,i)),c=a(E(-.24,o.knee.x-.07,i),E(.86,o.knee.y-.06,i),E(.05,o.knee.z+.06,i));return{...r,leftArm:V(r.lShoulder,l,a(.55,-.45,-.35)),rightArm:V(r.rShoulder,c,a(-.55,-.45,-.35)),leftLeg:G(r.lHip,a(.14,C.footSoleY,0),a(.1,0,.99),a(.08,0,.99)),rightLeg:o,cameraPreset:"three-quarter",prop:{kind:"none"}}}},"quad-stretch":{id:"quad-stretch",cameraPreset:"three-quarter",computePose:i=>{const e=a(.04,.85,0),t=a(.03,.85+C.torsoLength,0),n=a(.03,t.y+C.neckHeadOffset,0),r=Fe({pelvis:e,chest:t,head:n,pelvisForward:a(0,0,1),chestForward:a(0,0,1),headForward:a(0,0,1)}),s=a(-.14,E(C.footSoleY,.54,i),E(-.02,-.25,i)),o=a(0,E(0,-.55,i),E(1,-.83,i)),l=G(r.rHip,s,a(0,-.15,.98),o);return{...r,leftArm:V(r.lShoulder,a(E(.28,.42,i),E(.92,1.18,i),E(.08,.18,i)),a(.65,-.55,-.52)),rightArm:V(r.rShoulder,a(s.x-.03,Math.max(.76,s.y+.14),s.z+.03),a(-.4,-.45,-.79)),leftLeg:G(r.lHip,a(.14,C.footSoleY,0),a(.08,0,.99),a(.06,0,.99)),rightLeg:l,cameraPreset:"three-quarter",prop:{kind:"none"}}}},"hamstring-fold":{id:"hamstring-fold",cameraPreset:"side",computePose:i=>{const e=E(.1,1.42,i),t=a(E(-.02,-.22,i),E(.85,.79,i),0),n=a(t.x+Math.sin(e)*C.torsoLength,t.y+Math.cos(e)*C.torsoLength,0),r=a(n.x+Math.sin(e)*C.neckHeadOffset,n.y+Math.cos(e)*C.neckHeadOffset,0),s=wt(t,n,r,a(Math.cos(e),-Math.sin(e),0)),o=E(.12,.24,i),l=E(.76,.34,i);return{...s,leftArm:V(s.lShoulder,a(o,l,-.17),a(-.55,.25,-.79)),rightArm:V(s.rShoulder,a(o,l,.17),a(-.55,.25,.79)),leftLeg:G(s.lHip,a(0,C.footSoleY,-.15),a(1,0,0),a(1,0,0)),rightLeg:G(s.rHip,a(0,C.footSoleY,.15),a(1,0,0),a(1,0,0)),cameraPreset:"side",prop:{kind:"none"}}}},"cobra-stretch":{id:"cobra-stretch",cameraPreset:"floor-low",computePose:i=>{const e=E(.1,.72,i),t=e+E(.06,.14,i),n=a(-.04,.085,0),r=a(n.x+Math.cos(e)*C.torsoLength,n.y+Math.sin(e)*C.torsoLength,0),s=a(r.x+Math.cos(t)*C.neckHeadOffset,r.y+Math.sin(t)*C.neckHeadOffset,0),o=Fe({pelvis:n,chest:r,head:s,pelvisForward:a(0,-1,0),chestForward:a(Math.sin(e),-Math.cos(e),0),headForward:a(Math.sin(t),-Math.cos(t),0)});return{...o,leftArm:V(o.lShoulder,a(.31,C.handFloorY,-.2),a(-.85,.45,-.22)),rightArm:V(o.rShoulder,a(.31,C.handFloorY,.2),a(-.85,.45,.22)),leftLeg:G(o.lHip,a(-.848,.055,-.11),a(0,-1,0),a(-1,-.1,0)),rightLeg:G(o.rHip,a(-.848,.055,.11),a(0,-1,0),a(-1,-.1,0)),cameraPreset:"floor-low",prop:{kind:"none"}}}},"tricep-stretch":{id:"tricep-stretch",cameraPreset:"front",computePose:i=>Ht({stanceHalfW:.16,leftHand:a(E(.06,-.1,i),E(1.54,1.62,i),E(.12,.02,i)),rightHand:a(E(-.14,-.02,i),E(1.48,1.32,i),E(-.04,-.16,i)),leftPole:a(.65,.45,.6),rightPole:a(-.35,.92,-.15),cameraPreset:"front",prop:{kind:"none"}})}},Yx={"overhead-press":"feet-planted","bent-row":"feet-planted","bicep-curl":"feet-planted","lateral-raise":"feet-planted","front-raise":"feet-planted","tricep-extension":"feet-planted",squat:"feet-planted",rdl:"feet-planted","reverse-lunge":"feet-planted","band-pull-apart":"feet-planted","band-row":"feet-planted","band-bicep-curl":"feet-planted","wall-sit":"feet-planted","wall-pushup":"feet-planted","wall-angels":"feet-planted","arm-circles":"feet-planted","torso-twist":"feet-planted","overhead-reach":"feet-planted","cross-body-stretch":"feet-planted","chest-opener":"feet-planted","hip-circles":"feet-planted","knee-hug-march":"feet-planted","quad-stretch":"feet-planted","hamstring-fold":"feet-planted","tricep-stretch":"feet-planted","push-up":"hands-and-toes","plank-tap":"hands-and-toes","bird-dog":"hands-and-knees","cat-cow":"hands-and-knees","band-kickback":"hands-and-knees","childs-pose":"hands-and-knees","floor-press":"supine-back","glute-bridge":"supine-back",crunch:"supine-back","leg-raise":"supine-back","dead-bug":"supine-back","pilates-hundred":"supine-back","single-leg-stretch":"supine-back","roller-thoracic":"supine-back","roller-core-march":"supine-back","russian-twist":"seated-mat","spine-twist":"seated-mat","roller-glute":"seated-mat",superman:"prone-floor","swan-prep":"prone-floor","cobra-stretch":"prone-floor",swimming:"prone-floor","roller-quad":"prone-floor","side-leg-lift":"side-lying","clam-shell":"side-lying","worlds-greatest-stretch":"lunge-floor","lunge-and-reach":"feet-planted","table-twist":"feet-planted","glute-stretch":"supine-back","leg-swings":"feet-planted","jumping-jacks":"feet-planted","forearm-plank":"hands-and-toes","knee-pushup":"hands-and-knees","diamond-pushup":"hands-and-toes","wide-pushup":"hands-and-toes","pike-pushup":"hands-and-toes","archer-pushup":"hands-and-toes","spiderman-pushup":"hands-and-toes","sphinx-pushup":"hands-and-toes",inchworm:"hands-and-toes","commando-plank":"hands-and-toes",burpee:"lunge-floor",sprawl:"lunge-floor","high-knees":"feet-planted","squat-jump":"feet-planted","forward-lunge":"feet-planted","split-lunge":"feet-planted","side-lunge":"feet-planted","cossack-squat":"feet-planted","pistol-squat":"feet-planted","calf-raise":"feet-planted",standup:"feet-planted","single-leg-bridge":"supine-back","mountain-climber":"hands-and-toes",situp:"seated-mat","bicycle-crunch":"supine-back",jackknife:"seated-mat","flutter-kicks":"supine-back","side-plank":"lunge-floor","side-plank-twist":"lunge-floor","hollow-hold":"supine-back","bear-crawl":"hands-and-toes","crab-reach":"feet-planted","hammer-curl":"feet-planted","arnold-press":"feet-planted","db-push-press":"feet-planted","floor-fly":"supine-back","db-pullover":"supine-back","rear-delt-fly":"feet-planted","upright-row":"feet-planted","db-shrug":"feet-planted","tricep-kickback":"feet-planted","skull-crusher":"supine-back","single-arm-row":"feet-planted","renegade-row":"hands-and-toes","goblet-squat":"feet-planted","sumo-squat":"feet-planted","db-front-squat":"feet-planted","db-forward-lunge":"feet-planted","db-side-lunge":"feet-planted","split-squat":"feet-planted","single-leg-rdl":"feet-planted","db-calf-raise":"feet-planted","db-thruster":"feet-planted",woodchopper:"feet-planted"};function qx(i){return i?Yx[i]??"feet-planted":"feet-planted"}const Vn={leftUpperArm:C.upperArm,leftForearm:C.forearm,rightUpperArm:C.upperArm,rightForearm:C.forearm,leftThigh:C.thigh,leftShin:C.shin,rightThigh:C.thigh,rightShin:C.shin,restSoleOffsetY:C.footSoleY,palmOffset:.075,torsoScale:1,shoulderHalfWidth:C.shoulderHalfWidth};function Ws(i,e,t,n){const r=Le(n,a(0,0,1)),s=St(t,i),o=St(e,i),l=gn(s,s);if(l<1e-6)return r;const c=gn(o,s)/l,h=We(i,Qe(s,c)),u=St(e,h),d=mi(u);if(d<=.006)return r;const f=Le(u,r);if(d>=.048)return f;const p=(d-.006)/(.048-.006),_=p*p*(3-2*p);return Le(We(Qe(r,1-_),Qe(f,_)),f)}function Ku(i,e,t,n,r){const{mid:s,end:o}=Pl(i,e,t,n,r),l=Le(St(s,i),a(0,-1,0)),c=Le(St(o,s),l);return{upperDir:l,lowerDir:c,mid:s,end:o}}function Zu(i,e,t,n=1.1,r=!0){const s=Le(i,a(0,-1,0)),o=St(e,Qe(s,gn(e,s))),l=St(t,Qe(s,gn(t,s)));if(mi(o)<.001||mi(l)<.001)return 0;const c=Le(o,a(1,0,0));let h=Le(l,c);const u=gn(c,h);let d=1;if(r){u<0&&(h=Qe(h,-1));const M=Math.abs(u);d=M<=.15?0:M>=.55?1:(M-.15)/.4}const f=Math.max(-1,Math.min(1,gn(c,h))),p=gn(di(c,h),s),_=Math.atan2(p,f)*d;return Math.max(-n,Math.min(n,_))}const vr=.028;function Xs(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function xh(i,e,t){const n=gn(i,e.up),r=Math.abs(gn(i,e.forward)),s=gn(i,e.left)*t,o=Xs(-.3,-.58,n)*Xs(.68,.42,r),l=Xs(.6,.82,n)*Xs(.62,.38,r),c=Math.max(o,l),h=o>=l?.24:.26;if(c>.001&&s<h){const u=(h-s)*c;return Le(We(i,Qe(e.left,t*u)),i)}return i}function Kx(i,e){return i.kind==="dumbbells"||i.kind==="band"&&(i.mode==="hands"||i.mode==="feet-to-hands")||e==="bicep-curl"||e==="bent-row"?"closed-grip":"open-flat"}function Mh(i,e){const t=Le(i,a(0,1,0)),n=Math.abs(t.y)<.9?a(0,1,0):a(1,0,0),r=Le(e,n);let s=di(r,t);mi(s)<1e-4&&(s=di(n,t));const o=Le(s,a(0,0,1));return{left:Le(di(t,o),a(1,0,0)),up:t,forward:o}}function Zx(i,e){const t=Le(i,a(0,1,0)),n=Le(e,a(0,0,1)),r=gn(n,t);let s=St(n,Qe(t,r));mi(s)<1e-4&&(s=Math.abs(t.z)<.9?a(0,0,1):a(0,1,0));const o=Le(s,a(0,0,1));return{left:Le(di(t,o),a(1,0,0)),up:t,forward:o}}function vh(i){return Math.max(.65,Math.min(1.15,i))}function Ys(i){if(i<=.04)return 1;if(i>=.14)return 0;const e=(.14-i)/(.14-.04);return e*e*(3-2*e)}function Sh(i,e,t,n,r,s){const o=s?t.x+(i.x-e.x)*n:i.x,l=s?t.z+(i.z-e.z)*n:i.z;return a(o,i.y+(vr-i.y)*r,l)}function $x(i,e,t=Vn){const n=qx(e),r=(t.leftUpperArm+t.leftForearm+t.rightUpperArm+t.rightForearm)*.5,s=(t.leftThigh+t.leftShin+t.rightThigh+t.rightShin)*.5,o=vh(r/(C.upperArm+C.forearm)),l=vh(s/(C.thigh+C.shin)),c=Le(St(i.chest,i.pelvis),a(0,1,0)),h=St(i.leftLeg.hip,i.rightLeg.hip),u=St(i.leftArm.shoulder,i.rightArm.shoulder),d=Le(St(i.head,i.chest),c),f=Mh(c,h),p=Mh(c,u),_=Zx(d,i.headForward),M=Le(St(i.leftArm.elbow,i.leftArm.shoulder),a(.7,-.7,0)),g=Le(St(i.rightArm.elbow,i.rightArm.shoulder),a(-.7,-.7,0)),m=xh(M,p,1),A=xh(g,p,-1),R={leftUpperArm:m,leftForearm:Le(St(i.leftArm.hand,i.leftArm.elbow),m),rightUpperArm:A,rightForearm:Le(St(i.rightArm.hand,i.rightArm.elbow),A),leftThigh:Le(St(i.leftLeg.knee,i.leftLeg.hip),a(0,-1,0)),leftShin:Le(St(i.leftLeg.ankle,i.leftLeg.knee),a(0,-1,0)),leftFoot:Le(St(i.leftLeg.toe,i.leftLeg.ankle),a(0,-.25,.97)),rightThigh:Le(St(i.rightLeg.knee,i.rightLeg.hip),a(0,-1,0)),rightShin:Le(St(i.rightLeg.ankle,i.rightLeg.knee),a(0,-1,0)),rightFoot:Le(St(i.rightLeg.toe,i.rightLeg.ankle),a(0,-.25,.97))},v=Qe(p.forward,-1),b={leftArm:Ws(i.leftArm.shoulder,i.leftArm.elbow,i.leftArm.hand,We(v,Qe(p.left,.5))),rightArm:Ws(i.rightArm.shoulder,i.rightArm.elbow,i.rightArm.hand,We(v,Qe(p.left,-.5))),leftLeg:Ws(i.leftLeg.hip,i.leftLeg.knee,i.leftLeg.ankle,f.forward),rightLeg:Ws(i.rightLeg.hip,i.rightLeg.knee,i.rightLeg.ankle,f.forward)},S=Math.min(i.leftLeg.ankle.y-C.footSoleY,i.rightLeg.ankle.y-C.footSoleY,i.leftLeg.toe.y-C.footSoleY*.65,i.rightLeg.toe.y-C.footSoleY*.65),x=n==="hands-and-toes"||n==="hands-and-knees"||n==="prone-floor"||n==="lunge-floor",y=i.prop.kind==="wall"?Le(i.prop.normal,a(0,0,1)):a(0,0,1),D=Ve=>i.prop.kind==="wall"?gn(St(Ve,i.prop.center),y)-.03:10,P=(Ve,xe)=>{if(i.prop.kind!=="wall"||xe<=0)return Ve;const Ze=D(Ve),Je=a(Ve.x,Ve.y*l,Ve.z);return We(Je,Qe(y,(.025-Ze)*xe))},F=i.prop.kind==="wall"&&D(i.leftArm.hand)<.06&&D(i.rightArm.hand)<.06,O=x?Ys(i.leftArm.hand.y):F?Ys(Math.max(0,D(i.leftArm.hand))):0,L=x?Ys(i.rightArm.hand.y):F?Ys(Math.max(0,D(i.rightArm.hand))):0,B=O>.01,W=L>.01,q=n==="feet-planted"||n==="lunge-floor"||n==="supine-back"||n==="seated-mat",k=q&&Math.min(i.leftLeg.ankle.y,i.leftLeg.toe.y)<.14,j=q&&Math.min(i.rightLeg.ankle.y,i.rightLeg.toe.y)<.14,X=n==="hands-and-knees"&&i.leftLeg.knee.y<.16,J=n==="hands-and-knees"&&i.rightLeg.knee.y<.16;let ee=i.pelvis;if(n==="hands-and-toes"||n==="hands-and-knees"){const Ve=Math.max(.06,i.pelvis.y-C.handFloorY);ee=a(i.pelvis.x,vr+Ve*o,i.pelvis.z)}else if(n==="lunge-floor"){const Ve=Math.min(o,l);ee=a(i.pelvis.x,Math.max(.12,i.pelvis.y*Ve),i.pelvis.z)}else n==="feet-planted"&&(ee=a(i.pelvis.x,i.pelvis.y*l,i.pelvis.z));const se=t.torsoScale??(o<.95?.88:1),ce=t.shoulderHalfWidth??(o<.95?.16:C.shoulderHalfWidth),Y=We(ee,Qe(f.up,mi(St(i.chest,i.pelvis))*se)),re=We(Y,Qe(p.left,ce)),ae=We(Y,Qe(p.left,-ce)),ge={leftHandPlanted:B,rightHandPlanted:W,leftHandPlantWeight:O,rightHandPlantWeight:L,leftFootPlanted:k,rightFootPlanted:j,leftKneePlanted:X,rightKneePlanted:J,leftHandTarget:F?P(i.leftArm.hand,O):Sh(i.leftArm.hand,i.leftArm.shoulder,re,o,O,x),rightHandTarget:F?P(i.rightArm.hand,L):Sh(i.rightArm.hand,i.rightArm.shoulder,ae,o,L,x),leftAnkleTarget:i.leftLeg.ankle,rightAnkleTarget:i.rightLeg.ankle},le=n==="feet-planted",Pe=n==="hands-and-toes"||n==="hands-and-knees"&&(B||W);return{contactMode:n,pelvisPosition:ee,pelvisBasis:f,chestBasis:p,headBasis:_,limbDirs:R,limbPoles:b,contacts:ge,leftDumbbellAxis:Le(i.leftArm.dumbbellAxis,a(1,0,0)),rightDumbbellAxis:Le(i.rightArm.dumbbellAxis,a(1,0,0)),handGrip:Kx(i.prop,e),lowestSupportY:S,isStandingUpright:le,isProneHandsOnFloor:Pe,armReachScale:o,legReachScale:l}}const il={...Wx,...kx,...Nx,...Ux,...Ox,...Fx,...Bx,...Hx,...Vx,...Gx,...zx,...Xx};function sa(i,e){const t=(e%1+1)%1,n=il[i]??il["overhead-press"],r=od(i),s=Ex(t),o=n.computePose(s,t),l=Rx(t),c=r[l];return{pose:o,cue:c,cueIndex:l,progress:s}}function Jx(i,e=18){return Dx(il,i,e)}const yh=["shoulders","upperArms","forearms","chestBack","core","glutes","thighs","calves"],bh={primary:{hex:"#10b981",peakHex:"#34d399",colorInt:1096065,emissiveInt:366185,baseEmissive:.16,peakEmissive:.52},secondary:{hex:"#f59e0b",peakHex:"#fbbf24",colorInt:16096779,emissiveInt:11817737,baseEmissive:.06,peakEmissive:.22}},Qx={shoulders:{hex:"#cbd5e1",peakHex:"#cbd5e1",colorInt:13358561,emissiveInt:0,baseEmissive:0,peakEmissive:0},upperArms:{hex:"#94a3b8",peakHex:"#94a3b8",colorInt:9741240,emissiveInt:0,baseEmissive:0,peakEmissive:0},forearms:{hex:"#64748b",peakHex:"#64748b",colorInt:6583435,emissiveInt:0,baseEmissive:0,peakEmissive:0},chestBack:{hex:"#cbd5e1",peakHex:"#cbd5e1",colorInt:14410991,emissiveInt:0,baseEmissive:0,peakEmissive:0},core:{hex:"#64748b",peakHex:"#64748b",colorInt:4674921,emissiveInt:0,baseEmissive:0,peakEmissive:0},glutes:{hex:"#475569",peakHex:"#475569",colorInt:3359061,emissiveInt:0,baseEmissive:0,peakEmissive:0},thighs:{hex:"#64748b",peakHex:"#64748b",colorInt:6583435,emissiveInt:0,baseEmissive:0,peakEmissive:0},calves:{hex:"#94a3b8",peakHex:"#94a3b8",colorInt:9741240,emissiveInt:0,baseEmissive:0,peakEmissive:0}},Ah={"overhead-press":{primary:["shoulders"],secondary:["upperArms","core"]},"bent-row":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"floor-press":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"bicep-curl":{primary:["upperArms"],secondary:["forearms"]},"lateral-raise":{primary:["shoulders"],secondary:["upperArms"]},"front-raise":{primary:["shoulders"],secondary:["chestBack","upperArms"]},"tricep-extension":{primary:["upperArms"],secondary:["shoulders","core"]},squat:{primary:["thighs","glutes"],secondary:["core","calves"]},rdl:{primary:["thighs","glutes"],secondary:["core"]},"reverse-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"glute-bridge":{primary:["glutes"],secondary:["thighs","core"]},crunch:{primary:["core"],secondary:[]},"leg-raise":{primary:["core"],secondary:["thighs"]},"russian-twist":{primary:["core"],secondary:["shoulders"]},"plank-tap":{primary:["core"],secondary:["shoulders","chestBack"]},"band-pull-apart":{primary:["shoulders","chestBack"],secondary:["upperArms"]},"band-row":{primary:["chestBack"],secondary:["upperArms","shoulders"]},"band-bicep-curl":{primary:["upperArms"],secondary:["forearms"]},"band-kickback":{primary:["glutes"],secondary:["thighs","core"]},"wall-sit":{primary:["thighs"],secondary:["glutes","calves"]},"wall-pushup":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"wall-angels":{primary:["chestBack","shoulders"],secondary:["upperArms"]},"push-up":{primary:["chestBack"],secondary:["upperArms","core"]},"bird-dog":{primary:["core","glutes"],secondary:["chestBack","shoulders"]},"dead-bug":{primary:["core"],secondary:["thighs","shoulders"]},superman:{primary:["core","glutes"],secondary:["chestBack"]},"roller-thoracic":{primary:["chestBack"],secondary:["shoulders"]},"roller-quad":{primary:["thighs"],secondary:["glutes"]},"roller-glute":{primary:["glutes"],secondary:["thighs"]},"roller-core-march":{primary:["core"],secondary:["thighs","glutes"]},"pilates-hundred":{primary:["core"],secondary:["shoulders","thighs"]},"single-leg-stretch":{primary:["core"],secondary:["thighs"]},"swan-prep":{primary:["chestBack"],secondary:["core","shoulders"]},"side-leg-lift":{primary:["glutes"],secondary:["thighs","core"]},"spine-twist":{primary:["core"],secondary:["chestBack","shoulders"]},"clam-shell":{primary:["glutes"],secondary:["thighs"]},swimming:{primary:["chestBack","glutes"],secondary:["core","shoulders"]},"cat-cow":{primary:["core","chestBack"],secondary:["shoulders"]},"worlds-greatest-stretch":{primary:["glutes","thighs"],secondary:["chestBack","core"]},"childs-pose":{primary:["chestBack","core"],secondary:["glutes","shoulders"]},"arm-circles":{primary:["shoulders"],secondary:["upperArms","chestBack"]},"torso-twist":{primary:["core","chestBack"],secondary:["shoulders"]},"overhead-reach":{primary:["shoulders","chestBack"],secondary:["upperArms","core"]},"cross-body-stretch":{primary:["shoulders"],secondary:["chestBack","upperArms"]},"chest-opener":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"hip-circles":{primary:["glutes","thighs"],secondary:["core"]},"knee-hug-march":{primary:["glutes","thighs"],secondary:["core","calves"]},"quad-stretch":{primary:["thighs"],secondary:["glutes","calves"]},"hamstring-fold":{primary:["thighs","glutes"],secondary:["calves","chestBack"]},"cobra-stretch":{primary:["core"],secondary:["chestBack","shoulders"]},"tricep-stretch":{primary:["upperArms"],secondary:["shoulders","chestBack"]},"lunge-and-reach":{primary:["thighs","glutes"],secondary:["shoulders","core"]},"table-twist":{primary:["glutes","shoulders"],secondary:["chestBack","core"]},"glute-stretch":{primary:["glutes"],secondary:["thighs","core"]},"leg-swings":{primary:["thighs","glutes"],secondary:["calves","core"]},"jumping-jacks":{primary:["calves","shoulders"],secondary:["thighs","core"]},"forearm-plank":{primary:["core"],secondary:["shoulders","glutes"]},"knee-pushup":{primary:["chestBack"],secondary:["upperArms","core"]},"diamond-pushup":{primary:["upperArms","chestBack"],secondary:["core","shoulders"]},"wide-pushup":{primary:["chestBack","shoulders"],secondary:["upperArms","core"]},"pike-pushup":{primary:["shoulders"],secondary:["upperArms","core"]},"archer-pushup":{primary:["chestBack","shoulders"],secondary:["upperArms","core"]},"spiderman-pushup":{primary:["chestBack","core"],secondary:["shoulders","upperArms"]},"sphinx-pushup":{primary:["upperArms","shoulders"],secondary:["chestBack","core"]},inchworm:{primary:["chestBack","core"],secondary:["shoulders","thighs"]},"commando-plank":{primary:["upperArms","core"],secondary:["shoulders","chestBack"]},burpee:{primary:["thighs","chestBack","core"],secondary:["shoulders","glutes"]},sprawl:{primary:["thighs","core"],secondary:["glutes","shoulders"]},"high-knees":{primary:["thighs","core"],secondary:["calves","glutes"]},"squat-jump":{primary:["thighs","glutes"],secondary:["calves","core"]},"forward-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"split-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"side-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"cossack-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"pistol-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"calf-raise":{primary:["calves"],secondary:["thighs","core"]},standup:{primary:["thighs","core"],secondary:["glutes","calves"]},"single-leg-bridge":{primary:["glutes","thighs"],secondary:["core"]},"mountain-climber":{primary:["core","thighs"],secondary:["shoulders","calves"]},situp:{primary:["core"],secondary:["thighs"]},"bicycle-crunch":{primary:["core"],secondary:["thighs"]},jackknife:{primary:["core"],secondary:["thighs","shoulders"]},"flutter-kicks":{primary:["core"],secondary:["thighs"]},"side-plank":{primary:["core"],secondary:["shoulders","glutes"]},"side-plank-twist":{primary:["core","shoulders"],secondary:["chestBack","glutes"]},"hollow-hold":{primary:["core"],secondary:["thighs","shoulders"]},"bear-crawl":{primary:["core","shoulders"],secondary:["thighs","upperArms"]},"crab-reach":{primary:["upperArms","glutes"],secondary:["shoulders","core"]},"hammer-curl":{primary:["upperArms","forearms"],secondary:[]},"arnold-press":{primary:["shoulders"],secondary:["upperArms","core"]},"db-push-press":{primary:["shoulders","upperArms"],secondary:["thighs","core"]},"floor-fly":{primary:["chestBack"],secondary:["shoulders","upperArms"]},"db-pullover":{primary:["chestBack"],secondary:["shoulders","core"]},"rear-delt-fly":{primary:["shoulders","chestBack"],secondary:["upperArms"]},"upright-row":{primary:["shoulders"],secondary:["upperArms","chestBack"]},"db-shrug":{primary:["shoulders"],secondary:["forearms","chestBack"]},"tricep-kickback":{primary:["upperArms"],secondary:["shoulders","chestBack"]},"skull-crusher":{primary:["upperArms"],secondary:["shoulders"]},"single-arm-row":{primary:["chestBack"],secondary:["upperArms","core"]},"renegade-row":{primary:["chestBack","core"],secondary:["upperArms","shoulders"]},"goblet-squat":{primary:["thighs","glutes"],secondary:["core","calves"]},"sumo-squat":{primary:["thighs","glutes"],secondary:["core","calves"]},"db-front-squat":{primary:["thighs","glutes"],secondary:["core","chestBack"]},"db-forward-lunge":{primary:["thighs","glutes"],secondary:["calves","core"]},"db-side-lunge":{primary:["thighs","glutes"],secondary:["core","calves"]},"split-squat":{primary:["thighs","glutes"],secondary:["calves","core"]},"single-leg-rdl":{primary:["thighs","glutes"],secondary:["core","calves"]},"db-calf-raise":{primary:["calves"],secondary:["thighs","core"]},"db-thruster":{primary:["thighs","glutes","shoulders"],secondary:["upperArms","core"]},woodchopper:{primary:["core"],secondary:["shoulders","thighs"]}},jx=[{pattern:/\b(lower\s*back|lumbar|abs?|abdominals?|core|obliques?|transverse|waist|spinal)\b/i,region:"core"},{pattern:/\b(shoulders?|deltoids?|delts?|traps?|rotator)\b/i,region:"shoulders"},{pattern:/\b(biceps?|triceps?|upper\s*arms?|arms?)\b/i,region:"upperArms"},{pattern:/\b(forearms?|wrists?|grip)\b/i,region:"forearms"},{pattern:/\b(chest|pectorals?|pecs?|lats?|upper\s*back|mid[- ]?back|rhomboids?|thoracic)\b/i,region:"chestBack"},{pattern:/\b(glutes?|piriformis|hips?|hip\s*flexors?|butt)\b/i,region:"glutes"},{pattern:/\b(quads?|quadriceps|hamstrings?|thighs?|it[- ]?band|legs?)\b/i,region:"thighs"},{pattern:/\b(calves|calf|shins?|ankles?)\b/i,region:"calves"}];function eM(i){const e=[];for(const t of jx)t.pattern.test(i)&&!e.includes(t.region)&&e.push(t.region);return e}function Th(i,e){const t={shoulders:"neutral",upperArms:"neutral",forearms:"neutral",chestBack:"neutral",core:"neutral",glutes:"neutral",thighs:"neutral",calves:"neutral"};for(const n of e)t[n]="secondary";for(const n of i)t[n]="primary";return t}function oa(i,e){if(e&&e.trim().length>0){const n=e.split(/[•,/+&]/g).map(o=>o.trim()).filter(Boolean),r=[],s=[];for(const o of n){const l=eM(o);if(l.length!==0)if(r.length===0)for(const c of l)r.includes(c)||r.push(c);else for(const c of l)!r.includes(c)&&!s.includes(c)&&s.push(c)}if(r.length>0)return Th(r,s)}const t=Ah[i]??Ah["overhead-press"];return Th(t.primary,t.secondary)}function aa(i,e){return e==="primary"?bh.primary:e==="secondary"?bh.secondary:Qx[i]}const ur=new N(0,1,0);function tM(){const i=[],e=[];return{trackGeo(t){return i.push(t),t},trackMat(t){return e.push(t),t},disposeAll(){for(const t of i)t.dispose();for(const t of e)t.dispose()}}}function Jt(i,e){return e.set(i.x,i.y,i.z)}function fn(i,e,t,n,r,s,o){r.subVectors(t,e);const l=r.length();if(l<1e-4){i.visible=!1;return}i.visible=!0,s.addVectors(e,t).multiplyScalar(.5),i.position.copy(s),r.divideScalar(l),o.setFromUnitVectors(ur,r),i.quaternion.copy(o),i.scale.set(n,l,n)}function nM(i,e,t,n,r){const{trackGeo:s,trackMat:o}=e,l=new Ot;i.add(l);const c=Oe=>{const fe=aa(Oe,"neutral");return o(new dt({color:new pe(fe.colorInt),emissive:new pe(0),emissiveIntensity:0,roughness:.38,metalness:.14}))},h={shoulders:c("shoulders"),upperArms:c("upperArms"),forearms:c("forearms"),chestBack:c("chestBack"),core:c("core"),glutes:c("glutes"),thighs:c("thighs"),calves:c("calves")},u=o(new dt({color:new pe(14870768),roughness:.36,metalness:.14})),d=o(new dt({color:new pe(3359061),roughness:.48,metalness:.18})),f=o(new dt({color:new pe(15857145),roughness:.38,metalness:.1})),p=o(new dt({color:new pe(16317180),roughness:.36,metalness:.1})),_=o(new dt({color:new pe(988970),emissive:new pe(1096065),emissiveIntensity:.28,roughness:.2,metalness:.5})),M=Oe=>{for(const fe of yh){const _t=Oe[fe],He=aa(fe,_t),Ge=h[fe];Ge.color.setHex(He.colorInt),Ge.emissive.setHex(He.emissiveInt),Ge.emissiveIntensity=He.baseEmissive}},g=(Oe,fe)=>{for(const _t of yh){const He=Oe[_t];if(He==="neutral")continue;const Ge=aa(_t,He);h[_t].emissiveIntensity=Ge.baseEmissive+(Ge.peakEmissive-Ge.baseEmissive)*fe}};M(r);const m=new Ot,A=s(new Ri(.105,24,18)),R=new Be(A,u);R.castShadow=!0,m.add(R);const v=s(new Qr(.017,.085,6,12)),b=new Be(v,_);b.rotation.z=Math.PI/2,b.position.set(0,.014,.09),m.add(b),l.add(m);const S=new Be(t,u);S.castShadow=!0,l.add(S);const x=new Ot,y=s(new Qr(.106,.115,10,20)),D=new Be(y,h.chestBack);D.scale.set(1.48,1,.84),D.castShadow=!0,x.add(D);const P=s(new yn(.108,.108,.022,24)),F=new Be(P,d);F.scale.set(1.49,1,.85),F.position.set(0,.052,0),x.add(F),l.add(x);const O=new Ot,L=s(new yn(.104,.098,.165,20)),B=new Be(L,h.core);B.scale.set(1.22,1,.78),B.castShadow=!0,O.add(B),l.add(O);const W=new Ot,q=s(new Qr(.088,.105,8,18)),k=new Be(q,h.glutes);k.rotation.z=Math.PI/2,k.scale.set(1,1,.94),k.castShadow=!0,W.add(k),l.add(W);const j=new Be(t,h.shoulders);j.castShadow=!0,l.add(j);const X=Oe=>{const fe=new Be(t,Oe);return fe.castShadow=!0,l.add(fe),fe},J=(Oe,fe)=>{const _t=new Be(n,Oe);return _t.scale.setScalar(fe),_t.castShadow=!0,l.add(_t),_t},ee={leftUpperArm:X(h.upperArms),leftForearm:X(h.forearms),rightUpperArm:X(h.upperArms),rightForearm:X(h.forearms),leftThigh:X(h.thighs),leftShin:X(h.calves),leftFoot:X(f),rightThigh:X(h.thighs),rightShin:X(h.calves),rightFoot:X(f)},se={leftShoulder:J(h.shoulders,.062),rightShoulder:J(h.shoulders,.062),leftElbow:J(h.upperArms,.044),rightElbow:J(h.upperArms,.044),leftHand:J(p,.042),rightHand:J(p,.042),leftHip:J(h.glutes,.064),rightHip:J(h.glutes,.064),leftKnee:J(h.thighs,.052),rightKnee:J(h.thighs,.052),leftAnkle:J(f,.04),rightAnkle:J(f,.04)},ce=new N,Y=new N,re=new N,ae=new N,ge=new N,le=new mt,Pe=new je,Ve=new N,xe=new N,Ze=new N,Je=new N,Xe=new N,gt=new N,ht=new N,Ut=new N,be=new N,st=new N,ft=new N,Lt=new N,Et=new N,Bt=new N,z=new N,Kt=new N,bt=new N;return{setVisible(Oe){l.visible=Oe},syncHighlights:M,vectors:{vLHd:gt,vRHd:be,vLKn:ft,vRKn:z,vLAn:Lt,vRAn:Kt,vLTo:Et,vRTo:bt},applyPose(Oe,fe,_t){g(fe,_t),Jt(Oe.pelvis,Ve),Jt(Oe.chest,xe),Jt(Oe.head,Ze),Jt(Oe.leftArm.shoulder,Je),Jt(Oe.leftArm.elbow,Xe),Jt(Oe.leftArm.hand,gt),Jt(Oe.rightArm.shoulder,ht),Jt(Oe.rightArm.elbow,Ut),Jt(Oe.rightArm.hand,be),Jt(Oe.leftLeg.hip,st),Jt(Oe.leftLeg.knee,ft),Jt(Oe.leftLeg.ankle,Lt),Jt(Oe.leftLeg.toe,Et),Jt(Oe.rightLeg.hip,Bt),Jt(Oe.rightLeg.knee,z),Jt(Oe.rightLeg.ankle,Kt),Jt(Oe.rightLeg.toe,bt),m.position.copy(Ze),ge.set(Oe.headForward.x,Oe.headForward.y,Oe.headForward.z).normalize(),ae.subVectors(Ze,xe).normalize(),Math.abs(ge.dot(ae))>.96&&ae.set(0,1,0),re.crossVectors(ae,ge).normalize(),ae.crossVectors(ge,re).normalize(),Pe.makeBasis(re,ae,ge),m.quaternion.setFromRotationMatrix(Pe),ae.subVectors(xe,Ve).normalize(),re.subVectors(Je,ht).normalize(),ge.crossVectors(re,ae).normalize(),re.crossVectors(ae,ge).normalize(),Pe.makeBasis(re,ae,ge),x.position.lerpVectors(Ve,xe,.72),x.quaternion.setFromRotationMatrix(Pe),O.position.lerpVectors(Ve,xe,.34),O.quaternion.setFromRotationMatrix(Pe),re.subVectors(st,Bt).normalize(),ge.crossVectors(re,ae).normalize(),re.crossVectors(ae,ge).normalize(),Pe.makeBasis(re,ae,ge),W.position.copy(Ve),W.quaternion.setFromRotationMatrix(Pe),fn(S,xe,Ze,.044,ce,Y,le),fn(j,ht,Je,.052,ce,Y,le),fn(ee.leftUpperArm,Je,Xe,.044,ce,Y,le),fn(ee.leftForearm,Xe,gt,.037,ce,Y,le),fn(ee.rightUpperArm,ht,Ut,.044,ce,Y,le),fn(ee.rightForearm,Ut,be,.037,ce,Y,le),fn(ee.leftThigh,st,ft,.058,ce,Y,le),fn(ee.leftShin,ft,Lt,.046,ce,Y,le),fn(ee.leftFoot,Lt,Et,.036,ce,Y,le),fn(ee.rightThigh,Bt,z,.058,ce,Y,le),fn(ee.rightShin,z,Kt,.046,ce,Y,le),fn(ee.rightFoot,Kt,bt,.036,ce,Y,le),se.leftShoulder.position.copy(Je),se.rightShoulder.position.copy(ht),se.leftElbow.position.copy(Xe),se.rightElbow.position.copy(Ut),se.leftHand.position.copy(gt),se.rightHand.position.copy(be),se.leftHip.position.copy(st),se.rightHip.position.copy(Bt),se.leftKnee.position.copy(ft),se.rightKnee.position.copy(z),se.leftAnkle.position.copy(Lt),se.rightAnkle.position.copy(Kt)}}}function iM(i,e,t){let n="front";const r=new N(0,.96,0),s=new N(0,.96,0),o=new N(.22,.28,2.85),l=new N(.22,.28,2.85),c=new N;let h=0,u=0,d=!1,f=!1,p=null,_=0,M=0;const g=v=>{v!==d&&(d=v,t==null||t(v))},m=v=>{var b;v.button!==0&&v.pointerType==="mouse"||(f=!0,p=v.pointerId,_=v.clientX,M=v.clientY,i.style.cursor="grabbing",(b=i.setPointerCapture)==null||b.call(i,v.pointerId))},A=v=>{if(!f||v.pointerId!==p)return;const b=v.clientX-_,S=v.clientY-M;_=v.clientX,M=v.clientY,h-=b*.0085,u=Math.max(-.55,Math.min(.8,u-S*.0065)),(Math.abs(h)>.04||Math.abs(u)>.04)&&g(!0)},R=v=>{var b;!f||v.pointerId!==p||(f=!1,p=null,i.style.cursor="grab",(b=i.hasPointerCapture)!=null&&b.call(i,v.pointerId)&&i.releasePointerCapture(v.pointerId))};return i.addEventListener("pointerdown",m),i.addEventListener("pointermove",A),i.addEventListener("pointerup",R),i.addEventListener("pointercancel",R),{getActivePreset(){return n},syncPreset(v,b){n=v;const S=Px[v];s.set(S.target.x,S.target.y,S.target.z),l.set(S.position.x-S.target.x,S.position.y-S.target.y,S.position.z-S.target.z),b&&(r.copy(s),o.copy(l))},updateCamera(v){const b=1-Math.exp(-Math.min(.1,v)*6.5);r.lerp(s,b),o.lerp(l,b);const S=o.length(),x=Math.atan2(o.x,o.z),y=Math.acos(Math.max(-.98,Math.min(.98,o.y/S))),D=x+h,P=Math.max(.32,Math.min(Math.PI/2-.05,y+u));c.set(r.x+S*Math.sin(P)*Math.sin(D),Math.max(.24,r.y+S*Math.cos(P)),r.z+S*Math.sin(P)*Math.cos(D)),e.position.copy(c),e.lookAt(r)},resetOrbit(){h=0,u=0,g(!1)},dispose(){i.removeEventListener("pointerdown",m),i.removeEventListener("pointermove",A),i.removeEventListener("pointerup",R),i.removeEventListener("pointercancel",R)}}}function rM(i,e){const{trackGeo:t,trackMat:n}=e,r=t(new Ft(1,1,1)),s=n(new dt({color:new pe(3718648),emissive:new pe(165063),emissiveIntensity:.35,roughness:.45,metalness:.05})),o=[];for(let b=0;b<24;b+=1){const S=new Be(r,s);S.visible=!1,i.add(S),o.push(S)}const l=new N,c=new N,h=new N,u=new N,d=new N,f=new N,p=new N,_=new N,M=new N,g=new N,m=new N,A=new mt,R=(b,S,x,y=.022,D=.005)=>{fn(b,S,x,1,g,m,A),b.visible&&b.scale.set(y,b.scale.y,D)},v=(b,S,x,y,D)=>{for(let P=0;P<S;P+=1){const F=P/S,O=(P+1)/S,L=1-F,B=1-O;l.set(L*L*x.x+2*L*F*y.x+F*F*D.x,L*L*x.y+2*L*F*y.y+F*F*D.y,L*L*x.z+2*L*F*y.z+F*F*D.z),c.set(B*B*x.x+2*B*O*y.x+O*O*D.x,B*B*x.y+2*B*O*y.y+O*O*D.y,B*B*x.z+2*B*O*y.z+O*O*D.z),R(o[b+P],l,c)}};return{applyBand(b,{vLHd:S,vRHd:x,vLKn:y,vRKn:D,vLAn:P,vRAn:F,vLTo:O,vRTo:L}){for(const q of o)q.visible=!1;if(b.kind!=="band")return;if(b.mode==="hands"){const q=S.distanceTo(x),k=Math.max(0,.12-q*.1);M.set(0,.017,0),d.copy(S).add(M),f.copy(x).add(M),h.addVectors(d,f).multiplyScalar(.5),h.y-=k,v(0,8,d,h,f),p.copy(S).sub(M),_.copy(x).sub(M),u.addVectors(p,_).multiplyScalar(.5),u.y-=k,v(8,8,p,u,_),R(o[16],d,p),R(o[17],f,_);return}if(b.mode==="feet-to-hands"){const q=d.lerpVectors(P,O,.42).setY(.015),k=f.lerpVectors(F,L,.42).setY(.015);M.subVectors(O,P).setY(0),M.lengthSq()<1e-4?M.set(0,0,1):M.normalize(),M.multiplyScalar(.018),p.copy(q).add(M),_.copy(S).addScaledVector(M,.45),h.addVectors(p,_).multiplyScalar(.5),v(0,5,p,h,_),p.copy(q).sub(M),_.copy(S).addScaledVector(M,-.45),h.addVectors(p,_).multiplyScalar(.5),v(5,5,p,h,_),p.copy(k).add(M),_.copy(x).addScaledVector(M,.45),u.addVectors(p,_).multiplyScalar(.5),v(10,5,p,u,_),p.copy(k).sub(M),_.copy(x).addScaledVector(M,-.45),u.addVectors(p,_).multiplyScalar(.5),v(15,5,p,u,_),p.copy(q).add(M),_.copy(k).add(M),R(o[20],p,_),p.copy(q).sub(M),_.copy(k).sub(M),R(o[21],p,_),p.copy(S).addScaledVector(M,.45),_.copy(S).addScaledVector(M,-.45),R(o[22],p,_),p.copy(x).addScaledVector(M,.45),_.copy(x).addScaledVector(M,-.45),R(o[23],p,_);return}const B=b.mode==="knees"?y:P,W=b.mode==="knees"?D:F;g.subVectors(W,B),M.set(-g.z,0,g.x),M.lengthSq()<1e-4?M.set(1,0,0):M.normalize(),M.multiplyScalar(.022),d.copy(B).add(M),f.copy(W).add(M),h.addVectors(d,f).multiplyScalar(.5),h.y+=.025,v(0,6,d,h,f),p.copy(B).sub(M),_.copy(W).sub(M),u.addVectors(p,_).multiplyScalar(.5),u.y+=.025,v(6,6,p,u,_),R(o[12],d,p),R(o[13],f,_)}}}function wh(i){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n&&(n.fillStyle="#0f172a",n.fillRect(0,0,128,128),n.strokeStyle="#34d399",n.lineWidth=9,n.beginPath(),n.arc(128/2,128/2,128*.43,0,Math.PI*2),n.stroke(),n.fillStyle="#f8fafc",n.font="900 40px Inter, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i.slice(0,6),128/2,128/2+2));const r=new Ru(t);return r.colorSpace=Gt,r.needsUpdate=!0,r}function la(i,e,t,n,r,s){const o=new Ot,l=new Be(i,n);l.castShadow=!0,o.add(l);const c=[-.095,.095],h=[];for(const u of c){const d=new Be(e,r);d.position.y=u,d.castShadow=!0,o.add(d);const f=new dt({map:s,roughness:.45,metalness:.15});h.push(f);const p=new Be(t,f);p.position.y=u+(u>0?.023:-.023),p.rotation.x=u>0?-Math.PI/2:Math.PI/2,o.add(p)}return{group:o,endCapMaterials:h}}function sM(i,e,t){const{trackGeo:n,trackMat:r}=e,s=n(new yn(.017,.017,.22,12)),o=n(new yn(.064,.064,.044,6)),l=n(new xr(.052,18)),c=r(new dt({color:new pe(9741240),roughness:.3,metalness:.7})),h=r(new dt({color:new pe(1976635),roughness:.45,metalness:.45}));let u=wh(t??"5kg");const d=la(s,o,l,c,h,u),f=la(s,o,l,c,h,u),p=la(s,o,l,c,h,u);i.add(d.group,f.group,p.group);const _=new N;return{apply(M,g,m){const{vLHd:A,vRHd:R}=m,v=g!==null,b=v&&M.prop.kind==="dumbbells"&&M.prop.count===1,S=v&&!b;d.group.visible=S,f.group.visible=S,p.group.visible=b,S?(d.group.position.copy(A),_.set(M.leftArm.dumbbellAxis.x,M.leftArm.dumbbellAxis.y,M.leftArm.dumbbellAxis.z),d.group.quaternion.setFromUnitVectors(ur,_.normalize()),f.group.position.copy(R),_.set(M.rightArm.dumbbellAxis.x,M.rightArm.dumbbellAxis.y,M.rightArm.dumbbellAxis.z),f.group.quaternion.setFromUnitVectors(ur,_.normalize())):b&&M.prop.kind==="dumbbells"&&(M.prop.hand==="right"?(p.group.position.copy(R),_.set(M.rightArm.dumbbellAxis.x,M.rightArm.dumbbellAxis.y,M.rightArm.dumbbellAxis.z),p.group.quaternion.setFromUnitVectors(ur,_.normalize())):M.prop.hand==="left"?(p.group.position.copy(A),_.set(M.leftArm.dumbbellAxis.x,M.leftArm.dumbbellAxis.y,M.leftArm.dumbbellAxis.z),p.group.quaternion.setFromUnitVectors(ur,_.normalize())):(p.group.position.addVectors(A,R).multiplyScalar(.5),_.subVectors(A,R),_.lengthSq()<1e-4?_.set(1,0,0):_.normalize(),p.group.quaternion.setFromUnitVectors(ur,_)))},setWeightLabel(M){const g=wh(M);for(const m of[d,f,p])for(const A of m.endCapMaterials)A.map=g,A.needsUpdate=!0;u.dispose(),u=g},dispose(){u.dispose();for(const M of[d,f,p])for(const g of M.endCapMaterials)g.dispose()}}}function oM(i,e,t,n,r,s="terrace",o="trainer"){const{trackGeo:l,trackMat:c}=e,h=sM(i,e,n),u=rM(i,e),d=new Ot,f=l(new yn(C.rollerRadius,C.rollerRadius,.48,24)),p=c(new dt({color:new pe(959977),roughness:.65,metalness:.08})),_=new Be(f,p);_.castShadow=!0,_.receiveShadow=!0,d.add(_);const M=l(new yn(.044,.044,.49,16)),g=c(new dt({color:new pe(988970),roughness:.7}));d.add(new Be(M,g));const m=l(new Ft(.012,.46,.012)),A=c(new dt({color:new pe(3718648),roughness:.5}));for(let ce=0;ce<8;ce+=1){const Y=ce/8*Math.PI*2,re=new Be(m,A);re.position.set(Math.cos(Y)*(C.rollerRadius-.002),0,Math.sin(Y)*(C.rollerRadius-.002)),re.rotation.y=-Y,d.add(re)}d.visible=!1,i.add(d);const R=new Ot,v=l(new Ft(1.9,2.05,.06)),b=c(new dt({color:new pe(16052456),roughness:.92,metalness:0,transparent:!1,opacity:1})),S=new Be(v,b);S.castShadow=!1,S.receiveShadow=!0,R.add(S);const x=c(new dt({color:new pe(14603976),roughness:.82,metalness:.02})),y=new Be(l(new Ft(1.96,.055,.095)),x);y.position.y=1.04,y.castShadow=!1,y.receiveShadow=!0,R.add(y);const D=c(new dt({color:new pe(13353908),roughness:.86,metalness:.02})),P=new Be(l(new Ft(1.94,.055,.08)),D);P.position.y=-1,P.receiveShadow=!0,R.add(P);const F=new Be(l(new Ft(1.92,.025,.07)),t);F.position.y=-1.01,R.add(F);const O=ce=>{ce==="terrace"?(b.color.setHex(16052456),b.roughness=.92,b.metalness=0,b.transparent=!1,b.opacity=1,b.needsUpdate=!0,x.color.setHex(14603976),x.roughness=.82,y.visible=!0,D.color.setHex(13353908),D.roughness=.86,P.visible=!0,F.visible=!1):ce==="zen-loft"?(b.color.setHex(13946307),b.roughness=.9,b.metalness=0,b.transparent=!1,b.opacity=1,b.needsUpdate=!0,x.color.setHex(10253905),x.roughness=.68,y.visible=!0,D.color.setHex(4928806),D.roughness=.72,P.visible=!0,F.visible=!1):(b.color.setHex(1976635),b.roughness=.85,b.metalness=.08,b.transparent=!0,b.opacity=.88,b.needsUpdate=!0,y.visible=!1,P.visible=!1,F.visible=!0)};O(s),R.visible=!1,i.add(R);const L=new Ot,B=ce=>{L.scale.setScalar(ce==="trainer"?.9:1)};B(o),i.add(L);const W=c(new qf({color:new pe(1096065),dashSize:.045,gapSize:.032,transparent:!0,opacity:.45,depthWrite:!1})),q=l(new Ri(.015,12,10)),k=c(new li({color:new pe(3462041),transparent:!0,opacity:.65,depthWrite:!1}));let j=[];const X=ce=>{for(const re of j)re.dispose();j=[],L.clear();const Y=Jx(ce);for(const re of Y){const ae=new Float32Array(re.length*3);for(let xe=0;xe<re.length;xe+=1){const Ze=re[xe];ae[xe*3]=Ze.x,ae[xe*3+1]=Ze.y,ae[xe*3+2]=Ze.z}const ge=new nn;ge.setAttribute("position",new It(ae,3)),j.push(ge);const le=new bo(ge,W);le.computeLineDistances(),L.add(le);const Pe=re[re.length-1],Ve=new Be(q,k);Ve.position.set(Pe.x,Pe.y,Pe.z),L.add(Ve)}};X(r);const J=new N,ee=new mt,se=new N(0,0,1);return{applyProps(ce,Y,re){h.apply(ce,Y,re),u.applyBand(ce.prop,re),ce.prop.kind==="foam-roller"?(d.visible=!0,d.position.set(ce.prop.position.x,ce.prop.position.y,ce.prop.position.z),ce.prop.axis==="z"?d.rotation.set(Math.PI/2,ce.prop.rollAngle,0):d.rotation.set(0,ce.prop.rollAngle,Math.PI/2)):d.visible=!1,ce.prop.kind==="wall"?(R.visible=!0,R.position.set(ce.prop.center.x,ce.prop.center.y,ce.prop.center.z),J.set(ce.prop.normal.x,ce.prop.normal.y,ce.prop.normal.z).normalize(),ee.setFromUnitVectors(se,J),R.quaternion.copy(ee)):R.visible=!1},setWeightLabel:h.setWeightLabel,setStageTheme:O,setAvatarStyle:B,rebuildMotionGuides:X,dispose(){h.dispose();for(const ce of j)ce.dispose();j=[]}}}const aM=new Float64Array(1);new Int32Array(aM.buffer);function Eh(i,e){if(e===Id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Qa||e===fu){let t=i.getIndex();if(t===null){const s=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===Qa)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function lM(i){const e=new Map,t=new Map,n=i.clone();return $u(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),l=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=l.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function $u(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)$u(i.children[n],e.children[n],t)}class cM extends Tr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new Rh(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new RM(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=jr.extractUrlBase(e);o=jr.resolveURL(h,this.path)}else o=jr.extractUrlBase(e);this.manager.itemStart(e);const l=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Nu(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(h){try{s.parse(h,o,function(u){t(u),s.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},l={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ju){try{o[ot.KHR_BINARY_GLTF]=new PM(e)}catch(d){r&&r(d);return}s=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new GM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(d){case ot.KHR_MATERIALS_UNLIT:o[d]=new dM;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[d]=new LM(s,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[d]=new CM;break;case ot.KHR_MESH_QUANTIZATION:o[d]=new IM;break;default:f.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(l),h.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function hM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class uM{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let h;const u=new pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],xn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new ro(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new mp(u),h.distance=d;break;case"spot":h=new fp(u),h.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),Wn(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(h),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return n._getNodeRef(t.cache,l,c)})}}class dM{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return li}extendParams(e,t,n){const r=[];e.color=new pe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Gt))}return Promise.all(r)}}class fM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class pM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(s,s)}return Promise.all(r)}}class mM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}}class gM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class _M{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}}class xM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}}class MM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}}class vM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(s[0],s[1],s[2],xn),Promise.all(r)}}class SM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class yM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(s[0],s[1],s[2],xn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Gt)),Promise.all(r)}}class bM{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){const n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}}class TM{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class wM{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=r.images[o.source];let c=n.textureLoader;if(l.uri){const h=n.options.manager.getHandler(l.uri);h!==null&&(c=h)}return n.loadTextureImage(e,o.source,c)}}class EM{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=r.images[o.source];let c=n.textureLoader;if(l.uri){const h=n.options.manager.getHandler(l.uri);h!==null&&(c=h)}return n.loadTextureImage(e,o.source,c)}}class Rh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){const c=r.byteOffset||0,h=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(l,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,r.mode,r.filter),p})})}else return null}}class RM{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const h of r.primitives)if(h.mode!==vn.TRIANGLES&&h.mode!==vn.TRIANGLE_STRIP&&h.mode!==vn.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=n.extensions[this.name].attributes,l=[],c={};for(const h in o)l.push(this.parser.getDependency("accessor",o[h]).then(u=>(c[h]=u,c[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{const u=h.pop(),d=u.isGroup?u.children:[u],f=h[0].count,p=[];for(const _ of d){const M=new je,g=new N,m=new mt,A=new N(1,1,1),R=new Tu(_.geometry,_.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,b),c.SCALE&&A.fromBufferAttribute(c.SCALE,b),R.setMatrixAt(b,M.compose(g,m,A));let v=null;for(const b in c)if(b==="_COLOR_0"){const S=c[b];R.instanceColor=new fo(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){const x=R.geometry;v=new nn,v.name=x.name;for(const y in x.attributes)v.setAttribute(y,x.attributes[y]);for(const y in x.morphAttributes)v.morphAttributes[y]=x.morphAttributes[y];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(const y of x.groups)v.addGroup(y.start,y.count,y.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),R.geometry=v}const S=c[b];v.setAttribute(b,new fo(S.array,S.itemSize,S.normalized))}Vt.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),p.push(R)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Ju="glTF",Vr=12,Ph={JSON:1313821514,BIN:5130562};class PM{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ju)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Vr,s=new DataView(e,Vr);let o=0;for(;o<r;){const l=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===Ph.JSON){const h=new Uint8Array(e,Vr+o,l);this.content=n.decode(h)}else if(c===Ph.BIN){const h=Vr+o;this.body=e.slice(h,h+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class LM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},c={},h={};for(const u in o){const d=rl[u]||u.toLowerCase();l[d]=o[u]}for(const u in e.attributes){const d=rl[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],p=pr[f.componentType];h[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,f){r.decodeDracoFile(u,function(p){for(const _ in p.attributes){const M=p.attributes[_],g=c[_];g!==void 0&&(M.normalized=g)}d(p)},l,h,xn,f)})})}}class CM{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class IM{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Qu extends yr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=l*2,h=l*3,u=r-t,d=(n-t)/u,f=d*d,p=f*d,_=e*h,M=_-h,g=-2*p+3*f,m=p-f,A=1-g,R=m-f+d;for(let v=0;v!==l;v++){const b=o[M+v+l],S=o[M+v+c]*u,x=o[_+v+l],y=o[_+v]*u;s[v]=A*b+R*S+g*x+m*y}return s}}const DM=new mt;class NM extends Qu{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return DM.fromArray(s).normalize().toArray(s),s}}const vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lh={9728:Ct,9729:$t,9984:js,9985:ou,9986:Sa,9987:fi},Ch={33071:qn,33648:oo,10497:Ci},ca={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},FM={CUBICSPLINE:void 0,LINEAR:is,STEP:ns},ha={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function UM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),i.DefaultMaterial}function Gi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function OM(i,e,t){let n=!1,r=!1,s=!1;for(let h=0,u=e.length;h<u;h++){const d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],l=[],c=[];for(let h=0,u=e.length;h<u;h++){const d=e[h];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(f)}if(r){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;l.push(f)}if(s){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){const u=h[0],d=h[1],f=h[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function HM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function BM(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ua(t.attributes):e=i.indices+":"+ua(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+ua(i.targets[n]);return e}function ua(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function sl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zM=new je;class GM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const c=l.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=l.indexOf("Firefox")>-1,o=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?(this.textureLoader=new hp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const l={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Gi(s,l,r),Wn(l,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){for(const c of l.scenes)c.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let l=0,c=o.length;l<c;l++)e[o[l]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,l)=>{const c=this.associations.get(o);c!=null&&this.associations.set(l,c);for(const[h,u]of o.children.entries())s(u,l.children[h])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(jr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=ca[r.type],l=pr[r.componentType],c=r.normalized===!0,h=new l(r.count*o);return Promise.resolve(new Sn(h,o,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const l=o[0],c=ca[r.type],h=pr[r.componentType],u=h.BYTES_PER_ELEMENT,d=u*c,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let M,g;if(p&&p!==d){const m=Math.floor(f/p),A="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let R=t.cache.get(A);R||(M=new h(l,m*p,r.count*p/u),R=new Ef(M,p/u),t.cache.add(A,R)),g=new xl(R,c,f%p/u,_)}else l===null?M=new h(r.count*c):M=new h(l,f,r.count*c),g=new Sn(M,c,_);if(r.sparse!==void 0){const m=ca.SCALAR,A=pr[r.sparse.indices.componentType],R=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,b=new A(o[1],R,r.sparse.count*m),S=new h(o[2],v,r.sparse.count*c);l!==null&&(g=new Sn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,y=b.length;x<y;x++){const D=b[x];if(g.setX(D,S[x*c]),c>=2&&g.setY(D,S[x*c+1]),c>=3&&g.setZ(D,S[x*c+2]),c>=4&&g.setW(D,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let l=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(l=c)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],l=s.images[t],c=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const h=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);const f=(s.samplers||{})[o.sampler]||{};return u.magFilter=Lh[f.magFilter]||$t,u.minFilter=Lh[f.minFilter]||fi,u.wrapS=Ch[f.wrapS]||Ci,u.wrapT=Ch[f.wrapT]||Ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ct&&u.minFilter!==$t,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=r.images[e],l=self.URL||self.webkitURL;let c=o.uri||"",h=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,_){t.parse(f,p,_)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){h=!0;const p=new Blob([f],{type:o.mimeType});return c=l.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,_){let M=p;t.isImageBitmapLoader===!0&&(M=function(g){const m=new Xt(g);m.needsUpdate=!0,p(m)}),t.load(jr.resolveURL(f,s.path),M,void 0,_)})})}const d=u.then(function(f){return h===!0&&l.revokeObjectURL(c),Wn(f,o),f.userData.mimeType=o.mimeType||kM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ot.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const c=s.associations.get(o);o=s.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+n.uuid;let c=this.cache.get(l);c||(c=new wu,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(l,c)),n=c}else if(e.isLine){const l="LineBasicMaterial:"+n.uuid;let c=this.cache.get(l);c||(c=new yl,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(l,c)),n=c}if(r||s||o){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return dt}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const l={},c=s.extensions||{},h=[];if(c[ot.KHR_MATERIALS_UNLIT]){const d=r[ot.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(l,s,t))}else{const d=s.pbrMetallicRoughness||{};if(l.color=new pe(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],xn),l.opacity=f[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",d.baseColorTexture,Gt)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Yn);const u=s.alphaMode||ha.OPAQUE;if(u===ha.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===ha.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==li&&(h.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new tt(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;l.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==li&&(h.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==li){const d=s.emissiveFactor;l.emissive=new pe().setRGB(d[0],d[1],d[2],xn)}return s.emissiveTexture!==void 0&&o!==li&&h.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,Gt)),Promise.all(h).then(function(){const d=new o(l);return s.name&&(d.name=s.name),Wn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Gi(r,d,s),d})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(l){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return Ih(c,l,t)})}const o=[];for(let l=0,c=e.length;l<c;l++){const h=e[l],u=BM(h),d=r[u];if(d)o.push(d.promise);else{let f;h.extensions&&h.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=s(h):f=Ih(new nn,h,t),h.mode===vn.TRIANGLE_STRIP?f=f.then(p=>Eh(p,fu)):h.mode===vn.TRIANGLE_FAN&&(f=f.then(p=>Eh(p,Qa))),r[u]={primitive:h,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c].material===void 0?UM(this.cache):this.getDependency("material",o[c].material);l.push(u)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(c){const h=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,_=u.length;p<_;p++){const M=u[p],g=o[p];let m;const A=h[p];if(g.mode===vn.TRIANGLES||g.mode===vn.TRIANGLE_STRIP||g.mode===vn.TRIANGLE_FAN||g.mode===void 0){const R=s.isSkinnedMesh===!0,v=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");R&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=R&&v?new If(M,A):new Be(M,A),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===vn.LINES)m=new Uf(M,A);else if(g.mode===vn.LINE_STRIP)m=new bo(M,A);else if(g.mode===vn.LINE_LOOP)m=new Of(M,A);else if(g.mode===vn.POINTS)m=new Hf(M,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&HM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Wn(m,s),g.extensions&&Gi(r,m,g),t.assignFinalMaterial(m),d.push(m)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Gi(r,d[0],s),d[0];const f=new Ot;s.extensions&&Gi(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,_=d.length;p<_;p++)f.add(d[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(lf.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Al(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,l=[],c=[];for(let h=0,u=o.length;h<u;h++){const d=o[h];if(d){l.push(d);const f=new je;s!==null&&f.fromArray(s.array,h*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new vl(l,c)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],l=[],c=[],h=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){const p=r.channels[d],_=r.samplers[p.sampler],M=p.target,g=M.node,m=r.parameters!==void 0?r.parameters[_.input]:_.input,A=r.parameters!==void 0?r.parameters[_.output]:_.output;M.node!==void 0&&(o.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",A)),h.push(_),u.push(M))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){const f=d[0],p=d[1],_=d[2],M=d[3],g=d[4],m=[];for(let R=0,v=f.length;R<v;R++){const b=f[R],S=p[R],x=_[R],y=M[R],D=g[R];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const P=n._createAnimationTracks(b,S,x,y,D);if(P)for(let F=0;F<P.length;F++)m.push(P[F])}const A=new ip(s,void 0,m);return Wn(A,r),A})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let c=0,h=r.weights.length;c<h;c++)l.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],l=r.children||[];for(let h=0,u=l.length;h<u;h++)o.push(n.getDependency("node",l[h]));const c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(h){const u=h[0],d=h[1],f=h[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,zM)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);if(u.userData.pivot!==void 0&&d.length>0){const p=u.userData.pivot,_=d[0];u.pivot=new N().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",l=[],c=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return c&&l.push(c),s.camera!==void 0&&l.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let u;if(s.isBone===!0?u=new Au:h.length>1?u=new Ot:h.length===1?u=h[0]:u=new Vt,u!==h[0])for(let d=0,f=h.length;d<f;d++)u.add(h[d]);if(s.name&&(u.userData.name=s.name,u.name=o),Wn(u,s),s.extensions&&Gi(n,u,s),s.matrix!==void 0){const d=new je;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new Ot;n.name&&(s.name=r.createUniqueName(n.name)),Wn(s,n),n.extensions&&Gi(t,s,n);const o=n.nodes||[],l=[];for(let c=0,h=o.length;c<h;c++)l.push(r.getDependency("node",o[c]));return Promise.all(l).then(function(c){for(let u=0,d=c.length;u<d;u++){const f=c[u];f.parent!==null?s.add(lM(f)):s.add(f)}const h=u=>{const d=new Map;for(const[f,p]of r.associations)(f instanceof In||f instanceof Xt)&&d.set(f,p);return u.traverse(f=>{const p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=h(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],l=e.name?e.name:e.uuid,c=[];function h(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}yi[s.path]===yi.weights?(h(e),e.isGroup&&e.children.forEach(h)):c.push(l);let u;switch(yi[s.path]){case yi.weights:u=as;break;case yi.rotation:u=ls;break;case yi.translation:case yi.scale:u=go;break;default:switch(n.itemSize){case 1:u=as;break;case 2:case 3:default:u=go;break}break}const d=r.interpolation!==void 0?FM[r.interpolation]:is,f=this._getArrayFromAccessor(n);for(let p=0,_=c.length;p<_;p++){const M=new u(c[p]+"."+yi[s.path],t.array,f,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=sl(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof ls?NM:Qu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function VM(i,e,t){const n=e.attributes,r=new gi;if(n.POSITION!==void 0){const l=t.json.accessors[n.POSITION],c=l.min,h=l.max;if(c!==void 0&&h!==void 0){if(r.set(new N(c[0],c[1],c[2]),new N(h[0],h[1],h[2])),l.normalized){const u=sl(pr[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const l=new N,c=new N;for(let h=0,u=s.length;h<u;h++){const d=s[h];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const M=sl(pr[f.componentType]);c.multiplyScalar(M)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;const o=new jn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Ih(i,e,t){const n=e.attributes,r=[];function s(o,l){return t.getDependency("accessor",o).then(function(c){i.setAttribute(l,c)})}for(const o in n){const l=rl[o]||o.toLowerCase();l in i.attributes||r.push(s(n[o],l))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(o)}return ct.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Wn(i,e),VM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?OM(i,e.targets,t):i})}function ju(i,e){let t=Number.POSITIVE_INFINITY;const n=(r,s)=>{if(!r)return;r.getWorldPosition(e);const o=e.y-s;o<t&&(t=o)};return n(i.hips,.075),n(i.spine2,.075),n(i.head,.085),n(i.leftHand,vr),n(i.rightHand,vr),n(i.leftKnee,.045),n(i.rightKnee,.045),n(i.leftAnkle,i.restSoleOffsetY+.01),n(i.rightAnkle,i.restSoleOffsetY+.01),n(i.leftToe,i.restSoleOffsetY),n(i.rightToe,i.restSoleOffsetY),Number.isFinite(t)?t:0}function Dh(i){if(i<=.055)return 1;if(i>=.095)return .05;const e=(.095-i)/(.095-.055);return .05+.95*e*e*(3-2*e)}function WM(i,e,t,n,r,s){const{tmpVx:o,tmpLocalPos:l,tmpDeltaWorldQ:c}=s;if((n.contactMode==="feet-planted"||n.contactMode==="lunge-floor")&&e.leftToe&&e.rightToe&&e.leftAnkle&&e.rightAnkle){e.leftAnkle.getWorldPosition(r.vLAn),e.rightAnkle.getWorldPosition(r.vRAn);const h=Dh(t.leftLeg.ankle.y),u=Dh(t.rightLeg.ankle.y),d=h+u,f=(r.vLAn.x*h+r.vRAn.x*u)/d,p=(r.vLAn.z*h+r.vRAn.z*u)/d,_=(t.leftLeg.ankle.x*h+t.rightLeg.ankle.x*u)/d,M=(t.leftLeg.ankle.z*h+t.rightLeg.ankle.z*u)/d;i.position.x+=_-f,i.position.z+=M-p,e.leftToe.getWorldPosition(r.vLTo),e.rightToe.getWorldPosition(r.vRTo);const g=Math.min(r.vLTo.y,r.vRTo.y)-e.restSoleOffsetY,m=Math.max(0,n.lowestSupportY);Math.abs(g-m)<.35&&(i.position.y+=m-g),i.updateMatrixWorld(!0)}else if(n.contactMode==="hands-and-toes"&&e.leftHand&&e.rightHand&&e.leftToe&&e.rightToe){e.leftHand.getWorldPosition(r.vLHd),e.rightHand.getWorldPosition(r.vRHd);const h=n.contacts.leftHandPlantWeight,u=n.contacts.rightHandPlantWeight,d=Math.max(1e-4,h+u),f=(r.vLHd.x*h+r.vRHd.x*u)/d,p=h>.5&&u>.5?Math.min(r.vLHd.y,r.vRHd.y):(r.vLHd.y*h+r.vRHd.y*u)/d,_=(r.vLHd.z*h+r.vRHd.z*u)/d,M=(n.contacts.leftHandTarget.x*h+n.contacts.rightHandTarget.x*u)/d,g=(n.contacts.leftHandTarget.z*h+n.contacts.rightHandTarget.z*u)/d;i.position.set(M-f,vr-p,g-_),i.updateMatrixWorld(!0),e.leftToe.getWorldPosition(r.vLTo),e.rightToe.getWorldPosition(r.vRTo);const m=(r.vLTo.x+r.vRTo.x)*.5,A=Math.min(r.vLTo.y,r.vRTo.y),R=(r.vLTo.z+r.vRTo.z)*.5,v=m-M,b=R-g,S=Math.hypot(v,b),y=Math.max(.042,e.restSoleOffsetY+.012)-A;if(S>.45&&Math.abs(y)>.004&&Math.abs(y)<.45){o.set(-b/S,0,v/S).normalize();const D=Math.max(-.45,Math.min(.45,y/S));c.setFromAxisAngle(o,Math.asin(D)),l.set(M,vr,g),i.quaternion.copy(c),i.position.sub(l).applyQuaternion(c).add(l),i.updateMatrixWorld(!0)}}else if(n.contactMode==="hands-and-knees"&&e.leftKnee&&e.rightKnee){e.leftKnee.getWorldPosition(r.vLKn),e.rightKnee.getWorldPosition(r.vRKn);const h=Math.min(r.vLKn.y,r.vRKn.y)-.045;Math.abs(h)<.35&&(i.position.y-=h),i.updateMatrixWorld(!0)}else if(t.prop.kind!=="foam-roller"&&(n.contactMode==="supine-back"||n.contactMode==="seated-mat"||n.contactMode==="prone-floor"||n.contactMode==="side-lying")&&e.hips){e.hips.getWorldPosition(l);let h=l.y-.075;n.contactMode==="supine-back"&&e.spine2&&(e.spine2.getWorldPosition(l),h=Math.min(h,l.y-.075)),Math.abs(h)<.35&&(i.position.y-=h),i.updateMatrixWorld(!0)}else{const h=ju(e,l);t.prop.kind==="foam-roller"?h<0&&(i.position.y+=-h):Math.abs(h)<.35&&(i.position.y-=h),i.updateMatrixWorld(!0)}}const da=new N,Nh=new N;function XM(i,e,t,n){const r=ju(e,t);if(r<-.005&&(i.position.y+=-r,i.updateMatrixWorld(!0)),(n==null?void 0:n.kind)==="wall"){da.set(n.normal.x,n.normal.y,n.normal.z).normalize(),Nh.set(n.center.x,n.center.y,n.center.z);let s=Number.POSITIVE_INFINITY;const o=(l,c)=>{if(!l)return;l.getWorldPosition(t);const h=t.sub(Nh).dot(da)-.03-c;h<s&&(s=h)};o(e.hips,.075),o(e.spine2,.075),o(e.head,.08),o(e.leftHand,.025),o(e.rightHand,.025),o(e.leftToe,.03),o(e.rightToe,.03),s<-.005&&(i.position.addScaledVector(da,-s),i.updateMatrixWorld(!0))}}const zn=new N,Wr=new N,oi=new N,Fh=new N,Uh=new N;function YM(i,e,t,n,r,s,o,l=!1){if(t||!i.hips||e!=="supine-back"&&e!=="seated-mat"&&e!=="prone-floor"&&e!=="side-lying")return null;const c=n?i.leftUpLeg:i.rightUpLeg,h=n?i.leftKnee:i.rightKnee,u=n?i.leftAnkle:i.rightAnkle;if(!c||!h||!u)return null;i.hips.getWorldPosition(Fh),c.getWorldPosition(zn),h.getWorldPosition(Wr),u.getWorldPosition(oi);let d=Fh.y-.075;e==="supine-back"&&i.spine2&&(i.spine2.getWorldPosition(Uh),d=Math.min(d,Uh.y-.075));const f=d+i.restSoleOffsetY+.015,p=d+i.restAnkleOffsetY,_=d+.05,M=oi.y<=f+.08,g=l&&s.y<-.2&&(e==="supine-back"||e==="seated-mat"),m=Math.max(0,_-Wr.y);if(!g&&m===0&&oi.y>=f-.002)return{thighDir:r,shinDir:s,nearMat:M};if(!g&&m>0){const S=Wr.x-zn.x,x=Wr.y+m-zn.y,y=Wr.z-zn.z,D=Math.hypot(S,x,y)||1,P={x:S/D,y:x/D,z:y/D},F=n?i.boneLengths.leftThigh:i.boneLengths.rightThigh,O=zn.y+P.y*F,L=oi.x-(zn.x+P.x*F),B=Math.max(oi.y+m,f)-O,W=oi.z-(zn.z+P.z*F),q=Math.hypot(L,B,W)||1;return{thighDir:P,shinDir:{x:L/q,y:B/q,z:W/q},nearMat:!0}}const A=n?i.boneLengths.leftThigh:i.boneLengths.rightThigh,R=n?i.boneLengths.leftShin:i.boneLengths.rightShin,v=g?p:Math.max(oi.y,f),b=Ku({x:zn.x,y:zn.y,z:zn.z},{x:oi.x,y:v,z:oi.z},A,R,o);return{thighDir:b.upperDir,shinDir:b.lowerDir,nearMat:!0}}const qM=78*Math.PI/180;function KM(i,e,t=qM){if(!i||!e)return;const n=i.quaternion.angleTo(e);n>t&&n>1e-4&&(i.quaternion.slerpQuaternions(e,i.quaternion,t/n),i.updateMatrixWorld(!0))}const hn=new mt,Sr=new mt,Dn=new mt,_n=new mt,cn=new mt,Jn=new mt,Ei=new N,Mo=new N;function ed(i,e,t,n,r,s){if(!i||!e)return;i.getWorldQuaternion(hn),Sr.copy(e).invert().premultiply(hn),Ei.set(0,0,r).applyQuaternion(Sr);const o=Zu(t,{x:Ei.x,y:Ei.y,z:Ei.z},n,s,!1);Math.abs(o)<.02||(Mo.set(t.x,t.y,t.z).normalize(),Dn.setFromAxisAngle(Mo,o),_n.copy(Dn).multiply(hn),i.parent?(i.parent.getWorldQuaternion(cn),Jn.copy(cn).invert(),i.quaternion.copy(Jn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))}function Oh(i,e,t,n){ed(i,e,t,n,1,2.4)}function Hh(i,e,t,n){ed(i,e,t,n,-1,Math.PI)}const ZM=new mt,Bh=new N,kh=new N;function $M(i,e,t,n,r){if(!i||!e)return;const s=t.get(e),o=t.get(i);if(!s||!o)return;const l=n.x*r.x+n.y*r.y+n.z*r.z,c=l<=-.45?0:l>=.05?1:(l+.45)/.5;i.position.copy(o.restLocalPos),c>.001&&(i.position.y+=.03*.97*c,i.position.z-=.03*.24*c);const h=l<=-.4?0:l>=0?.28:.28*((l+.4)/.4);if(h<=.001){i.quaternion.copy(o.restLocalQuat),i.updateMatrixWorld(!0);return}i.parent?(i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(cn)):cn.identity(),hn.copy(cn).multiply(o.restLocalQuat),Sr.copy(o.restWorldQuat).invert().premultiply(hn),Bh.copy(s.restWorldDir).applyQuaternion(Sr).normalize(),kh.set(n.x,n.y,n.z).normalize(),Dn.setFromUnitVectors(Bh,kh),Dn.slerp(ZM,1-h),_n.copy(Dn).multiply(hn),Jn.copy(cn).invert(),i.quaternion.copy(Jn).multiply(_n),i.updateMatrixWorld(!0)}function JM(i,e,t){if(!i)return;i.getWorldQuaternion(hn),Ei.set(0,0,1).applyQuaternion(hn);const n=Zu(e,{x:Ei.x,y:Ei.y,z:Ei.z},t,.95);Math.abs(n)<.02||(Mo.set(e.x,e.y,e.z).normalize(),Dn.setFromAxisAngle(Mo,n*.65),_n.copy(Dn).multiply(hn),i.parent?(i.parent.getWorldQuaternion(cn),Jn.copy(cn).invert(),i.quaternion.copy(Jn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))}function QM(i,e,t,n=!1){const r=i==="hands-and-knees"||i==="prone-floor";return r&&Math.abs(e.y)<.45?{dir:{x:e.x,y:0,z:e.z},weight:1,maxRomRad:118*Math.PI/180,flattenDir:{x:e.x,y:0,z:e.z}}:n&&e.y<-.2&&Math.abs(t.y)<.45&&(i==="supine-back"||i==="seated-mat")?{dir:{x:t.x,y:0,z:t.z},weight:1,maxRomRad:78*Math.PI/180,flattenDir:null}:{dir:t,weight:r?1:.9,maxRomRad:r?118*Math.PI/180:78*Math.PI/180,flattenDir:null}}const zh=new N,Gh=new N,qs=new N,Ks=new N;function jM(i,e,t){!i||!e||(i.updateMatrixWorld(!0),i.getWorldPosition(zh),e.getWorldPosition(Gh),qs.subVectors(Gh,zh),!(qs.lengthSq()<1e-6)&&(qs.normalize(),Ks.set(t.x,0,t.z),!(Ks.lengthSq()<1e-6)&&(Ks.normalize(),Dn.setFromUnitVectors(qs,Ks),i.getWorldQuaternion(hn),_n.copy(Dn).multiply(hn),i.parent?(i.parent.getWorldQuaternion(cn),Jn.copy(cn).invert(),i.quaternion.copy(Jn).multiply(_n)):i.quaternion.copy(_n),i.updateMatrixWorld(!0))))}const Zs=new N,Vh=new N,Vi=new N,Wi=new N,ev=new N;function tv(i,e,t,n,r=.9,s=72*Math.PI/180){if(!i||!e||(i.parent?(i.parent.updateWorldMatrix(!0,!1),i.parent.getWorldQuaternion(cn)):cn.identity(),hn.copy(cn).multiply(e.restLocalQuat),Sr.copy(e.restWorldQuat).invert().premultiply(hn),Zs.copy(e.restWorldDir).applyQuaternion(Sr).normalize(),Vh.set(t.x,t.y,t.z).normalize(),Vi.crossVectors(Vh,Zs),Vi.lengthSq()<1e-4)||(Vi.normalize(),Wi.set(n.x,n.y,n.z),Wi.addScaledVector(Vi,-Wi.dot(Vi)),Wi.lengthSq()<1e-4))return;Wi.normalize();const o=Math.max(-1,Math.min(1,Zs.dot(Wi))),l=ev.crossVectors(Zs,Wi).dot(Vi);let c=Math.atan2(l,o);c>105*Math.PI/180&&(c-=Math.PI*2);const h=38*Math.PI/180,u=Math.max(-s,Math.min(h,c))*r;Dn.setFromAxisAngle(Vi,u),_n.copy(Dn).multiply(hn),Jn.copy(cn).invert(),i.quaternion.copy(Jn).multiply(_n),i.updateMatrixWorld(!0)}function nv(i,e,t,n,r,s,o){const l=QM(n,r,s,o);l.flattenDir?(jM(i,e,l.flattenDir),KM(i,t==null?void 0:t.restLocalQuat,l.maxRomRad)):tv(i,t,r,l.dir,l.weight,l.maxRomRad)}const iv=1.05,Wh=new mt,rv=new N(0,0,1);function sv(i,e,t){const n=t==="closed-grip"?iv:0;for(const[r,s]of[[i.leftFingers,-1],[i.rightFingers,1]])for(const o of r){const l=e.get(o);l&&(n===0?o.quaternion.copy(l.restLocalQuat):(Wh.setFromAxisAngle(rv,s*n),o.quaternion.copy(l.restLocalQuat).multiply(Wh)))}}function ov(i,e,t,n,r){if(!e)return null;const s=e.position.clone(),o=e.quaternion.clone(),l=new mt;e.getWorldQuaternion(l);const c=new N(n.x,n.y,n.z).normalize();if(r)c.set(r.x,r.y,r.z).normalize();else if(t){const u=new N,d=new N;e.getWorldPosition(u),t.getWorldPosition(d),d.distanceToSquared(u)>1e-6&&c.copy(d).sub(u).normalize()}const h={bone:e,restLocalPos:s,restLocalQuat:o,restWorldQuat:l,restWorldDir:c};return i.set(e,h),h}function av(i,e,t,n){e.leftHand?(e.leftHand.getWorldPosition(i.vLHd),i.vLHd.x+=n.limbDirs.leftForearm.x*.075,i.vLHd.y+=n.limbDirs.leftForearm.y*.075,i.vLHd.z+=n.limbDirs.leftForearm.z*.075):i.vLHd.set(t.leftArm.hand.x,t.leftArm.hand.y,t.leftArm.hand.z),e.rightHand?(e.rightHand.getWorldPosition(i.vRHd),i.vRHd.x+=n.limbDirs.rightForearm.x*.075,i.vRHd.y+=n.limbDirs.rightForearm.y*.075,i.vRHd.z+=n.limbDirs.rightForearm.z*.075):i.vRHd.set(t.rightArm.hand.x,t.rightArm.hand.y,t.rightArm.hand.z),e.leftKnee?e.leftKnee.getWorldPosition(i.vLKn):i.vLKn.set(t.leftLeg.knee.x,t.leftLeg.knee.y,t.leftLeg.knee.z),e.rightKnee?e.rightKnee.getWorldPosition(i.vRKn):i.vRKn.set(t.rightLeg.knee.x,t.rightLeg.knee.y,t.rightLeg.knee.z),e.leftAnkle?e.leftAnkle.getWorldPosition(i.vLAn):i.vLAn.set(t.leftLeg.ankle.x,t.leftLeg.ankle.y,t.leftLeg.ankle.z),e.rightAnkle?e.rightAnkle.getWorldPosition(i.vRAn):i.vRAn.set(t.rightLeg.ankle.x,t.rightLeg.ankle.y,t.rightLeg.ankle.z),e.leftToe?e.leftToe.getWorldPosition(i.vLTo):i.vLTo.set(t.leftLeg.toe.x,t.leftLeg.toe.y,t.leftLeg.toe.z),e.rightToe?e.rightToe.getWorldPosition(i.vRTo):i.vRTo.set(t.rightLeg.toe.x,t.rightLeg.toe.y,t.rightLeg.toe.z)}function Gn(i,e,t){if(!i||!e)return t;const n=new N,r=new N;i.getWorldPosition(n),e.getWorldPosition(r);const s=n.distanceTo(r);return s>.05&&s<1.2?s:t}function lv(i,e,t){const n=Pt(i,"Hips"),r=Pt(i,"Spine"),s=Pt(i,"Spine1"),o=Pt(i,"Spine2"),l=Pt(i,"Neck"),c=Pt(i,"Head"),h=Pt(i,"HeadTop_End"),u=Pt(i,"LeftShoulder"),d=Pt(i,"LeftArm"),f=Pt(i,"LeftForeArm"),p=Pt(i,"LeftHand"),_=Pt(i,"RightShoulder"),M=Pt(i,"RightArm"),g=Pt(i,"RightForeArm"),m=Pt(i,"RightHand"),A=Pt(i,"LeftUpLeg"),R=Pt(i,"LeftLeg"),v=Pt(i,"LeftFoot"),b=Pt(i,"LeftToeBase"),S=Pt(i,"RightUpLeg"),x=Pt(i,"RightLeg"),y=Pt(i,"RightFoot"),D=Pt(i,"RightToeBase");let P=.032,F=.115;if(n&&b){const q=new N,k=new N,j=new N;n.getWorldPosition(q);const X=Math.max(.5,q.y);i.scale.setScalar(.88/X),e.updateMatrixWorld(!0),b.getWorldPosition(k),P=Math.max(.015,k.y),v&&(v.getWorldPosition(j),F=Math.max(P+.04,j.y))}const O={leftUpperArm:Gn(d,f,Vn.leftUpperArm),leftForearm:Gn(f,p,Vn.leftForearm),rightUpperArm:Gn(M,g,Vn.rightUpperArm),rightForearm:Gn(g,m,Vn.rightForearm),leftThigh:Gn(A,R,Vn.leftThigh),leftShin:Gn(R,v,Vn.leftShin),rightThigh:Gn(S,x,Vn.rightThigh),rightShin:Gn(x,y,Vn.rightShin),restSoleOffsetY:P,palmOffset:Vn.palmOffset,torsoScale:Math.max(.75,Math.min(1.25,Gn(n,o,.4)/.46)),shoulderHalfWidth:Math.max(.13,Math.min(.24,Gn(d,M,.32)*.5))},L=(q,k,j,X)=>ov(t,q,k,j,X);L(n,r,{x:0,y:1,z:0}),L(r,s,{x:0,y:1,z:0}),L(s,o,{x:0,y:1,z:0}),L(o,l,{x:0,y:1,z:0}),L(l,c,{x:0,y:1,z:0}),L(c,h,{x:0,y:1,z:0}),L(u,d,{x:1,y:0,z:0}),L(d,f,{x:.7,y:-.7,z:0}),L(f,p,{x:.7,y:-.7,z:0}),L(p,null,{x:.7,y:-.7,z:0}),L(_,M,{x:-1,y:0,z:0}),L(M,g,{x:-.7,y:-.7,z:0}),L(g,m,{x:-.7,y:-.7,z:0}),L(m,null,{x:-.7,y:-.7,z:0}),L(A,R,{x:0,y:-1,z:0}),L(R,v,{x:0,y:-1,z:0}),L(v,b,{x:0,y:0,z:1},{x:0,y:0,z:1}),L(S,x,{x:0,y:-1,z:0}),L(x,y,{x:0,y:-1,z:0}),L(y,D,{x:0,y:0,z:1},{x:0,y:0,z:1});const B=[];for(const q of["Bone_025","Bone_024","Bone_029"]){const k=Pt(i,q);k&&(L(k,null,{x:1,y:0,z:0}),B.push(k))}const W=[];for(const q of["Bone_020","Bone_019","Bone_030"]){const k=Pt(i,q);k&&(L(k,null,{x:-1,y:0,z:0}),W.push(k))}return{hips:n,spine1:s,spine2:o,neck:l,head:c,leftShoulder:u,rightShoulder:_,leftArm:d,rightArm:M,leftForeArm:f,rightForeArm:g,leftHand:p,rightHand:m,leftUpLeg:A,rightUpLeg:S,leftKnee:R,rightKnee:x,leftAnkle:v,rightAnkle:y,leftToe:b,rightToe:D,leftFingers:B,rightFingers:W,restSoleOffsetY:P,restAnkleOffsetY:F,boneLengths:O}}let Xr=null;function cv(){return Xr||(Xr=fetch(`${typeof import.meta<"u"?"/home-fitness/pr-preview/pr-114/":"/"}models/trainer-male.glb`).then(t=>{if(!t.ok)throw new Error(`Failed to fetch trainer model (${t.status})`);return t.arrayBuffer()}),Xr.catch(()=>{Xr=null})),Xr}function Pt(i,e){let t=null;const n=e.toLowerCase();return i.traverse(r=>{if(!t&&r.isBone){const s=r.name.toLowerCase();(s===n||s.endsWith(`:${n}`)||s.endsWith(n))&&(t=r)}}),t}function fa(i,e,t,n,r,s){return n.set(i.left.x,i.left.y,i.left.z),r.set(i.up.x,i.up.y,i.up.z),s.set(i.forward.x,i.forward.y,i.forward.z),t.makeBasis(n,r,s),e.setFromRotationMatrix(t)}function Xh(i){i.traverse(e=>{var t,n,r,s,o,l;if(e.isMesh){const c=e;(t=c.geometry)==null||t.dispose();const h=Array.isArray(c.material)?c.material:[c.material];for(const u of h){if(!u)continue;const d=u;(n=d.map)==null||n.dispose(),(r=d.normalMap)==null||r.dispose(),(s=d.roughnessMap)==null||s.dispose(),(o=d.metalnessMap)==null||o.dispose(),(l=d.aoMap)==null||l.dispose(),u.dispose()}}})}function hv(i,e,t,n){const r=new je,s=new N,o=new N,l=new N,c=new N,h=new N,u=new mt,d=new mt,f=new mt,p=new mt,_=new mt,M=new mt,g=new mt,m=new mt,A=new mt,R=new mt,v=new mt,b=new N,S=new mt,x=(P,F)=>{const O=t.get(P);O&&(P.parent?(P.parent.updateWorldMatrix(!0,!1),P.parent.getWorldQuaternion(u)):u.identity(),f.copy(u).multiply(O.restLocalQuat),_.copy(F).multiply(f),d.copy(u).invert(),P.quaternion.copy(d).multiply(_),P.updateMatrixWorld(!0))},y=(P,F,O=1)=>{if(!P)return;const L=t.get(P);if(!L)return;P.parent?(P.parent.updateWorldMatrix(!0,!1),P.parent.getWorldQuaternion(u)):u.identity(),f.copy(u).multiply(L.restLocalQuat),S.copy(L.restWorldQuat).invert().premultiply(f),h.copy(L.restWorldDir).applyQuaternion(S).normalize(),c.set(F.x,F.y,F.z).normalize(),h.dot(c)<-.999?(s.set(0,0,1),Math.abs(h.z)>.9&&s.set(0,1,0),s.cross(h).normalize(),p.setFromAxisAngle(s,Math.PI*O)):(p.setFromUnitVectors(h,c),O<1&&p.slerp(v,1-O)),_.copy(p).multiply(f),d.copy(u).invert(),P.quaternion.copy(d).multiply(_),P.updateMatrixWorld(!0)},D=(P,F,O,L,B,W,q,k,j)=>{var Pe;if(!P||!F)return;P.getWorldPosition(b);const X=Ku({x:b.x,y:b.y,z:b.z},O,L,B,W),J=j,ee=J>=.999?X.upperDir:{x:q.x+(X.upperDir.x-q.x)*J,y:q.y+(X.upperDir.y-q.y)*J,z:q.z+(X.upperDir.z-q.z)*J},se=J>=.999?X.lowerDir:{x:k.x+(X.lowerDir.x-k.x)*J,y:k.y+(X.lowerDir.y-k.y)*J,z:k.z+(X.lowerDir.z-k.z)*J};y(P,ee);const ce=ee.x*se.x+ee.y*se.y+ee.z*se.z,Y=ee.x*ce-se.x,re=ee.y*ce-se.y,ae=ee.z*ce-se.z,ge=Math.hypot(Y,re,ae),le=ge>.12?{x:Y/ge,y:re/ge,z:ae/ge}:W;Hh(P,(Pe=t.get(P))==null?void 0:Pe.restWorldQuat,ee,le),y(F,se)};return function(F,O){if(!e.hips)return;const L=$x(F,O,e.boneLengths);i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0);const B=fa(L.pelvisBasis,M,r,s,o,l);e.hips.parent?(e.hips.parent.updateWorldMatrix(!0,!1),b.set(L.pelvisPosition.x,L.pelvisPosition.y,L.pelvisPosition.z),e.hips.parent.worldToLocal(b),e.hips.position.copy(b)):e.hips.position.set(L.pelvisPosition.x,L.pelvisPosition.y,L.pelvisPosition.z),x(e.hips,B);const W=fa(L.chestBasis,g,r,s,o,l);A.copy(B).invert().premultiply(W),e.spine1&&(p.copy(v).slerp(A,.4),x(e.spine1,p)),e.spine2&&(p.copy(v).slerp(A,.6),x(e.spine2,p));const q=fa(L.headBasis,m,r,s,o,l);R.copy(W).invert().premultiply(q),e.neck&&(p.copy(v).slerp(R,.35),x(e.neck,p)),e.head&&(p.copy(v).slerp(R,.65),x(e.head,p));const k=(ee,se=!1)=>{var gt;if(!e)return;const ce=ee?e.leftShoulder:e.rightShoulder,Y=ee?e.leftArm:e.rightArm,re=ee?e.leftForeArm:e.rightForeArm,ae=ee?L.limbDirs.leftUpperArm:L.limbDirs.rightUpperArm,ge=ee?L.limbDirs.leftForearm:L.limbDirs.rightForearm,le=ee?L.contacts.leftHandPlanted:L.contacts.rightHandPlanted,Pe=ee?L.contacts.leftHandPlantWeight:L.contacts.rightHandPlantWeight,Ve=ee?L.contacts.leftHandTarget:L.contacts.rightHandTarget,xe=ee?e.boneLengths.leftUpperArm:e.boneLengths.rightUpperArm,Ze=ee?e.boneLengths.leftForearm:e.boneLengths.rightForearm,Je=ee?L.limbPoles.leftArm:L.limbPoles.rightArm,Xe=ee?L.leftDumbbellAxis:L.rightDumbbellAxis;se||$M(ce,Y,t,ae,L.chestBasis.up),le?D(Y,re,Ve,xe,Ze,Je,ae,ge,Pe):se||(y(Y,ae),Hh(Y,Y?(gt=t.get(Y))==null?void 0:gt.restWorldQuat:void 0,ae,Je),y(re,ge),L.handGrip==="closed-grip"&&JM(re,ge,Xe))};k(!0),k(!1);const j=ee=>{var Ze,Je;const se=ee?e.leftUpLeg:e.rightUpLeg,ce=ee?e.leftKnee:e.rightKnee,Y=ee?e.leftAnkle:e.rightAnkle,re=ee?e.leftToe:e.rightToe,ae=ee?L.limbDirs.leftThigh:L.limbDirs.rightThigh,ge=ee?L.limbDirs.leftShin:L.limbDirs.rightShin,le=ee?L.limbDirs.leftFoot:L.limbDirs.rightFoot,Pe=ee?L.limbPoles.leftLeg:L.limbPoles.rightLeg,Ve=ee?L.contacts.leftFootPlanted:L.contacts.rightFootPlanted;y(se,ae),Oh(se,se?(Ze=t.get(se))==null?void 0:Ze.restWorldQuat:void 0,ae,Pe),y(ce,ge);const xe=YM(e,L.contactMode,F.prop.kind==="foam-roller",ee,ae,ge,Pe,Ve);xe&&(xe.thighDir!==ae||xe.shinDir!==ge)&&(y(se,xe.thighDir),Oh(se,se?(Je=t.get(se))==null?void 0:Je.restWorldQuat:void 0,xe.thighDir,Pe),y(ce,xe.shinDir)),nv(Y,re,Y?t.get(Y):void 0,L.contactMode,xe?xe.shinDir:ge,le,Ve)};j(!0),j(!1),sv(e,t,L.handGrip);const X=F.prop.kind==="wall"?{x:0,y:1,z:0}:{x:L.chestBasis.up.x,y:0,z:L.chestBasis.up.z},J=(ee,se,ce)=>{if(!ee)return;const Y=t.get(ee);if(se>.01){if(y(ee,X,.85*se),F.prop.kind!=="wall"&&Y&&(ee.getWorldQuaternion(f),S.copy(Y.restWorldQuat).invert().premultiply(f),h.set(ce?-Math.SQRT1_2:Math.SQRT1_2,-Math.SQRT1_2,0).applyQuaternion(S),c.set(X.x,X.y,X.z).normalize(),h.addScaledVector(c,-h.dot(c)),h.lengthSq()>1e-4)){h.normalize(),s.set(0,-1,0),o.crossVectors(h,s);const re=Math.atan2(o.dot(c),h.dot(s))*se;Math.abs(re)>.01&&(p.setFromAxisAngle(c,re),x(ee,p))}}else Y&&ee.quaternion.copy(Y.restLocalQuat)};J(e.leftHand,L.contacts.leftHandPlantWeight,!0),J(e.rightHand,L.contacts.rightHandPlantWeight,!1),i.updateMatrixWorld(!0),WM(i,e,F,L,n,{tmpVx:s,tmpLocalPos:b,tmpDeltaWorldQ:p}),k(!0,!0),k(!1,!0),J(e.leftHand,L.contacts.leftHandPlantWeight,!0),J(e.rightHand,L.contacts.rightHandPlantWeight,!1),XM(i,e,b,F.prop),av(n,e,F,L)}}function uv(i,e){const t=new Ot;t.visible=!1,i.add(t);const n={vLHd:new N,vRHd:new N,vLKn:new N,vRKn:new N,vLAn:new N,vRAn:new N,vLTo:new N,vRTo:new N};let r=!1,s=!1,o=e.initialVisible,l=null,c=null;const h=new Map;return cv().then(u=>{if(s)return;const d=new cM;return new Promise((f,p)=>{d.parse(u.slice(0),"",_=>{var m;if(s){Xh(_.scene),f();return}const M=_.scene;M.traverse(A=>{if(A.isMesh){const R=A;R.castShadow=!0,R.receiveShadow=!0,R.isSkinnedMesh&&(R.frustumCulled=!1)}}),t.add(M),t.updateMatrixWorld(!0);const g=lv(M,t,h);c=hv(t,g,h,n),l=M,r=!0,t.visible=o,(m=e.onReady)==null||m.call(e),f()},_=>p(_))})}).catch(u=>{var d;s||(d=e.onError)==null||d.call(e)}),{isReady:()=>r,setVisible(u){o=u,t.visible=r&&u},applyPose(u,d){!r||!c||c(u,d)},vectors:n,dispose(){s=!0,r=!1,c=null,l&&(Xh(l),t.remove(l),l=null),i.remove(t),h.clear()}}}function Rr(i,e=1,t=1,n=!0){const r=new Ru(i);return r.colorSpace=Gt,r.generateMipmaps=n,r.minFilter=n?fi:$t,r.anisotropy=n?4:1,(e!==1||t!==1)&&(r.wrapS=Ci,r.wrapT=Ci,r.repeat.set(e,t)),r.needsUpdate=!0,r}function Pr(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Lr(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Yh(i){const t=Pr(512,512),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;const r=Lr(i==="cedar"?104729:224737),s=8,o=512/s,l=i==="cedar"?[[206,144,88],[194,132,78],[214,152,96],[186,124,72]]:[[122,82,54],[108,70,46],[130,88,58],[98,64,42]];for(let c=0;c<s;c+=1){const h=c*o,u=l[c%l.length]??[180,124,76],d=(r()-.5)*16,f=Math.min(255,Math.max(0,Math.round(u[0]+d))),p=Math.min(255,Math.max(0,Math.round(u[1]+d*.85))),_=Math.min(255,Math.max(0,Math.round(u[2]+d*.7))),M=n.createLinearGradient(0,h,0,h+o);M.addColorStop(0,`rgb(${Math.min(255,f+8)}, ${Math.min(255,p+6)}, ${Math.min(255,_+4)})`),M.addColorStop(.5,`rgb(${f}, ${p}, ${_})`),M.addColorStop(1,`rgb(${Math.max(0,f-10)}, ${Math.max(0,p-8)}, ${Math.max(0,_-6)})`),n.fillStyle=M,n.fillRect(0,h,512,o);for(let m=0;m<34;m+=1){const A=h+r()*o,R=r()>.42;n.fillStyle=R?"rgba(42, 22, 8, 0.085)":"rgba(255, 232, 200, 0.075)",n.fillRect(0,A,512,1+r()*2.2)}const g=Math.floor((c*197+91)%512*.88+20);n.fillStyle="rgba(26, 14, 6, 0.42)",n.fillRect(g,h,2,o),n.fillStyle="rgba(255, 235, 205, 0.1)",n.fillRect(g+2,h,1,o),n.fillStyle=i==="cedar"?"rgba(54, 28, 10, 0.48)":"rgba(18, 10, 4, 0.6)",n.fillRect(0,h,512,2.5),n.fillStyle="rgba(255, 236, 208, 0.12)",n.fillRect(0,h+2.5,512,1)}return Rr(t,i==="cedar"?2.4:3,i==="cedar"?2:2.6,!0)}function dv(){const e=Pr(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;t.fillStyle="#68993b",t.fillRect(0,0,512,512);const n=Lr(73856);for(let r=0;r<120;r+=1){const s=n()*512,o=n()*512,l=18+n()*44;t.fillStyle=n()>.45?"rgba(154, 204, 72, 0.16)":"rgba(62, 108, 34, 0.15)",t.beginPath(),t.arc(s,o,l,0,Math.PI*2),t.fill()}for(let r=0;r<4200;r+=1){const s=n()*512,o=n()*512,l=1.5+n()*2.5,c=3+n()*7,h=n();t.fillStyle=h>.65?"rgba(176, 218, 88, 0.34)":h>.3?"rgba(72, 122, 38, 0.3)":"rgba(202, 232, 114, 0.22)",t.fillRect(s,o,l,c)}return Rr(e,8,8,!0)}function fv(){const t=Pr(512,256),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;const r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#1a68db"),r.addColorStop(.24,"#389af2"),r.addColorStop(.46,"#8ac7fa"),r.addColorStop(.56,"#d9eefc"),r.addColorStop(.61,"#f3f7f4"),r.addColorStop(.68,"#7ea082"),r.addColorStop(1,"#4d7c36"),n.fillStyle=r,n.fillRect(0,0,512,256);const s=n.createRadialGradient(512*.24,256*.34,4,512*.24,256*.34,96);s.addColorStop(0,"rgba(255, 253, 240, 0.92)"),s.addColorStop(.32,"rgba(254, 243, 199, 0.36)"),s.addColorStop(1,"rgba(254, 243, 199, 0)"),n.fillStyle=s,n.fillRect(0,0,512,256);const o=Lr(99173);for(let c=0;c<18;c+=1){const h=o()*512,u=256*(.16+o()*.26),d=4+Math.floor(o()*4);for(let f=0;f<d;f+=1){const p=h+(f-d*.5)*(12+o()*10),_=u+(o()-.5)*9,M=18+o()*26,g=7+o()*9,m=n.createRadialGradient(p,_,1,p,_,M);m.addColorStop(0,"rgba(255, 255, 255, 0.34)"),m.addColorStop(.6,"rgba(241, 248, 255, 0.14)"),m.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=m,n.save(),n.translate(p,_),n.scale(1,g/M),n.beginPath(),n.arc(0,0,M,0,Math.PI*2),n.fill(),n.restore()}}const l=(c,h,u,d)=>{n.fillStyle=u,n.beginPath(),n.moveTo(0,256);for(let f=0;f<=512;f+=4){const p=f/512*Math.PI*2,_=c-(Math.sin(p*2+d)*.5+Math.sin(p*3-d*.7)*.32+Math.cos(p*5+d*1.3)*.18)*h;n.lineTo(f,_)}n.lineTo(512,256),n.closePath(),n.fill()};return l(256*.585,7,"rgba(138, 174, 194, 0.55)",.6),l(256*.605,5.5,"rgba(108, 148, 142, 0.62)",2.1),Rr(t,1,1,!1)}function pv(){const e=Pr(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#d8dfe6"),n.addColorStop(.55,"#e6ebf0"),n.addColorStop(1,"#cbd4dd"),t.fillStyle=n,t.fillRect(0,0,512,512);const r=Lr(48611);for(let s=0;s<900;s+=1){const o=r()*512,l=r()*512,c=4+r()*24;t.fillStyle=r()>.5?"rgba(255, 255, 255, 0.03)":"rgba(30, 41, 59, 0.025)",t.beginPath(),t.arc(o,l,c,0,Math.PI*2),t.fill()}return Rr(e,1,1,!0)}function mv(){const t=Pr(128,256),n=t==null?void 0:t.getContext("2d");if(!t||!n)return null;n.fillStyle="#2d6336",n.fillRect(0,0,128,256);const r=Lr(31337);for(let s=0;s<256;s+=12){const o=4+r()*5;n.fillStyle="rgba(134, 186, 108, 0.42)",n.fillRect(10,s+r()*3,108,o)}return n.fillStyle="#b7d46c",n.fillRect(0,0,10,256),n.fillRect(118,0,10,256),Rr(t,1,1,!0)}function gv(){const e=Pr(512,512),t=e==null?void 0:e.getContext("2d");if(!e||!t)return null;t.fillStyle="#bfb6a6",t.fillRect(0,0,512,512);const n=Lr(60757),r=4,s=2,o=512/r,l=512/s,c=5,h=[[237,231,220],[231,224,211],[241,236,226],[226,219,206]];for(let u=0;u<r;u+=1){const d=u%2===1?l*.5:0;for(let f=-1;f<=s;f+=1){const p=f*l+d,_=u*o,M=p+c*.5,g=_+c*.5,m=l-c,A=o-c,R=h[(u*3+f+4)%h.length]??[234,228,216],v=(n()-.5)*10,b=Math.min(255,Math.max(0,Math.round(R[0]+v))),S=Math.min(255,Math.max(0,Math.round(R[1]+v*.95))),x=Math.min(255,Math.max(0,Math.round(R[2]+v*.9))),y=t.createLinearGradient(M,g,M+m,g+A);y.addColorStop(0,`rgb(${Math.min(255,b+5)}, ${Math.min(255,S+5)}, ${Math.min(255,x+4)})`),y.addColorStop(.55,`rgb(${b}, ${S}, ${x})`),y.addColorStop(1,`rgb(${Math.max(0,b-7)}, ${Math.max(0,S-7)}, ${Math.max(0,x-6)})`),t.fillStyle=y,t.fillRect(M,g,m,A);for(let D=0;D<14;D+=1){const P=g+n()*A,F=m*(.25+n()*.65),O=M+n()*(m-F);t.fillStyle=n()>.45?"rgba(160, 148, 132, 0.09)":"rgba(255, 253, 248, 0.14)",t.fillRect(O,P,F,1+n()*2.2)}for(let D=0;D<22;D+=1)t.fillStyle=n()>.5?"rgba(136, 124, 108, 0.08)":"rgba(255, 255, 252, 0.12)",t.fillRect(M+n()*m,g+n()*A,1.5+n()*3,1+n()*1.5);t.fillStyle="rgba(255, 253, 248, 0.28)",t.fillRect(M,g,m,1.5)}}return Rr(e,4,4,!0)}function qh(i,e){const{trackGeo:t,trackMat:n}=i,r=new Ot,s=new Be(t(new xr(.28,20)),n(new li({color:new pe(988970),transparent:!0,opacity:.26,depthWrite:!1})));s.rotation.x=-Math.PI/2,s.position.y=.002,r.add(s);const o=n(new dt({color:new pe(13203540),roughness:.8,metalness:.02})),l=new Be(t(new yn(.21,.155,.35,18)),o);l.position.y=.175,r.add(l);const c=new Be(t(new yn(.22,.21,.032,18)),o);c.position.y=.345,r.add(c);const h=new Be(t(new xr(.195,16)),n(new dt({color:new pe(3548957),roughness:.96})));h.rotation.x=-Math.PI/2,h.position.y=.34,r.add(h);const u=n(new dt({...e?{map:e}:{},color:e?new pe(16777215):new pe(3568450),roughness:.44,metalness:.03})),d=n(new dt({...e?{map:e}:{},color:e?new pe(14676696):new pe(5410638),roughness:.42,metalness:.03})),f=t(new yn(.004,.038,1,5,1));return f.scale(1,1,.22),[[0,0,.7,.1,.04,-.03],[.05,.04,.62,.7,.12,-.09],[-.06,.03,.65,2.2,.1,.11],[.03,-.06,.6,3.8,-.11,-.06],[-.05,-.05,.58,5.1,-.1,.09],[.09,-.02,.51,1.4,.06,-.19],[-.09,0,.53,4.5,-.04,.18],[.01,.09,.48,.3,.21,.04],[-.02,-.09,.5,3.1,-.2,-.03],[.08,.08,.45,.9,.18,-.16],[-.08,-.08,.46,4.1,-.18,.15],[.07,-.08,.43,2.6,-.17,-.14],[-.07,.08,.44,5.5,.17,.14],[0,.02,.56,1.9,-.05,.06]].forEach(([_,M,g,m,A,R],v)=>{const b=new Be(f,v%2===0?u:d);b.scale.y=g,b.position.set(_,.32+g*.46,M),b.rotation.set(A,m,R),r.add(b)}),r}function _v(i,e,t,n,r,s){const{trackGeo:o,trackMat:l}=e,c=[],h=v=>(v&&c.push(v),v);let u;const d=()=>(u===void 0&&(u=h(mv())),u);let f=null,p=null,_=null;const M=()=>{if(f)return f;const v=new Ot;i.add(v);const b=h(fv()),S=new Be(o(new Ri(22,24,16)),l(new li({...b?{map:b}:{},color:b?new pe(16777215):new pe(8246268),side:an,depthWrite:!1})));v.add(S);const x=h(dv()),y=30,D=new Be(o(new Ri(y,36,16,0,Math.PI*2,0,Math.PI*.24)),l(new dt({...x?{map:x}:{},color:x?new pe(16777215):new pe(6658363),roughness:.94,metalness:0})));D.position.y=-y-.09,v.add(D);const P=h(gv()),F=l(new dt({...P?{map:P}:{},color:P?new pe(16777215):new pe(15196113),roughness:.78,metalness:.02})),O=new Be(o(new Ft(5,.072,3.9)),F);O.position.set(0,-.052,-.15),O.receiveShadow=!0,v.add(O);const L=l(new dt({color:new pe(9340797),roughness:.88,metalness:.02})),B=new Be(o(new Ft(5.04,.035,3.94)),L);B.position.set(0,-.075,-.15),v.add(B);const W=h(Yh("cedar")),q=l(new dt({...W?{map:W}:{},color:W?new pe(16114383):new pe(11038784),roughness:.62,metalness:.04})),k=new Be(o(new Ft(2.25,.065,.44)),q);k.position.set(-1.18,.36,-1.72),k.receiveShadow=!0,v.add(k);const j=new Be(o(new Ft(.14,.36,.4)),q);j.position.set(-2.18,.17,-1.72),v.add(j);const X=new Be(o(new Ft(.14,.36,.4)),q);X.position.set(-.18,.17,-1.72),v.add(X);const J=l(new dt({color:new pe(10725550),roughness:.88,metalness:.03})),ee=new Be(o(new Ft(2.38,.5,.11)),J);ee.position.set(-1.18,.23,-1.96),ee.receiveShadow=!0,v.add(ee);const se=qh(e,d());return se.position.set(1.72,-.016,-1.25),v.add(se),f=v,v},g=()=>{if(p)return p;const v=new Ot;i.add(v);const b=h(Yh("walnut")),S=new Be(o(new qi(8.5,7.5)),l(new dt({...b?{map:b}:{},color:b?new pe(16777215):new pe(7227953),roughness:.58,metalness:.06})));S.rotation.x=-Math.PI/2,S.position.y=-.016,S.receiveShadow=!0,v.add(S);const x=h(pv()),y=new Ot;v.add(y);const D=new Be(o(new qi(8.5,4.4)),l(new dt({...x?{map:x}:{},color:x?new pe(16777215):new pe(14476008),roughness:.9,metalness:.02})));D.position.set(0,2.18,-1.95),D.receiveShadow=!0,y.add(D);const P=l(new dt({color:new pe(3877408),roughness:.68,metalness:.05})),F=new Be(o(new Ft(8.5,.1,.04)),P);F.position.set(0,.034,-1.93),y.add(F);const O=12,L=new Be(o(new Ft(1.12,3.8,.025)),l(new dt({color:new pe(1578259),roughness:.95})));L.position.set(-3.35,1.88,-1.935),y.add(L);const B=o(new Ft(.045,3.8,.038)),W=new Tu(B,P,O),q=new je;for(let se=0;se<O;se+=1)q.makeTranslation(-3.84+se*.09,1.88,-1.915),W.setMatrixAt(se,q);W.instanceMatrix.needsUpdate=!0,y.add(W);const k=qh(e,d());k.position.set(1.56,-.016,-1.38),v.add(k);const j=l(new dt({color:new pe(6578267),roughness:.82,metalness:.04})),X=o(new Ri(.075,14,10)),J=new Be(X,j);J.scale.set(1.25,.55,.95),J.position.set(1.22,.02,-1.22),v.add(J);const ee=new Be(X,j);return ee.scale.set(.85,.48,.78),ee.position.set(1.37,.016,-1.11),v.add(ee),_=y,p=v,v};let m=r,A=!1;const R=()=>{m==="terrace"&&M(),m==="zen-loft"&&g(),f&&(f.visible=m==="terrace"),p&&(p.visible=m==="zen-loft"),_&&(_.visible=m==="zen-loft"&&!A),n.visible=m==="dark",s&&(s.visible=m==="dark"),m==="terrace"?(i.background=new pe(8900346),t.hemi.color.setHex(14742270),t.hemi.groundColor.setHex(7184695),t.hemi.intensity=1.25,t.ambient.color.setHex(16776171),t.ambient.intensity=.34,t.key.color.setHex(16775138),t.key.intensity=2.25,t.fill.color.setHex(12248829),t.fill.intensity=.6,t.rim.color.setHex(16707722),t.rim.intensity=.65):m==="zen-loft"?(i.background=new pe(2303530),t.hemi.color.setHex(16054266),t.hemi.groundColor.setHex(3813932),t.hemi.intensity=1.1,t.ambient.color.setHex(14870768),t.ambient.intensity=.32,t.key.color.setHex(16775147),t.key.intensity=2.05,t.fill.color.setHex(14412542),t.fill.intensity=.55,t.rim.color.setHex(14742270),t.rim.intensity=.9):(i.background=null,t.hemi.color.setHex(14870768),t.hemi.groundColor.setHex(988970),t.hemi.intensity=1.05,t.ambient.color.setHex(9741240),t.ambient.intensity=.35,t.key.color.setHex(16775922),t.key.intensity=1.9,t.fill.color.setHex(14412542),t.fill.intensity=.55,t.rim.color.setHex(3462041),t.rim.intensity=.95)};return R(),{setTheme(v){v!==m&&(m=v,R())},setWallExerciseActive(v){v!==A&&(A=v,_&&(_.visible=m==="zen-loft"&&!A))},dispose(){for(const v of c)v.dispose();c.length=0}}}function xv(i){const{container:e}=i;let t=i.initialAnimation,n=i.initialMuscleGroup,r=oa(t,n),s=i.initialSpeed,o=i.initialWeightLabel,l=i.initialAvatarStyle??"trainer",c=i.initialStageTheme??"terrace",h=i.paused??!1,u=0,d="",f=-1;const p=Math.max(160,e.clientWidth||320),_=Math.max(160,e.clientHeight||280),M=new wx({antialias:!0,alpha:!0,powerPreference:"default"});M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.setSize(p,_,!1),M.shadowMap.enabled=!0,M.shadowMap.type=Kh,M.outputColorSpace=Gt;const g=M.domElement;g.style.width="100%",g.style.height="100%",g.style.display="block",g.style.touchAction="pan-y",g.style.cursor="grab",g.setAttribute("role","img"),g.setAttribute("data-testid","stage-3d-canvas"),g.setAttribute("aria-label","Interactive 3D exercise form demonstrator"),e.appendChild(g);const m=new yf,A=new ln(38,p/_,.1,40),R=new up(14870768,988970,1.05);m.add(R);const v=new _p(9741240,.35);m.add(v);const b=new ro(16775922,1.9);b.position.set(2.4,4.4,3.2),b.castShadow=!0,b.shadow.mapSize.set(1024,1024),b.shadow.camera.near=.5,b.shadow.camera.far=12;const S=2.1;b.shadow.camera.left=-S,b.shadow.camera.right=S,b.shadow.camera.top=S,b.shadow.camera.bottom=-S,b.shadow.bias=-5e-4,m.add(b);const x=new ro(14412542,.55);x.position.set(-2.2,2.2,2.8),m.add(x);const y=new ro(3462041,.95);y.position.set(-2.6,2.5,-2.6),m.add(y);const D=tM(),{trackGeo:P,trackMat:F}=D,O=new Be(P(new qi(6,6)),F(new Bf({opacity:.42})));O.rotation.x=-Math.PI/2,O.position.y=-.001,O.receiveShadow=!0,m.add(O);const L=new Be(P(new xr(1.28,48)),F(new dt({color:new pe(988970),roughness:.95,metalness:.05,transparent:!0,opacity:.3})));L.rotation.x=-Math.PI/2,L.position.y=-.016,L.receiveShadow=!0,m.add(L);const B=_v(m,D,{hemi:R,ambient:v,key:b,fill:x,rim:y},L,c,O),W=F(new dt({color:new pe(1778220),roughness:.92,metalness:.03})),q=new Be(P(new Ft(2.05,.014,.88)),W);q.position.y=-.007,q.receiveShadow=!0,m.add(q);const k=F(new dt({color:new pe(1096065),emissive:new pe(413243),emissiveIntensity:.45,roughness:.6})),j=new Be(P(new Ft(2.07,.004,.9)),k);j.position.y=-.013,m.add(j);const X=be=>{be==="dark"?(W.color.setHex(1976635),k.color.setHex(1096065),k.emissive.setHex(413243),k.emissiveIntensity=.45):(W.color.setHex(1778220),k.color.setHex(3359061),k.emissive.setHex(0),k.emissiveIntensity=0)};X(c);const J=P(new yn(1,1,1,16,1)),ee=P(new Ri(1,18,14)),se=nM(m,D,J,ee,r),ce=oM(m,D,k,o,t,c,l),Y=iM(g,A,i.onOrbitChange);let re=!1,ae=null;const ge=()=>(ae||(ae=uv(m,{initialVisible:l==="trainer",onReady:()=>{re||(le(),ht())},onError:()=>{re||(le(),ht())}})),ae),le=()=>{l==="trainer"&&ge();const be=l==="trainer"&&!!(ae!=null&&ae.isReady());ae==null||ae.setVisible(be),se.setVisible(!be),ce.setAvatarStyle(be?"trainer":"mannequin")},Pe=be=>{var st;be.preventDefault(),(st=i.onContextLost)==null||st.call(i)};g.addEventListener("webglcontextlost",Pe);const Ve=(be,st,ft,Lt)=>{var Bt,z;st!==d&&(d=st,(Bt=i.onCueChange)==null||Bt.call(i,st)),ft!==f&&(f=ft,(z=i.onCueIndexChange)==null||z.call(i,ft)),B.setWallExerciseActive(be.prop.kind==="wall");const Et=be.matAxis==="z"?Math.PI/2:0;q.rotation.y!==Et&&(q.rotation.y=Et,j.rotation.y=Et),be.cameraPreset!==Y.getActivePreset()&&Y.syncPreset(be.cameraPreset,!1),l==="trainer"&&(ae!=null&&ae.isReady())?(ae.applyPose(be,t),ce.applyProps(be,o,ae.vectors)):(se.applyPose(be,r,Lt),ce.applyProps(be,o,se.vectors))};le();const xe=sa(t,0);Y.syncPreset(xe.pose.cameraPreset,!0),Ve(xe.pose,xe.cue,xe.cueIndex,xe.progress),Y.updateCamera(1),M.render(m,A);const Ze=()=>{const be=Math.max(120,e.clientWidth),st=Math.max(160,e.clientHeight);A.aspect=be/st,A.updateProjectionMatrix(),M.setSize(be,st,!1)};let Je=null;typeof ResizeObserver<"u"&&(Je=new ResizeObserver(Ze),Je.observe(e));let Xe=null,gt=0;const ht=()=>{const be=3.2/Math.max(.5,s),st=sa(t,u/be);Ve(st.pose,st.cue,st.cueIndex,st.progress),M.render(m,A)},Ut=be=>{if(re)return;if(document.hidden||h){gt=0,Xe=requestAnimationFrame(Ut);return}gt||(gt=be);const st=Math.min(.1,Math.max(0,(be-gt)/1e3));gt=be;const ft=3.2/Math.max(.5,s);u=(u+st)%ft;const Lt=u/ft,Et=sa(t,Lt);Ve(Et.pose,Et.cue,Et.cueIndex,Et.progress),Y.updateCamera(st),M.render(m,A),Xe=requestAnimationFrame(Ut)};return Xe=requestAnimationFrame(Ut),{setAnimation(be,st){const ft=be!==t;!ft&&!(st!==void 0&&st!==n)||(t=be,st!==void 0&&(n=st),r=oa(t,n),se.syncHighlights(r),ft&&(u=0,Y.resetOrbit(),ce.rebuildMotionGuides(t)),ht())},setMuscleGroup(be){be!==n&&(n=be,r=oa(t,n),se.syncHighlights(r),ht())},setSpeed(be){s=be},setWeightLabel(be){be!==o&&(o=be,be&&ce.setWeightLabel(be),ht())},setAvatarStyle(be){be!==l&&(l=be,le(),ht())},setStageTheme(be){be!==c&&(c=be,B.setTheme(be),ce.setStageTheme(be),X(be),ht())},setPaused(be){h=be,h||(gt=0)},resetOrbit(){Y.resetOrbit()},dispose(){re=!0,Xe!==null&&cancelAnimationFrame(Xe),Je==null||Je.disconnect(),Y.dispose(),g.removeEventListener("webglcontextlost",Pe),ae==null||ae.dispose(),ce.dispose(),B.dispose(),D.disposeAll(),M.dispose(),g.parentElement===e&&e.removeChild(g)}}}function vv({animationType:i,muscleGroup:e,speedMultiplier:t,weightLabel:n,avatarStyle:r="trainer",stageTheme:s="terrace",variant:o="default",paused:l=!1,onCueIndexChange:c,onFallback:h}){const u=Ir(null),d=Ir(null),f=Ir(c);f.current=c;const p=Ir(h);p.current=h;const[_,M]=ad(!1),g=Ir({animationType:i,muscleGroup:e,speedMultiplier:t,weightLabel:n,avatarStyle:r,stageTheme:s,paused:l});Ui(()=>{const v=u.current;if(!v)return;let b=null;try{b=xv({container:v,initialAnimation:g.current.animationType,initialMuscleGroup:g.current.muscleGroup,initialSpeed:g.current.speedMultiplier,initialWeightLabel:g.current.weightLabel,initialAvatarStyle:g.current.avatarStyle,initialStageTheme:g.current.stageTheme,paused:g.current.paused,onCueIndexChange:S=>{var x;(x=f.current)==null||x.call(f,S)},onOrbitChange:S=>{M(S)},onContextLost:()=>{p.current()}}),d.current=b}catch{p.current();return}return()=>{d.current=null,b==null||b.dispose()}},[]),Ui(()=>{var v;(v=d.current)==null||v.setAnimation(i,e)},[i,e]),Ui(()=>{var v;(v=d.current)==null||v.setSpeed(t)},[t]),Ui(()=>{var v;(v=d.current)==null||v.setWeightLabel(n)},[n]),Ui(()=>{var v;(v=d.current)==null||v.setAvatarStyle(r)},[r]),Ui(()=>{var v;(v=d.current)==null||v.setStageTheme(s)},[s]),Ui(()=>{var v;(v=d.current)==null||v.setPaused(l)},[l]);const m=o==="flex",A=r==="mannequin",R=s!=="dark";return On(Xl,{children:[On("div",{ref:u,"data-testid":"stage-3d-host",class:m?"w-full h-full min-h-0":"w-full h-[250px] sm:h-full sm:min-h-[340px]"}),_?On("button",{type:"button","data-testid":"stage-3d-reset-view",onClick:()=>{var v;return(v=d.current)==null?void 0:v.resetOrbit()},class:m?"absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-lg bg-slate-950/90 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 shadow-lg transition whitespace-nowrap":"absolute bottom-3 left-3 sm:bottom-3.5 sm:left-4 z-20 px-2.5 py-1 rounded-lg bg-slate-950/85 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 transition whitespace-nowrap",children:"Reset View"}):!m&&On(Xl,{children:[A&&On("div",{"data-testid":"muscle-highlight-legend",class:R?"pointer-events-none absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 z-10 flex items-center gap-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 text-[10px] font-medium text-slate-100 shadow-sm":"pointer-events-none absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 z-10 flex items-center gap-2.5 text-[10px] font-medium text-slate-400",children:[On("span",{class:"inline-flex items-center gap-1",children:[On("span",{class:"w-2 h-2 rounded-full bg-emerald-400","aria-hidden":"true"}),"Primary"]}),On("span",{class:"inline-flex items-center gap-1",children:[On("span",{class:"w-2 h-2 rounded-full bg-amber-400","aria-hidden":"true"}),"Secondary"]})]}),On("span",{class:R?"pointer-events-none absolute bottom-2.5 right-3 sm:bottom-3 sm:right-4 z-10 px-2 py-0.5 rounded-md bg-slate-950/75 text-[10px] font-medium text-slate-100 shadow-sm":"pointer-events-none absolute bottom-2.5 right-3 sm:bottom-3 sm:right-4 z-10 text-[10px] font-medium text-slate-500",children:"Drag to orbit"})]})]})}export{vv as Stage3D};
