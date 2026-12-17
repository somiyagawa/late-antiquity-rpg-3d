
/*! Mihr 3D field engine. Bundled libraries: three.js r187 (MIT License, Copyright 2010-2025 three.js authors); postprocessing (zlib License, Copyright 2015 Raoul van RÃ¼schen); N8AO (CC0 1.0). */
(()=>{var k0=Object.defineProperty;var H0=(i,e,t)=>e in i?k0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var $h=(i,e,t)=>H0(i,typeof e!="symbol"?e+"":e,t);var Nf=0,Iu=1,Of=2;var Ks=1,zf=2,Zr=3,Vi=0,ai=1,oi=2,ni=0,Ls=1,Mn=2,Pu=3,Lu=4,kf=5;var Js=100,Hf=101,Gf=102,Vf=103,Wf=104,Xf=200,Yf=201,Qf=202,qf=203,Bu=204,Uu=205,Zf=206,Kf=207,Jf=208,jf=209,$f=210,ed=211,td=212,id=213,nd=214,$o=0,Rr=1,el=2,Dr=3,tl=4,il=5,nl=6,sl=7,Fu=0,sd=1,rd=2,Sn=0,Nu=1,Ou=2,zu=3,ku=4,Hu=5,Gu=6,Vu=7;var Wu=300,js=301,Kr=302,Bl=303,Ul=304,Ys=1e3,gn=1001,rl=1002,Ht=1003,ad=1004;var Ka=1005;var Ft=1006,Fl=1007;var Pn=1008;var Kt=1009,Xu=1010,Yu=1011,Jr=1012,Nl=1013,cn=1014,Ci=1015,Ei=1016,Ol=1017,zl=1018,Wn=1020,Qu=35902,qu=35899,Zu=1021,Ku=1022,gi=1023,Hn=1026,bn=1027,$s=1028,kl=1029,Bs=1030,Hl=1031;var Gl=1033,Ja=33776,ja=33777,$a=33778,eo=33779,Vl=35840,Wl=35841,Xl=35842,Yl=35843,Ql=36196,ql=37492,Zl=37496,Kl=37488,Jl=37489,to=37490,jl=37491,$l=37808,ec=37809,tc=37810,ic=37811,nc=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,uc=37819,hc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,vc=36284,io=36285,xc=36286;var Ra=2300,al=2301,Jo=2302,Su=2303,bu=2400,Au=2401,wu=2402;var en=3200;var yc=0,od=1,Wi="",Et="srgb",rs="srgb-linear",Da="linear",Zt="srgb";var jo=7680;var ld=519,cd=512,ud=513,hd=514,Ju=515,fd=516,dd=517,ju=518,$u=519,eh=35044,er=35048;var no="300 es",vn=2e3,Ir=2001;function G0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=Ia("canvas");return i.style.display="block",i}var ef={},Pr=null;function Pa(...i){let e="THREE."+i.shift();Pr?Pr("log",e,...i):console.log(e,...i)}function md(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dt(...i){i=md(i);let e="THREE."+i.shift();if(Pr)Pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=md(i);let e="THREE."+i.shift();if(Pr)Pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wa(...i){let e=i.join(" ");e in ef||(ef[e]=!0,dt(...i))}function gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[$o]:$o,[el]:nl,[tl]:tl,[Dr]:il,[Rr]:Rr,[nl]:el,[sl]:sl,[il]:Dr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,Ea=Math.PI/180,Lr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Li[i&255]+Li[i>>8&255]+Li[i>>16&255]+Li[i>>24&255]+"-"+Li[e&255]+Li[e>>8&255]+"-"+Li[e>>16&15|64]+Li[e>>24&255]+"-"+Li[t&63|128]+Li[t>>8&255]+"-"+Li[t>>16&255]+Li[t>>24&255]+Li[n&255]+Li[n>>8&255]+Li[n>>16&255]+Li[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function th(i,e){return(i%e+e)%e}function W0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function X0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ta(i,e,t){return(1-t)*i+t*e}function Y0(i,e,t,n){return Ta(i,e,1-Math.exp(-t*n))}function Q0(i,e=1){return e-Math.abs(th(i,e*2)-e)}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Z0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function K0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function J0(i,e){return i+Math.random()*(e-i)}function j0(i){return i*(.5-Math.random())}function $0(i){i!==void 0&&(tf=i);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(i){return i*Ea}function tm(i){return i*Lr}function im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function nm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),h=r((e+n)/2),f=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),g=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*f,c*d,c*u,o*h);break;case"YZY":i.set(c*u,o*f,c*d,o*h);break;case"ZXZ":i.set(c*d,c*u,o*f,o*h);break;case"XZX":i.set(o*f,c*m,c*g,o*h);break;case"YXY":i.set(c*g,o*f,c*m,o*h);break;case"ZYZ":i.set(c*m,c*g,o*f,o*h);break;default:dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nh(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sh(i,e){if(e.constructor===Float32Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xn={DEG2RAD:Ea,RAD2DEG:Lr,generateUUID:Us,clamp:Bt,euclideanModulo:th,mapLinear:W0,inverseLerp:X0,lerp:Ta,damp:Y0,pingpong:Q0,smoothstep:q0,smootherstep:Z0,randInt:K0,randFloat:J0,randFloatSpread:j0,seededRandom:$0,degToRad:em,radToDeg:tm,isPowerOfTwo:im,ceilPowerOfTwo:nm,floorPowerOfTwo:ih,setQuaternionFromProperEuler:sm,normalize:sh,denormalize:nh},uh=class uh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uh.prototype.isVector2=!0;var pe=uh,Fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],d=n[s+3],u=r[a+0],g=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||c!==u||h!==g||f!==m){let v=c*u+h*g+f*m+d*M;v<0&&(u=-u,g=-g,m=-m,M=-M,v=-v);let p=1-o;if(v<.9995){let x=Math.acos(v),b=Math.sin(x);p=Math.sin(p*x)/b,o=Math.sin(o*x)/b,c=c*p+u*o,h=h*p+g*o,f=f*p+m*o,d=d*p+M*o}else{c=c*p+u*o,h=h*p+g*o,f=f*p+m*o,d=d*p+M*o;let x=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=x,h*=x,f*=x,d*=x}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a],u=r[a+1],g=r[a+2],m=r[a+3];return e[t]=o*m+f*d+c*g-h*u,e[t+1]=c*m+f*u+h*d-o*g,e[t+2]=h*m+f*g+o*u-c*d,e[t+3]=f*m-o*d-c*u-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),d=o(r/2),u=c(n/2),g=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*f*d+h*g*m,this._y=h*g*d-u*f*m,this._z=h*f*m+u*g*d,this._w=h*f*d-u*g*m;break;case"YXZ":this._x=u*f*d+h*g*m,this._y=h*g*d-u*f*m,this._z=h*f*m-u*g*d,this._w=h*f*d+u*g*m;break;case"ZXY":this._x=u*f*d-h*g*m,this._y=h*g*d+u*f*m,this._z=h*f*m+u*g*d,this._w=h*f*d-u*g*m;break;case"ZYX":this._x=u*f*d-h*g*m,this._y=h*g*d+u*f*m,this._z=h*f*m-u*g*d,this._w=h*f*d+u*g*m;break;case"YZX":this._x=u*f*d+h*g*m,this._y=h*g*d+u*f*m,this._z=h*f*m-u*g*d,this._w=h*f*d-u*g*m;break;case"XZY":this._x=u*f*d-h*g*m,this._y=h*g*d-u*f*m,this._z=h*f*m+u*g*d,this._w=h*f*d+u*g*m;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],f=t[6],d=t[10],u=n+o+d;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(f-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(f-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,f=t._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),f=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*h+a*d-o*f,this.y=n+c*f+o*h-r*d,this.z=s+c*d+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var O=hh,Jc=new O,nf=new Fi,fh=class fh{constructor(e,t,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],d=n[7],u=n[2],g=n[5],m=n[8],M=s[0],v=s[3],p=s[6],x=s[1],b=s[4],S=s[7],A=s[2],E=s[5],y=s[8];return r[0]=a*M+o*x+c*A,r[3]=a*v+o*b+c*E,r[6]=a*p+o*S+c*y,r[1]=h*M+f*x+d*A,r[4]=h*v+f*b+d*E,r[7]=h*p+f*S+d*y,r[2]=u*M+g*x+m*A,r[5]=u*v+g*b+m*E,r[8]=u*p+g*S+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],d=f*a-o*h,u=o*c-f*r,g=h*r-a*c,m=t*d+n*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=d*M,e[1]=(s*h-f*n)*M,e[2]=(o*n-s*a)*M,e[3]=u*M,e[4]=(f*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=g*M,e[7]=(n*c-h*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var At=fh,jc=new At,sf=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var kt=rm();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Ia("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var om=0,eu=new O,fi=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gn,s=gn,r=Ft,a=Pn,o=gi,c=Kt,h=i.DEFAULT_ANISOTROPY,f=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Us(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Wu;fi.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],f=c[4],d=c[8],u=c[1],g=c[5],m=c[9],M=c[2],v=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+M)<.1&&Math.abs(m+v)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,S=(g+1)/2,A=(p+1)/2,E=(f+u)/4,y=(d+M)/4,w=(m+v)/4;return b>S&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=y/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((v-m)*(v-m)+(d-M)*(d-M)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(v-m)/x,this.y=(d-M)/x,this.z=(u-f)/x,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var Ut=dh,ll=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},La=class extends fi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends fi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ll=class Ll{constructor(e,t,n,s,r,a,o,c,h,f,d,u,g,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,f,d,u,g,m,M,v)}set(e,t,n,s,r,a,o,c,h,f,d,u,g,m,M,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=f,p[10]=d,p[14]=u,p[3]=g,p[7]=m,p[11]=M,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,g=a*d,m=o*f,M=o*d;t[0]=c*f,t[4]=-c*d,t[8]=h,t[1]=g+m*h,t[5]=u-M*h,t[9]=-o*c,t[2]=M-u*h,t[6]=m+g*h,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,g=c*d,m=h*f,M=h*d;t[0]=u+M*o,t[4]=m*o-g,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=g*o-m,t[6]=M+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,g=c*d,m=h*f,M=h*d;t[0]=u-M*o,t[4]=-a*d,t[8]=m+g*o,t[1]=g+m*o,t[5]=a*f,t[9]=M-u*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,g=a*d,m=o*f,M=o*d;t[0]=c*f,t[4]=m*h-g,t[8]=u*h+M,t[1]=c*d,t[5]=M*h+u,t[9]=g*h-m,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,g=a*h,m=o*c,M=o*h;t[0]=c*f,t[4]=M-u*d,t[8]=m*d+g,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=g*d+m,t[10]=u-M*d}else if(e.order==="XZY"){let u=a*c,g=a*h,m=o*c,M=o*h;t[0]=c*f,t[4]=-d,t[8]=h*f,t[1]=u*d+M,t[5]=a*f,t[9]=g*d-m,t[2]=m*d-g,t[6]=o*f,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,cm)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),xs.crossVectors(n,sn),xs.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),xs.crossVectors(n,sn)),xs.normalize(),Eo.crossVectors(sn,xs),s[0]=xs.x,s[4]=Eo.x,s[8]=sn.x,s[1]=xs.y,s[5]=Eo.y,s[9]=sn.y,s[2]=xs.z,s[6]=Eo.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],d=n[5],u=n[9],g=n[13],m=n[2],M=n[6],v=n[10],p=n[14],x=n[3],b=n[7],S=n[11],A=n[15],E=s[0],y=s[4],w=s[8],R=s[12],T=s[1],_=s[5],L=s[9],B=s[13],I=s[2],G=s[6],W=s[10],V=s[14],Y=s[3],z=s[7],k=s[11],X=s[15];return r[0]=a*E+o*T+c*I+h*Y,r[4]=a*y+o*_+c*G+h*z,r[8]=a*w+o*L+c*W+h*k,r[12]=a*R+o*B+c*V+h*X,r[1]=f*E+d*T+u*I+g*Y,r[5]=f*y+d*_+u*G+g*z,r[9]=f*w+d*L+u*W+g*k,r[13]=f*R+d*B+u*V+g*X,r[2]=m*E+M*T+v*I+p*Y,r[6]=m*y+M*_+v*G+p*z,r[10]=m*w+M*L+v*W+p*k,r[14]=m*R+M*B+v*V+p*X,r[3]=x*E+b*T+S*I+A*Y,r[7]=x*y+b*_+S*G+A*z,r[11]=x*w+b*L+S*W+A*k,r[15]=x*R+b*B+S*V+A*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],f=e[2],d=e[6],u=e[10],g=e[14],m=e[3],M=e[7],v=e[11],p=e[15],x=c*g-h*u,b=o*g-h*d,S=o*u-c*d,A=a*g-h*f,E=a*u-c*f,y=a*d-o*f;return t*(M*x-v*b+p*S)-n*(m*x-v*A+p*E)+s*(m*b-M*A+p*y)-r*(m*S-M*E+v*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-n*(r*f-o*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],d=e[9],u=e[10],g=e[11],m=e[12],M=e[13],v=e[14],p=e[15],x=t*o-n*a,b=t*c-s*a,S=t*h-r*a,A=n*c-s*o,E=n*h-r*o,y=s*h-r*c,w=f*M-d*m,R=f*v-u*m,T=f*p-g*m,_=d*v-u*M,L=d*p-g*M,B=u*p-g*v,I=x*B-b*L+S*_+A*T-E*R+y*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return e[0]=(o*B-c*L+h*_)*G,e[1]=(s*L-n*B-r*_)*G,e[2]=(M*y-v*E+p*A)*G,e[3]=(u*E-d*y-g*A)*G,e[4]=(c*T-a*B-h*R)*G,e[5]=(t*B-s*T+r*R)*G,e[6]=(v*S-m*y-p*b)*G,e[7]=(f*y-u*S+g*b)*G,e[8]=(a*L-o*T+h*w)*G,e[9]=(n*T-t*L-r*w)*G,e[10]=(m*E-M*S+p*x)*G,e[11]=(d*S-f*E-g*x)*G,e[12]=(o*R-a*_-c*w)*G,e[13]=(t*_-n*R+s*w)*G,e[14]=(M*b-m*A-v*x)*G,e[15]=(f*A-d*b+u*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,f=a+a,d=o+o,u=r*h,g=r*f,m=r*d,M=a*f,v=a*d,p=o*d,x=c*h,b=c*f,S=c*d,A=n.x,E=n.y,y=n.z;return s[0]=(1-(M+p))*A,s[1]=(g+S)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(g-S)*E,s[5]=(1-(u+p))*E,s[6]=(v+x)*E,s[7]=0,s[8]=(m+b)*y,s[9]=(v-x)*y,s[10]=(1-(u+M))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),c=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let h=1/a,f=1/o,d=1/c;return _n.elements[0]*=h,_n.elements[1]*=h,_n.elements[2]*=h,_n.elements[4]*=f,_n.elements[5]*=f,_n.elements[6]*=f,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=vn,c=!1){let h=this.elements,f=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),m,M;if(c)m=r/(a-r),M=a*r/(a-r);else if(o===vn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ir)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,c=!1){let h=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),m,M;if(c)m=1/(a-r),M=a/(a-r);else if(o===vn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ir)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=m,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ll.prototype.isMatrix4=!0;var ot=Ll,hr=new O,_n=new ot,lm=new O(0,0,0),cm=new O(1,1,1),xs=new O,Eo=new O,sn=new O,af=new ot,of=new Fi,Hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],d=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,lf=new O,fr=new Fi,jn=new ot,To=new O,ma=new O,hm=new O,fm=new Fi,cf=new O(1,0,0),uf=new O(0,1,0),hf=new O(0,0,1),ff={type:"added"},dm={type:"removed"},dr={type:"childadded",child:null},tu={type:"childremoved",child:null},wi=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Hi,n=new Fi,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new At}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(hf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ma,To,this.up):jn.lookAt(To,ma,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(jn),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),dr.child=e,this.dispatchEvent(dr),dr.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dm),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),g=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wi.DEFAULT_UP=new O(0,1,0);wi.DEFAULT_MATRIX_AUTO_UPDATE=!0;wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),p=this._getHandJoint(h,M);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),g=.02,m=.005;h.inputState.pinching&&u>g+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=g-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},_o={h:0,s:0,l:0};function iu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=th(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=iu(a,r,e+1/3),this.g=iu(a,r,e),this.b=iu(a,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return kt.workingToColorSpace(Bi.copy(this),e),Math.round(Bt(Bi.r*255,0,255))*65536+Math.round(Bt(Bi.g*255,0,255))*256+Math.round(Bt(Bi.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Bi.copy(this),t);let n=Bi.r,s=Bi.g,r=Bi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=f<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=Et){kt.workingToColorSpace(Bi.copy(this),e);let t=Bi.r,n=Bi.g,s=Bi.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(_o);let n=Ta(ys.h,_o.h,t),s=Ta(ys.s,_o.s,t),r=Ta(ys.l,_o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new je;je.NAMES=xd;var Nr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gn=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new O,$n=new O,nu=new O,es=new O,pr=new O,mr=new O,df=new O,su=new O,ru=new O,au=new O,ou=new Ut,lu=new Ut,cu=new Ut,ns=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),$n.subVectors(n,t),nu.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot($n),c=Cn.dot(nu),h=$n.dot($n),f=$n.dot(nu),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,g=(h*c-o*f)*u,m=(a*f-o*c)*u;return r.set(1-g-m,m,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(a,es.y),c.addScaledVector(o,es.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ou.setScalar(0),lu.setScalar(0),cu.setScalar(0),ou.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ou,r.x),a.addScaledVector(lu,r.y),a.addScaledVector(cu,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),$n.subVectors(e,t),Cn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Cn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,n),mr.subVectors(r,n),su.subVectors(e,n);let c=pr.dot(su),h=mr.dot(su);if(c<=0&&h<=0)return t.copy(n);ru.subVectors(e,s);let f=pr.dot(ru),d=mr.dot(ru);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(pr,a);au.subVectors(e,r);let g=pr.dot(au),m=mr.dot(au);if(m>=0&&g<=m)return t.copy(r);let M=g*h-c*m;if(M<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(n).addScaledVector(mr,o);let v=f*m-g*d;if(v<=0&&d-f>=0&&g-m>=0)return df.subVectors(r,s),o=(d-f)/(d-f+(g-m)),t.copy(s).addScaledVector(df,o);let p=1/(v+M+u);return a=M*p,o=u*p,t.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),Ro.subVectors(this.max,ga),gr.subVectors(e.a,ga),vr.subVectors(e.b,ga),xr.subVectors(e.c,ga),Ms.subVectors(vr,gr),Ss.subVectors(xr,vr),Gs.subVectors(gr,xr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Gs.z,Gs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Gs.z,0,-Gs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Gs.y,Gs.x,0];return!uu(t,gr,vr,xr,Ro)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,gr,vr,xr,Ro))?!1:(Do.crossVectors(Ms,Ss),t=[Do.x,Do.y,Do.z],uu(t,gr,vr,xr,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new O,new O,new O,new O,new O,new O,new O,new O],Rn=new O,Co=new Vn,gr=new O,vr=new O,xr=new O,Ms=new O,Ss=new O,Gs=new O,ga=new O,Ro=new O,Do=new O,Vs=new O;function uu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=e.dot(Vs),h=t.dot(Vs),f=n.dot(Vs);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var mi=new O,Io=new pe,mm=0,zt=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix3(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix4(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyNormalMatrix(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.transformDirection(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.array)}};var Ba=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ua=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gm=new Vn,va=new O,hu=new O,Dn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(hu)),this.expandByPoint(va.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vm=0,mn=new ot,fu=new wi,yr=new O,rn=new Vn,xa=new Vn,bi=new O,Vt=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(G0(e)?Ua:Ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(bi.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(bi),bi.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(bi)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(bi.addVectors(rn.min,xa.min),rn.expandByPoint(bi),bi.addVectors(rn.max,xa.max),rn.expandByPoint(bi)):(rn.expandByPoint(xa.min),rn.expandByPoint(xa.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)bi.fromBufferAttribute(o,h),c&&(yr.fromBufferAttribute(e,h),bi.add(yr)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new O,c[R]=new O;let f=new O,d=new O,u=new O,g=new pe,m=new pe,M=new pe,v=new O,p=new O;function x(R,T,_){h[R]=h[T]=h[_]=1,f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),g.fromBufferAttribute(r,R),m.fromBufferAttribute(r,T),M.fromBufferAttribute(r,_),d.sub(f),u.sub(f),m.sub(g),M.sub(g);let L=1/(m.x*M.y-M.x*m.y);isFinite(L)&&(v.copy(d).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(L),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(L),o[R].add(v),o[T].add(v),o[_].add(v),c[R].add(p),c[T].add(p),c[_].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,T=b.length;R<T;++R){let _=b[R],L=_.start,B=_.count;for(let I=L,G=L+B;I<G;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new O,A=new O,E=new O,y=new O;function w(R){E.fromBufferAttribute(s,R),y.copy(E);let T=o[R];S.copy(T),S.sub(E.multiplyScalar(E.dot(T))).normalize(),A.crossVectors(y,T);let L=A.dot(c[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,L)}for(let R=0,T=n.count;R<T;++R)h[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,h=new O,f=new O,d=new O;if(e)for(let u=0,g=e.count;u<g;u+=3){let m=e.getX(u+0),M=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),o.add(f),c.add(f),h.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(o,c){let h=o.array,f=o.itemSize,d=o.normalized,u=new h.constructor(c.length*f),g=0,m=0;for(let M=0,v=c.length;M<v;M++){o.isInterleavedBufferAttribute?g=c[M]*o.data.stride+o.offset:g=c[M]*f;for(let p=0;p<f;p++)u[m++]=h[g++]}return new zt(u,f,d)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,d=h.length;f<d;f++){let u=h[f],g=e(u,n);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let g=h[d];f.push(g.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],d=r[h];for(let u=0,g=d.length;u<g;u++)f.push(d[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ki=new O,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ki.fromBufferAttribute(this,t),ki.applyMatrix4(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ki.fromBufferAttribute(this,t),ki.applyNormalMatrix(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ki.fromBufferAttribute(this,t),ki.transformDirection(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sh(e,this.data.array)}},du=new O,xm=new O,ym=new At,an=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ym.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mm=0,$i=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ls,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=Uu,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=class extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,ya=new O,Sr=new O,br=new O,Ar=new pe,Ma=new pe,yd=new ot,Po=new O,Sa=new O,Lo=new O,mf=new pe,pu=new pe,gf=new pe,As=class extends wi{constructor(e=new as){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Or(n,3,0,!1)),Mr.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),yd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Bo(Po.set(-.5,-.5,0),br,a,Sr,s,r),Bo(Sa.set(.5,-.5,0),br,a,Sr,s,r),Bo(Lo.set(.5,.5,0),br,a,Sr,s,r),mf.set(0,0),pu.set(1,0),gf.set(1,1);let o=e.ray.intersectTriangle(Po,Sa,Lo,!1,ya);if(o===null&&(Bo(Sa.set(-.5,.5,0),br,a,Sr,s,r),pu.set(0,1),o=e.ray.intersectTriangle(Po,Lo,Sa,!1,ya),o===null))return;let c=e.ray.origin.distanceTo(ya);c<e.near||c>e.far||t.push({distance:c,point:ya.clone(),uv:ns.getInterpolation(ya,Po,Sa,Lo,mf,pu,gf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Bo(i,e,t,n,s,r){Ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ma.x=r*Ar.x-s*Ar.y,Ma.y=s*Ar.x+r*Ar.y):Ma.copy(Ar),i.copy(e),i.x+=Ma.x,i.y+=Ma.y,i.applyMatrix4(yd)}var is=new O,mu=new O,Uo=new O,Fo=new O,zr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mu.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Fo.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),o=Fo.dot(this.direction),c=-Fo.dot(Uo),h=Fo.lengthSq(),f=Math.abs(1-a*a),d,u,g,m;if(f>0)if(d=a*c-o,u=a*o-c,m=r*f,d>=0)if(u>=-m)if(u<=m){let M=1/f;d*=M,u*=M,g=d*(d+a*u+2*o)+u*(a*d+u+2*c)+h}else u=r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*c)+h;else u=-r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*c)+h;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+u*(u+2*c)+h):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+u*(u+2*c)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mu).addScaledVector(Uo,u),g}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,g=e.z-a.z,m=t.x-a.x,M=t.y-a.y,v=t.z-a.z,p=n.x-a.x,x=n.y-a.y,b=n.z-a.z,S=Math.abs(c),A=Math.abs(h),E=Math.abs(f),y,w,R,T,_,L,B,I,G,W,V,Y;if(S>=A&&S>=E?(R=c,L=d,G=m,Y=p,c>=0?(y=h,w=f,T=u,_=g,B=M,I=v,W=x,V=b):(y=f,w=h,T=g,_=u,B=v,I=M,W=b,V=x)):A>=E?(R=h,L=u,G=M,Y=x,h>=0?(y=f,w=c,T=g,_=d,B=v,I=m,W=b,V=p):(y=c,w=f,T=d,_=g,B=m,I=v,W=p,V=b)):(R=f,L=g,G=v,Y=b,f>=0?(y=c,w=h,T=d,_=u,B=m,I=M,W=p,V=x):(y=h,w=c,T=u,_=d,B=M,I=m,W=x,V=p)),R===0)return null;let z=y/R,k=w/R,X=1/R,K=T-z*L,ce=_-k*L,q=B-z*G,ye=I-k*G,de=W-z*Y,Te=V-k*Y,be=de*ye-Te*q,$e=K*Te-ce*de,ut=q*ce-ye*K;if(s){if(be<0||$e<0||ut<0)return null}else if((be<0||$e<0||ut<0)&&(be>0||$e>0||ut>0))return null;let Ze=be+$e+ut;if(Ze===0)return null;let vt=X*(be*L+$e*G+ut*Y);return(Ze>0?vt<0:vt>0)?null:this.at(vt/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vf=new ot,Ws=new zr,No=new Dn,xf=new O,Oo=new O,zo=new O,ko=new O,gu=new O,Ho=new O,yf=new O,Go=new O,Gt=class extends wi{constructor(e=new Vt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],d=r[c];f!==0&&(gu.fromBufferAttribute(d,e),a?Ho.addScaledVector(gu,f):Ho.addScaledVector(gu.sub(t),f))}t.add(Ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(No.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(No,xf)===null||Ws.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(vf.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let v=u[m],p=a[v.materialIndex],x=Math.max(v.start,g.start),b=Math.min(o.count,Math.min(v.start+v.count,g.start+g.count));for(let S=x,A=b;S<A;S+=3){let E=o.getX(S),y=o.getX(S+1),w=o.getX(S+2);s=Vo(this,p,e,n,h,f,d,E,y,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let v=m,p=M;v<p;v+=3){let x=o.getX(v),b=o.getX(v+1),S=o.getX(v+2);s=Vo(this,a,e,n,h,f,d,x,b,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let v=u[m],p=a[v.materialIndex],x=Math.max(v.start,g.start),b=Math.min(c.count,Math.min(v.start+v.count,g.start+g.count));for(let S=x,A=b;S<A;S+=3){let E=S,y=S+1,w=S+2;s=Vo(this,p,e,n,h,f,d,E,y,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let v=m,p=M;v<p;v+=3){let x=v,b=v+1,S=v+2;s=Vo(this,a,e,n,h,f,d,x,b,S),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Sm(i,e,t,n,s,r,a,o){let c;if(e.side===ai?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Vi,o),c===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Go);return h<t.near||h>t.far?null:{distance:h,point:Go.clone(),object:i}}function Vo(i,e,t,n,s,r,a,o,c,h){i.getVertexPosition(o,Oo),i.getVertexPosition(c,zo),i.getVertexPosition(h,ko);let f=Sm(i,e,t,n,Oo,zo,ko,yf);if(f){let d=new O;ns.getBarycoord(yf,Oo,zo,ko,d),s&&(f.uv=ns.getInterpolatedAttribute(s,o,c,h,d,new pe)),r&&(f.uv1=ns.getInterpolatedAttribute(r,o,c,h,d,new pe)),a&&(f.normal=ns.getInterpolatedAttribute(a,o,c,h,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new O,materialIndex:0};ns.getNormal(Oo,zo,ko,u.normal),f.face=u,f.barycoord=d}return f}var os=class extends fi{constructor(e=null,t=1,n=1,s,r,a,o,c,h=Ht,f=Ht,d,u){super(null,a,o,c,h,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new ot,Mf=new ot,Wo=[],Sf=new Vn,bm=new ot,ba=new Gt,Aa=new Dn,Qs=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Sf.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Aa.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),e.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Mf.multiplyMatrices(n,wr),ba.matrixWorld=Mf,ba.raycast(e,Wo);for(let a=0,o=Wo.length;a<o;a++){let c=Wo[a];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,$s,Ci));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new Dn,Am=new pe(.5,.5),Xo=new O,Es=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],f=r[4],d=r[5],u=r[6],g=r[7],m=r[8],M=r[9],v=r[10],p=r[11],x=r[12],b=r[13],S=r[14],A=r[15];if(s[0].setComponents(h-a,g-f,p-m,A-x).normalize(),s[1].setComponents(h+a,g+f,p+m,A+x).normalize(),s[2].setComponents(h+o,g+d,p+M,A+b).normalize(),s[3].setComponents(h-o,g-d,p-M,A-b).normalize(),n)s[4].setComponents(c,u,v,S).normalize(),s[5].setComponents(h-c,g-u,p-v,A-S).normalize();else if(s[4].setComponents(h-c,g-u,p-v,A-S).normalize(),t===vn)s[5].setComponents(h+c,g+u,p+v,A+S).normalize();else if(t===Ir)s[5].setComponents(c,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=Am.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bf=new ot,ul=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(bf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hl=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Af=new ot,Eu=new zr,Yo=new Dn,Qo=new O,kr=class extends wi{constructor(e=new Vt,t=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Af.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=u,M=g;m<M;m++){let v=h.getX(m);Qo.fromBufferAttribute(d,v),wf(Qo,v,c,s,e,t,this)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let m=u,M=g;m<M;m++)Qo.fromBufferAttribute(d,m),wf(Qo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wf(i,e,t,n,s,r,a){let o=Eu.distanceSqToPoint(i);if(o<t){let c=new O;Eu.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Na=class extends fi{constructor(e=[],t=js,n,s,r,a,o,c,h,f){super(e,t,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ts=class extends fi{constructor(e,t,n,s,r,a,o,c,h){super(e,t,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends fi{constructor(e,t,n=cn,s,r,a,o=Ht,c=Ht,h,f=Hn,d=1){if(f!==Hn&&f!==bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends Gi{constructor(e,t=cn,n=js,s,r,a=Ht,o=Ht,c,h=Hn){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_s=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],d=[],u=0,g=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function m(M,v,p,x,b,S,A,E,y,w,R){let T=S/y,_=A/w,L=S/2,B=A/2,I=E/2,G=y+1,W=w+1,V=0,Y=0,z=new O;for(let k=0;k<W;k++){let X=k*_-B;for(let K=0;K<G;K++){let ce=K*T-L;z[M]=ce*x,z[v]=X*b,z[p]=I,h.push(z.x,z.y,z.z),z[M]=0,z[v]=0,z[p]=E>0?1:-1,f.push(z.x,z.y,z.z),d.push(K/y),d.push(1-k/w),V+=1}}for(let k=0;k<w;k++)for(let X=0;X<y;X++){let K=u+X+G*k,ce=u+X+G*(k+1),q=u+(X+1)+G*(k+1),ye=u+(X+1)+G*k;c.push(K,ce,ye),c.push(ce,q,ye),Y+=6}o.addGroup(g,Y,R),g+=Y,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ka=class i extends Vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],h=[],f=t/2,d=Math.PI/2*e,u=t,g=2*d+u,m=n*2+r,M=s+1,v=new O,p=new O;for(let x=0;x<=m;x++){let b=0,S=0,A=0,E=0;if(x<=n){let R=x/n,T=R*Math.PI/2;S=-f-e*Math.cos(T),A=e*Math.sin(T),E=-e*Math.cos(T),b=R*d}else if(x<=n+r){let R=(x-n)/r;S=-f+R*t,A=e,E=0,b=d+R*u}else{let R=(x-n-r)/n,T=R*Math.PI/2;S=f+e*Math.sin(T),A=e*Math.cos(T),E=e*Math.sin(T),b=d+u+R*d}let y=Math.max(0,Math.min(1,b/g)),w=0;x===0?w=.5/s:x===m&&(w=-.5/s);for(let R=0;R<=s;R++){let T=R/s,_=T*Math.PI*2,L=Math.sin(_),B=Math.cos(_);p.x=-A*B,p.y=S,p.z=A*L,o.push(p.x,p.y,p.z),v.set(-A*B,E,A*L),v.normalize(),c.push(v.x,v.y,v.z),h.push(T+w,y)}if(x>0){let R=(x-1)*M;for(let T=0;T<s;T++){let _=R+T,L=R+T+1,B=x*M+T,I=x*M+T+1;a.push(_,L,B),a.push(L,I,B)}}}this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Hr=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],g=[],m=0,M=[],v=n/2,p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(g,2));function x(){let S=new O,A=new O,E=0,y=(t-e)/n;for(let w=0;w<=r;w++){let R=[],T=w/r,_=T*(t-e)+e;for(let L=0;L<=s;L++){let B=L/s,I=B*c+o,G=Math.sin(I),W=Math.cos(I);A.x=_*G,A.y=-T*n+v,A.z=_*W,d.push(A.x,A.y,A.z),S.set(G,y,W).normalize(),u.push(S.x,S.y,S.z),g.push(B,1-T),R.push(m++)}M.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=M[R][w],_=M[R+1][w],L=M[R+1][w+1],B=M[R][w+1];(e>0||R!==0)&&(f.push(T,_,B),E+=3),(t>0||R!==r-1)&&(f.push(_,L,B),E+=3)}h.addGroup(p,E,0),p+=E}function b(S){let A=m,E=new pe,y=new O,w=0,R=S===!0?e:t,T=S===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,v*T,0),u.push(0,T,0),g.push(.5,.5),m++;let _=m;for(let L=0;L<=s;L++){let I=L/s*c+o,G=Math.cos(I),W=Math.sin(I);y.x=R*W,y.y=v*T,y.z=R*G,d.push(y.x,y.y,y.z),u.push(0,T,0),E.x=G*.5+.5,E.y=W*.5*T+.5,g.push(E.x,E.y),m++}for(let L=0;L<s;L++){let B=A+L,I=_+L;S===!0?f.push(I,I+1,B):f.push(I+1,I,B),w+=3}h.addGroup(p,w,S===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class i extends Hr{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fl=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),f(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new O,S=new O,A=new O;for(let E=0;E<t.length;E+=3)g(t[E+0],b),g(t[E+1],S),g(t[E+2],A),c(b,S,A,x)}function c(x,b,S,A){let E=A+1,y=[];for(let w=0;w<=E;w++){y[w]=[];let R=x.clone().lerp(S,w/E),T=b.clone().lerp(S,w/E),_=E-w;for(let L=0;L<=_;L++)L===0&&w===E?y[w][L]=R:y[w][L]=R.clone().lerp(T,L/_)}for(let w=0;w<E;w++)for(let R=0;R<2*(E-w)-1;R++){let T=Math.floor(R/2);R%2===0?(u(y[w][T+1]),u(y[w+1][T]),u(y[w][T])):(u(y[w][T+1]),u(y[w+1][T+1]),u(y[w+1][T]))}}function h(x){let b=new O;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(x),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function f(){let x=new O;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let S=v(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(S,1-A)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){let b=a[x+0],S=a[x+2],A=a[x+4],E=Math.max(b,S,A),y=Math.min(b,S,A);E>.9&&y<.1&&(b<.2&&(a[x+0]+=1),S<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function g(x,b){let S=x*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function m(){let x=new O,b=new O,S=new O,A=new O,E=new pe,y=new pe,w=new pe;for(let R=0,T=0;R<r.length;R+=9,T+=6){x.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),E.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),A.copy(x).add(b).add(S).divideScalar(3);let _=v(A);M(E,T+0,x,_),M(y,T+2,b,_),M(w,T+4,S,_)}}function M(x,b,S,A){A<0&&x.x===1&&(a[b]=x.x-1),S.x===0&&S.z===0&&(a[b]=A/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,g=(a-f)/u;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new ot;for(let g=0;g<=e;g++){let m=g/e;s[g]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Bt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,m))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Bt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],g*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,g=h-this.aY;c=u*f-g*d+this.aX,h=u*d+g*f+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends Ha{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,d){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,g=(o-a)/f-(c-a)/(f+d)+(c-o)/d;u*=f,g*=f,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ef=new O,Tf=new O,vu=new rh,xu=new rh,yu=new rh,qs=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),h=Tf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(d),g),M=Math.pow(d.distanceToSquared(u),g),v=Math.pow(u.distanceToSquared(f),g);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),vu.initNonuniformCatmullRom(h.x,d.x,u.x,f.x,m,M,v),xu.initNonuniformCatmullRom(h.y,d.y,u.y,f.y,m,M,v),yu.initNonuniformCatmullRom(h.z,d.z,u.z,f.z,m,M,v)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(h.x,d.x,u.x,f.x,this.tension),xu.initCatmullRom(h.y,d.y,u.y,f.y,this.tension),yu.initCatmullRom(h.z,d.z,u.z,f.z,this.tension));return n.set(vu.calc(c),xu.calc(c),yu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _f(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function wm(i,e){let t=1-i;return t*t*e}function Em(i,e){return 2*(1-i)*i*e}function Tm(i,e){return i*i*e}function _a(i,e,t,n){return wm(i,e)+Em(i,t)+Tm(i,n)}function _m(i,e){let t=1-i;return t*t*t*e}function Cm(i,e){let t=1-i;return 3*t*t*i*e}function Rm(i,e){return 3*(1-i)*i*i*e}function Dm(i,e){return i*i*i*e}function Ca(i,e,t,n,s){return _m(i,e)+Cm(i,t)+Rm(i,n)+Dm(i,s)}var pl=class extends xn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,s.x,r.x,a.x,o.x),Ca(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends xn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,s.x,r.x,a.x,o.x),Ca(e,s.y,r.y,a.y,o.y),Ca(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends xn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends xn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends xn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,s.x,r.x,a.x),_a(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends xn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,s.x,r.x,a.x),_a(e,s.y,r.y,a.y),_a(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(_f(o,c.x,h.x,f.x,d.x),_f(o,c.y,h.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Im=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:qs,CubicBezierCurve:pl,CubicBezierCurve3:ml,EllipseCurve:Ha,LineCurve:gl,LineCurve3:vl,QuadraticBezierCurve:xl,QuadraticBezierCurve3:Ga,SplineCurve:yl});var Gr=class i extends fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vr=class i extends Vt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],f=1/t,d=new O,u=new pe,g=new O,m=new O,M=new O,v=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:v=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,g.x=p*1,g.y=-v,g.z=p*0,M.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:v=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,g.x=p*1,g.y=-v,g.z=p*0,m.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),c.push(g.x,g.y,g.z),M.copy(m)}for(let x=0;x<=t;x++){let b=n+x*f*s,S=Math.sin(b),A=Math.cos(b);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*S,d.y=e[E].y,d.z=e[E].x*A,a.push(d.x,d.y,d.z),u.x=x/t,u.y=E/(e.length-1),o.push(u.x,u.y);let y=c[3*E+0]*S,w=c[3*E+1],R=c[3*E+0]*A;h.push(y,w,R)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let S=b+x*e.length,A=S,E=S+e.length,y=S+e.length+1,w=S+1;r.push(A,E,w),r.push(y,w,E)}this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("uv",new pt(o,2)),this.setAttribute("normal",new pt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yn=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,d=e/o,u=t/c,g=[],m=[],M=[],v=[];for(let p=0;p<f;p++){let x=p*u-a;for(let b=0;b<h;b++){let S=b*d-r;m.push(S,-x,0),M.push(0,0,1),v.push(b/o),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let b=x+h*p,S=x+h*(p+1),A=x+1+h*(p+1),E=x+1+h*p;g.push(b,S,E),g.push(S,A,E)}this.setIndex(g),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Va=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],f=[],d=e,u=(t-e)/s,g=new O,m=new pe;for(let M=0;M<=s;M++){for(let v=0;v<=n;v++){let p=r+v/n*a;g.x=d*Math.cos(p),g.y=d*Math.sin(p),c.push(g.x,g.y,g.z),h.push(0,0,1),m.x=(g.x/t+1)/2,m.y=(g.y/t+1)/2,f.push(m.x,m.y)}d+=u}for(let M=0;M<s;M++){let v=M*(n+1);for(let p=0;p<n;p++){let x=p+v,b=x,S=x+n+1,A=x+n+2,E=x+1;o.push(b,S,E),o.push(S,A,E)}}this.setIndex(o),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Rs=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],d=new O,u=new O,g=[],m=[],M=[],v=[];for(let p=0;p<=n;p++){let x=[],b=p/n,S=a+b*o,A=e*Math.cos(S),E=Math.sqrt(e*e-A*A),y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let R=w/t,T=s+R*r;d.x=-E*Math.cos(T),d.y=A,d.z=E*Math.sin(T),m.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),v.push(R+y,1-b),x.push(h++)}f.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let b=f[p][x+1],S=f[p][x],A=f[p+1][x],E=f[p+1][x+1];(p!==0||a>0)&&g.push(b,S,E),(p!==n-1||c<Math.PI)&&g.push(S,A,E)}this.setIndex(g),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wa=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],f=[],d=[],u=new O,g=new O,m=new O;for(let M=0;M<=n;M++){let v=a+M/n*o;for(let p=0;p<=s;p++){let x=p/s*r;g.x=(e+t*Math.cos(v))*Math.cos(x),g.y=(e+t*Math.cos(v))*Math.sin(x),g.z=t*Math.sin(v),h.push(g.x,g.y,g.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),m.subVectors(g,u).normalize(),f.push(m.x,m.y,m.z),d.push(p/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let v=1;v<=s;v++){let p=(s+1)*M+v-1,x=(s+1)*(M-1)+v-1,b=(s+1)*(M-1)+v,S=(s+1)*M+v;c.push(p,x,S),c.push(x,b,S)}this.setIndex(c),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Wr=class i extends Vt{constructor(e=new Ga(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,h=new pe,f=new O,d=[],u=[],g=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(g,2));function M(){for(let b=0;b<t;b++)v(b);v(r===!1?t:0),x(),p()}function v(b){f=e.getPointAt(b/t,f);let S=a.normals[b],A=a.binormals[b];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,w=Math.sin(y),R=-Math.cos(y);c.x=R*S.x+w*A.x,c.y=R*S.y+w*A.y,c.z=R*S.z+w*A.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){let A=(s+1)*(b-1)+(S-1),E=(s+1)*b+(S-1),y=(s+1)*b+S,w=(s+1)*(b-1)+S;m.push(A,E,w),m.push(E,y,w)}}function x(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)h.x=b/t,h.y=S/s,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Im[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cf(s))s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ni(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function Cf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Md={clone:tr,merge:Ni},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new At().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sl=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=en,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Au:r=e,o=2*t-n;break;case wu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Au:a=e,c=2*n-t;break;case wu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,g=this._weightNext,m=(n-t)/(s-t),M=m*m,v=M*m,p=-u*v+2*u*M-u*m,x=(1+u)*v+(-1.5-2*u)*M+(-.5+u)*m+1,b=(-1-g)*v+(1.5+g)*M+.5*m,S=g*v-g*M;for(let A=0;A!==o;++A)r[A]=p*a[f+A]+x*a[h+A]+b*a[c+A]+S*a[d+A];return r}},wl=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=(n-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[c+u]*f;return r}},El=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends Ds{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(n-t)/(s-t),M=1-m;for(let v=0;v!==o;++v)r[v]=a[h+v]*M+a[c+v]*m;return r}let u=o*2,g=e-1;for(let m=0;m!==o;++m){let M=a[h+m],v=a[c+m],p=g*u+m*2,x=d[p],b=d[p+1],S=e*u+m*2,A=f[S],E=f[S+1],y=Fm(n,t,x,A,s);r[m]=Sd(y,M,b,E,v)}return r}};function Sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Um(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Sd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Um(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qo(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case al:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case Su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qo(this.settings)&&(Rf(this.settings.inTangents,e),Rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qo(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){xt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){xt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&V0(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){xt("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,g=d+n;for(let m=0;m!==n;++m){let M=t[d+m];if(M!==t[u+m]||M!==t[g+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=al;var Is=class extends ln{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Ra;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var Cl=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="number";var Rl=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)Fi.slerpFlat(r,0,a,h-o,a,h,c);return r}},Xa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ln{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ra;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Dl.prototype.ValueTypeName="vector";var Xr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let g=h[d],m=h[d+1];if(g.global&&(g.lastIndex=0),g.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new Xr,Il=class{constructor(e){this.manager=e!==void 0?e:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ya=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mu=new ot,If=new O,Pf=new O,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;If.setFromMatrixPosition(e.matrixWorld),t.position.copy(If),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new O,Ko=new Fi,kn=new O,qa=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Ko,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Ko,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zo,Ko,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Ko,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new O,Lf=new pe,Bf=new pe,Ai=class extends qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Bf),t.subVectors(Bf,Lf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tu=class extends Qa{constructor(){super(new Ai(90,1,.5,500)),this.isPointLightShadow=!0}},Zs=class extends Yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ls=class extends qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends Qa{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=-90,_r=1,qr=class extends wi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ai(Tr,_r,e,t);s.layers=this.layers,this.add(s);let r=new Ai(Tr,_r,e,t);r.layers=this.layers,this.add(r);let a=new Ai(Tr,_r,e,t);a.layers=this.layers,this.add(a);let o=new Ai(Tr,_r,e,t);o.layers=this.layers,this.add(o);let c=new Ai(Tr,_r,e,t);c.layers=this.layers,this.add(c);let h=new Ai(Tr,_r,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,g),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Pl=class extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",Nm=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",Om="[^"+oh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",lh),km=/(WCOD+)?/.source.replace("WCOD",Om),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Vm=new RegExp("^"+zm+km+Hm+Gm+"$"),Wm=["material","materials","bones","map"],Cu=class{constructor(e,t,n){let s=n||ii.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ii=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=Vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ii.Composite=Cu;ii.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ii.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ii.prototype.GetterByBindingType=[ii.prototype._getValue_direct,ii.prototype._getValue_array,ii.prototype._getValue_arrayElement,ii.prototype._getValue_toArray];ii.prototype.SetterByBindingTypeAndVersioning=[[ii.prototype._setValue_direct,ii.prototype._setValue_direct_setNeedsUpdate,ii.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_array,ii.prototype._setValue_array_setNeedsUpdate,ii.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_arrayElement,ii.prototype._setValue_arrayElement_setNeedsUpdate,ii.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ii.prototype._setValue_fromArray,ii.prototype._setValue_fromArray_setNeedsUpdate,ii.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Ve=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var Uf=new ot,Za=class{constructor(e,t,n=0,s=1/0){this.ray=new zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(e,t=!0,n=[]){return Ru(e,this,n,t),n.sort(Ff),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ru(e[s],this,n,t);return n.sort(Ff),n}};function Ff(i,e){return i.distance-e.distance}function Ru(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ru(r[a],e,t,!0)}}var ph=class ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ph.prototype.isMatrix2=!0;var Du=ph;function ch(i,e,t,n){let s=Xm(n);switch(t){case Zu:return i*e;case $s:return i*e/s.components*s.byteLength;case kl:return i*e/s.components*s.byteLength;case Bs:return i*e*2/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case Ku:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case Gl:return i*e*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Yl:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Ql:case ql:case Kl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case to:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xm(i){switch(i){case Kt:case Xu:return{byteLength:1,components:1};case Jr:case Yu:case Ei:return{byteLength:2,components:1};case Ol:case zl:return{byteLength:2,components:4};case cn:case Nl:case Ci:return{byteLength:4,components:1};case Qu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zm(i){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,f);else{d.sort((g,m)=>g.start-m.start);let u=0;for(let g=1;g<d.length;g++){let m=d[u],M=d[g];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++u,d[u]=M)}d.length=u+1;for(let g=0,m=d.length;g<m;g++){let M=d[g];i.bufferSubData(h,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,qg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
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
#endif`,u1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`uniform float backgroundBlurriness;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Km,alphahash_pars_fragment:Jm,alphamap_fragment:jm,alphamap_pars_fragment:$m,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ig,aomap_pars_fragment:ng,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:ug,clipping_planes_fragment:hg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:vg,color_vertex:xg,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:bg,emissivemap_fragment:Ag,emissivemap_pars_fragment:wg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:_g,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Rg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Hg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Lg,fog_fragment:Bg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Og,lights_lambert_pars_fragment:zg,lights_pars_begin:kg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Qg,lights_fragment_begin:qg,lights_fragment_maps:Zg,lights_fragment_end:Kg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:i1,map_pars_fragment:n1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:o1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:u1,morphtarget_pars_vertex:h1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:v1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:b1,opaque_fragment:A1,packing:w1,premultiplied_alpha_fragment:E1,project_vertex:T1,dithering_fragment:_1,dithering_pars_fragment:C1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:B1,skinbase_vertex:U1,skinning_pars_vertex:F1,skinning_vertex:N1,skinnormal_vertex:O1,specularmap_fragment:z1,specularmap_pars_fragment:k1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:Y1,uv_vertex:Q1,worldpos_vertex:q1,background_vert:Z1,background_frag:K1,backgroundCube_vert:J1,backgroundCube_frag:j1,cube_vert:$1,cube_frag:ev,depth_vert:tv,depth_frag:iv,distance_vert:nv,distance_frag:sv,equirect_vert:rv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:uv,meshlambert_vert:hv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:vv,meshphong_frag:xv,meshphysical_vert:yv,meshphysical_frag:Mv,meshtoon_vert:Sv,meshtoon_frag:bv,points_vert:Av,points_frag:wv,shadow_vert:Ev,shadow_frag:Tv,sprite_vert:_v,sprite_frag:Cv},Qe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Qn={basic:{uniforms:Ni([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Ni([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Ni([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Ni([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Ni([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new je(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Ni([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Ni([Qe.points,Qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Ni([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Ni([Qe.common,Qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Ni([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Ni([Qe.sprite,Qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Ni([Qe.common,Qe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Ni([Qe.lights,Qe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Qn.physical={uniforms:Ni([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Sc={r:0,b:0,g:0},Rv=new ot,Xd=new At;Xd.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,c,h,f=null,d=0,u=null;function g(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let S=x.backgroundBlurriness>0;b=e.get(b,S)}return b}function m(x){let b=!1,S=g(x);S===null?v(a,o):S&&S.isColor&&(v(S,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,b){let S=g(b);S&&S.isCubeTexture?(h===void 0&&(h=new Gt(new _s(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:tr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xd),h.material.toneMapped=kt.getTransfer(S.colorSpace)!==Zt,(f!==S||d!==S.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Gt(new yn(2,2),new bt({name:"BackgroundMaterial",uniforms:tr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=kt.getTransfer(S.colorSpace)!==Zt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function v(x,b){x.getRGB(Sc,ah(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,b,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,v(a,o)},render:m,addToRenderList:M,dispose:p}}function Iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(_,L,B,I,G){let W=!1,V=d(_,I,B,L);r!==V&&(r=V,h(r.object)),W=g(_,I,B,G),W&&m(_,I,B,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(_,L,B,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function d(_,L,B,I){let G=I.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let V=_.isInstancedMesh===!0?_.id:0,Y=W[V];Y===void 0&&(Y={},W[V]=Y);let z=Y[B.id];z===void 0&&(z={},Y[B.id]=z);let k=z[G];return k===void 0&&(k=u(c()),z[G]=k),k}function u(_){let L=[],B=[],I=[];for(let G=0;G<t;G++)L[G]=0,B[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:I,object:_,attributes:{},index:null}}function g(_,L,B,I){let G=r.attributes,W=L.attributes,V=0,Y=B.getAttributes();for(let z in Y)if(Y[z].location>=0){let X=G[z],K=W[z];if(K===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function m(_,L,B,I){let G={},W=L.attributes,V=0,Y=B.getAttributes();for(let z in Y)if(Y[z].location>=0){let X=W[z];X===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));let K={};K.attribute=X,X&&X.data&&(K.data=X.data),G[z]=K,V++}r.attributes=G,r.attributesNum=V,r.index=I}function M(){let _=r.newAttributes;for(let L=0,B=_.length;L<B;L++)_[L]=0}function v(_){p(_,0)}function p(_,L){let B=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;B[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),G[_]!==L&&(i.vertexAttribDivisor(_,L),G[_]=L)}function x(){let _=r.newAttributes,L=r.enabledAttributes;for(let B=0,I=L.length;B<I;B++)L[B]!==_[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function b(_,L,B,I,G,W,V){V===!0?i.vertexAttribIPointer(_,L,B,G,W):i.vertexAttribPointer(_,L,B,I,G,W)}function S(_,L,B,I){M();let G=I.attributes,W=B.getAttributes(),V=L.defaultAttributeValues;for(let Y in W){let z=W[Y];if(z.location>=0){let k=G[Y];if(k===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let X=k.normalized,K=k.itemSize,ce=e.get(k);if(ce===void 0)continue;let q=ce.buffer,ye=ce.type,de=ce.bytesPerElement,Te=ye===i.INT||ye===i.UNSIGNED_INT||k.gpuType===Nl;if(k.isInterleavedBufferAttribute){let be=k.data,$e=be.isInterleavedBuffer===!0?be.stride:be.itemSize,ut=k.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ze=0;Ze<z.locationSize;Ze++)p(z.location+Ze,be.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ze=0;Ze<z.locationSize;Ze++)v(z.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ze=0;Ze<z.locationSize;Ze++)b(z.location+Ze,K/z.locationSize,ye,X,$e*de,(ut+K/z.locationSize*Ze)*de,Te)}else{if(k.isInstancedBufferAttribute){for(let be=0;be<z.locationSize;be++)p(z.location+be,k.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let be=0;be<z.locationSize;be++)v(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,q);for(let be=0;be<z.locationSize;be++)b(z.location+be,K/z.locationSize,ye,X,K*de,K/z.locationSize*be*de,Te)}}else if(V!==void 0){let X=V[Y];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}x()}function A(){R();for(let _ in n){let L=n[_];for(let B in L){let I=L[B];for(let G in I){let W=I[G];for(let V in W)f(W[V].object),delete W[V];delete I[G]}}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let L=n[_.id];for(let B in L){let I=L[B];for(let G in I){let W=I[G];for(let V in W)f(W[V].object),delete W[V];delete I[G]}}delete n[_.id]}function y(_){for(let L in n){let B=n[L];for(let I in B){let G=B[I];if(G[_.id]===void 0)continue;let W=G[_.id];for(let V in W)f(W[V].object),delete W[V];delete G[_.id]}}}function w(_){for(let L in n){let B=n[L],I=_.isInstancedMesh===!0?_.id:0,G=B[I];if(G!==void 0){for(let W in G){let V=G[W];for(let Y in V)f(V[Y].object),delete V[Y];delete G[W]}delete B[I],Object.keys(B).length===0&&delete n[L]}}}function R(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:v,disableUnusedAttributes:x}}function Pv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT×Ïx×®Ê×¬¢h­µçKŒJJ›\KŒ
™ÊK^KŒMJJ›[™NÈËÈH\È[™H[™H™]ÙY[ˆ[Bˆ
ÏKŒJ™ÊŒÊJ™ÊKŒMËŒMJKKŒÊ™ÊŒJJ™ÊKŒÍ‹ŒJNÈËÈHÚ[ˆ[™HÛÝÈX›Ý™H]ˆ
ÏKŒŠ™Ê^NŒÌŠJ™ÊKŽŒÌŠKKŒLŠ™ÊŒ
J™ÊKÌKŒÊNÈËÈHÚYZÜÎÈH\œ›ÝÈ[™\ˆH›ÜÙBˆÚYOKŒJ™Ê^^ŒÊJ™ÊK^YVJËŒ‹ŒJJËŒMJ™ÊK^KŒŠJ›[™JËŒMŠ™ÊŒŠJ™ÊKŽŒJJËŒ
™ÊŒÊJ™ÊKŒÍËŒJJËŒM
™ÊKYŒŠJš[‘^YJËŒ
™ÊKY‹ŒŠJš[‘^YNÂˆ™]\›ˆÙ
šËK\ÚYJš×NÂŸB‹ËÈXYÙˆHÚ[™ÎˆH˜XÙKHX\œËHXYXÛÝ
]ÈÚ[™ÜÈÛˆHÚÝ[\œËH˜[™Ý™\ˆHœ›ÝËH\]Â‹ËÈÛˆHÚ\ÝHÛØœ˜JKH™X\™[™HÝX›HÜ›ÝÛˆÚ\™HË˜Ü›ÝÛˆØ^\ÈÛËˆÞHH[™\ˆHÚ[‹˜ÈHH^\Â‹ËÈÙˆH[šÎÈÚ\Ý
JHHHœ›ÛÙˆHÚ\ÝˆË™˜XÙH˜[ÙNˆ›È™X]\™\È
H™XZ[ÛÛÜÜÝ\ÈÙˆY[[›ÛŠNÂ‹ËÈËÙX\ˆ‹ŒNˆÝÈ˜\ˆH™X]\™\È]™HÙX]\™Y]Ø^Kˆ™]\›œÈHÜ‚™[˜Ý[ÛˆZÛÛÜÜÝ\ÒXY
ËÞK˜ËKÏ^ßKÚ\ÝJ
OOž˜ÊÝJ^ÂˆÛÛœÝZ^JK‹
OO˜K›X\

‹JOOŠÊ–ÚWK]ŠJ
KO]Kš^˜ÊÚJ‹Œ‹œ™\ÚLKJËÙX\Ÿ
J‹ŽT˜›ÙK[Z^
˜›ÙK™\šËJ™œ™\Ú
KÛÝ[Z^
˜›ÙK™\šËŒ
KÝš\O[Z^
˜›ÙK™\šËJ™œ™\Ú
NÂˆÛÛœÝÏ[Ë™˜XÙOOOY˜[ÙOÌŒKJËÙX\Ÿ
K›ÝYÚ[Ëœ›ÝYÚÂˆË›Ù
	ÞIËÖØÞK]J‹ÍK˜ÊÝJ‹Œ‹J‹Ì‹J‹Ì‹J‹Ì—KØÞJÚJ‹ŒKšZJ‹ŒL‹J‹‹J‹Œ‹J‹—KØÞJÚJ‹ËšZJ‹ŒJ‹‹J‹‹J‹—WKÜ›ÝÜÎ‹ÚY\ÎŒŒ›ÝYÚJNÈËÈ™XÚÂˆËÈH˜XÙNˆ›ÝÜÈÛÜÙHÙÙ]\ˆÚ\™HH™X]\™\È\™KÛÛ[[œÈÛÜÙHÙÙ]\ˆXÜ›ÜÜÈHœ›ÛˆÛÛœÝÏV×NÙ›ÜŠ]OLÞO‹ÍNÞJÏJO‹ŒŽ	‰žOKŒ
_
OŒKŒL‰‰žOK
OËŒÎžOKŽËŒN‹Œ
]Ëœ\Ú
ÞJÚJžJNÝËœ\Ú
ÞJÚJŒ‹ÍJNÂˆÛÛœÝ[™Û\ÏV×NÙ›ÜŠ]OKLNØONØJÏSX]˜XœÊJOMÌÎ“X]˜XœÊJOLÍŽŒŒ
X[™Û\Ëœ\Ú
J“X]”KÌN
NÂˆË›Ù
	ÞIËÖØÞKšJ‹Œ‹J‹KJ‹ŽWKØÞJÚJ‹ŒL‹šJ‹KJ‹ÎJŒKŒKØÞJÚJ‹ŒÍKšJ‹ÍJ‹ŽKJŒKŒKØÞJÚJ‹‹šJ‹ŽJ‹ŽLËJŒKŒKØÞJÚJ‹ŽKšJ‹ŽMËJ‹ŽMKJŒKŒKˆØÞJÚJŒKŒËšJŒKŒJ‹ŽLKJŒKŒKØÞJÚJŒKMKšJ‹ŽNJ‹ŽMËJŒKŒKØÞJÚJŒKŽKšJ‹ŽLËJ‹ŽMKJŒKŒKØÞJÚJŒ‹ŒËšJ‹ŽJ‹ŽKJ‹ŽMWKØÞJÚJŒ‹ÍKšJ‹KJ‹KJ‹WWKˆÝË[™Û\ËNŒK›ÝYÚ™[YYŽŠK
OOžØÛÛœÝÏSX]˜ÛÜÊ
NÚYŠÏLZÊ\™]\›ˆ[ØÛÛœÝÙÛ™WO[Z˜XÙT™[YYŠKÚK
XÞJKÚKÊKÏ[ZÝ\
KÊNÜ™]\›ˆÙŽ™
šJËÛ™NŒKJK]Û™JJßNß_JNÂˆ›ÜŠÛÛœÝÈÙˆËLKWJHË›Ù
	ÞIËÖØÞJÚJŒKŒÊšJŒKŒš
ÚJ‹ŒM‹J‹ŒJ‹ŒËJ‹Œ×KØÞJÚJŒKŒL‹ÊšJŒKŒËš
ÚJ‹ŒMËJ‹ŒËJ‹ŒMKJ‹ŒMWKØÞJÚJŒKŒÍ‹ÊšJŒKŒš
ÚJ‹ŒM‹J‹ŒKJ‹ŒŒ‹J‹ŒŒ—KØÞJÚJŒKNÊšJŒKŒš
ÚJ‹ŒMJ‹ŒJ‹ŒNKJ‹ŒNWKØÞJÚJŒKÌ‹ÊšJŒKŒš
ÚJ‹ŒL‹J‹ŒËJ‹ŒËJ‹Œ×WKˆÜ›ÝÜÎŒLÚY\ÎŒL‹›ÝYÚœ›ÝYÚ
‹ŒË™[YYŽŠK
OOžØÛÛœÝÛÝÏ[Z™[
ÞJÚJŒKŒÍ‹J‹ŒMŠJ›ZÝ\
ŒËŽKX]˜ÛÜÊ
JNÜ™]\›ˆÙŽ‹KŒJšJšÛÝËÛ™NŒKKŒŒŠšÛÝßNß_JNÈËÈX\œËÝ[™[™È™Y›Ü™HHÛÝˆYˆ
Ë˜Ü›ÝÛOOIÜZY™]	ÊHZZY™]
ËÞKšK›ÝYÚ
NÂˆ[ÙHÂˆËÈHXYXÛÝˆÛ™HÚÚ[ˆœ›ÛHHÚÝ[\œÈÝ™\ˆHÜ›ÝÛˆÙˆHXYÈ[ˆœ›Û]Y\È™Z[™H˜XÙH[™BˆËÈX\œÈ\ÈHœ›ÝËÚ\™H]È˜[™ÛÛY\È›ÜØ\™›Ý[™H›Ü™ZXYˆXXÚ›ÝÈ\ÈHÝš\K‚ˆÛÛœÝÙ[ZOšOOLMßOOLNÓš‰LÜÝš\N˜ÛÝÂˆË›Ù
	ÞIËÖØÞKZJ‹Œ‹šZJ‹Œ‹JŒ‹ŒËJ‹ŒŒ‹J‹ÍKMWKØÞJÚJ‹ŒËšZJ‹Œ‹JŒ‹ŒL‹J‹ŒJ‹ŽKMWKØÞJÚJŒKŒ‹šZJ‹ŒM‹JŒKÎJ‹Œ‹J‹ŽMK—KØÞJÚJŒKËšZJ‹ŒL‹JŒKJ‹ŒËJŒKŒ‹×KˆØÞJÚJŒKÍ‹šZJ‹ŒKJŒKŒÎJŒKŒKJŒKŒËŽKØÞJÚJŒKŽšZJ‹ŒKJŒKŒÌËJŒKŒKJŒKŒŽ—KØÞJÚJŒ‹ŒKšZJ‹ŒKJŒKŒŒ‹JŒKŒKJŒKŒKŽWKØÞJÚJŒ‹KšZJ‹ŒKJŒKŒ‹JŒKŒ‹JŒKŒ‹ŽWKØÞJÚJŒ‹ŽKšZJ‹ŒKJ‹ŽJ‹ŽJ‹ŽŽMWKØÞJÚJŒ‹ŽNšZJ‹ŒKJ‹J‹J‹WWKÛÝˆÝÎ–Ë‹‹\œ˜^K™œ›ÛJÛ[™ÝŒMßK
ËŠOO˜ÞJÚJŠKŒŠÚŠŒ‹ŒËÌMŠJKÞJÚJŒKÍ‹ÞJÚJŒKŽKÞJÚJŒ‹ŒKÞJÚJŒ‹ŒKÞJÚJŒ‹KÞJÚJŒ‹ËÞJÚJŒ‹ŽKÞJÚJŒ‹ŽNKÚY\ÎŒÍ›ÝYÚÙ[Ø\NYKØ\Y_JNÂˆËÈH\]È]˜[œ›ÛH™Z[™HX\œÈÛÈHÚ\Ýˆ›ÜŠÛÛœÝÈÙˆËLKWJ^ØÛÛœÝ\ÊšJŒKŒ‹Ù^\ÏV×NÙ›ÜŠ]LÚLLÚŠÊÊ^ØÛÛœÝOXÞKZJ‹ŒËZŠšJ‹ŒKÛÚ\Ý[ZÝ\
ÞKZJ‹Œ‹ÞKZJ‹ŽKJNÚÙ^\Ëœ\Ú
ÞK\ÊšJ‹ŒM
›ÛÚ\ÝX]›X^
šZJ‹Œ‹Ú\Ý
\ÊšJ‹ŒM
›ÛÚ\ÝJKZJ‹ŒŠKJ‹J‹ŒËJ‹ŒËWJNßBˆÙ^\Ëœ™]™\œÙJ
NÔË›Ù
	ÞIËÙ^\ËÛÝÜ›ÝÜÎŒLÚY\ÎŒM›ÝYÚœ›ÝYÚ
‹ŒËÙ[ŠŠOOš‰LÜÝš\N˜ÛÝØ\Y_JNßBˆBˆËÈHÛØœ˜HÝ™\ˆHœ›ÝÂˆË›Ù
	ÞIËÖØÞJÚJŒKÎš
ÚJŒKŒ‹J‹ŒËJ‹Œ‹J‹Œ—KØÞJÚJŒKŽNš
ÚJŒKŒ‹J‹ŒLËJ‹ŒËJ‹Œ—KØÞJÚJŒ‹Œ‹š
ÚJŒKŒKJ‹ŒNKJ‹ŒJ‹Œ—KØÞJÚJŒ‹š
ÚJŒKŒKJ‹ŒMJ‹ŒKJ‹Œ×KØÞJÚJŒ‹L‹š
ÚJŒKŒMJ‹ŒËJ‹ŒKJ‹Œ×KØÞJÚJŒ‹‹š
ÚJŒKŒM‹J‹ŒËJ‹ŒJ‹Œ×WKÜ›ÝÜÎŒLÚY\ÎŒL›ÝYÚœ›ÝYÚ
‹_JNÂˆYŠË˜™X\™
HË›Ù
	ÞIËÖØÞKZJŒKÍKš
ÚJ‹ÍJ‹ŒËJ‹Œ‹J‹Œ—KØÞKZJŒK‹š
ÚJ‹ÍJ‹ŒËJ‹ŒŒ‹J‹ŒŒ—KØÞKZJ‹‹š
ÚJ‹Ì‹J‹ŒKJ‹Œ‹J‹Œ—KØÞJÚJ‹ŒKš
ÚJ‹‹J‹ŒŒ‹J‹ŒNJ‹ŒNWKÜ›ÝÜÎŒL‹ÚY\ÎŒL‹N‹Ë›ÝYÚÙ[šOš‰LÑ”˜›ÙKØ\Y_JNÂˆYŠË˜Ü›ÝÛˆOOIÙÝX›IÊH™]\›ˆÞJÚJŒ‹ŽNÂˆËÈHÝX›HÜ›ÝÛŽˆH™YÜ›ÝÛˆÚ]]È[˜XÚËHÚ]HÜ›ÝÛˆš\Ú[™ÈÝ]Ùˆ]ˆË›Ù
	ÞIËÖØÞJÚJŒ‹ËšZJ‹ŒKJŒKŒKJŒKŒL‹JŒKŒL—KØÞJÚJŒËKšZJ‹ŒM‹JŒKŒ‹JŒKŒ‹JŒKŒ—KØÞJÚJŒKšZJ‹ŒŒ‹JŒKJŒKŒÎJŒKŒÎWK˜›ÙKÜ›ÝÜÎŽÚY\ÎŒŽNŒK›ÝYÚØ\NY_JNÂˆË›Ù
	ÞIËÖØÞJÚJŒËŽKšZJŒKŒÌ‹J‹KJ‹Œ‹J‹Œ—KØÞJÚJK‹šZJŒKNJ‹‹J‹ŒŒ‹J‹ŒŒ—KØÞJÚJ‹ŽMKšZJŒKÍJ‹ŒŽJ‹ŒMJ‹ŒMWK˜›ÙKÜ›ÝÜÎŽÚY\ÎŒL‹N‹Ž›ÝYÚØ\NY_JNÂˆË›Ù
	ÞIËÖØÞJÚJŒKšZJ‹Œ‹J‹ŽNJ‹ŽNJ‹ŽNKØÞJÚJKŒKšZJ‹ŒKJ‹ŽMJ‹ŽMJ‹ŽMKØÞJÚJ‹ŒšZJ‹ŒMJ‹ÍJ‹ÍJ‹ÍKØÞJÚJ‹‹šZJ‹ŒMKJ‹‹J‹‹J‹—KØÞJÚJ‹Ž‹šZJ‹ŒMKJ‹KJ‹KJ‹WKØÞJÚJËŒšZJ‹ŒMKJ‹ŒJ‹ŒJ‹ŒWK˜›ÙKÜ›ÝÜÎŒM‹ÚY\ÎŒNŒK›ÝYÚØ\NY_JNÂˆ™]\›ˆÞJÚJËŒNÂŸB‹ËÈH[šÈœ›ÛHHØZ\ÝÈH›ÛÝÙˆH™XÚÈ
LHH]™[ÙˆH™[
KÚ]Hœ™X\ÝH\œ›ÝÈÝÛˆB‹ËÈZYH[™H˜]™[[Ù[YÛˆ]Èœ›Ûˆ™]\›œÈÚ\Ý
JNˆHœ›ÛÝ\™˜XÙK›ÜˆÚ]Y\ÈÛˆ]‚™[˜Ý[ÛˆZÛÛÜÜÝ\Õ[šÊËLœËKÏ^ßJ^ÂˆÛÛœÝÙ^\ÏVÖÞLKÊKœËKÌŠKKŒ
KKŒ
WKÞLœËKŠKKŒJKKŒ
WKÞL
ÝKœËKN
KKŒLÊKKŒ
WKÞL
Ì‹ŒJKœËKÎ
KKŒMÊKKŒÊWKÞL
ÌËŒJKœË‹Œ
KKŒŒŠKKŒÊWKˆÞL
ÌËŽJKœË‹ŒMJKKŒ
KKŒJWKÞL
ÍJKœË‹ŒJKŽLŠKŽN
WKÞL
ÍŽJKœËKJKÎ
KŽ
WKÞL
ÍKŒMJKœÊËŒÊKÌŠKŠKÊWWNÂˆÛÛœÝÏ[Z™[ÜÏ[ZÝ\ÏLKJËÙX\Ÿ
J‹ÎÂˆÛÛœÝœ›ÛJ
OOžØÛÛœÝ^ÝK[J^L
KÝK^SX]˜XœÊ
K\œ›ÝÏYÊŒJJœÜÊ‹KŒK[ŠJŠK\ÜÊË‹Œ[ŠJK˜]™[YÊŒJJ™Ê[‹KŒJK[™\YÊ[‹‹‹ŒLÊJ™Ê^ŽMKŽ
NÂˆ™]\›ˆÙŽšÊJŠŒJ™Ê^ŽNÌŠJ™Ê[‹ËŒ‹JKKŒÊ[™\‹KŒÍJ™\œ›ÝËKŒÊ›˜]™[
ËŒJ™ÊŽ
J™Ê[‹KŒKMJJËŒÊ™Ê[‹ŠËŒJ˜^Œ
JœÜÊŒMKŒË^
JŠK\ÜÊKË‹Œ^
JJKÛ™NŒKZÊŠŒJ™\œ›ÝÊËŒÊ›˜]™[
ËŒ
[™\Š_NßNÂˆË›Ù
	ÞIËÙ^\Ë˜›ÙKÜ›ÝÜÎŒ‹ÚY\ÎŒÍ‹N‹Ž›ÝYÚ›Ëœ›ÝYÚ™[YYŽŠK
OO“X]˜ÛÜÊ
OŒÙœ›Û
K
N›[JNÂˆË›Ù
	ÞIËÖÞLKŒ
KœËK
KKŒMJKKŒ
WKÞL
ËŒ
KœËKŒŠKKŒMŠKKŒ
WWK˜›ÙK›X\

‹JOOŠÊ™\šÖÚWK]ŠJ‹JKÜ›ÝÜÎŒ‹ÚY\ÎŒÍ‹N‹Ž›ÝYÚ›Ëœ›ÝYÚ™[YYŽŠK
OO“X]˜ÛÜÊ
OŒÞÙŽ‹ŒJJ™ÊKÝKŒÌŠJ™Ê
^L
KÝKŒŒLŠ_N›[JNÈËÈH™[[™]ÈÛ\ÜˆÛÛœÝ[ZÝ\™JÙ^\ÊNÂˆ™]\›ˆ
JOOžØÛÛœÝYŠX]›X^
Ù^\ÖÌVÌKX]›Z[ŠÙ^\ÖÚÙ^\Ë›[™ÝLWVÌKJJJKSX]›Z[ŠŽNNKX]˜XœÊ
KÝ–Ì×JNÜ™]\›ˆœÊÝ–ÍJ“X]œÝÊX]›X^
KSX]œÝÊ‹‹ËŽ
JK
JÙœ›Û
JK™ŽßNÂŸB‹ËÈH›ÛÝÝ[™[™È›]ˆH]ÈZYKŒHH^\ÈÙˆHYÈX›Ý™H]ÈHÚXÚ›ÛÝ
HÜ™X]ÙHY\È[Ø\™
K‚‹ËÈH›ÛÝ[œÈÈH˜[ÈHš]™HÙ\È\™HØ\™YÛ™HžHÛ™KÚÜ\ˆÝØ\™HÝ]ÚYK‚™[˜Ý[ÛˆZÛÛÜÜÝ\Ñ›ÛÝ
ËËŒKKÛÛÜ‹Ï^ßJ^ÂˆÛÛœÝ›ÝYÚJËœ›ÝYÚ
J‹ÂˆË›Ù
	Þ‰ËÖÞŒKÊKKMŠKKŒ
KŒŠWKÞŒ
ËŒJKKŒÊKŽMJKŒŠWKÞŒ
ËŽJKKÍ
K
KŒŠWKÞŒ
ÌKJKKŽÊK
KŒŠWKÞŒ
ÌKŽMJKKŽ
KŒŽ
KŒŠWWKÛÛÜ‹Ü›ÝÜÎŒMÚY\ÎŒN‹ÍK›ÝYÚØ\NY_JNÂˆÖË‹ŒŒ‹‹ŽMKŒWKËŒŒ‹ŒM‹‹Ž‹Œ—KËKŒKŒMK‹Ì‹ŒNKËKŒÎŒM‹MŒM—KËKŒL‹‹ŒÌ‹ŒMWK™›Ü‘XXÚ

Ý‹Ë\JOOžØÛÛœÝ^\ÊŠK˜O^Œ
ÌKJK[J\LKJJNÂˆË›Ù
	Þ‰ËÖÞ˜KKÊK
KŒŠWKÞ˜JÛ[Š‹‹KÊK
J‹ŽL‹ŒŠWKÞ˜JÛ[Š‹ŽKKÊJ‹ŽL‹
J‹Ì‹ŒŠWKÞ˜JÛ[‹KÊJ‹MK
J‹ŒËŒŠWWKÛÛÜ‹Ü›ÝÜÎ‹ÚY\ÎŒLN‹ŽK›ÝYÚØ\NY_JNßJNÂŸB‹ËÈHÝÙ\ˆYÈœ›ÛHH[šÛHÈHÜÙˆHÛ™YNˆHYÙHÙˆHÚ[‹HÛ™YXØ\HÝÙ[ÙˆHØ[‹‚‹ËÈÙ^\ÈX^H™HÚ]™[ˆ›ÜˆHÚÛHÝ[™[™ÈYË‚™[˜Ý[ÛˆZÛÛÜÜÝ\ÓYÊËŒKKÛÛÜ‹Ï^ßJ^ÂˆÛÛœÝÏ[Z™[ÜÏ[ZÝ\ÂˆÛÛœÝÙ^\Ï[ËšÙ^\ßÖÖJJKŒKŒJKJKŠKŠWKÖJKŒÊKŒKŒŠKJKŒŠKŒŠWKÖJ‹
KŒKŒ
KŒŠKÌŠKŽŠWKÖJËJKŒKŒÊKÍ
KÎ
KŽN
WKÖJŠKŒÌŠKŽ
KŽJWKˆÖJKŒÊKŒ
ËŒ
KÊKŽ
KŽ
WKÖJKŽ
KŒ
ËŒ
KŽ
KŽLÊKŽ
WKÖJ‹ŒN
KŒ
ËŒ
KŽ
KŽŠKŽ
WKÖJ‹ŠKŒKŒMJKŽ
KJKŽ
WWNÂˆÛÛœÝÝÝ][ZÝÝ]
Ù^\ËKŒMJKÞ[ZÝ\™JÝÝ]
NÂˆË›Ù
	ÞIËÝÝ]ÛÛÜ‹Ü›ÝÜÎ›Ëœ›ÝÜßŒ‹ÚY\ÎŒN‹ŽK›ÝYÚ›Ëœ›ÝYÚ™[YYŽŠK
OOžØÛÛœÝÏSX]˜ÛÜÊ
NÚYŠÏL
\™]\›ˆ[ØÛÛœÝJKXÞ

VÌWJKÊŽŠJKJVJ
JKÝNÂˆ™]\›ˆÙŽJŠŒÊ™Ê‹ŒJJœÜÊKŒKKŽŠJŠK\ÜÊ‹KŒ‹ŠJJËŒLŠ™Ê‹MJJ™Ê‹KŽ‹ŒÊKKŒ
™ÊX]˜XœÊŠKŒ‹ŒJJ™Ê‹KŒËŒŠJK‹ŒJJ™Ê‹ŽMKŒŠJœÜÊKŽKX]˜XœÊX]œÚ[Š
JJ_Nß_JNÂŸB‹ËÈH[™ZY›]ˆÜš\Ý]ŒHš[™Ù\œÈ›ÜØ\™ÈH]ÈZYKHHÚ]]Y\ÈÛ‹ÈHÚXÚ[™‚‹ËÈH˜XÚÈÙˆH[™[œÈÈHÛXÚÛ\ÎÈH›Ý\ˆš[™Ù\œÈYHÚYHžHÚYKH[Xˆ[Û™ÈH[œÚYK‚™[˜Ý[ÛˆZÛÛÜÜÝ\Ò[™
ËËŒKKÛÛÜ‹Ï^ßJ^ÂˆÛÛœÝ›ÝYÚJËœ›ÝYÚ
J‹ŒÎÂˆË›Ù
	Þ‰ËÖÞŒKŒJK
ÜÊ‹ŒŠKJËŒŠKJKŒÍ
KŒŒŠWKÞŒ
Ë
K
ÜÊ‹ŒM
KJËŒLŠKMŠKŒÌŠKŒJWKÞŒ
ËŽMJK
ÜÊ‹ŒÊKJËŒ
KŒÊKŒŠKŒÊWKÞŒ
ÌKŒMJKJËŒÊKŒŠKŒNJKŒŠWWKÛÛÜ‹Ü›ÝÜÎŒLÚY\ÎŒŒ‹N‹Ž›ÝYÚØ\NY_JNÂˆÖËKKŒMMKŽ—KËKŒMMKŒM‹ŽWKËŒMMKŒMMKŽKË‹ŒM—WK™›Ü‘XXÚ

Ý‹Ë[—JOOžØÛÛœÝž^
ÜÊŠK˜O^Œ
ÌKŒ
NÂˆË›Ù
	Þ‰ËÖÞ˜KžJËŒJKÊKŒLÊKŒJWKÞ˜JÛ[ŠJ‹MKžJËŒJKÊKŒLJKŒJWKÞ˜JÛ[ŠJ‹ŽKžJËŒÊKÊJ‹ŽKŒJKŒÊWKÞ˜JÛ[ŠKžJËŒJKÊJ‹KŒ
KŒ
WWKÛÛÜ‹Ü›ÝÜÎ‹ÚY\ÎŒLN‹ŽK›ÝYÚØ\NY_JNßJNÂˆÛÛœÝ^\Ê‹ÌŠNÂˆË›Ù
	Þ‰ËÖÞŒ
ËŒÊK
ÜÊ‹ŒLŠKJËŒLŠKŒMŠKŒMJKŒJWKÞŒ
ËŽJKJËŒ
KŒMJKŒLÊKŒ
WKÞŒ
ÌKŒÊKJËŒŠKŒLÊKŒJKŒŠWKÞŒ
ÌKJKJËŒJKŒÊKŒ
KŒ
WWKÛÛÜ‹Ü›ÝÜÎŽÚY\ÎŒLN‹ŽK›ÝYÚØ\NY_JNÂŸB‹ËÈH›ÙHÙˆHÙX]YÚ[™ÈÛˆHÜšYÙˆHØ[›ÛŽˆÛÛ\ÈÙX]KŒËÛ™Y\È‹™[ËŒË[›ÝÜÈŒËÚÝ[\œÈL‹‹ËÈÚ[ˆL‹Z\›[™HLËŽNÈÚ^Ü]X\™\ÈXÜ›ÜÜÈHÚÝ[\œÈÚ]H\›\ËˆHÝÙ\ˆYÜÈÝ[™\šYÚ™Y›Ü™HB‹ËÈ›Û™KH›Ü™X\›\ÈYH[Û™ÈHYÚËH[™È™\Ý›]™X\ˆHÛ™Y\ËˆÝÈØ\™\ÈÚ]\È™[ÝÈHØZ\Ý‹ËÈÜÚ]\ÈX›Ý™H
H›Ü\›ˆÛÛÜÜÝ\ÈÙˆY[[›Ûˆ\È™XZ[œ›ÛHHØZ\Ý\
KˆHØ›ÙKYÚ\šßK‹ËÈË\\ˆHÛÛÝ\œÈÙˆHÜËÙX\ˆHÙX]\š[™È‹ŒKË™˜XÙH˜[ÙHHHXYÚ]Ý]™X]\™\Ëˆ™]\›œÈHÜ‚™[˜Ý[ÛˆZÙX]YÚ[™ÊÝËÜKKÏ^ßJ^ÂˆÛÛœÝZ^JK‹
OO˜K›X\

‹JOOŠÊ–ÚWK]ŠJ
K[Ë\\ŸœÏKLKŒŠK›LKŽLŠKÙX\[ËÙX\Ÿ›ÝYÚ[Ëœ›ÝYÚ^Ü›ÝYÚÙX\ŸNÂˆ›ÜŠÛÛœÝÈÙˆËLKWJ^ÂˆÛÛœÝ\ÊJŒKŒÌŽÂˆZÛÛÜÜÝ\Ñ›ÛÝ
ÝËË›JŒŠKK˜›ÙKŠNÂˆZÛÛÜÜÝ\ÓYÊÝË›KK˜›ÙKŠNÂˆËÈ\\ˆ\›NˆH›Ý[™ÙˆHÚÝ[\ˆX›Ý™KH[›ÝÈ™[ÝÂˆÜ›Ù
	ÞIËZÝÝ]
ÖÖJËŽN
KÊŒ‹JKœÊËŒŠKŒŠKŒ
KŒ
WKÖJŒŠKÊŒ‹JKœÊËŒŠK
KÊKJWKÖJŽ
KÊŒ‹JKœÊËŒJK
KM
KMŠWKÖJLŒŠKÊŒ‹LŠKœËJK
KŒŠWKÖJLKŒJKÊŒ‹JKœËMJKÌŠKŽ
WKˆÖJLKŠKÊŒ‹
KœËMŠKÊKŽ
WKÖJLKŽJKÊŒ‹ŒÊKœËJKŒŠKŒŠWKÖJL‹Œ
KÊŒ‹Œ
KœËŒÍŠKŠKŠWKÖJL‹ŒN
KÊŒKŽJKœËŒŠKŒÊKŒÊWWKKŒLŠK˜›ÙKÜ›ÝÜÎŒŒÚY\ÎŒNN‹ŽMK›ÝYÚJNÂˆËÈ›Ü™X\›H[Û™ÈHYÚH[™›]™Y›Ü™H]ˆÝË›Ù
	Þ‰ËZÝÝ]
ÖÞœËKJKÊŒ‹JKJJKŒŠKŒŽ
KŒŽ
WKÞœËKŒ
KÊŒ‹JKJJK
KŠK
WKÞœÊËJKÊŒ‹ŠKJŒLŠKŠKŠK
WKÞœÊÌKŒÊKÊŒ‹ŒMŠKJËJKŠKŒÎ
KŒÎ
WKÞœÊÌKŽN
KÊŒKŽLŠKJ‹Ž
K
KŒŽ
KŒŠWWKKŒLŠK˜›ÙKÜ›ÝÜÎŒM‹ÚY\ÎŒŒN‹ŽMK›ÝYÚJNÂˆZÛÛÜÜÝ\Ò[™
ÝËÊŒKŠKËœÊÌKŽJKJ‹LŠKK˜›ÙKŠNÂˆÜ›Ù
	ÞIËÖÖJŒ
KÊŒKŽMJKœËKŒŠKJKŒÍŠWKÖJLKŒŠKÊŒ‹Œ
KœËKŒŠKŠKŒÍŠWWK™\šËÜ›ÝÜÎŒKÚY\ÎŽN‹ŒÍ_JNÈËÈHÝÛ™HY™]ÙY[ˆH\›H[™H›ÙBˆBˆYŠËœÚ\JHËœÚ\K˜œšXÚÊJ
K›KŒJKKŒŠKJKŽJKVJ
KŽJK™\šÊNÈËÈHÝÛ™HY™]ÙY[ˆHYÜÂˆËÈH\ˆHÚ[˜]ÛˆÝ™\ˆHYÚËHÛÝÈ™]ÙY[ˆ[BˆÝË›Ù
	Þ‰ËÖÞœËKŽMJKJKŽMJKKÊKÊKŠWKÞœËJKŽLŠK‹ŒJKŒŠKMÊWKÞœÊÌKŒJKJKŽJK‹ŒÍ
KMŠKMJWKÞ›KŽJKJKŽJK‹ŒÌŠKMJKMJWKÞ›
ËŒJKJKŽ
K‹ŒŠKLŠKLÊWWKZ^
˜›ÙK™\šËŒJKˆÜ›ÝÜÎŒLÚY\ÎŒÌ‹N‹K›ÝYÚØ\NYK™[YYŽŠK
OO“X]˜ÛÜÊ
O‹ŒÞÙŽJŠŒLJ›Z™[
X]˜XœÊJKÝKKŒÌ‹ÊKKŒŠ›Z™[
KÝK
JŠK[ZÝ\
›LKŒŠK›
ËŒJK
JJ_N›[JNÂˆËÈHX]YXˆÙˆH›ÞX[Ú[[™Ú[™È™]ÙY[ˆHÛ™Y\ÂˆÝË›Ù
	ÞIËÖÖJŒÊK›
ËŠKŒÍŠKŒJKŒJWKÖJK
K›
Ë
K
KŒLJKŒLJWKÖJ‹ŠK›
ËŒŒŠKLŠKŒLŠK
WWK™\šËÜ›ÝÜÎŒL‹ÚY\ÎŒL‹N‹›ÝYÚØ\NYKÙ[šOš‰LÛZ^
˜›ÙK™\šËŒMJË
ŠK]ÙX\ŠJN›Z^
˜›ÙK™\šËŒMJKØ\Y_JNÂˆÛÛœÝÚ\Ý[ZÛÛÜÜÝ\Õ[šÊÜJËŒÊKœËKŠNÂˆ™]\›ˆZÛÛÜÜÝ\ÒXY
ÜJL‹JKœËKË‹‹›Ë›ÝYÚKÚ\Ý
NÂŸB‹ËÈHÚ[™ÈÝšY[™ËHYYÈ›ÜØ\™H\›\È]HÚY\È[™Hš\ÝÈÛÜÙYÛˆH›ÛˆÛÛ\ÈÛ™Y\È‹‹ËÈ™[LKŒËÚÝ[\œÈM‹Ú[ˆM‹Z\›[™HMËŽK‚™[˜Ý[ÛˆZÝ[™[™ÒÚ[™ÊËKKÏ^ßJ^ÂˆÛÛœÝœÏKKŒÊK›ÝYÚ[Ëœ›ÝYÚ^Ü›ÝYÚNÂˆ›ÜŠÛÛœÝÈÙˆËLKWJ^ÂˆÛÛœÝ\ÊŒKŒJKŒ\ÏOOLOÌKJN‹KŠNÈËÈHYYÈY˜[˜ÙYˆZÛÛÜÜÝ\Ñ›ÛÝ
ËËŒJŒŠKK˜›ÙKŠNÂˆZÛÛÜÜÝ\ÓYÊËŒKK˜›ÙKÜ›ÝYÚ›ÝÜÎŒŽÙ^\Î–ÖÖJJKŒKŒJKJKŠKŠWKÖJKŒÊKŒKŒŠKJKŒŠKŒŠWKÖJ‹
KŒKŒ
KŒŠKÌŠKŽŠWKÖJËJKŒKŒÊKÍ
KÎ
KŽN
WKÖJŠKŒÌŠKŽ
KŽJWKˆÖJKŒÊKŒ
ËŒ
KÊKŽ
KŽ
WKÖJKŽ
KŒ
ËŒ
KŽ
KŽMJKŽ
WKÖJ‹
KŒ
ËŒ
KŽ
KŽLŠKŽ
WKÖJËŽ
KŒ
‹ÊËŒŠKŽMJKKŒŠKKŒJWKÖJKŒÊK
‹ŽM‹Œ
‹ŒÍKKŒŠKKŒJKKŒLŠWW_JNÂˆËÈ\›NˆÚÝ[\‹[›ÝËÜš\Ý[™Hš\ÝÛÜÙYÛˆH›ÛˆË›Ù
	ÞIËZÝÝ]
ÖÖJKŒJKÊŒ‹MŠKœÊËJKŒÍŠKŠKŠWKÖJLŒŠKÊŒ‹N
KœÊËŠKŠKMŠKLŠWKÖJLKŠKÊŒ‹MŠKœÊËŒŠKJKŠKN
WKÖJL‹ŒÊKÊŒ‹M
KœÊËŒJKÊKN
KN
WKÖJMŒŠKÊŒ‹JKœËJK
KŒŠWKˆÖJMKŒJKÊŒ‹ŠKœËMJKÌŠKŽ
WKÖJMKŠKÊŒ‹
KœËMŠKÊKŽ
WKÖJMKŽJKÊŒ‹ŒŠKœËJKŒŠKŒŠWKÖJM‹Œ
KÊŒ‹ŒJKœËŒÍŠKŠKŠWKÖJM‹ŒN
KÊŒKŽJKœËŒŠKŒÊKŒÊWWKKŒLŠK˜›ÙKÜ›ÝÜÎŒ‹ÚY\ÎŒNN‹ŽMK›ÝYÚJNÂˆË›Ù
	ÞIËZÝÝ]
ÖÖJËŽJKÊŒ‹MŠKœÊËMJKŒŠKŒÍ
KŒÍ
WKÖJŒLŠKÊŒ‹MŠKœÊËMJKŠKŠKMŠWKÖJÊKÊŒ‹MŠKœÊËMJKJK
KŠWKÖJKŒJKÊŒ‹MŠKœÊËJKŒÎ
KŠKŠWWKKŒJK˜›ÙKˆÜ›ÝÜÎŒLÚY\ÎŒŒN‹ŽK›ÝYÚ™[YYŽŠK
OO“X]˜ÛÜÊ
OŒÞÙŽ‹KŒJJŠZ™[

VJËŽJJKÝKKŒJJÛZ™[

VJËŽJJKÝKÌ‹ŒJJÛZ™[

VJËŽJJKÝKKŒŒJJJ›ZÝ\
KX]˜ÛÜÊ
J_N›[JNÂˆË›Ù
	ÞIËÖÖJŠKÊŒKŽMJKœËKŒMJKMJKŒÊWKÖJMKŒŠKÊŒ‹Œ
KœËKŒŠKJKŒÍ
WWK™\šËÜ›ÝÜÎŒKÚY\ÎŽN‹ŒÍ_JNÈËÈHÝÛ™HY™]ÙY[ˆH\›H[™H›ÙBˆË›Ù
	Þ‰ËÖÞœËKŒJKÊŒ‹MŠKJJKŒŠKŒŠKŒŠWKÞœÊÌKJKÊŒ‹MŠKJJKŒŠKŒŠKŒŠWWK˜›ÙKÜ›ÝÜÎŒKÚY\ÎŒL‹NŒKØ\YKØ\NY_JNÂˆBˆËÈHÚ[Ú]]ÈÝY™ˆœ›Û[™[ˆË›Ù
	ÞIËÖÖJ‹ŽJKJK‹
KKŽJKKŠWKÖJK
KŒŠK‹ŒJKKJKKJWKÖJLŽJKœÊËŒJKKŽJKKŒÌŠKKŒŠWKÖJLKŒÍJKœËKŠKKŒM
KKŒ
WWK˜›ÙK›X\

‹JOOŠÊ™\šÖÚWK]ŠJ‹ŒJKÜ›ÝÜÎŒMÚY\ÎŒÍ‹N‹Ž›ÝYÚØ\Y_JNÂˆË›Ù
	ÞIËÖÖJ‹Ž
K‹ŠKÍ
KŒLŠKŒÊWKÖJKŒ
KKŽM
KMŠKŒLŠKŒÊWKÖJLKŒJKœÊÌKŒŒŠKŒÊKŒJKŒÊWWK™\šËÜ›ÝÜÎŒMÚY\ÎŒL‹N‹›ÝYÚÙ[šOš‰LÔ˜›ÙK›X\

‹JOOŠÊ™\šÖÚWK]ŠJ‹MJN”˜›ÙK›X\

‹JOOŠÊ™\šÖÚWK]ŠJ‹ŒMJKØ\Y_JNÂˆÛÛœÝÚ\Ý[ZÛÛÜÜÝ\Õ[šÊËJLKŒÊKœËKŠNÂˆ™]\›ˆZÛÛÜÜÝ\ÒXY
ËJM‹JKœËKË‹‹›Ë›ÝYÚKÚ\Ý
NÂŸB‹ËÈH]YY[ˆ]HÚ[™ÉÜÈYÎˆÚX]™\ÜËHX]žHÚYËH[[Y\ÎÈÛ™YKZYÚÈHÚ[™Ë‚™[˜Ý[ÛˆZÛX[]YY[ŠË^^‹KKÏ^ßJ^ÂˆÛÛœÝOT˜›ÙK›ÝYÚ[Ëœ›ÝYÚÂˆË›Ù
	ÞIËÖÖJJK^^‹J‹‹J‹ŒÍ—KÖJKŠK^^‹J‹ŒÍ‹J‹ŒÌ—KÖJ‹ŽJK^^‹J‹‹J‹ŒÎKÖJËJK^^‹J‹J‹ŒÍKÖJŒJK^^‹J‹KJ‹ŒÍ—KÖJJK^^‹J‹ŒËJ‹ŒŽWKKÜ›ÝÜÎŒM‹ÚY\ÎŒM‹N‹ŽK›ÝYÚJNÂˆË›Ù
	ÞIËÖÖJ
K^^‹J‹ŒJ‹ŒKÖJÍJK^^ŠÝJ‹ŒËJ‹ŒËJ‹ŒÌ—KÖJKŒŠK^^ŠÝJ‹Œ‹J‹ŒŽJ‹Œ×KÖJKŒÌŠK^^‹J‹ŒL‹J‹ŒL—WKKÜ›ÝÜÎŽÚY\ÎŒMN‹ŽMK›ÝYÚJNÂˆË›Ù
	ÞIËÖÖJËŽJK^^‹]J‹ŒJ‹KJ‹Œ×KÖJŽ
K^^‹]J‹Œ‹J‹‹J‹ŒÍ—KÖJKŒÊK^^‹J‹ŒÍ‹J‹ŒÍ—KÖJKŠK^^‹J‹Œ‹J‹Œ—WK˜›ÙK›X\

‹JOOŠÊ™\šÖÚWK]ŠJ‹
KÜ›ÝÜÎŽÚY\ÎŒMN‹Ž›ÝYÚJNÂˆYŠËœ[Y\ÈOOY˜[ÙJHË›Ù
	ÞIËÖÖJKŒÊK^^‹J‹ŒËJ‹ŒMKÖJ‹Œ
K^^‹J‹ŒÍJ‹ŒL—KÖJ‹JK^^‹J‹Œ‹J‹ŒWWKKÜ›ÝÜÎ‹ÚY\ÎŒL‹N‹Ž›ÝYÚØ\NY_JNÂŸB‚™[˜Ý[Ûˆ[›™\‘›Ü˜[Ø\][
Y\Ú˜\ÙK‹ZYÚ^ÜŠ^ÂˆÛÛœÝØ\›OTÝ
	ÈÙNLIÊKÚYOTÝ
	ÈØXÎMŽIÊK\TÝ
	ÈÙ˜ÎXL‰ÊNÂˆÛÛœÝš[™ÜÏ[^ÜÖÖÌŒŽWKËŒMŒÌKËËŒÎKËÍLWKËŽLËNKÌKM×WN–ÖÌŒŽKËŒNŒÌWKËLK×KËŽLKÌKLWWNÂˆY\Úœš\ÛJJ‹MŠK˜\ÙK˜\ÙJËŒMØ\›KÙK˜\Ú\ŠNÂˆY\Úœš\ÛJJ‹ŒÌMŠK˜\ÙJËŒM˜\ÙJÚZYÚKÍKØ\›KÙK˜\Ú\ŠNÂˆÛÛœÝÜš[™ÏX˜\ÙJÚZYÚKÍNÂˆÛÛœÝJKŠOO–Þ
ÓX]˜ÛÜÊJJœ‹Üš[™ÊÚ
‹ŒËŠÓX]œÚ[ŠJJœ—NÂˆ›ÜŠ]LNÚš[™ÜË›[™ÝÚŠÊÊY›ÜŠ]ÏLÚÏŒÚÊÊÊ^ÂˆÛÛœÝOZÊ“X]”KÌLJÊÌJJ“X]”KÌLÚ—O\š[™ÜÖÚ‹LWKÚ‹Œ—O\š[™ÜÖÚ—NÂˆY\Úœ]XY

KŠK
‹ŠK
‹‹ŒŠK
K‹ŒŠKOO\š[™ÜË›[™ÝLOÛ\Ø\›KÙK˜\Ú\‹ÞÜš[™ÊËŒ‹—JNÂˆBˆ›ÜŠ]ÏLÚÏ
^ÜÌLŽŽJNÚÊÊÊ^ÂˆÛÛœÝOZÊŒŠ“X]”KÊ^ÜÌLŽŽJK[™ÛO[^ÜËŒN‹ŒMMNÂˆÛÛœÝÚ[ÏVÜ
KŒ‹ŒŽMJK
KX[™ÛKL‹^ÜËMŽ‹JK
KŽLË^ÜËNŽ‹LMÊK
JØ[™ÛKL‹^ÜËMŽ‹JWNÂˆY\Úœ]XY
‹‹œÚ[Ë^ÜÝØ\›NŠÉLÛ\œÚYJKÙK˜\Ú\‹ÞÜš[™ÊËŒÌ—JNÂˆBˆY\Ú˜›Þ
˜\ÙJÚZYÚKŒL‹‹ŒËŒL‹ŒË\ÙK˜\Ú\ŠNÂŸB‚™[˜Ý[ÛˆYPÛÝ\
Y\Ú›Û™KÛÛ[[’ZYÚ
HÂˆÛÛœÝÝÛ™OTÝ
	ÈÙØ˜ŽM	ÊK\šÏTÝ
	ÈØXNŽIÊKÜTÝ
	ÈÙLXÎXL‰ÊNÂˆ›ÜŠ]LÞ›Û™K™ÜšY›[™ÝÞŠÊÊH›ÜŠ]LÞ›Û™K™ÜšYÞ—K›[™ÝÞ
ÊÊ^ÂˆYŠ›Û™K™ÜšYÞ—VÞHOOIÓÉÊXÛÛ[YNÂˆ›ÜŠ]XYLÛXYLÛXYŠÊÊ^ÂˆÛÛœÝO[XYŠ“X]”KÍK[J‰MOOLËŒLŒ
NÂˆÛÛœÝÚ[J˜Y]\ËK[JOO–Þ
ÓX]˜ÛÜÊJÙ[JJœ˜Y]\ËÛÛ[[’ZYÚ
ÙKŠÓX]œÚ[ŠJÙ[JJœ˜Y]\×NÂˆÛÛœÝ›ÝÛO\Ú[
ŒÌÍËKË
KXZÏ\Ú[
MKKŒNK[
NÂˆÛÛœÝY\Ú[
LKKŒNJKšYÚ\Ú[
LKŒNJKšYÙO\Ú[
ML‹KŒÍK
NÂˆY\Úœ]XY
›ÝÛKYXZËšYÙKÝÛ™KÙK˜\Ú\‹ÞÛÛ[[’ZYÚKË—JNÂˆY\Úœ]XY
›ÝÛKšYÙKXZËšYÚÜÙK˜\Ú\‹ÞÛÛ[[’ZYÚKË—JNÂˆBˆBˆ›ÜŠÛÛœÝÙˆÌ‹L×J^ÂˆY\Ú˜›Þ
ÛÛ[[’ZYÚKŒŒ‹Ì‹Œ\šËÙK˜\Ú\‹ÝÛ™JNÂˆY\Ú˜›Þ
ÛÛ[[’ZYÚ
ËŒKŒŒ‹ŽËŒLKÝÛ™KÙK˜\Ú\‹Ü
NÂˆY\Ú˜›Þ
ÏÌKŒÍÎŒLËŒËÛÛ[[’ZYÚ
ËŒÍKKŒŒ‹KŽMKŒMÝÛ™KÙK˜\Ú\‹Ü
NÂˆBˆ›ÜŠÛÛœÝÙˆÍŒLKŒJ^ÂˆY\Ú˜›Þ
ÛÛ[[’ZYÚKËŒŒ‹Ë\šËÙK˜\Ú\‹ÝÛ™JNÂˆY\Ú˜›Þ
ÛÛ[[’ZYÚ
ËŒŒ‹KÎKŒL‹Í‹ÝÛ™KÙK˜\Ú\‹Ü
NÂˆBˆ›ÜŠÛÛœÝØK—HÙˆÖÌ‹KÍ—KÎKLWKÌLKL×WJ^ÂˆÛÛœÝJJØŠKÌŽÂˆY\Ú˜›Þ
ŒKMË‹XKKŒŒKŒÌŒŽÝÛ™KÙK˜\Ú\‹Ü
NÂˆY\Ú˜›Þ
KŒÌKMË‹XKKŒL‹ŒL‹ŒÍK\šËÙK˜\Ú\‹Ü
NÂˆBŸB‚™[˜Ý[Ûˆ›Ý]Sš[T™X\ŠY\ÚÝ\‹[™ÛJ^ÂˆÛÛœÝÛÏSX]˜ÛÜÊ[™ÛJKÚOSX]œÚ[Š[™ÛJNÂˆ›ÜŠ]O\Ý\ÚOY\Úœ›[™ÝÚJÏLÊ^ÂˆÛÛœÝ[Y\ÚœÚWK^[Y\ÚœÚJÌ—K^‹ž[Y\Ú›–ÚWKž[Y\Ú›–ÚJÌ—NÂˆY\ÚœÚWO^
ØÛÊ™\ÚJ™ŽÛY\ÚœÚJÌ—O^ŠÜÚJ™
ØÛÊ™ŽÂˆY\Ú›–ÚWOXÛÊ›ž\ÚJ›žŽÛY\Ú›–ÚJÌ—O\ÚJ›ž
ØÛÊ›žŽÂˆBŸB™[˜Ý[Ûˆ˜]]™Q\Û˜PÛÛ[[ŠY\Ú[Û[Y[K‹‹ÝÛ™K˜\šX[
^ÂˆÛÛœÝÚYZ
‹ÌÜ^JÜÚYÂˆYŠ[[Û[Y[
^ÂˆËÈÙY\HÝÙÜ˜\YÚYšX[™Û\È[ˆH[™ÛÜˆ\˜Ú]XÝ\™H˜]ÚÂˆËÈHÛÛÝ\™YØ\][X›Ý™H[H\ÈÚ\™YÚ]HÛÙØ\™HY\Ú‚ˆY\Úœš\ÛJJ‹ŠŒKŒËMŠKKJËŒNÝÛ™KÙK˜\Ú\ŠNÂˆY\Úœš\ÛJJ‹‹MŠKJËŒNÜÝÛ™KÙK˜\Ú\ŠNÂˆ™]\›ŽÂˆBˆY\Ú˜Þ[[™\ŠK‹ŠŒKŒM‹ŠŒKŒŒË
‹ŒKM‹ÝÛ™KK˜\Ú\ŠNÂˆY\Ú˜Þ[[™\ŠJÚ
‹ŒK‹ŠŒKŒËŠ‹ŽKÚYZ
‹ŒKŒÝÛ™KK˜\Ú\ŠNÂˆÛÛœÝ[Z]JK‹ËÛÛÜŠOO›Y\Úœ]XY
K‹ËYJÛÛÜŠKÞÜ
Ú
‹ŒL‹—KK˜\Ú\ŠNÂˆ\Û˜Q›Ü˜[Ø\][
[Z]Ü‹Š‹ŽNK
‹ŒË˜\šX[
NÂˆY\Ú˜›Þ
JÚ
‹ŽMË‹ŠŒ‹ŠŒ‹
‹ŒËÝÛ™KK˜\Ú\ŠNÂŸB‚‹Ê›Z\[YK][\J‹Â‹ËÈKKKH[YNˆ]H
Ù[™\˜]YžHÛÛËÜ[YKÙÙ[—Ü[YKœNÈÈ›ÝY]žH[™
HKKKB˜ÛÛœÝRÔSQHHÈœ[ÛŒHŽžÈ’ŽŒM‹ŽMK’ÈŽŒKŒL‹˜˜]\ˆŽŒKK™\ŽŽŒ‹Ù\ÝŽžÈ˜›ÝÛHŽ–ËLNKLKŽL×KÜŽ–ËLMËŽ‹LËŒKœ]HŽˆœ]Ù\Ý‹˜ÛÜ›šXÙHŽˆœ]Ù\ÝÛÜˆŸK™X\ÝŽžÈ˜›ÝÛHŽ–ÌKŽNKŽNKÜŽ–ÌËŒÌ‹NŒ×Kœ]HŽˆœYX\Ý‹œ]VLŽŒKŽË˜ÛÜ›šXÙHŽˆœYX\ÝÛÜˆŸK™Ø]HŽžÈÈŽ‹Œ‹šŽŽŒÌK˜ÚŽŒKŒ‹˜ÙˆŽŒÌË™œ›ÛŽŒŒË˜˜XÚÈŽŒŒË™ÛÜˆŽ–ËLKŒŽKKŒÌK‹ÎW_KœÚYQÛÜˆŽžÈ˜›ÙHŽ–ËLLKÌ‹MËŽWKšŽKK˜ÚŽŒKŒÍË˜ÛÜˆŽ–ËLL‹Œ‹MËŒÍ—K˜ÙˆŽŒK™œ›ÛŽŒŒMK™ÛÜˆŽ–ËLLÎNKŒMË__K›X[[Z\ÚHŽžÈšŽËŒK˜ÛÛŽKM‹Ø[ÈŽ–ÖÖËLLËŒ‹LLËŽM—KËLLËŒLËLMŽMWKËLLŒMKLMKŒ×KËLLŒLMŒ×WKÖËLL‹ŒËLMKŒWKËLLËŒMKLNKŽNKËLL‹ŒM‹LŒŒKËLLKLMKŒLWWKÖËLL‹‹LŒŒ×KËLLËŒÌËL‹WKËLL‹ŒÍL‹—KËLLK‹LŒŒMWKÖËLLKŽKLMË—KËLL‹ŒM‹LŒŒKËLLK‹LŒŒMKËLLKLMËWWKÖËLL‹ŽL‹MWKËLLËŒÍ‹LÌKL—KËLL‹ŒÍ‹LÌKŒ×KËLLKŽL‹WWKÖËLLŽNLLË×KËLLKŒLMŒM×KËLLMLMŒŒ—KËLLKLLËÌ—WKÖËLLKLMËWKËLLKKLNKËLLLKLNÍWKËLLKLMËÍWWKÖËLLKŽMËLŒËŒL—KËLL‹ŒÍL‹—KËLLKŽL‹WKËLLKLŒËŒM×WKÖËLL‹Ž‹LÌKM×KËLL‹ŽLKLÌ‹Œ×KËLLK‹LÌ‹ŒŒ×KËLLKŒÍËLÌKÌ×WKÖËLLKLŒËŒM×KËLLKNLŒM×KËLLNKLŒ×KËLLLŒËŒŽWKÖËLL‹Œ‹LÌŒ×KËLL‹ŒÍ‹LÌKŒ×KËMËŒÎKLÌ‹ŒMWKËMËŒŽLÌKŒMWWKÖËNŽNKLLËŽKËNKŒMKLMKŒÍ×KËM‹‹LMKŒ×KËM‹LKLMŒMWKÖËNŽLKLMËŽLWKËNKŒ‹LNŽWKËMËŒËLNKŒLWKËM‹ŽL‹LNŒL—WKÖËNKKLŒËŒÎKËNKMLŒËŽKËMËŒKLŒMKËMËŒLŒËWKÖËNKŒLŒËŽL×KËNKŒKL×KËMËŒKLŒ×KËMËŒKLŒMWKÖËMË‹LMKL×KËMËŽL‹LNŒWKËM‹ŽL‹LNŒL—KËM‹‹LMKŒ×WKÖËNŒ‹LNKŒWKËNŒLNKLWKËMËŒLNKŒWKËMËŒËLNKŒLWWKÖËMËNLNKM—KËMËŽLŒ‹ŒKËMËŒÍLŒ‹ŒWKËMËŒLNKŒWWKÖËMËŽMLŒËŒKËNŒLŒËMKËMËŒLŒËKËM‹ŽMKLŒËŒMWKÖËNŒKLL×KËNŒ‹LKL×KËMËŒŒKLKŒ×KËMËŒKLŒ×WKÖËMËŒLËLŒŒLWKËMËŒÍLŒ‹ŒWKËM‹ŽLŒ‹ŒMWKËM‹LŒŒM—WKÖËMËÌKLKNKËNŒËLŽKŒ—KËMËŒLŽKŒM—KËM‹ÌKLKŽWKÖËNŒŒËLÌMWKËNŒŽLÌKŒWKËMËŒŽLÌKŒMWKËMËŒŒËLÌWWKÖËMËŽLÌŒWKËMËÌËLÌ—KËMËŒŒËLÌWKËMËŒNLÌŒM—WKÖËLMKŒNKŒL×KËLMKKLLKŒL—KËLLËŽM‹LLKŒŽKËLLËÍKNKŒŽWWKÖËLMŽMKLLKŒNKËLMKŒÍËLMKŒMWKËLMŒÎLMKŒ—KËLLËŽM‹LLKŒŽWKÖËLLËÍKNKŒŽWKËLLËŽKLLŒŽWKËLLËŒÍ‹LLŒÍKËLLËŒKNKŒÍWKÖËLMŒŒ‹LLËÍ×KËLMŒÎLMKŒ—KËLLËŽLMKŒÌWKËLLËÌ‹LLËŽ—WKÖËMKŽKNKŒL×KËMKÎKLLŒL—KËMŒËLLŒŽKËMŒ‹NKŒŽWWKÖËMKŒËLLŒNKËMK‹LLË—KËMËLLËÍ—KËMŒËLLŒŽWKÖËMKÌKLMŒMWKËMKŽ‹LMKŒMWKËMŒÌËLMKŒÌWKËMŒŒ‹LMŒÌWWKÖËMKŒM‹LLËÌWKËMKŒŒ‹LMŒŒWKËMŒŒ‹LMŒÌWKËMŒMËLLËŽWWKÖËMKŒÌ‹LMKŒ—KËMKŒÍËLMK×KËMŒÎLMKŽKËMŒÌËLMKŒÌWWKÖËMŒÍKLLÎKËMËLLËÍ—KËMŒMËLLËŽWKËLËŽ‹LLŽ×WWK˜ÛÛ[[œÈŽ–ÖËLMKŒLÌËŽKÍWKËLMKŒKLÌKŒKŒMWKËLMKŒLŽÌ‹KŒL×KËLMŽML‹ŒÎKŒL×KËLMŽKLŒKŒMWKËLMŽLŒKÌËKŒKËLMŽLNKËKŒL×KËLL‹ŒŒKLÌËŽ‹KŒL×KËLMÍLMËŒL‹KŒLWKËLLŒLÌËŽKKŒL×KËMËŽKLÌËŽL‹KŒL×KËLLKŒÌKLL‹ŒKKŒKËLLKŒÌKNKŽËKŒL×KËMKKLÍŒËKŽLWKËMËŽLL‹ŒNKKŒKËMËŽNKŽMKKŒMWKËLËÍ‹LMËŽKKŒWKËLËŽNKLŒŒL‹KŒWKËMŒLŒ‹MKŒWKËMKLŽKKŒWKËMÍLËŒKKŒWKËMŽNLŽKNKKŒWKËMKŒŒËLÌKŽLKKŒWWKœ›ÛÙˆŽ–ÖËLMŒMËNKŒ—KËLM‹ŽLÍŒKËMŽNLÍKŒÌ—KËL‹ŒÍKLLŒ—WKØ[Ž‹NNNNNNNNNNNNM_K™Ø[\žHŽžÈšŽË‹˜ÛÛŽKŒ‹Ø[ÈŽ–ÖÖÌNÍËLÌKŒ×KÌNKŒÌ‹LÍÍ—KÌŒŽLÍL—KÌŒŒ‹LÌKŒ—WKÖÌNKŒËLŽKÍKÌNKŒËLÌKŒŒ—KÌŒÍKLÌŽNWKÌŒLKLŽKWWKÖÌNŒËLŒKÍ—KÌNŒÍKLŒ‹ŒWKÌNKŽËLŒ‹Œ—KÌNKÍKLŒKL—WKÖÌNLKLŒËŒKÌNŽ‹LKŒŒ—KÌŒŽLŽWKÌŒLŒ‹ŽL×WKÖÌNKŒ‹L‹×KÌNKLËLŽK—KÌŒKKLŽKŒÍWKÌŒKŒËL‹ŒÎWKÖÌMËÍKLMKŒ—KÌMËŽËLMKÍ—KÌNŽKLMK—KÌNÌËLMKŒWWKÖÌNŒ‹LMËŒKÌNŒMLMËÌ×KÌŒËLM‹ÎWKÌŒËŽNKLM‹Œ×WKÖÌNŒËLNÌ—KÌNŒKLŒŽWKÌNK‹LŒMKÌNKŒŽLNM—WKÖÌNŽLŒ‹ŒNKÌNKŒLŒËŒM—KÌNKŽNKLŒËŒWKÌNKŽËLŒ‹Œ—WKÖÌŒŒ‹LÌKŒ—KÌŒÌËLÍŒ×KÌŒKŒŒ‹LÌËŽMWKÌŒÍKLÌŽNWWKÖÌMËŒKLLKŒŒ×KÌNŒLMŒ—KÌNKŒËLMŒKÌN‹LLKŒWKÖÌNŒÌ‹LMKŽKÌNMKLMËŒM—KÌNKMLMËŒKÌNKŒÌKLMKL—WKÖÌMËŽËNK×KÌNŒLKLLKŒMWKÌN‹LLKŒKÌNŒÍËNKNWWKÖÌNKŒLËLMËM×KÌNKŒŒKLNŒ×KÌŒMLMËŒŽKÌŒËLM‹ÎWWKÖÌNKL‹LŒŒKÌNK‹LŒMKÌŒLNKŽ×KÌŒËŽM‹LNKŒÍWKÖÌNLLŒWKÌNÍ‹LL‹Œ—KÌNKŒKLLKŽNWKÌNŽMLLŒWWKÖÌNŽL‹LLËŒWKÌNKŒËLMŒKÌNKMËLLËŽM—KÌNKKLL‹ŽM×WKÖÌNK‹LM‹LWKÌNKMLMËŒKÌŒËŽNKLM‹Œ×KÌŒËŽLKLMKŽWKÖÌŒLŒ‹ŽL×KÌŒLŒËŽL—KÌKŒLŒËŒŒWKÌŽLËLŒ‹ŒŒ—WKÖÌŒKŒNKLËŒÍ×KÌŒKKLŽKŒÍWKÌŒËLŽKŒ×KÌŒËŒM‹LËŒ—WKÖÌNKŒ‹LLWKÌNKŒMËLLKWKÌŒKŒMKLLKŒNKÌŒŽNKLLŒNWWKÖÌNKKLLË×KÌNKLMWKÌŒËNKLLËŽ×KÌŒËLL‹ŽWKÖÌŒNLŒŒÎKÌŒ‹LŒŽ×KÌŒL‹LŒŒÌ×KÌŒLNKŽ×WKÖÌŒ‹ŒL‹LŒËŽKÌŒ‹Œ‹LŒM×KÌÌNKLŒ‹ŽKÌÌL‹LŒ‹ŒÍWWKÖÌŒËŒLËMWKÌŒËLŽKŒ×KÌÌŽLËŽ—KÌÌKL‹ŒÎWKÖÌŒ‹ŒMËLMË—KÌŒ‹LNKM×KÌ‹LNKŒ—KÌŒMLMËŒŽWKÖÌŒ‹LŒM—KÌŒ‹ŽMKLŒ‹MKÌËLŒ‹Œ×KÌŒL‹LŒŒÌ×WKÖÌŒKKLLŒLWKÌŒKŽM‹LLËŒ×KÌŒ‹KLLËŒKÌŒKŽNLLŒ×WKÖÌŒ‹ŒLKLMŒ—KÌŒ‹ËLM‹ŒKÌŒËŽLKLMKŽKÌŒËNKLLËŽ×WKÖÌŒ‹ŒŒ‹LLKLWKÌŒ‹KLLËŒKÌŒËŽLËLL‹Í—KÌŒËËLLKŒŽWKÖÌŒ‹ËNKŽM—KÌŒ‹MKLLWKÌŒËMLLŒŽWKÌŒË‹NKŽWKÖÌŒ‹ŽKNŽWKÌŒ‹ŽMËNKŽKÌŒË‹NKŽKÌŒËŒËNŽWWKÖÌŒËLL‹ŽKÌŒËL‹LLËŒÌ×KÌŒKLLËŒ—KÌŒËŽLËLL‹Í—WKÖÌKŒKLŒ‹Ì—KÌKŒLŒËŒŒWKÌÌŒ‹LŒ‹×KÌŽKŽMLŒKŽL×WKÖÌ‹Œ‹L‹LWKÌ‹ËLËŒKÌŽŒNL‹Í×KÌŽŒKL‹Œ×WKÖÌ‹LŒË×KÌ‹Ì‹LŒËŽM—KÌÌËLŒËŒÍKÌÌNKLŒ‹ŽWKÖÌ‹ŽM‹LKKÌËŒLKL‹×KÌËŒKL‹ŒÍWKÌËKLKŒÍ×WKÖÌËËLŽWKÌËLKLŽŽWKÌÌŽM‹LŽŒÍWKÌÌŽLËŽ—WKÖÌËLËLKŽ—KÌËŒKL‹ŒÍWKÌŽŒKL‹Œ×KÌŽŒ‹LKÎWKÖÌŽKKLKMWKÌŽK‹L‹L×KÌÌKL‹ŒÎKÌÌKLKŒÎWWWK˜ÛÛ[[œÈŽ–ÖÌM‹Í‹LŽKÌ‹KŒ—KÌM‹‹LË‹KŒLWKÌM‹KLKŒÍKKŒKÌM‹ŒŒ‹LŒËŒMËKŒ—KÌM‹Œ‹LŒŽM‹KŒ—KÌMKŽLKLNÍKŒ—KÌMKÍLM‹KŒKÌMKNKLMŒÍ‹KŒ—KÌMKKLL‹ŒKKŒKÌMKŒÌ‹LLŒKKŒ—WKœ›ÛÙˆŽ–ÖÌM‹ŒKLÌŽM×KÌMËNŽ×KÌNŽ‹NMWKÌŒLÌWWKœ›ÛÙœÈŽ–ÖÖÌNŽKLÌŽKÌNKŒÍ‹LÍŽNWKÌŒKŒMLÍ×KÌŒ‹LÌMWWKÖÌN‹L‹—KÌNËLËŒNWKÌÌMLKŒ—KÌÌKL×WKÖÌNŽKLŽŒÎKÌNKŒŽLÌÍWKÌŒKŒ‹LÌ—KÌŒËLŽŒWWKÖÌNŒLËLNKŽNWKÌNKŒ‹L‹WKÌKŒL‹LKMKÌŒKLNKŒ—WKÖÌNKŒŽKLËŒWKÌNKKLŽŒŽKÌÌÍL‹KÌÌMLKŒ—WKÖÌMË‹LLËŒÎKÌNÌ‹LNKŽWKÌŒKLNKŒ—KÌŒ‹ŽNKLL‹LWWKÖÌMËËNKÌ×KÌNŒKLLËŒŽKÌNKLLËŒWKÌNŽ‹NKMWKÖÌŒËLŽŒWKÌŒŽM‹LŽKŽ—KÌŒKMKLŽKÍ×KÌŒKŒ‹LËŽNWWKÖÌŒKŒ‹LËŽNWKÌŒK‹LŽKŒM×KÌÌŽLËLËŒ×KÌÌÍL‹WKÖÌNŽMKLLŒL×KÌNKLLËŒWKÌŒŒËLL‹ŽNWKÌNKMKLLŒ×WKÖÌNKLLŒ—KÌŒŒËLL‹ŽNWKÌŒËNLL‹WKÌŒËŒ‹LLŒWKÖÌŒKŒÌ‹NKÍKÌŒK‹LLŒÌ×KÌŒËÎKNKŽMWKÌŒËŽKNKŒÍ—WKÖÌŒ‹KNŽM—KÌŒ‹LKNKMWKÌŒËŽKNKŒÍ—KÌŒË‹NÍ—WKÖÌŒ‹ŽNKLL‹LWKÌŒËËLM‹WKÌŒ‹LM‹M—KÌŒËNLL‹WWKÖÌMLŒKŽNKÌKŒL‹LKMKÌKÌKLKKÌKŒLËLŒKŽWWKÖÌK‹LŽWKÌKËLŽKŒWKÌÌKŒËLŽŒŒ—KÌÌŽLËLËŒ×WKÖÌKŒŒËLŒ‹KÌKÌKLKKÌŽKŒ‹LŽ—KÌŽÎLŒKŽWWKÖÌŽŽLŒ‹WKÌŽKŒ‹LŽ—KÌŽKŽKLÍ—KÌŽKËLŒ‹ŒÎWWKÖÌŽKËLŒ‹ŒÎWKÌŽKÍ‹LŒM×KÌÌŒÍKLŒ×KÌÌŒ‹LŒ‹Œ×WW_Kœ[ÛŒˆŽžÈ’ŽŒLKŽK’ÈŽŒKŒM‹™Ø]RŽËŒ‹Ù\ÝŽžÈ˜›ÝÛHŽ–ÖËLLËŒKLÍ‹ŽMKÌŒËLÍÌWKÌKŒMËMKKËLL‹ŒL‹MË×WKÜŽ–ÖËLL‹ŒKLÍËÍ—KÌŒ‹LÍK×KÌKŒMWKËLLKŒŽKM‹MWW_K™X\ÝŽžÈ˜›ÝÛHŽ–ÖÌ‹ÌKLÌËŽKÌMËŒÌKLÌKŒÍWKÌNKLÎŒLWKÌËŽMM—WKÜŽ–ÖÌ‹ŽLÍÎKÌM‹KLÌ‹WKÌMËŒŽKLÍËŒŽWKÌËŽLÎKM×W_K™Ø]HŽ–ÖËLŒ‹LÍ—KÌËŒÌKLÌËÍ—KÍNMKŒÌWKÌMKŽM×WK™ÛÜœÈŽ–ÖÖÌŒÍKLÍŒŒ×KÌ‹ŒÌËLÌËŽWKÌ‹ŒÌËKŒ‹LÌËŽWKÌŒÍKKŒ‹LÍŒŒ×KÌKLK‹‹LÍKŒ—WKÖÌKŒËMKŽ—KÌË‹MKWKÌË‹KŒ‹MKWKÌKŒËKŒ‹MKŽ—KÌ‹K‹‹M×WWK˜[›™^Ž–ÖÎŒÌËLÌ—KÌM‹ŽL‹LŽŽNKÌMËŒÌKLÌKŒÍWKÎÌËLÌ‹ÎWW_K[\HŽžÈš[ŽŽKŒËš[›™\’ŽËŒK˜ÛÛŽËŒ‹š[Ø[ÈŽ–ÖÖËNMËMŒÍWKËMËŽLKMŒ×KËMKŽMMËŽM×KËM‹‹MŒ—WKÖËMË‹MŒŒ—KËM‹ŒNMMKŒWKËMŒ‹MMKŒŽKËMKKMËŽWWKÖËM‹L‹ML—KËMKŽMMËŽM×KËMKKMËŽWKËM‹Œ‹M×WKÖËMKŽKM‹WKËMKKMËŽWKËMŽMKMËŽKËMKŒ‹M‹ŒÌ—WKÖËMŒ‹ML‹Ž—KËLËŽM‹MM‹Í—KËLË‹MM‹ŽKËMŒLËML‹Ì×WKÖËMŒMLËŒŒ×KËLË‹MM‹ŽKËLKŽNMM‹×KËL‹M‹ML‹ŽNWKÖËL‹M‹ML‹ŽNKËL‹ŒŒËMMŽMWKÌËŒNKMMŒKÌ‹Ž‹ML‹Œ×WKÖËLŒNMMKŒLWKËLŒKMM‹ŒWKÌKËMMKŽWKÌKŒËMMŽ×WKÖÌŒŒËMMMKÌŒÌ‹MMKŒ×KÌKŒËMMŽ×KÌKŒŒ‹MMŒÍ×WKÖÌŽMËMMKŽL×KÌKŒ‹MM‹×KÌKMKMM‹ŒÍWKÌKËMMKŽWWKÖÌ‹ŒŽKMLK—KÌ‹ŒÍËML‹ŒMWKÌ‹Ž‹ML‹Œ×KÌ‹ÎMLKNWKÖÌ‹Ž‹ML‹Œ×KÌ‹ŽMML‹M—KÌËML‹KÌËŒÍKMLKŽNWWKÖÍŽËMLKÍKÍŽL‹ML‹ŒŒ×KÌMÎMLNKÌMËMLŒWKÖÍKŒMLKŒM—KÍKŒÌËMLK—KÍKŽ‹MLKM×KÍKÍMLKŒWKÖÍKKML‹ŒMWKÍK‹MLËŒ×KÌMLËML‹ŒMKÌMŒŽKML—WKÖÎÎMMŒL—KÎKŒËMMK—KÎKL‹MMKL—KÎKŒËMMŒWKÖÎKŒÍ‹MML×KÎKMMKŒ—KÎKŽLËMMŽMKÎKŽKMMWWKÖÌLKŒÌËMMŒ—KÌLKKMMŽWKÌL‹ŽKMMKÌL‹ŽKMLËŽMWWKÖÌLKMËML‹KÌLKŽ‹MMŒL—KÌL‹ŽKMLËŽMWKÌL‹M‹ML‹×WKÖÌL‹ŒMKMLŒWKÌL‹ŒŒËMLWKÌMËMLŒKÌMŒKMKNWWKÖÌLKMËMËLWKÌL‹MKŽL—KÌMŒKMKNWKÌLËMMËŒNWKÖÌLKM‹M×KÌL‹Œ‹MË×KÌMŒËMËŒWKÌLËMMŒMWKÖÌMŒŽKML—KÌMKMLKWKÌMŽMMLKM—KÌMÎMLNWKÖÌLËMMËŒNKÌMŒËM‹ŒMKÌMLËM‹Œ—KÌMŒËMËŒWWKÖÌLËMMŒMKÌLËŒ‹MŒ×KÌMŒLKMMWKÌMŒËMŒ—WWKš[›™\•Ø[ÈŽ–ÖÖËLËÎKMMËÍWKËLŽKMÍKWKÌ‹MÍKŒWKËL‹ŒÌKMMËWWKÖËL‹ŒÌKMMËWKÌŒMÌKŒÌWKÌKMÌKŒŒ—KËLKŽ‹MMË—WKÖÌŒKMÌKŽKÌ‹MÍKŒWKÌKŒM‹MÍKŒM×KÌNMÌKÌ—WKÖÌŽLKMÌËŽWKÌKŒM‹MÍKŒM×KÌ‹ŒMMÍKŒKÌKŽKMÌËL—WKÖËLÍKMMËÍKÌ‹M‹ŒL×KÌKŒMKM‹ŒWKËLŒ‹MMË—WKÖÌÍM‹Œ—KÌŽNKMŽŒWKÌKMŽŒ—KÌKŒŒËM‹MWKÖÌKŽNMÍŒ—KÌ‹ŒMMÍKŒKÌ‹MÍŽL—KÌ‹ËMÌËŽL×WKÖËLŒ‹MMË—KÌKŒËMKMWKÌKM‹MK×KÌŒMMËNWKÖÌKŒÌKMËŒ×KÌKMŽŒ—KÌKŽMËMËŽL×KÌKŽKM‹ŽMWWKÖÌ‹MKMÍ×KÌ‹MÍŽL—KÌMKŽMKMÌ‹ŽWKÌMKŽËMÌ‹Œ—WKÖÌŒMMËNKÌMNKŒ—KÌËŽMMNKÌËŽKMMËŒWKÖÌŽNMŒ‹Œ—KÌKŒŒËMŒËWKÌ‹ÌKMŒËŒWKÌ‹‹MŒKÍ×WKÖÌ‹ŽMÌËŒÍ—KÌ‹ŽMËMÌËŽWKÌMKÎKMÌK×KÌMKËMÌKŒŒWWKÖÌ‹ÎKM‹ÎKÌËŒŒKMŽKŒWKÍŽKMŽKŒKÍŒËM‹MWKÖÌËŒŽKMŽKÍKÌËŽËMÌËŒNWKÍKŒÍKMÌ‹ŽMWKÍÍËMŽKWWKÖÌ‹‹MŒKÍ×KÌ‹ŒËMŒ‹Í—KÍ‹MŒ‹—KÍËMŒKWKÖÌËËMŽKŒM×KÌËÎMŽK—KÍÍËMŽKWKÍŽKMŽKŒWKÖÍMÌË—KÍLËMÍŒWKÌMKŽËMÌ‹Œ—KÌMKÎKMÌK×WKÖÌ‹Œ‹MNKÌWKÌ‹ŽMKMŒKŽWKÌËŽMMŒKL—KÌËŒKMNKMWWKÖÌËŒL‹MŒ‹×KÌËŒ‹MŒËŒM×KÍŒNKMŒËŒKÍŒKMŒ‹LWWKÖÍKŒKMÍLWKÍKŒNKMÍKŒKÍKŽMÍŽL—KÍK‹MÍ—WKÖÍŒËM‹MKÍL‹MŽŒWKÍKLKMËŽWKÍKŒ‹M‹ŒÍ×WKÖÍKŒKMÌK×KÍKŒÍKMÌ‹ŽMWKÍ‹ŒÌËMÌ‹ÎKÍ‹ŒKMÌKŒ×WKÖÌËŽ‹MŒKŒ×KÌËŽMMŒKL—KÍËMŒKKÍŒÍKMŒŽMWWKÖÍŽMKŽM—KÍÍËM‹WKÍKŒ‹M‹ŒÍ×KÍKŒNMKŽWKÖÌËŽKMMËŒKÌËÍËMMËWKÍŒ‹MMËWKÍŒNMM‹ŽL—WKÖÍËMŒKKÍL‹MŒKŽL×KÍKŒKMŒKŽWKÍŽLËMŒKŒÍ—WKÖÍ‹NMÍŒ—KÍ‹ËMÍÍWKÎŒMMÍWKÎŒ‹MÍŒWWKÖÍ‹ÍM‹ŒL—KÍ‹ŽKMËŒLWKÎKŽ‹M‹ŒWKÎKËMKŒ×WKÖÍËKMÌKMWKÍËŽKMÌ‹L×KÌLÍËMÌ‹ŒKÌLŒKMÌKŒWWKÖÍK‹MM‹×KÍKÍMMËŒM—KÌLËMM‹ŒÍKÌLNKMMKŽWKÖÍ‹MŒKŒLWKÍ‹KMŒ‹NWKÌLKNMŒKÍ—KÌLKŒÍMŒŒŽWKÖÍËMËŒ×KÍËMËL—KÎKŽMKMËŒWKÎKŽ‹M‹ŒWWKÖÎŒ‹MÌŽM×KÎŒMMÌK—KÌLŒKMÌKŒWKÌLL‹MÌM—WKÖÎMKMÌËŽL×KÎMÍ—KÌM‹ŒËMÌËŒNKÌMKŽMKMÌ‹ŽWWKÖÍ‹ŒMMËŒKÍ‹MNŒ×KÌLŒÍKMMËKÌLŒNMM‹—WKÖÍ‹ŽKMMËŽNKÍËŒÎKMŒŽMKÎŒÎMŒÎKÍËŽMMËŽ—WKÖÎËMËŒÍWKÎKŒMÌŽKÌLL‹MÌM—KÎKŽMKMËŒWWKÖÎMMMKŽKÎŒ‹MM‹ŒM×KÎKŒKMM‹ŒWKÎKL‹MMKL—WKÖÌLŒKMŒ‹ŒWKÌLL‹M×KÌLKKMŒÌWKÌLKŒKMŒKŽWKÖÌL‹MŽM×KÌLŽKM‹WKÌLKŽM‹ŒŽKÌLKNKMŽWKÖÌLKŒÍM‹ŒÍ—KÌLK‹M‹Ž—KÌMŽM‹ŒŽKÌMÎKMKÎWKÖÌLŒNMM‹—KÌLŒ‹MM‹ŽLWKÌLÍ‹MM‹Ž×KÌLËMM‹ŒÍWKÖÌLKËMKŒŽWKÌLKŽM‹ŒŽKÌMÎKMKÎKÌMŒËMŽWKÖÌLËŒËMÌKÌLËŒMÌKŒ—KÌMKËMÌKŒŒWKÌMKMMÌŒŒ—WKÖÌLKŒMMKÍ—KÌLKŒÌËMMËŒKÌLËŒÌKMM‹ŽLWKÌLËŒ‹MMK×WKÖÌLKŽËMŒŒ—KÌL‹ŒMŒKŽKÌMŒKMŒKŒÍWKÌLËŽMNKŽ×WKÖÌL‹KMŒMKÌL‹MËMKÌMMKMŒÌWKÌM‹MŒËŽWWKÖÌL‹ŽKM‹ŒWKÌLËŒMKMŽŒWKÌMKŒL‹MËÍ—KÌMŽM‹ŒŽWKÖÌLËŒŒËMŽNKÌLËMËMÌMWKÌMKMMÌŒŒ—KÌMKŒŒKMŽŒWWKÖÌLKŽËMMËŒM—KÌLKŽLKMMËWKÌLËŒÎKMMËKÌLËŒÌKMM‹ŽLWWKÖÌL‹ŒMNKŒ—KÌL‹ŒÌ‹MŒŒL—KÌLËŽMNKŽ×KÌLËÌ‹MNKŒÍ×WKÖÌL‹MËMŒKNWKÌL‹ŽNMŒ—KÌM‹MŒËŽWKÌMŒKMŒKŒÍWWKÖÌLËŒËMMWKÌLËŒMKMKŒWKÌMŒËMŽKÌMMKMŒÌWWKÖÌLËKMŽŒWKÌLËÌËMŽWKÌMKŒŒKMŽŒWKÌMKŒL‹MËÍ—WKÖÌLKŽLKMMŒWKÌL‹ŒËMMKNWKÌLËŒ‹MMK×KÌL‹ŽKMMWKÖÌL‹MMËM×KÌL‹ÌËMNKMKÌLËÌ‹MNKŒÍ×KÌLËŒÎKMMËWWK˜ÛÛ[[œÈŽ–ÖËLËKMËŒÎKL×KËL‹ÎM‹ËKL×KËL‹ŒKMLŒMKKL×KÌŒÍËM‹ŒNKKL×KÌKŒKMKŒKKL×KÍ‹Œ‹MÌ‹KL×KÍKŽM‹MKŒKL×KÎKKMŒ‹KL×KÎKŒMKM‹KL×KÎŽËMKŒŽKKL×WK˜\˜Ú]˜]™\ÈŽ–ÖÖËL‹ÎM‹×KÎKŒMKM—WKÖËL‹ŒKMLŒMWKÎKKMŒ—WKÖËLËKMËŒÎKËL‹ÎM‹×WKÖËL‹ÎM‹×KËL‹ŒKMLŒMWWKÖÌŒÍËM‹ŒNWKÌKŒKMKŒWWKÖÍKŽM‹MKŒKÍ‹Œ‹MÌ—WKÖÎŽËMKŒŽWKÎKŒMKM—WKÖÎKŒMKM—KÎKKMŒ—WWKš[›ÛÙˆŽ–ÖËMËËMKŽKÌLËËM‹ŒWKÌMKËMMŒMKËMKŽMMËŽWWKš[›™\”›ÛÙˆŽ–ÖËMKŽMMËŽWKÌMKËMMŒMKÌNKMÌ‹ŒM—KËL‹KMÍKÌWW_KœÛÝ\˜Ù\ÈŽžÈœ[ˆŽˆ‘\ØÜš\[ÛˆH	ÑYÞ\K[\]Z]\ÈKˆÈ
[ŽÈØØ[YžHHÙXÛÛ™[Û‹ÌKHJH‹šZYÚÈŽˆ‘\ØÜš\[ÛˆH	ÑYÞ\K[\]Z]\ÈKˆˆšYËˆ‹MËˆŒˆÈ
ÙXÝ[ÛŠH‹œ]Ù\ÝŽˆ“\Ú]\Ë[šÛXY[\ˆU‹›ˆLˆH
H’HŒMLMH
ÍJKJÍŠNˆÝ]\ˆ˜XÙKÙ\ÝÚ[™ÊH‹œYX\ÝŽˆ“\Ú]\Ë[šÛXY[\ˆU‹›ˆLHˆ
H’HŒMH
ÍÊKJJNˆÝ]\ˆ˜XÙKX\ÝÚ[™ÎÈ\Ú]\ÈX]™\ÈÝ]H˜\ÙJH‹œYØ]HŽˆ‘\ØÜš\[ÛˆH	ÑYÞ\K[\]Z]\ÈKˆˆšYËˆÈ
Ø]HÙˆ™XÝ[™X›ÈNÈH’HŒMŠH‹œYÛÜˆŽˆ“\Ú]\Ë[šÛXY[\ˆU‹›ˆLˆH
ÛÜØ^HÙˆÛ[^H’H[ˆHÙ\ÝÚ[™ÊHŸ_NÂ˜ÛÛœÝRÔUTÈHÜ]Ù\Ýˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÍŽY˜ŽMÍXÙ™XØŒ™NÙ™NX™ŽÎXM™™MØ˜MM™ÎMÎL˜XËÙXœ‹]Ù\ÝÛÜŽˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÍY™XØÌLÌØÎLÙ™Y™XŒLNYMÎY™™NLÍM˜˜ÙŒXØLŒNMÌLÌ™MØYMËÙXœ‹YX\Ýˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÙMÌÌXYLNL˜Ž˜XLÎXÍŒŽM˜ŒYMÍÍÌLÙXXÌ™LMYX˜ŒMÌ™YXÙÙXœ‹YX\ÝÛÜŽˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÍÎXNLŒ™ÙÍM˜YXXÎYXLNNMÌLŒÌNXÌYŒX™˜Ì™MŒNÍNÌËÙXœ‹YØ]Nˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÙYLXXØXÙ˜XLÎŽYØÎYXÍ˜ØŒÍ˜ØÙXYØÌMÎÌŽ˜YLLÌÌŒL˜ØØŒL‹ÙXœ‹YØ]XÛÜŽˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËØŒØ˜LÎNNØØÌ™ÌYNŒÍÍLMŒŒYNYMÌÍÙNNYX™XXŒ™MMÍL™M™KÙXœ‹YÛÜŽˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÎM™ŒŒØYŒX™NŒXÍXÙXÙÌLYNY™˜˜™˜XØNY˜MNÍ˜Y™˜LY˜™™Í˜ÙLÙÙXœ‹YÛÜ˜ÛÜŽˆ‹‹Ø\ÜÙ]ËÚ[\Ý˜][ÛœËÍÍMXŒNM˜NLŒLØÎNMXØÍLŽŽÌMÌMM˜NNNYMNMØMÌYŽXYYXËÙXœŸNÂ‹ËÈH[\HÙˆ\Ú\È][YKZ[œ›ÛH]ÈÝ\™^H[œÝXYÙˆHÙ[™\šXÈ[\H[Ù[‚‹ËÈ[Žˆ\ØÜš\[ÛˆH	ÑYÞ\K[\]Z]\ÈKˆÈ
[Ø[ËÛÛ[[œÈ[™[ÛœË˜XÙY[™ØØ[YžHHÙXÛÛ™‹ËÈ[ÛŠKˆZYÚÎˆˆ‹šYËˆˆ[™È
š\œÝ[Û‹X\ÝØ[\žKÙXÛÛ™[ÛŠKˆŒ
š\Ý\ÙJKˆËÙXÝ[Û‚‹ËÈ
[[™[›™\ˆ›ÛÛ\ÊKˆØ[ÈØ\œžH]\ÈÛ›HÚ\™HHX›\ÚY˜]Ú[™È™XÛÜ™È[KXÙYÚ\™HH˜]Ú[™Â‹ËÈ]È[H
RÔSQKœ]\ÎÈH\ÝÙˆÚ]XXÚ[™[ÚÝÜÈ\È[ˆRÔSQKœÛÝ\˜Ù\ÊKˆØ[ÈÚ]Ý]HX›\ÚY‹ËÈ˜]Ú[™ÈÝ^HZ[‹ˆ[Ù[Y]™\ÎˆX\ÝÙˆHZYHÙˆHØ]HÙˆHš\œÝ[Û‹ˆÝØ\™HšY]Ù\ˆœ›ÛH]Â‹ËÈÝ]\ˆ˜XÙKH\ÈHZ[\‰ÜÈKˆ\™H]Ø]KHÜ›Ý[™[™]˜XÙK‚™[˜Ý[ÛˆZ[YU[\JKK‹ÊHÂˆZ[YR\Û[™
KK‹ÊNÂˆÛÛœÝHRÔSQKÝÛ™HHYJËœÝÛ™H	ÈÙØØXM	ÊKÝÛ™LˆHYJËœÝÛ™Lˆ	ÈØÍ˜ŒIÊKØ\HYJË˜Ø\][	ÈÙL™˜Y	ÊK\šÈHYJ	ÈÌ˜LŒŒX‰ÊNÂˆÛÛœÝHOˆH
È

KHHHOˆ
È
JKˆHˆOˆˆ
È
ŠKH
KŠHOˆÖ

KJJKŠŠWNÂˆÛÛœÝÙ[›ÚYHÛHOˆÜÛKœ™YXÙJ
K
HOˆH
ÈÌK
HÈÛK›[™ÝÛKœ™YXÙJ
K
HOˆH
ÈÌWK
HÈÛK›[™ÝNÂˆËÈHÛÛ™^š\ÛHœ›ÛH[Ù[ÛYÛÛœÈÖÞ—K‹‹—NÈÜY˜][ÈÈH›ÝÛHÝ][™BˆÛÛœÝš\ÛHH
›ÝÛKLÛÛÈHßJHOˆÂˆÛÛœÝØÞÞ—HHÙ[›ÚY
›ÝÛJKÜHËÜ›ÝÛK™[HHOˆK›X\

Þ—JHOˆÛ
HÞ
K
ˆHÞŠWJNÂˆKœš[™Ê
Þ
KJL
KŠÞŠK™[
›ÝÛJK™[
Ü
K

KÛÛÛX]ˆË›X]ÏÈK˜\Ú\‹Ø\ÛÛˆË˜Ø\ÛÛÙ[\ŽˆÖ
Þ
KJL
ÈÈŠKŠÞŠW_JNÂˆNÂˆÛÛœÝÜ›ÝÈH
ÛK
HOˆÈËÈ]™\žHYÙH[Ý™YÝ]Ø\™žHˆÛÛœÝÈHÛK›[™Ý\™XHHÛKœ™YXÙJ
KŠHOˆH
ÈÌH
ˆÛVÊˆ
ÈJH	H×VÌWHHÛVÊˆ
ÈJH	H×VÌH
ˆÌWK
KÙÈH\™XHˆÈHˆLNÂˆÛÛœÝœ›HH
JHOˆÈÛÛœÝHVÌHHÌKˆHVÌWHHÌWKHX]š\Ý
ŠHNÈ™]\›ˆÜÙÈ
ˆˆÈ\ÙÈ
ˆÈNÈNÂˆ™]\›ˆÛK›X\

ŠHOˆÈÛÛœÝHHœ›JÛVÊˆ
ÈÈHJH	H×K
KˆHœ›JÛVÊˆ
ÈJH	H×JKˆHÈ
H
ÈVÌH
ˆ–ÌH
ÈVÌWH
ˆ–ÌWJNÈ™]\›ˆÜÌH
È
VÌH
È–ÌJH
ˆ‹ÌWH
È
VÌWH
È–ÌWJH
ˆ—NÈJNÂˆNÂˆÛÛœÝ]HH
Ù^K›œ‹‹
HOˆZ™[YYŠK	Ü]IËØ›œ‹‹KÚÙ^_JNÂˆÛÛœÝ™X[HH
K‹ËLÛÛ
HOˆÈËÈH›Þ[Û™ÈHÙYÛY[KXˆ
[Ù[ŠBˆÛÛœÝH–ÌHHVÌKˆH–ÌWHHVÌWKÈHX]š\Ý
ŠHKžHYˆÈÈ
ˆÈÈ‹žˆHÈÈ
ˆÈÈŽÂˆš\ÛJÖØVÌH
ÈžVÌWH
Èž—KØ–ÌH
Èž–ÌWH
Èž—KØ–ÌHHž–ÌWHHž—KØVÌHHžVÌWHHž—WKLÛÛØØ\ÛÛˆØ\JNÂˆNÂˆÛÛœÝÛÛ[[ˆH
‹Ú[™
HOˆ˜JK

KJ
KŠŠK
ÈŠK

KÝÛ™KØ\Ú[™
NÂ‚ˆËÈKKKHš\œÝ[Ûˆ
ˆ‹šYËˆÎÈÚ[™ÜÈY\ˆ\Ú]\Ë[šÛXY[\ˆU‹›ˆLˆKLHŠHKKKBˆÛÛœÝHHœ[ÛŒKHHK’ÈHK’ËˆHK˜˜]\‹HK™\Âˆ›Üˆ
ÛÛœÝÈÙˆÜKÙ\ÝK™X\ÝJHÂˆÛÛœÝÞWHHË˜›ÝÛKÝLLWHHËÜÂˆÛÛœÝ›ÝÛHHÖÞKÞKKÞKUKÞUWKÜHÖÝLP—KÝLKP—KÝLKU
È—KÝLU
È—WNÂˆš\ÛJ›ÝÛKKÝÛ™KÝÜØ\ÛÛˆÝÛ™LŸJNÂˆš\ÛJÜKËÝÛ™L‹ÝÜˆÜ›ÝÊÜŒŠKØ\ÛÛˆØ\JNÈËÈØ]™]ÈÛÜ›šXÙHÚ]]Èš[]ˆÛÛœÝLHËœ]VLˆHLÈNÈËÈH]HX^HÝ\X›Ý™HH˜[™YZ[‚ˆYˆ
Ëœ]JH]JËœ]K

È
LH
H
ˆ‹LPˆ
ˆŠK
H
È
LHHJH
ˆ‹LPˆ
ˆŠK
LKKPŠK
LKPŠJNÂˆYˆ
Ë˜ÛÜ›šXÙJH]JË˜ÛÜ›šXÙK
LKPŠK
LKKPŠK
LH
ÈŒ‹H
ÈËPˆ
ÈŒŠK
LHŒ‹H
ÈËPˆ
ÈŒŠJNÂˆBˆËÈHØ]HÙˆ™XÝ[™X›ÈH™]ÙY[ˆHÚ[™ÜËÜ[ˆœ›ÛHœ›ÛÈ˜XÚÂˆÛÛœÝÈHK™Ø]KÞŒHË™œ›ÛÞŒHHUHË˜˜XÚËÙHÞŒHÞŒNÂˆš\ÛJÖËYËÈÈ‹ÞŒKÙËÈÈ‹ÞŒKÙËÈÈ‹ÞŒWKËYËÈÈ‹ÞŒWWKËšÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÂˆš\ÛJÖËYËÈÈ‹ÞŒKÙËÈÈ‹ÞŒKÙËÈÈ‹ÞŒWKËYËÈÈ‹ÞŒWWKËšË˜ÚÝÛ™L‹ˆÝÜˆÖËYËÈÈˆHË˜Ù‹ÞŒ
ÈË˜Ù—KÙËÈÈˆ
ÈË˜Ù‹ÞŒ
ÈË˜Ù—KÙËÈÈˆ
ÈË˜Ù‹ÞŒHHË˜Ù—KËYËÈÈˆHË˜Ù‹ÞŒHHË˜Ù—WKØ\ÛÛˆØ\JNÂˆ]J	ÜYØ]IË
YËÈÈ‹ÞŒ
K
ËÈÈ‹ÞŒ
K
ËÈÈ‹ËšÞŒ
K
YËÈÈ‹ËšÞŒ
JNÂˆ]J	ÜYØ]XÛÜ‰Ë
YËÈÈ‹ËšÞŒ
K
ËÈÈ‹ËšÞŒ
K
ËÈÈˆ
ÈË˜Ù‹Ëš
ÈË˜ÚÞŒ
ÈË˜ÙŠK
YËÈÈˆHË˜Ù‹Ëš
ÈË˜ÚÞŒ
ÈË˜ÙŠJNÂˆ›Üˆ
ÛÛœÝÞ‹—HÙˆÖÙÞŒ
ÈŒ‹WKÙÞŒHHŒ‹LWWJHKœ]XY

Ë™ÛÜ–ÌKŠK
Ë™ÛÜ–ÌWKŠK
Ë™ÛÜ–ÌWKË™ÛÜ–Ì—KŠK
Ë™ÛÜ–ÌKË™ÛÜ–Ì—KŠK\šË

Ë™ÛÜ–ÌH
ÈË™ÛÜ–ÌWJHÈ‹Ë™ÛÜ–Ì—HÈ‹ˆHŠKK™\šÊNÂˆËÈHÛÜØ^HÙˆÛ[^H’H[ˆHÙ\ÝÚ[™È
XÙYÚ\™H\Ú]\È˜]ÜÈ]
BˆÛÛœÝÙHKœÚYQÛÜ‹ÞH
Ù˜›ÙVÌH
ÈÙ˜›ÙVÌWJHÈ‹ÝÈHÙ˜›ÙVÌWHHÙ˜›ÙVÌNÂˆš\ÛJÖÜÙ˜›ÙVÌKÙ™œ›ÛKÜÙ˜›ÙVÌWKÙ™œ›ÛKÜÙ˜›ÙVÌWKLKKÜÙ˜›ÙVÌKLKWKÙšÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÂˆš\ÛJÖÜÙ˜›ÙVÌKÙ™œ›ÛKÜÙ˜›ÙVÌWKÙ™œ›ÛKÜÙ˜›ÙVÌWKLKKÜÙ˜›ÙVÌKLKWKÙšÙ˜ÚÝÛ™L‹ˆÝÜˆÖÜÙ˜ÛÜ–ÌKÙ™œ›Û
ÈÙ˜Ù—KÜÙ˜ÛÜ–ÌWKÙ™œ›Û
ÈÙ˜Ù—KÜÙ˜ÛÜ–ÌWKLKKÜÙ˜ÛÜ–ÌKLKWKØ\ÛÛˆØ\JNÂˆ]J	ÜYÛÜ‰Ë
Ù˜›ÙVÌKÙ™œ›Û
K
Ù˜›ÙVÌWKÙ™œ›Û
K
Ù˜›ÙVÌWKÙšÙ™œ›Û
K
Ù˜›ÙVÌKÙšÙ™œ›Û
JNÂˆ]J	ÜYÛÜ˜ÛÜ‰Ë
Ù˜›ÙVÌKÙšÙ™œ›Û
K
Ù˜›ÙVÌWKÙšÙ™œ›Û
K
Ù˜ÛÜ–ÌWKÙš
ÈÙ˜ÚÙ™œ›Û
ÈÙ˜ÙŠK
Ù˜ÛÜ–ÌKÙš
ÈÙ˜ÚÙ™œ›Û
ÈÙ˜ÙŠJNÂˆKœ]XY

Ù™ÛÜ–ÌKÙ™œ›Û
ÈŒŠK
Ù™ÛÜ–ÌWKÙ™œ›Û
ÈŒŠK
Ù™ÛÜ–ÌWKÙ™ÛÜ–Ì—KÙ™œ›Û
ÈŒŠK
Ù™ÛÜ–ÌKÙ™ÛÜ–Ì—KÙ™œ›Û
ÈŒŠK\šË
ÞKÙ™œ›ÛHJKK™\šÊNÂ‚ˆËÈKKKHHÛÝ\ˆš\Ý\ÙH
Ù\Ý
H[™X\ÝØ[\žHKKKBˆÛÛœÝHH›X[[Z\ÚNÂˆ›Üˆ
ÛÛœÝˆÙˆKØ[ÊHš\ÛJ‹KØ[ÝÛ™KØØ\ÛÛˆÝÛ™LŸJNÂˆ›Üˆ
ÛÛœÝÈÙˆK˜ÛÛ[[œÊHÛÛ[[ŠÖÌKÖÌWKÖÌ—KK˜ÛÛ	Ú]Ü‰ÊNÂˆš\ÛJKœ›ÛÙ‹K˜ÛÛKšHK˜ÛÛHÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÈËÈ\˜Ú]˜]™H[™›ÛÙ‚ˆš\ÛJKœ›ÛÙ‹KšHÝÛ™L‹ÝÜˆÜ›ÝÊKœ›ÛÙ‹ŒJKØ\ÛÛˆØ\JNÈËÈÛÜ›šXÙBˆÛÛœÝYÈH™Ø[\žNÂˆ›Üˆ
ÛÛœÝˆÙˆYËØ[ÊHš\ÛJ‹YËšHKÝÛ™KØØ\ÛÛˆÝÛ™LŸJNÂˆ›Üˆ
ÛÛœÝˆÙˆYËœ›ÛÙœÊHš\ÛJ‹YËšHŽKKÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÈËÈH›ÛÛ\ÉÈ›ÛÙœÂˆ›Üˆ
ÛÛœÝÈÙˆYË˜ÛÛ[[œÊHÛÛ[[ŠÖÌKÖÌWKÖÌ—KYË˜ÛÛ	ÛÜ[‰ÊNÂˆš\ÛJYËœ›ÛÙ‹YË˜ÛÛYËšHYË˜ÛÛHÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÈËÈÜXÛÎˆ\˜Ú]˜]™H[™›ÛÙ‚ˆš\ÛJYËœ›ÛÙ‹YËšHÝÛ™L‹ÝÜˆÜ›ÝÊYËœ›ÛÙ‹ŒJKØ\ÛÛˆØ\JNÂ‚ˆËÈKKKHÙXÛÛ™[ÛˆKKKBˆÛÛœÝˆHœ[ÛŒŽÂˆ›Üˆ
ÛÛœÝÈÙˆÜ‹Ù\Ý‹™X\ÝJHš\ÛJË˜›ÝÛK‹’ÝÛ™KÝÜˆËÜØ\ÛÛˆÝÛ™LŸJKš\ÛJËÜ‹’‹’ËÝÛ™L‹ÝÜˆÜ›ÝÊËÜŒŠKØ\ÛÛˆØ\JNÂˆš\ÛJ‹™Ø]K‹™Ø]RÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÂˆš\ÛJ‹™Ø]K‹™Ø]RKŒ‹ÝÛ™L‹ÝÜˆÜ›ÝÊ‹™Ø]K
KØ\ÛÛˆØ\JNÂˆ›Üˆ
ÛÛœÝHÙˆ‹™ÛÜœÊHKœ]XY

‹‹œVÌJK
‹‹œVÌWJK
‹‹œVÌ—JK
‹‹œVÌ×JK\šË
‹‹œVÍJKK™\šÊNÂˆš\ÛJ‹˜[›™^YËšÝÛ™KØØ\ÛÛˆÝÛ™LŸJNÂ‚ˆËÈKKKH[[™[›™\ˆ›ÛÛ\ÈKKKBˆÛÛœÝH[\NÂˆ›Üˆ
ÛÛœÝˆÙˆš[Ø[ÊHš\ÛJ‹š[ÝÛ™KØØ\ÛÛˆÝÛ™LŸJNÂˆ›Üˆ
ÛÛœÝˆÙˆš[›™\•Ø[ÊHš\ÛJ‹š[›™\’ÝÛ™KØØ\ÛÛˆÝÛ™LŸJNÂˆ›Üˆ
ÛÛœÝÈÙˆ˜ÛÛ[[œÊHÛÛ[[ŠÖÌKÖÌWKÖÌ—K˜ÛÛ	ÛÜ[‰ÊNÂˆ›Üˆ
ÛÛœÝØK—HÙˆ˜\˜Ú]˜]™\ÊH™X[JK‹KŒË˜ÛÛš[H˜ÛÛHŽKÝÛ™LŠNÂˆš\ÛJš[›ÛÙ‹š[HŽMKŽKÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÂˆš\ÛJš[›™\”›ÛÙ‹š[›™\’HŽKŽÝÛ™L‹ØØ\ÛÛˆÝÛ™LŸJNÂ‚ˆÛÛœÝHH
ÈÎÂˆ™]\›ˆÚZYÚˆ

Kš[NˆØÞˆ
ŒÊKÞŽˆŠUÈŠK^ˆ
NKÊK^Žˆ
ÈŠKLˆˆ

Kˆ
NŒŠKŽˆ
ÈˆHŠ__NÂŸB˜ÛÛœÝRÐÕTÕÓWÕSTTÈHÜ[YNˆZ[YU[\KÛÛ[ÛX›Î›ZÛÛSÛX›Õ[\K[\[[™N›Z[\[[™RÚ[K[™\˜N›Z[™\˜T™XÚ[˜ÝÙX™[Z[Ž›ZÙX™[Z[”šYÙKXžYÜÎ›ZXžYÜÔ™XÚ[˜ÝÛÜÜÎ›ZÛÜÜÔ™XÚ[˜ÝNÂ‚‹ËÈ]H[™[Îˆ[ˆ[™Ü˜]š[™È™\\™Y\ÈH˜[œÜ\™[^\™H
\šÈ[™\ÈÛˆÛX\ˆÜ›Ý[™
KZYÛˆHÝÛ™K‚˜ÛÛœÝZ]U^\™\ÈH™]ÈX\

NÂ™[˜Ý[ÛˆZ[Ý[]J‹Ü›Ý[™XYJHÂˆÛÛœÝÜ˜ÈH
\[ÙˆRÔUTÈOOH	Ý[™Yš[™Y	È	‰ˆRÔUTÖÜ‹›ÜšÙ^WJH[ÂˆYˆ
\Ü˜È\[Ùˆ[XYÙHOOH	Ý[™Yš[™Y	ÊH™]\›ŽÂˆÛÛœÝØK‹ËHH‹˜ÛÜ›™\œËÈH™]È

NÂˆËœÙ]]šX]J	ÜÜÚ][Û‰Ë™]È
Ë‹‹˜K‹‹˜‹‹‹˜Ë‹‹˜K‹‹˜Ë‹‹™KÊJNÂˆËœÙ]]šX]J	Ý]‰Ë™]È
ÌKKKKKWKŠJNÈË˜ÛÛ\]U™\^›Ü›X[Ê
NÂˆÛÛœÝX]H™]ÈÛŠÝ˜[œÜ\™[ˆYK\Üš]Nˆ˜[ÙK›ÝYÚ™\ÜÎˆŽMKÛYÛÛ“Ù™œÙ]ˆYKÛYÛÛ“Ù™œÙ]˜XÝÜŽˆL‹ÛYÛÛ“Ù™œÙ][š]ÎˆMJNÂˆÛÛœÝY\ÚH™]ÈÝ
ËX]
NÈY\Ú›˜[YHH	Ü]KIÈ
È‹›ÜšÙ^NÈY\Úœ™XÙZ]™TÚYÝÈHYNÈY\Úœ™[™\“Ü™\ˆHNÈY\Úš\ÚX›HH˜[ÙNÂˆÜ›Ý[™™Ü›Ý\˜Y
Y\Ú
NÈXYKœ\Ú
Y\Ú
NÂˆÛÛœÝÚÝÈH^OˆÈX]›X\H^ÈX]›™YYÕ\]HHYNÈY\Úš\ÚX›HHYNÈNÂˆ][žHHZ]U^\™\Ë™Ù]
‹›ÜšÙ^JNÂˆYˆ
[žH	‰ˆ[žK^
HÈÚÝÊ[žK^
NÈ™]\›ŽÈBˆYˆ
Y[žJHÂˆ[žHHÝ^ˆ[ØZ]ˆ×_NÈZ]U^\™\ËœÙ]
‹›ÜšÙ^K[žJNÂˆÛÛœÝ[YÈH™]È[XYÙJ
NÈ[YË™XÛÙ[™ÈH	Ø\Þ[˜ÉÎÂˆ[YË›Û›ØYH

HOˆÈÛÛœÝ^H™]ÈšJ[YÊNÈ^˜ÛÛÜ”ÜXÙHH]È^˜[š\ÛÝ›ÜHHÈ^›™YYÕ\]HHYNÈ[žK^H^È›Üˆ
ÛÛœÝˆÙˆ[žKØZ]œÜXÙJ
JHŠ^
NÈNÂˆ[YË›Û™\œ›ÜˆH

HOˆZ]U^\™\Ë™[]J‹›ÜšÙ^JNÂˆ[YËœÜ˜ÈHÜ˜ÎÂˆBˆ[žKØZ]œ\Ú
ÚÝÊNÂŸB‹Ê›Z\[YK][\KY[™
‹Â™[˜Ý[ÛˆžJKK‹Ê^ØÛÛœÝZ™]”Ú]O[Z™[YY”Ú]NÛZ™[YY”Ú]O\Ë›˜[YNÝž^ØÛÛœÝÝ\ZKœ›[™ÝÝ]RžL
KK‹ÊNÛZ[\Qš[š\Ú
KÝ\Ë›˜[YJNÜ™]\›ˆÝ]Yš[˜[^ÛZ™[YY”Ú]O[Z™]”Ú]__B™[˜Ý[ÛˆžL
KK‹Ê^ÚYŠËœÙ]J\™]\›ˆZÙ]U[\JKK‹ÊNÚYŠË˜Ý\ÝÛI‰\[ÙˆRÐÕTÕÓWÕSTTÈOOH[™Yš[™Y‰‰“RÐÕTÕÓWÕSTTÖÜË˜Ý\ÝÛWJ\™]\›ˆRÐÕTÕÓWÕSTTÖÜË˜Ý\ÝÛWJKK‹ÊNÛ]QYJËœÝÛ™_ˆØÙ˜HŠKOQYJËœÝÛ™LŸˆØŽNXÍÍŠKÏQYJË˜Ø\][ˆÙXÌŽXHŠKÏQYJˆÌ˜LŒŒXˆŠKQYJË›]YˆÎXÎŒˆŠKQYJˆÍ˜L˜ÈŠKY›ÊÊKO[ŽÚYŠËš[
^Û]Y›ÊË‹‹œË[›[JK[
Ëš[œŠJŒ‹SX]›X^
‹•ÊÛ
Ì
JK[
Ëš[š
KÏQYJˆØNLM™ˆŠKO[‹\Ì‹O]‹•ÊÛ
L
KO]‹“
Û
L
NÚK™œ\Ý[JKKŒ‹KKKŠËŒ‹ËK˜™Y›ØÚËYJˆØŽXLMØˆŠKKœX˜›JNÙ›ÜŠ]ÏLÝÏNÝÊÊÊ^Û]SX]”JÝËÎ
“X]”KR
ËÊNÚK™œ\Ý[JJÓX]˜ÛÜÊŠJž
‹‹KŒ‹KSX]œÚ[ŠŠJœ
‹ŒË
LŠÕ
ŒL
K
L
Õ
Ž
K

K

KŠŠŒÊÕ
‹ŒÍJKËK˜™Y›ØÚÊ_ZYŠËš[Ú[Š^Û]Ï\Ëš[Ú[‹YJÛ
Ë™
KPJÛ
Ë™ŠNÚK™œ\Ý[J‹KŒ‹
ËœŠJŒ‹
ËœŠJŒKŽ
ËœŠJ‹K
ËœŠJ‹
Ëš
JËŒ‹ËK˜™Y›ØÚËYJˆØŽXLMØˆŠKKœX˜›J_[PJÞKÌ‹[
JK
ÏXŸ[]Ï[‹OLOV×NÚYŠË™[˜ÛÜÝ\™J^Û]\Ë™[˜ÛÜÝ\™K[
‹•ÊK[
‹“
K[
‹’L
KÏ[ŠÛ
‹™œ›Û
KO]‹œÝÛ™OØNšO]‹œÝÛ™OÕK˜\Ú\Ž•K˜œšXÚËO[
‹
NÚYŠK˜›Þ
K\Ì‹Ë^Ì‹K‹KJKK˜›Þ
JÜÌ‹Ë^Ì‹K‹KJKK˜›Þ
KË^
ÞKK‹KJK‹™œ›ÛØ[OOHLJ^Û]Ï[
‹™Ø]_LŠNÚK˜›Þ
KJ
ÝÊKÍË
]ÊKÌ‹K‹KJKK˜›Þ
JÊ
ÝÊKÍË
]ÊKÌ‹K‹KJ__ZYŠË™Ø]]Ø^J^Û]\Ë™Ø]]Ø^K[
‹ÊK[
‹š
K[
‹ŠKÏYËX‹ÌŠÛ
Ë™[˜ÛÜÝ\™OË™œ›Û
NÚK˜›Þ
KË‹
‹Ž‹‹K˜\Ú\ŠKÜÊKK
Þ
‹Ž‹Ë‹JKËœ™[YYœÈOOHLI‰ŠZ™[YY‘˜XÙJKš˜[Xˆ‹K\
‹ŒÍKÊØ‹Ì‹ÊØ‹Ì‹
‹ŒË
‹ŒË
‹ŽÜÙYY›ZÙYYÙŠË›˜[YJJÌßJKZ™[YY‘˜XÙJKš˜[Xˆ‹JÜ
‹ŒÍKÊØ‹Ì‹ÊØ‹Ì‹
‹ŒË
‹ŒË
‹ŽÜÙYY›ZÙYYÙŠË›˜[YJJÍJKZ™[YY‘˜XÙJKÚ[™Ù\ÚÈ‹K
Þ
‹MKÊØ‹Ì‹ÊØ‹Ì‹
‹
‹
‹ŒËÜZ[‹KÙX\Ž‹KKžˆ‹ËŒŒŽM‹ŽL—JJKKœ]XY
ÙK\
‹Œ‹
ËŒKÊØ‹ÌŠËŒ—KÙJÜ
‹Œ‹
ËŒKÊØ‹ÌŠËŒ—KÙJÜ
‹Œ‹
Þ
‹MKÊØ‹ÌŠËŒ—KÙK\
‹Œ‹
Þ
‹MKÊØ‹ÌŠËŒ—KËÙKËL×KK™\šÊKOSX]›X^
K
KË™[˜ÛÜÝ\™OË™œ›Û
ËOXŠ_ZYŠË™YT[ÛŠ^ÛOSX]›X^
KYT[ÛŠKKËÊJKËO[
Ëœ[Û‹
_Y[ÙHYŠËœ[ÛŠ^Û]\Ëœ[Û‹[
‹ÊK[
‹š
K[
‹LŠKÏ[
‹™Ø]_
KOYËX‹Ì‹O\Ë™ÝX›OÖË[
Ë™ÝX›JKÌ‹
Ë™ÝX›JKÌ—N–ÌKOVË\Ì‹‹‹‘K™›]X\
O–Ô‹TËÌ‹ŠÔËÌ—JKÌ—KÏ^K›[™ÝLŽÙ›ÜŠ]LÔK›[™ÝÔŠÏLŠ^Û]^VÔ—KÏ^VÔŠÌWKWËUYJÊ
×ÊKÌ‹OTŒ	‰”ËÏTOOL	‰‹šÛ
‹š
N”OO]É‰‹šÛ
‹šŠNžÏROÞ
‹N‘ÎÚYŠKŒJXÛÛ[YNÛ]]‹[™š[š\ÚYÓ[
‹˜˜]\ÏÍ
J•ËÞ“[
‹˜˜]\ÏÍ
KO]‹[™š[š\ÚYØ‹XŠ‹ŒŽ
•ËÞ˜Š‹ÌŽÚYŠOÚK˜›Þ
‹KŠ‹ŽË‹K˜\Ú\ŠNšK™œ\Ý[J‹K‹‹KË‹K˜\Ú\‹JKRI‰ˆ]‹[™š[š\ÚY	‰œËœ™[YYœÈOOHLI‰›Z™[YY‘˜XÙJKËœ™[YYœÉ‰œËœ™[YYœËœ[ÛŸœÛZ]H‹‹JØ‹Ì‹JÖKÌ‹‹ËÜÚYNŠOOLËLNŒJJŠËœ™[YYœÉ‰œËœ™[YYœËœÝØ\ËLNŒJKÙYY›ZÙYYÙŠË›˜[YJJÔ‹ÛÙœËœ™[YYœÉ‰œËœ™[YYœË™ÛÙÜ›ÝÛŽœËœ™[YYœÉ‰œËœ™[YYœË˜Ü›ÝÛ‹‹‹Š‹™›YÜÏÞÙÜ›ÛÝ™\Î–ÖËŒŒMKŒŽWKËÌMKÎWWKÜ›ÛÝ™\ÕÜ‹ŽMßNžßJ_KKžˆ‹ËŒËŒ‹ŽMËŽMJK‹[™š[š\ÚYÜÊK‹
ÕËKOÓ•‹OØŠ‹Ž–KJKRI‰‹™›YÜÊY›ÜŠ]ˆÙ–ËKŒKŒWJSKœ\Ú
ÐŠÓ
ž‹ŠÛ
JWJNÚYŠOOL	‰‹œ˜[\
^Û]PKX‹Ì‹Ï[
‹œ˜[\“
KSX]›Z[Š
‹œ˜[\’
KÊKÏP‹S
‹ŒÌ‹ÙOPŠÓ
‹ŒNOVÒË—KYOVØÙK—KOVØÙK
Ö—KOVÒË
Ö—K™OVÒË‹Z×K	OVØÙK‹Z×K]VÊÊØÙJKÌ‹
Ö
‹ŒË‹ZÊ‹Œ×NÚKœ]XY
KK	K™K]K˜œšXÚÊKKšJKK™K]K˜œšXÚÊKKšJYKK	K]K˜œšXÚÊ__Y›ÜŠ]ˆÙˆJ^Û]YJÔ‹Ï]‹™Ø]RÛ
‹™Ø]R
Nž
‹Œ‹]‹™ÛÜ•ÏÛ
‹™ÛÜ•ÊN”Ê‹MK]‹™ÛÜ’Û
‹™ÛÜ’
N—Ê‹ÌŽÚK˜›Þ
KÊÛ
ŠKŠ‹ŽL‹ËKK˜\Ú\ŠKÜÊK
×ËKÊÛ
ŠKŠ‹ŽL‹ŠKš
K
ËŒKJØŠ‹ŠËŒ‹‹ÊK]‹[™š[š\ÚY	‰œËœ™[YYœÈOOHLI‰Š

OOžÛ]ÏJÊÛ
ŠKS
KÌ‹™PJØŠ‹ŽÙ›ÜŠ]ÈÙ–ËLKWJ[Z™[YY‘˜XÙJKš˜[Xˆ‹
ÚÊŠÌŠÚËÌŠK™‹™‹ËË‹ÜÙYY›ZÙYYÙŠË›˜[YJJÎ
ÚßKKžˆ‹ËŒŒ‹ŽL‹ŽNJNÛZ™[YY‘˜XÙJKÚ[™Ù\ÚÈ‹
Ð‹™‹™‹ÊÛ
ŠKÊÛ
ŠKËP‹ÜZ[‹KÙX\Ž‹KKžˆ‹ËŒ‹ŒL‹ŽMŽJ_JJ
KK[™\Š
Ð‹JØŠ‹‹
JKËK™\šÊ_Y›ÜŠ]ÚYÔ‹W[ÙˆK™[šY\Ê
J[Z[š[˜ÙY›YÜÝY™ŠK‹‹™›YÒ‹š
ŒKŒ‹Y
NÛOSX]›X^
K
KËOXŸZYŠË›Ø™[\ÚÜÊY›ÜŠ]ˆÙˆË›Ø™[\ÚÜÊ^Û]YJÛ
‹™
K[ŠÛ
‹™ŸÊK[
‹š
J‹ŒNÚK˜›Þ
ŠŒKKŠŒKK
KŒŠKKK™Ü˜[š]JKK™œ\Ý[J
Û
KŒŠK‹‹Š‹‹Š‹‹
‹š
J‹ŽLËYJˆØŒÙ˜HŠKK™\šÊKZØ™[\ÚÑ˜XÙ\ÊK
Û
KŒŠK‹Š‹‹
‹š
J‹ŽLË‹šÚ[™ÊKKœš[™Ê
Û
KŒŠJÛ
‹š
J‹ŽLËZJŠ‹‹Š‹ŠKZJŒ‹ŒŠK
‹š
J‹ŒËYJˆÙŽØHŠKÛX]•K˜œ›Ûž™_J_ZYŠË˜ÛÛÜÜÚJY›ÜŠ]ˆÙˆË˜ÛÛÜÜÚJ^ÚYŠË›^Ü’Ú[™ÜÊ^ØØ\™S^ÜÛÛÜÜÝ\ÊKJÛ
‹™
KŠÛ
‹™ŠK
‹š
K‹œÝ[™[™ÊNØÛÛ[YNß[]YJÛ
‹™
K[ŠÛ
‹™ŸËŒŠK[
‹šM
KÏQYJˆØŒÎÍÎŠKOQYJˆÎYØMŽŠNÚK˜›Þ
[
ŽJK

K
ŒŠKŠ‹ŒÍKK™Ü˜[š]KÊKK˜›Þ

Û
KJK
Ë
K
KŠKŠ‹ŒËËK™Ü˜[š]JKK˜›Þ

ØŠ‹Œ‹
Û
ŠK
Ë
K
‹ŠKŠ‹ŒKËK™Ü˜[š]JKK™œ\Ý[J
ØŠ‹ŒÍ[
ŽJK
ËŠK
KŽJK
‹ÊK
KJKŠ‹ŒÌ‹ËK™Ü˜[š]JKK˜›Þ

ØŠ‹‹[
Ž
K
KÊK
KÊKŠ‹ŒLËËK™Ü˜[š]JKK™œ\Ý[J
ØŠ‹ÎK[
Ž
K
KJK
KJK
ÊK
ÊKŠ‹ŒMËKK™Ü˜[š]J_ZYŠË˜ÛÝ\
^Û]\Ë˜ÛÝ\[
‹“
K[
‹•ÊK[
‹Ø[L
KÏ[
‹˜ÛÛL
KO[
‹˜ÛÛŸJNÙ›ÜŠ]HÙ–ËLKWJZK˜›Þ
JÞJŠÌŠÛ
JJKË\Ì‹
‹ŒŠK‹KK˜\Ú\‹ŠK›
ŠI‰œËœ™[YYœÈOOHLI‰›Z™[YY‘˜XÙJKœ™YÚ\Ý\œÈ‹Ë\Ì‹JÞJŠÌŠÛ
‹ŒJJKJÞJŠÌŠÛ
‹ŒJJK‹ÛŽ˜›
JOÌÎŒ‹ÙYY›ZÙYYÙŠË›˜[YJJÌŒ
Þ_KKžŠNÚYŠËZ\œ[ÒÚ[ÜÚÊ^Âˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆÛÛœÝZ\ÛOYJÜÚYJ›
K
Kœ›ÛYË[

NÂˆ›ÜŠ]›ÝÏLÜ›ÝÏNÜ›ÝÊÊÊ^ÂˆÛÛœÝÙ[\Yœ›Û[
›ÝÊËŒ
NÂˆ˜JKZ\ÛKÙ[\‹
KJK
NJK‹Ë	ÛÜ[‰ÊNÂˆYŠ›ÝÏ
ZK˜›Þ
Z\ÛKÙ[\‹[
ËJK
KŒŠK
JK
ËŒJKKK˜\Ú\‹ŠNÂˆBˆBˆZYŠË™YT[ÛŠ^Âˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^Âˆ›ÜŠ]ÛÛLØÛÛØÛÛ
ÊÊ\˜JKJÜÚYJ›
ËŽJØÛÛ
ŒMJKË[
KŽ
KKË‹Ë	ÙYKXÛÛ\ÜÚ]IÊNÂˆK˜›Þ
JÜÚYJ›
LKJK
ÔËË[
K
K
MÊK

K
K
KKK˜\Ú\ŠNÂˆBˆZYŠË˜[[›ÙU\œ˜XÙJ^Âˆ›ÜŠ]Y\LÝY\ŽÝY\ŠÊÊ^ÂˆÛÛœÝžYË\
Û
KŽJÝY\ŠŒËJNÂˆ›ÜŠ]ÛÛLØÛÛŽØÛÛ
ÊÊ\˜JKJÊÛÛL‹JJ›
ËŒÍJKž‹KË‹Ë	ØY	ÊNÂˆK˜›Þ
K
ÔËž‹
ŒŒJK
‹Œ
K
KŒŒ
KKK˜\Ú\‹ŠNÂˆBˆ[]O]‹œ›ÝÜßNÙ›ÜŠ]OLÞONÞJÊÊY›ÜŠ]ÈÙˆ‹œÚY\ßËLKWJ^Û]]‹˜ÛÛßÚYŠTŠXÛÛ[YNÛ]YJÝÊŠÌ‹[
ËJK^J›
JJNÙ›ÜŠ]ÏL×ÏŽ×ÊÊÊ\˜JKËJÊËJJœÔ‹KË‹Ë‹šÚ[™˜YŠ_ZYŠ‹˜ÛÛÊY›ÜŠ]HÙˆ‹œÚY\ßËLKWJ^Û]Ï[

ÊKLJJJÌ‹JKYJÞJŠÌŠÛ
JK]ËÌŠNÚK˜›Þ
‹
ÔËË\Ì‹Ë
K
KKK˜\Ú\‹ŠKK[™\Š‹
ÔËË\Ì‹ËKK˜\Ú\Š_ZYŠ‹˜˜XÚÉ‰ŠK˜›Þ
K^Í[
ÊKË\
Û
JKÌ‹[
ŠK
‹ŒŠK‹JKK˜›Þ
JÞÍ
Û
ÊKË\
Û
JKÌ‹[
ŠK
‹ŒŠK‹JJK‹˜[\‰‰šK˜›Þ
KË\
‹K
ÊK
ÊK
K
KKK˜\Ú\ŠK‹›X[[Z\ÚJ^Û]O]‹›X[[Z\ÚKÏ^KœÚY_LK[
K•ÊK[
K“
KÏ[
K’
KYJÝÊŠÌ‹T‹Ì‹[
KJJKYË\Ì‹O^K˜ÛÛßNÚK˜›Þ

ÝÊ”Š‹ŒN‹Š‹Ë‹K˜\Ú\‹JKÜÊK
ÝÊ”Š‹ŒN
×Ë‹Š‹JNÛ]ÏS]Ê”Š‹ŒÎÙ›ÜŠ]ÏLÕÏNÕÊÊÊ\˜JKË‹UÌŠÊÊËJJ•ÒK
ÍJKÊ‹Ž‹‹Ëš]ÜˆŠNÚK˜›Þ
ÊÝÊ”Š‹Œ
×Ê‹Ž‹‹Š‹
KŒŠKKK˜\Ú\‹ŠKK[™\ŠÊÝÊ”Š‹Œ
×Ê‹Ž‹‹Š‹KK˜\Ú\ŠNÙ›ÜŠ]ÏLÕÏKLNÕÊÊÊZK˜›Þ
Ë‹UÌŠÊÊÌJJ•ÒK
JKÒK[
KŠKÊ‹ŒÌ‹KK˜\Ú\Š_YËO\XÛÛœÝ™X\”Ý\ZKœ›[™Ý™X\–YÎÚYŠËœ[ÛŒŠ^Û]\Ëœ[ÛŒ‹[
‹ÊK[
‹š
K[
‹
KÏ[
‹™Ø]_ŠKOYËX‹ÌŽÙ›ÜŠ]ˆÙ–ËLKWJ^Û]JTÊKÌ‹ÏYJÔŠŠËÌŠÕÌŠKU[
‹˜˜]\ÏÌ‹JNÚK™œ\Ý[JËK‹Š‹Í‹K˜\Ú\‹JKÜÊKË
ÞKŠ‹ÍJKËœ™[YYœÈOOHLI‰ˆ\Ëœ™X\^\É‰›Z™[YY‘˜XÙJKœÛZ]H‹ËJØ‹Ì‹JØŠ‹ŒÍËÜÚYN”‹ÙYY›ZÙYYÙŠË›˜[YJJÎL
Ô‹ÛÙœËœ™[YYœÉ‰œËœ™[YYœË™ÛÙKKžˆ‹ËŒËŒ‹ŽMËŽMJ_[]O^
‹ËOTÊ‹MKÏQJ‹ÌŽÚK˜›Þ
KKÊÛ
ŠKŠ‹ŽKKKK˜\Ú\ŠKÜÊKK
ÑKKÊÛ
ŠKŠ‹ŽKŠKš
KK
ËŒKJØŠ‹JËŒ‹KËÊKK[™\ŠK
ÝËJØŠ‹KK
JKËK™\šÊKOSX]›X^
K
KËOXŸZYŠË˜ÛÛÛ›˜YJ^Û]\Ë˜ÛÛÛ›˜YK[
‹“
K[
‹˜ÛÛ
K[
‹˜ÛÛŸKŠKÏ[
‹™Ø\LŠKO]‹›ŸÎÙ›ÜŠ]HÙ–ËLKWJ^Ù›ÜŠ]OLÞONÞJÊÊ\˜JKJÑJ”ËÌ‹ËJJËJJœÐK‹‹Ë›Ü[ˆŠNÚK˜›Þ
JÑJ”ËÌ‹
ÞË\Ì‹ŠŒ‹Œ‹
KŽ
KKK˜\Ú\‹ŠKK˜›Þ
JÑJŠËÌŠÛ
JJKË\Ì‹
ŠK
‹MKKK˜\Ú\‹Š_[OSX]›X^
K
Û
ŠJKËO\ZYŠËš[
^Û]\Ëš[[
‹•ÊK[
‹‘
K[
‹’
KÏ[
‹˜ÛÛ‹’
‹ŽŠKO[
‹˜ÛÛŸK
KOYË^Ì‹O[
‹ŒŠKÏ]‹›ž]‹›ž‹\ÝÎÚK˜›Þ
K\ÌŠÛ
KŒŠKK
‹
K‹^KKK˜\Ú\ŠKK˜›Þ
JÜÌ‹[
KŒŠKK
‹
K‹^KKK˜\Ú\ŠKËœ™[YYœÈOOHLI‰ˆ\Ëœ™X\^\É‰–ËLKWK™›Ü‘XXÚ
ÏO›Z™[YY‘˜XÙJKœ™YÚ\Ý\œÈ‹KJÚÊœÌ‹JÚÊœÌ‹‹^KÛŽŒËÙYY›ZÙYYÙŠË›˜[YJJÌÌ
ÚßKËžŠJKK˜›Þ
KË^
Û
KŒŠK
‹
K‹^KKK˜\Ú\ŠKKœ]XY
ÙK\ÌŠÛ
‹JK
ËŒ‹Ë^
Û
‹JWKÙJÜÌ‹[
‹JK
ËŒ‹Ë^
Û
‹JWKÙJÜÌ‹[
‹JK
ØŠ‹ËË^
Û
‹JWKÙK\ÌŠÛ
‹JK
ØŠ‹ËË^
Û
‹JWKËÙKË^MKK™\šÊNÛ]Ï]‹›˜]™NÙ›ÜŠ]LÓÎÓ
ÊÊ^Û]YK\ÌŠÊ
ËJJ•OWÉ‰“X]˜XœÊ‹YJO
ËÊKÌ‹ÏWÉ‰ˆRI‰“X]˜XœÊ‹YJO
ËÊKÌŠÕ
ŒKŒO×Ë˜YŸŽ’O×Ë›Ž”ŽÙ›ÜŠ]ÏLÕÏÎÕÊÊÊ^Û]YËJÊËJJžÑÎÚYŠË™\Û˜Q›Ü˜[
^Û˜]]™Q\Û˜PÛÛ[[ŠKYK‹‹KË‹
ÕÊNØÛÛ[YNß\˜JK‹‹OÛ
Ë˜ÛÛŸKŽ
NKOÛ
Ë˜ÛÛ
N”Ë‹ËOÈ›Ü[ˆŽ‹šÚ[™›Ü[ˆŠ__ZYŠÊ^Û][
ËÊJÕ[
Ë’
NÚK˜›Þ
K
ÔËK‹TË^KKK˜\Ú\ŠNÙ›ÜŠ]HÙ–ËLKWJY›ÜŠ]ÏLÑÏŽÑÊÊÊZKœ]XY
ÙJÒJ“ÌŠÒJ‹Œ‹
ÔÊÛ
KJKËJÊËŒŠJžÍ—KÙJÒJ“ÌŠÒJ‹Œ‹
ÔÊÛ
KJKËJÊËŽ
JžÍ—KÙJÒJ“ÌŠÒJ‹Œ‹
Ð‹^K[
KJKËJÊËŽ
JžÍ—KÙJÒJ“ÌŠÒJ‹Œ‹
Ð‹^K[
KJKËJÊËŒŠJžÍ—KËÙK
ÔËWKK™\šÊNÚK˜›Þ
K
Ð‹^KK
Û
JKK‹K˜\Ú\‹JKK[™\ŠK
Ð‹^KKKK˜\Ú\ŠKK˜›Þ
K\ÍSÍ
ÔËKÌ‹SÌ‹K‹K˜\Ú\‹JKK˜›Þ
JÜÍ
ÓÍ
ÔËKÌ‹SÌ‹K‹K˜\Ú\‹JKK[™\ŠK\ÍSÍ
ÔËKÌ‹SÌ‹KK˜\Ú\ŠKK[™\ŠJÜÍ
ÓÍ
ÔËKÌ‹SÌ‹KK˜\Ú\ŠKK˜›Þ
K
ÔË[
K
KÊÛ
ŒŠK
‹
K
K
KKK˜\Ú\ŠKOSX]›X^
KŠ_Y[ÙHK˜›Þ
K
Ø‹^KKK‹K˜\Ú\‹JKK[™\ŠK
Ø‹^KKKK˜\Ú\ŠKK˜›Þ
K
ÔËË[
JK
ŠK‹^KTËKK˜\Ú\ŠKÜÊKK
Ø‹KJKOSX]›X^
KŠNÚYŠ‹œØÜ™Y[Š^Û]\Ë™ÝX›OÖË[
Ë™ÝX›JKÌ‹
Ë™ÝX›JKÌ—N–ÌNÙ›ÜŠ]LÐËLNÐŠÊÊ^Û]OYK\ÌŠÊŠËJJ•ÏRJÕÏJJÑÊKÌŽÚYŠœÛÛYJO“X]˜XœÊËJJÕŠJO
‹ŠJ^ÚK˜›Þ
JÕ
‹ŒKË[
ŠK
‹ŒN
K
KŠ‹‹JKK˜›Þ
ËU
‹ŒKË[
ŠK
‹ŒN
K
KŠ‹‹JNØÛÛ[Y_ZK˜›Þ
ËË[
ŠKPJŒK‹
KŒŠK
‹œØÜ™Y[’‹’
‹
KKK˜\Ú\‹ŠKËœ™[YYœÈOOHLI‰ˆ\Ëœ™X\^\É‰›Z™[YY‘˜XÙJKœ™YÚ\Ý\œÈ‹ËËËPJŒK‹PJŒK‹
‹œØÜ™Y[’‹’
‹
KÛŽŒKÙYY›ZÙYYÙŠË›˜[YJJÍL
ÐŸKKžˆ‹ËŒKŒKŽMKŽM×J__ZYŠ‹œ›ÛÙ’Ú[ÜÚÊ^Û]]‹œ›ÛÙ’Ú[ÜÚËYJÛ
™
KOYË[
™ŠKÏ[
ßL
KÏ[
šJNÚYŠš]Ü”\š[Y]\Š^ÂˆÛÛœÝ˜\ÙO]
Û
˜˜\ÙR
ËÌ
NÂˆ›ÜŠ]OLØOØJÊÊY›ÜŠ]LØØŠÊÊZYŠOOOLOOLOOOLßOOLÊBˆ˜JKŠÊKÌËKJJ‘Ë˜\ÙKJÊ‹ÌËKJJ‘Ë
ŒÎ
KË‹Ë	Ù[™\˜KZ]Ü‰ÊNÂˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆK˜›Þ
ŠÜÚYJ‘ËÌ‹˜\ÙJÕËK
JKÊÛ
ÊK
ÍŠK‹K˜\Ú\ŠNÂˆK˜›Þ
‹˜\ÙJÕËJÜÚYJ‘ËÌ‹Ë
JK
ÍŠK‹K˜\Ú\ŠNÂˆBˆY[ÙH›ÜŠ]Õ‹W[Ù–ÖËLKLWKÌKLWKËLKWKÌKWWJ\˜JKŠÕŠ‘ËÌ‹
ØŠÛ
KŽ
KJÖJ‘ËÌ‹
JKË‹Ëš]ÜˆŠ_YËO^Y›ÜŠ]ˆÙˆËš[›™\Ÿ×J^Û][
‹•ÊK[
‹‘
K[
‹’
KÏYË^ÌŽÚYŠK˜›Þ
KË‹‹K˜\Ú\‹JKÜÊKK
Ø‹ËJKËœ™[YYœÈOOHLI‰ˆ\Ëœ™X\^\É‰–ËLKWK™›Ü‘XXÚ
ÏO›Z™[YY‘˜XÙJKœ™YÚ\Ý\œÈ‹ËJÚÊœÌ‹JÚÊœÌ‹‹ÛŽ˜›
JOÌÎŒ‹ÙYY›ZÙYYÙŠË›˜[YJJÍŒ
ÚÊÝ‹‘KËžŠJK‹™ÛÜˆOOHLJY›ÜŠ]HÙˆË™ÝX›OÖË[
Ë™ÝX›JKÌ‹
Ë™ÝX›JKÌ—N–ÌJQš
KJÐK
ËŒKÊËŒ‹
ÊKX]›Z[ŠŠ‹MK

JKÊNÙËO^ZYŠËšÚ[ÜÚÜÊY›ÜŠ]ˆÙˆËšÚ[ÜÚÜÊ^Û]YJÛ
‹™
K[ŠÛ
‹™ŠK[
‹ßŠNÚK˜›Þ
ŠÛ
JKŠÛ
JK
Ž
KJNÙ›ÜŠ]ÔËW[Ù–ÖËLKLWKÌKLWKËLKWKÌKWWJ\˜JK
ÔÊ˜‹Ì‹ŒË
Û
Ž
K
ÐJ˜‹Ì‹ŒË
JK
‹šJK‹Ë›Ü[ˆŠNÚK˜›Þ

Û
Ž
JÛ
‹šJKŠÛ
ŠKŠÛ
ŠK
Ž
KJ_ZYŠËœÜ[ž\ÊY›ÜŠ]ˆÙˆËœÜ[ž\Ê^ÂšYŠËœ˜[P]™[YI‰ˆZK[\SÝ™\šY]Ê^ÂˆØ\™RØ\›˜ZÔ˜[JKJÛ
‹™
KŠÛ
‹™ŠKX]œÚYÛŠ]‹™
_JNÂˆÛÛ[YNÂŸB›]YJÛ
‹™
K[ŠÛ
‹™ŠKSX]œÚYÛŠ]‹™
_KÏ]
Û
KŒJNÚK˜›Þ

‹ŒŠK
ŠK
KŒJKKK˜\Ú\‹ŠKK™œ\Ý[JXŠ›
ŒŠKË
Ë
K
KJK
‹ŠK
KŒJK
KŒJK‹K˜\Ú\ŠNÙ›ÜŠ]HÙ–ËKKWJZK˜›Þ

ØŠ›
KŠKË
Û
JK
K
K
ŒÎ
K
ŒÌŠK‹K˜\Ú\ŠNÚK˜›Þ

ØŠ›
KŒJKÊÛ
ŽJK
ŽJK
KŒJK
KŒJK‹K˜\Ú\ŠKK™œ\Ý[J
ØŠ›
KŒJKÊÛ
KŒŠK
KŒJK
KŒJK
JK
ÊK
ÍJKKK˜\Ú\Š_ZYŠËœÛÛ
^Û]\ËœÛÛYJÛ
‹™
K[ŠÛ
‹™ŠK[
‹ÊKÏ[
‹™
NÙ›ÜŠ]ÐKKK×[Ù–ÖÌTËÌ‹ŠÛ
KŒŠK
KŒŠWKÌËÌ‹ŠÛ
KŒŠK
KŒŠWKËX‹Ì‹
KŒŠK×KØ‹Ì‹
KŒŠK×WJZK˜›Þ

ÐK[
KJK
ÑKKË
KŽJKKK˜\Ú\‹ŠNÚKœ]XY
ÜX‹Ì‹[
JKTËÌ—KÜ
Ø‹Ì‹[
JKTËÌ—KÜ
Ø‹Ì‹[
JK
ÔËÌ—KÜX‹Ì‹[
JK
ÔËÌ—KYJˆÌÙ˜MˆŠKÜMKKKœÙXJ_ZYŠËœÝ]YJ^Û]\ËœÝ]YKYJÛ
‹™
K[ŠÛ
‹™ŠK[
‹š
KÏQYJˆÙNL™ˆŠNÚK˜›Þ

ŽJK
ŽJK
JKKK˜\Ú\ŠKK™œ\Ý[J
Û
JKŠ‹ŒÍŠ‹ŒŒ‹Š‹ŒŠ‹ŒMËŠ‹ÎËK˜Ø\Ú[™ÊKK˜Þ[[™\Š
Û
JJØŠ‹ÎŠ‹ŒKŠ‹ŒŠ‹ŒMËËK˜Ø\Ú[™ÊNÛ]OXŠ‹Œ‹O]
Û
JJØŠ‹Ž‹O^XŠ‹ŒKÏLMÙ›ÜŠ]LÔÎÔŠÊÊ^Û]T‹ÝÊ“X]”JŒ‹ÏJŠÌJKÝÊ“X]”JŒŽÚKšJÜKWKÜ
ÓX]˜ÛÜÊ
JKJÓX]œÚ[Š
JKWKÜ
ÓX]˜ÛÜÊÊJKJÓX]œÚ[ŠÊJKWKYJˆÙXÙ˜™ŠKÜKKLWKK˜Ø\Ú[™Ê__ZYŠËœ™X\^\Ê\›Ý]Sš[T™X\ŠK™X\”Ý\K™X\–‹Ëœ™X\^\ÊNÜ™]\›žÚZYÚŠ_’
JÙ›Yš[NžØÞ™KÞŽKY“Ì‹^™•ËÌ‹^Ž™“Ì‹LY›YŠ
_’
JÙ›Y
J‹ŽŒŽŒ__Y[˜Ý[ÛˆØÊJ^Û]OZKšYZKœ\™[Ú]_KV×KÏV×KV×KOV×KÏV×KÏYOŠ‹œ\Ú

K
KJKËKK^ßJOO˜ÊØZ[Š
OO˜XJKËK‹›ÜßßJK™ŽK˜[YN“KšY]ÎˆHSKŽ›
ËÌŠK›ÛÝ–Û
ÊKÌŠÌË
ÊKÌŠÌ×K‹‹ŸJNÚYŠOOOH›Y[\\ÈŠ^ØÊØZ[ŠKJOO“œ
KLŒÌKKLŒJK‹LŒÌKŽ‹LŒK˜[YNˆ—LÌŽLÌM×LÌ—LÌP—LÌ‘WNMŽWMWLÌLÌNWLÌ—LÌÌ×LÌÎH‹šY]ÎˆLXZ[ŽˆLŽ›
Œ
K›ÛÝ–Û
LŒJKÌŠÎK
LJKÌŠÎW_JKÊØZ[ŠKKŠOOŠœ
KLŒÌKKLŒJÛ
N
K
Î
K
MJKŠKÚZYÚ›

Kš[N›[JK‹LŒÌKŽ‹LŒKŽŒKÜ›Ý[™ˆLJNÛ]ÏJKJOO–ËLŒÌJÛ
JKLŒJÛ
JWNÙ›ÜŠ]ÛKK‹—[Ù–ÖËLMMÌMËŽË—LÌM—LÌÐWLÌŽWMÌÎ—LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎH‹Œ—KÌŒ‹LM‹ÌËŒËK—LÌM—LÌ—LÌP—LÌP—LÌWMÌÎ—LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎH‹WKÍLŒMÎŽL‹K—LÌÍ—LÌÍ—LÌL×MÌÎ—LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎH‹MWWJ^Û]ÔËWOYÊKJNØÊØZ[ŠKJOO“Ü
KËKK‹ŠK”ËŽK˜[YNžšY]ÎˆLŽ›
‹ÌŠK›ÛÝ–Û
ŠKÌŠÍ‹
ŠKÌŠÍ—_J_Y›ÜŠ]OLÛOŽÛJÊÊ^Û]OR
KJKR
KJKÜOYÊLŒ
ÓJÌMŒ]ŠŒŒ
ÛILÊŒÌ
NØÊØZ[Š‹ËJOOžÛ]OSX]›Z[ŠJ
KJ
Í
ÍŠJKKŒNÜ™]\›ˆ\
‹KLŠÝŠŒLŒŠÓJŒM‹
ÓJ‹ËŽ‹ŒÊKÚZYÚ›
ŠKš[N›[_KœŽžŽŒKÜ›Ý[™ˆLJ_Z
LÌ‹ŽLKŒŒL—LÌŽWLÌÑLÌWLÌM×LÌP—MÌÎ—LÌ‘WMLÌM×LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎWQ‘ŒLÌÌLÌÑ—LÌ×LÌMWLÌ×LÌP—Q‘ŒH‹ÛÜÎžØØ\Ú[™ÎˆˆØÙ˜˜ÎNŸ_JK
LŽËÍËN‹LKŒK—LÌŽWLÌÑLÌWLÌM×LÌP—MÌÎ—LÌ‘WMPÍMŒŽNLÌLÌNWLÌ—LÌÌ×LÌÎWQ‘ŒLÌÌLÌÑ—LÌ×LÌMWLÌ×LÌP—Q‘ŒH‹ÛÜÎžØ™[žÚNËLNM_KØ\Ú[™ÎˆˆØØØŽNMŸ_JK‹œ\Ú
ÚÚ[™ˆœ™XÝ‹‹NLŽŒžÎžŽŒMÌY›
Ì
KÛÙ›
LL
_JK‹œ\Ú
ÚÚ[™ˆœ™XÝ‹‹NŽ‹LLžŽLžŽÍY›
Ì
KÛÙ›
LL
_J_ZYŠOOOH˜˜Xž[ÛˆŠXÊØZ[›Z˜Xž[Û”]X^KŒ‹ŒKŽKÜ›Ý[™ˆLJNÊOOOH˜˜Xž[ÛˆŸOOOH˜˜Xž[Û—Ù›ÜŠI‰ŠËœ\Ú
ÚÚ[™ˆš[ž‹ˆLLNJKÜ
‹MMËMËÛXZ[ŽˆLJK‹œ\Ú
ÚÚ[™ˆœ™XÝ‹‹LYLËŽŒÌžÍKžŽŒMLY›
ŠKÛÙ›
ML
_JJNÛ]JKÏ^ßJOOžÛ]O[
Ý™ÛÜ‹œÚ[
KÓÝœ˜[\œÛÜKO]JÛ
ÝÌ
KÌŽÜ™]\›ˆÊØZ[Š‹
OOžžJ‹Ë˜˜\ÙVOÏÜKÙÛÜŽˆL‹‹™Ë›Üßß_JK™ŽK˜[YNˆ—LÌWLÌLWLÌQLÌŽWMNL×MÌ‘—MLÑŒ‹šY]ÎˆLXZ[ŽˆLŽ›
MŠKZYÚ›
LÊK›ÛÝ–Û
ÝÌ
KÌŠÌË
JÛK]JÛ
ÝÌ
KÌŠKÌŠÌ—K›ÛÝ]–Ù
K[
ÝÌ
KÌŠÓJÛJKÌ—K‹‹™ßJ_NÚYŠOOOIÛ]˜[ØØY\Ø\™XIÊXKœ\Ú
ÚÚ[™‰ÝÙ\Ý	ËŒ‹JNÂšYŠOOOIØ[^[™šXIßOOOIÙ\ÝšXÝØ[^[™šXWÚ\˜›Ý\‰Ê^ÂˆÛÛœÝÚ]OYOOOIØ[^[™šXIËXÚ]OÌLKMŒLKŒÍKXÚ]OËKŒŒŽ‹LËŽKØØ[OXÚ]OËŒL‹ŒLŽÂˆŠ‹ØZ[ŠY\ÚJOOœ\›ÜÒ\˜›Ý\“Y\Ú
Y\ÚŒMK‹ØØ[JKŽ‹ŽMZYÚ›
LÊJœØØ[K›ÛÝ–ËŽLŽL×K›ÛÝ]–Þ—K›ÛÝN‹KŒM_JNÂˆYŠXÚ]J\Ëœ\Ú
ÚÚ[™‰Ù[\ÙIËKKŽ‹LËÌžŽžŽŒKŒN‹ŒM_JNÂŸBšYŠOOH˜[^[™šXH‰‰™HOOH˜[^[™šXH‰‰™HOOH™\ÝšXÝØ[^[™šXWÚ\˜›Ý\ˆ‰‰ˆZKš\ÔÙXU›ÞXYÙI‰ˆZKš[™ÛÜ‰‰ˆZKœ\›ÜÔÚ]I‰ŠŠL‹LŽLŠKËœ\Ú
ÚÚ[™ˆ™[\ÙH‹ŒÌŽ‹LÌžŽL‹žŽŒŒN‹ßKÚÚ[™ˆ™[\ÙH‹ŽL‹Ž‹LÌžŒ‹žŽŒÍN‹ßKÚÚ[™ˆœ™XÝ‹Ž‹LMLžŒKŽžŽŒLÍ‹N‹_JKKœ\Ú
ÚÚ[™ˆ››Ü‹Œ‹MŸJJKOOOHŒMWÛYYÜÚ\‰‰ŠŠ‹MŽ
KËœ\Ú
ÚÚ[™ˆ™[\ÙH‹ŒŒŽŒMÌžLžŽŒMN‹ßKÚÚ[™ˆ™[\ÙH‹‹ŽŒNM‹žŒMžŽŒÌN‹ßKÚÚ[™ˆ™[\ÙH‹ŒŽŒLžŒŒžŽMKN‹Ž_JJKOOOHœ\›Ü×ØÛÝ\Š^Û]KKK[
ÝÌ
KÌŽÙŠËKÙ›ÛÝN‹KŒÜÎžÜÚÚ\XÚÎ–ËKKLW__JKËœ\Ú
ÚÚ[™ˆ™[\ÙH‹Œ‹ŽŒLžÌžŽŒN‹Œ_JKKœ\Ú
ÚÚ[™ˆ››Ü‹Œ‹MLŸKÚÚ[™ˆ™X\Ý‹ŸKÚÚ[™ˆÙ\Ý‹‹MÎJ_ZYŠOOOHœ\›Ü×Ý\œ˜XÙHŸOOOHœ\›Ü×Û[\›ˆŠ^Û]YOOOHœ\›Ü×Ý\œ˜XÙHÓÝ\œ˜XÙVN“Ý™Ø[\žVKOK[

KÏYOOOHœ\›Ü×Ý\œ˜XÙHÞÛØÝYÛÛŽˆL_NžÛ[\›ŽˆL_KOMNÙŠËKKÙš^YNKÜÎžÜ\Î™ß_JKËœ\Ú
Ø˜\ÙVNKËKŽ›K‘˜XÙN›JÛ
ÝÌ
KÌŸJ_YOOOHŒL×Ø[^ÜÙ\˜\][H‰‰ŠÊØZ[ŠJOO›ZÙ\˜\\Õ[\JJK‹MKKŽK˜[YNˆ—LÌ—LÌNWLÌLÌŽWLÌ‘WMÎMQWM‘—Q‘ŒMŒÐNMPŽPWMQNWMLM×Q‘ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
M
KZYÚ›
ŒŠK›ÛÝ–Í‹KË—K›ÛÝ]–ËMKKWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNËÊ›Z[[™X\šÜÌŠ‹ÙOOOH×Ûš\ÚXš\È‰‰˜ÊØZ[›Zš\ÚXš\Ð˜[šËL‹ŽKÜ›Ý[™ˆL›ÛÝ–ÌË—K›ÛÝN‹KŒ_JNÙOOOH×Ú]˜H‰‰ŠÊØZ[ŠJOO›ZŠNKKSX]”KÌ‹OO›Z]˜R]Ø[œÊKJJK‹NK[

KŽK˜[YNˆ¸àãøàâ8àêxàk¹i)øà©8àï8àëøàï8àìùï©;ï"9i*ºfoyég¸àk¹ég¹gçøà ºjæ8àexàkù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›

KZYÚ›
ŠK›ÛÝ–Û
Ì
K
ŠWK›ÛÝ]–ËNK[
N
KWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×ÙY\ÜØH‰‰˜ÊØZ[›ZY\ÜØTÚÜËŒÍ‹Ž‹MÜ›Ý[™ˆL›ÛÝ–ÌLKKWK›ÛÝN‹KŒJNÙOOOH×Ú™X™[Ø˜\šØ[‰‰ŠÊØZ[ŠJOO›Z™X™[˜\šØ[
KËKMJKËK[
ÍJKŽ‹MK[
MÌ
K˜[YNˆº e¸àj¸à¢ùllxà®8à©øàæxàêøàîøàä8àêøàªøàêøàj8à¨¸àèxàìøàk¹i)ùég¹«¯È‹šY]ÎˆLXZ[ŽˆLŽ›
ML
KZYÚ›
L
K›ÛÝ–ÌMLLK›ÛÝ]–ËMLLK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ü›ØYÞ™]YÛXH‰‰ŠÊØZ[›Z™]YÛXTÜ[‹ŽKKŽKÜ›Ý[™ˆLJKÊØZ[›Z™]YÛXUÙ\Ý‹LÍŽKÜ›Ý[™ˆL›ÛÝ–ÌŒËÍWK›ÛÝN‹KŒ_JKÊØZ[›Z™]YÛXQX\ÝLKŽKÜ›Ý[™ˆL›ÛÝ–ÌŒKÍWK›ÛÝN‹KŒ_JJNÙOOOH×Ü\™Ø[[Ûˆ‰‰ŠÊØZ[ŠJOO›ZŠMŠÛ
Í
KX]”KÌ‹OO›Z\™Ø[[Û[\ŠKJJKŒMŠÛ
Í
KŽ˜[YNˆ¸à¯8à©¸à®xàk¹i)ùékyháûï"8àæ¸àêøà«8àè¸àìûï"H‹šY]ÎˆLXZ[ŽˆLŽ›

KZYÚ›
L
K›ÛÝ–Û

K

WK›ÛÝ]–ÌMŠÛ
Í
KK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ø[šÞ\˜H‰‰ŠÊØZ[ŠJOO›ZŠËKM‹[
Í
KX]”KÍOO›Z[šÞ\˜U[\JKJJKËKŽ‹M‹[
Í
K˜[YNˆ¸à¨¸à©¸à¬8à®xàâ8à©xà®xàj8àëxàï8àç¸àk¹ég¹«¯ûï"8à¨¸àìøà«xàéxàê{ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
ÍŠKZYÚ›
NJK›ÛÝ–Û
ŠK
ŠWK›ÛÝ]–ÍËKM‹[
Í
WK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ù[X\ØÝ\È‰‰ŠÊØZ[ŠJOO›Z[X\ØÝ\Ò\]\ŠKËKMË[
JJKËKŽ‹MË[
JK˜[YNˆ¸àé¸àå8àá¸àêøàîøàà8àç¸à®xà¬xàã8à®xàk¹ég¹gçûï"9ég¹«¯ù§+9/døàkù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›

KZYÚ›
ŠK›ÛÝ–Û
L
K
ŒŠWK›ÛÝ]–ÍËKMË[
JWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×ØÞ\™[™H‰‰ŠÊØZ[ŠJOO›ZŠMŠÛ
ŒŠK[
Ì
KSX]”KÌ‹OO›ZÞ\™[™V™]\ÊKJJKŒMŠÛ
ŒŠKŽ‹[
Ì
K˜[YNˆ¸à¯8à©¸à®xàk¹i)ùég¹«¯ûï"9i%¸àk¹b%ù§ìxàkù`$¸à£8àgøào¸ào»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
ŠKZYÚ›
MÊK›ÛÝ–Û
LŠK
ÍŠWK›ÛÝ]–ÌMŠÛ
ŒŠK[
Ì
WK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Û\\È‰‰ŠÊØZ[ŠJOO›ZŠËLJÛ
L
KOO›Z\\Ð\˜Ú
KJJKËŽŒLJÛ
L
K˜[YNˆ¸à®øàåøàá¸à¨øàçøà©¸à®xàîøà®øà©¸à©øàêøà®xàk¹fæúghºe ;ï"9kî9¬åxàkù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
LÊKZYÚ›
MÊK›ÛÝ–Û
M
K
M
WK›ÛÝ]–ÍËLJÛ
L
WK›ÛÝN‹ŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ø\[YXH‰‰ŠÊØZ[ŠJOO›Z\[YXPØ\™ÊKËKLËLË[
MŒ
JKËKŽ‹LË[
Œ
K˜[YNˆ¸à¨¸àäxàèxà©8à¨¸àk¹b%ù§ìyi)ú`&¸à¢ˆ‹šY]ÎˆLXZ[ŽˆLŽ›

KZYÚ›
LŠK›ÛÝ–Û

K
ŽJWK›ÛÝ]–ÍËKLË[
Ž
WK›ÛÝN‹ŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ø›ÜÝ˜H‰‰ŠÊØZ[ŠJOO›ZŠËKLŠÛ
ÌŠKX]”KÌ‹OO›Z›ÜÝ˜UX]™JKJJKËKŽŒLŠÛ
Œ
K˜[YNˆ¸àç8à®xàâ8àêxàk¹b¡ùh-;ï":nä¸àa9ã¡9«i¹lª{ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
LŠKZYÚ›
ŒŠK›ÛÝ–Û
Œ
K

WK›ÛÝ]–ÍËKLŠÛ
ŒŠWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNËÊ›Z[[™X\šÜÌ‹Y[™
‹ËÊ›Z[[™X\šÜÌÊ‹ÙOOOHŒL×ÝX™\×ÝÙ\Ý‰‰ŠÊØZ[ŠJOO›ZX˜[’[ÊK[
L
KJK‹[
LML
KŽK˜[YNˆ¸àá¸àï8àæz)oùl®8àk¹llxàj8àáøàêøàîøàª8àêûï'xàä8àãøàê»ï":-çzfè¸àkùî+¹í!;ï"H‹šY]ÎˆLŽ›
Œ
KZYÚ›
Í
_JKÊØZ[ŠJOO›ZŠ[
Ì
KJÛ
ÌÌ
KSX]”KÌ‹OO’žJKKRÕÑTÕÕSTTËšXJJK‹[

KŽJÛ
ÌÌ
K˜[YNˆ¸àèxàáøà¨øàãxàâ8àîøàãøàå»ï"8àêxàèxà®øà®Lù.%º$k9éky«¯øà ¹kî9¬åxàkù£ª9k¦»ï"H‹šY]ÎˆLŽ›
L
KZYÚ›
ŠK›ÛÝ–Û
MÍJK
LJWK›ÛÝ]–Ë[
LL
KJÛ
ÌÌ
WK›ÛÝN‹Œ_JKÊØZ[ŠJOO›ZŠ[
ÌÌ
KK[
Œ
KSX]”KÌ‹OO’žJKKRÕÑTÕÕSTTËœ˜[Y\ÜÙ][JJK‹[
Î
KŽK[
Œ
K˜[YNˆ¸àêxàèxà®øà©¸àè;ï"8àêxàèxà®øà®L¹.%º$k9éky«¯øà ¹kî9¬åxàkù£ª9k¦»ï"H‹šY]ÎˆLŽ›
L
KZYÚ›

K›ÛÝ–Û
LL
K
Œ
WK›ÛÝ]–Ë[
L
KK[
Œ
WK›ÛÝN‹Œ_JKÊØZ[ŠJOO›ZŠ[

KKSX]”KÌ‹OO›ZY[[›Û”Ú]JKJJK‹[

KŽK˜[YNˆ¸àèxàè8àã¸àìøàk¹mê9`ãûï"8à¨¸àèxàìøàæ8àá¸àåÌù.%¸àk¹n©ù`ãûï"H‹šY]ÎˆLXZ[ŽˆLŽ›
Œ
KZYÚ›
N
K›ÛÝ–Û
Ì
K
Í
WK›ÛÝ]–Ë[
LŠKWK›ÛÝN‹Œ_JK‹[œÚY
‹œÜ

JJNÙOOOH×ÚÚ\™ØH‰‰ŠÊØZ[ŠJOO›ZŠËJÛ
ŒŠKLJÛ
ŠKSX]”KÌ‹OO›ZXš\Õ[\JKJJKËK[

KŽŒLJÛ
ŠK˜[YNˆ¸àä¸àäøà®xàk¸à¨¸àèxàìùég¹«¯ûï":e 8àkºe¤úf¥8àj:jæ8àexàkù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
ŠKZYÚ›
LŠK›ÛÝ–Û
ÌŠK

WK›ÛÝ]–ÍËJÛ
ÊKLJÛ
ŠWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ý[˜WÙ[ÙÙX™[‰‰ŠÊØZ[ŠJOO›ZŠËKLJÛ
ÊKX]”KOO›Z]ÜÚ\š\ÕÛXŠKJJKËKŽŒLJÛ

K˜[YNˆ¸àæ¸àâ8à­øàê¸à®xàk¹h¤ûï"9ég¹«¯øàk¹oh¸àk¹h¤ûï"H‹šY]ÎˆLXZ[ŽˆLŽ›
M
KZYÚ›

K›ÛÝ–Û
ŠK
ŠWK›ÛÝ]–ÍËKLJÛ
ŒŠWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH›XÛÜÛ\È‰‰ŠÊØZ[ŠJOO›Z\Þ]]ÛY™ŠK[
LL
KJK‹[
ML
KŽK˜[YNˆ¸àê¸àéxà¬øàçxàê¸à®xàkº)oøàk¹llxàk¹lªyê§ùh¤ûï"9£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
ŒŠKZYÚ›
LŒ
_JK‹[œÚY
‹œÜ

JK\[ÙˆÕ‘T•ÓÔ“Ö“Ó‘TÈOOH[™Yš[™Y‰‰“Õ‘T•ÓÔ“Ö“Ó‘TË›XÛÜÛ\É‰ŠÕ‘T•ÓÔ“Ö“Ó‘TË›XÛÜÛ\Ë›[™X^LLNÕ‘T•ÓÔ“Ö“Ó‘TË›XÛÜÛ\Ë›[™›Ý“X^MŒŠJNËÊ›Z[[™X\šÜÌËY[™
‹ËÊ›Z[[™X\šÜÍ
‹ÙOOOH˜[[›ÛÜÛ\È‰‰ŠÊØZ[ŠJOOŠÚZYÚ‹ŒKš[N›[JKŒMŠÛ
NŠKŽKJÛ
JKŽŒKÜ›Ý[™ˆL›ÛÝ–Û
M
K
MLŠWK›ÛÝ]–ÌMŠÛ
NŠKKJÛ
JWK›ÛÝN‹Œ_JKÊØZ[ŠJOO›ZŠMŠÛ
LŠKKKX]”KÌ‹OO›Z[[›ÙPÜ›ÜÜÊKJJKŒMŠÛ
NŠKŽKKŽ›
M
KZYÚ›
MŠ_JKÊØZ[ŠJOO›ZŠMŠÛ
LŠKKKX]”KÌ‹OO–JK
ŒŠKK[
MÌ
JJKŒMŠÛ
NŠKŽKJÛ
ŒŠK˜[YNˆ¸à¨¸àìøàá¸à¨øàã¸àª¸àçxàê¸à®xàk¹b¡ùh-;ï"9/cyïk¸àj9i)øàcxàexàkù£ª9k¦»ï"H‹šY]ÎˆLŽ›
LŠKZYÚ›
ŒŠK›ÛÝ–Û
N
K
N
WK›ÛÝ]–ÌMŠÛ
NŠKKJÛ
ŒŠWK›ÛÝN‹Œ_JKÊØZ[ŠJOO›ZŠMŠÛ
LŠKKKX]”KÌ‹OO›Z[[›ÙTÝ™Y]ÊKJJKŒMŠÛ
LŠKŽKK˜[YNˆ¸à¨¸àìøàá¸à¨øàã¸àª¸àçxàê¸à®xàk¹aìy¥âúe 8àîùb%ù§ìz(eú-ëøàîùfæù§+8àkº*&9oíy§ì{ï"9kî9¬åxàkù£ª9k¦¸à zemøàexàkùî+¹í!;ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
M
KZYÚ›
MŠK›ÛÝ–Û
MÌŠK
M
WK›ÛÝ]–ÌMŠÛ
MÍ
KKWK›ÛÝN‹Œ_JK‹[œÚY
‹œÜ

JJNÙOOOH›Y[\\È‰‰ŠÊØZ[ŠJOO›ZY[\\ÔZ
JK›
M
KŽ‹[
ÊK˜[YNˆ¸àèxàìøàåxà¨øà®xàk¸àåøà¯øàãùég¹«¯ûï":)oøàk¹n úe¤øàj9ceúe 8à ¹i)øàcxàexàkù£ª9k¦¸à ydj9hàxàkùî+¹í!;ï"H‹šY]ÎˆLŽ›
Œ
KZYÚ›
ŒJK›ÛÝ–Û
L
K
Í
WK›ÛÝ]–Ì[
N
WK›ÛÝN‹Œ_JK‹œÜXÙJK‹œÜ

JJNÙOOOHœ[›ÜÛ\È‰‰ŠÊØZ[ŠJOO›Z[›ÜÛ\Õ[\JKËK[

JKËKŽ‹[

K˜[YNˆ¸àäxàã¸àçxàê¸à®xàk¸àçøàìùi)ùég¹«¯øàj8àèxàêøà©8àâ8à¨¸àèxàìù`ãûï"9ég¹«¯øàkøà©8àå¸àìøàîøà®8àéxàä8à©8àêøàkº*&:/ì8àjøà¢8à¢ù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
ŠKZYÚ›
JK›ÛÝ–Û
MŠK
ÌŠWK›ÛÝ]–ÍËK[

WK›ÛÝN‹Œ_JK‹[œÚY
‹œÜ

JJNÙOOOHœÚ]ØWÛØ\Ú\È‰‰˜ÊØZ[ŠJOO›ZŠK
Û

KLJÛ
L
KX]”KOO’žJKKRÕPVQWÕSTJJKŽK
Û

KŽŒLJÛ
L
K˜[YNˆ¸à©¸àìøàè8àîøà©¸àä8à©8àà8àk¸à¨¸àèxàìùég¹«¯ûï"9oh¸àkù£ª9k¦¸à z-çzfè¸àkùî+¹í!;ï"H‹šY]ÎˆLŽ›
M
KZYÚ›
JK›ÛÝ–Û
MŠK
ŒŠWK›ÛÝ]–ÎK
Û

KLJÛ
ŒŠWK›ÛÝN‹Œ_JNËÊ›Z[[™X\šÜÍY[™
‹ËÊ›Z[[™X\šÜÍJ‹ÙOOOH˜[^[™šXH‰‰ŠÊØZ[ŠJOO›ZØY\Ø\™][SØ™[\ÚÜÊKLÌËÎŠKŒLÌËŽŒÎ‹˜[YNˆ¸àªøàª8à­xàë8à©¸àè8àk¹.£9§+8àk¸àª¸àæxàê¸à®xà«ûï"9í!ŒHxà ¹/cyïk¸àkùî+¹í!;ï"H‹šY]ÎˆLŽ›
M
KZYÚ›
ŒÊK›ÛÝ–Û
N
K
L
WK›ÛÝ]–ÌLÌËÎ—K›ÛÝN‹Œ_JKÊØZ[ŠJOO›ZšZÛÝ\ÔÙ\˜\][JKLLM‹MLJK‹LLM‹ŽŒMLK˜[YNˆ¸àêxà¬øàá¸à¨øà®xàk¹.&8àk¸à®øàêxàæ¸à©8àª¸àìûï"9ég¹«¯øàk¹iïøàkù£ª9k¦»ï"H‹šY]ÎˆLŽ›
Ì
KZYÚ›

K›ÛÝ–Û
L
K
ŠWK›ÛÝ]–ËLLM‹MLWK›ÛÝN‹Œ_JJNÙOOOH™[\[[™WÜWÜÞY[™H‰‰˜ÊØZ[›ZÞY[™P˜[šËŒKŽKÜ›Ý[™ˆLJNÙOOOH™[\[[™H‰‰Š‹œ\Ú
ÚÚ[™ˆÙ\Ý‹ˆLÌY›

KÛÙŒÌJKÊØZ[ŠJOO›Z]X˜™][]ØJKLNMKŒËMK
K‹LMLŽ‹MK˜[YNˆ¸à«øààøàæxàâ8àîøàª8àêûï'xàãøàëøàk¹lªyê§ùh¤ûï":)oùl®8à º-çzfè¸àkùî+¹í!;ï"H‹šY]ÎˆLŽ›
Ì
KZYÚ›
Œ
_JJNÊOOOHšØ\›˜Z×Ø[][ˆŸOOOHX™\ÈŠI‰\[ÙˆÕ‘T•ÓÔ“Ö“Ó‘TÈOOH[™Yš[™Y‰‰“Õ‘T•ÓÔ“Ö“Ó‘TËšØ\›˜Z×Ø[][‰‰“Õ‘T•ÓÔ“Ö“Ó‘TËšØ\›˜Z×Ø[][‹[\S[Ù[	‰ˆSÕ‘T•ÓÔ“Ö“Ó‘TËšØ\›˜Z×Ø[][‹[\S[Ù[›Ø™[\ÚÜÉ‰ŠÕ‘T•ÓÔ“Ö“Ó‘TËšØ\›˜Z×Ø[][‹[\S[Ù[›Ø™[\ÚÜÏVÞÙ‹NKŽ‹LMŒŒKßKÙŽKŽ‹LMŒŒKßKÙ‹M‹Ž‹LN‹ŒŽK‹Ú[™Îˆš]Ú\Ý]ŸKÙ‹Ž‹LN‹ŒŽK‹Ú[™Îˆš]Ú\Ý]ŸKÙŒŽ‹LŽL‹ŒÌ‹Œ‹Ú[™Îˆ][ÜÙLÈŸWJNËÊ›Z[[™X\šÜÍKY[™
‹ËÊ›Z[[™X\šÜÍŠ‹ÙOOOH×Ý\™H‰‰ŠÊØZ[ŠJOOŠÚZYÚ‹ŒKš[N›[JKŒMŠÛ
ŒL
KŽKJÛ
Ž
KŽŒKÜ›Ý[™ˆL›ÛÝ–Û
Ì
K
L
WK›ÛÝ]–ÌMŠÛ
ŒL
KKJÛ
Ž
WK›ÛÝN‹Œ_JKÊØZ[ŠJOO›Z\Ù›ÛYJKMŠÛ
ŒL
KKJÛ
Ž
KLN
KŒMŠÛ
ŒL
KŽKJÛ
Ž
K˜[YNˆ¸àá¸àéxàëxà®xàk¹êíºi«9h-;ï":emøàeyí!xà ¹d$xàcxàkù£ª9k¦»ï"H‹šY]ÎˆLŽ›
LŒ
KZYÚ›
M
_JKÊØZ[ŠJOO›ZŠMŠÛ
MÌ
KKKX]”KÌ‹OO›Z\™P\˜Ú
KJJKŒMŠÛ
MÌ
KŽKK˜[YNˆ¸àá¸àéxàëxà®xàkº*&9oíze 8àj9b%ù§ìz`dú-ëûï":jæ8àeyí!Œxà º-çzfè¸àkùî+¹í!;ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
MŠKZYÚ›
ŒJK›ÛÝ–Û
N
K
LÊWK›ÛÝ]–ÌMŠÛ
NMJKKWK›ÛÝN‹Œ_JK‹[œÚY
‹œÜ

JJNÙOOOHŒMWÙØ^˜WÜÜ‰‰˜ÊØZ[ŠJOO›ZØ^˜PÚ]JKMŠÛ
ÌÌ
KKJÛ
Œ
JKŒMŠÛ
ÌÌ
KŽKJÛ
Œ
K˜[YNˆ¸à«8à­¸àk¹å.¸àj8àç¸àêøàâ¸à®yég¹«¯ûï"9a¡¹h ¸à ¹iïøàkù£ª9k¦¸à z-çzfè¸àkùî+¹í!;ï"H‹šY]ÎˆLŽ›
LL
KZYÚ›
LŠK›ÛÝ–Û
ŒÌ
K
Œ
WK›ÛÝ]–ÌMŠÛ
ÌÌ
KKJÛ
Œ
WK›ÛÝN‹Œ_JNÙOOOH˜ÛÜÜ×ØÜ›ÜÜÜ›ØYÈ‰‰˜ÊØZ[ŠJOO›ZÛÜÜÔ™XÚ[˜Ý
[
NL
KKKK[
Ì
KRÕSTWÕ’QUÔË˜ÛÜÜÊK‹[
LŒ
KŽKK[
Ì
K˜[YNˆ¸à¬øàåøàâ8à®xàk¸àçøàìøàîøà©8à­øà®z)!ùd"9ég¹gçûï"9¬¬ùl®:-çzfè¸àj9i,xà£øà£8àgújæ8àexàkù£ª9k¦»ï"H‹šY]ÎˆLŽ›
Œ
KZYÚ›
N
K›ÛÝ–Û
L
K
ÌŠWK›ÛÝ]–Ë[
MŠKKK[
Ì
WK›ÛÝN‹KŒJNËÊ›Z[[™X\šÜÍ‹Y[™
‹ËÊ›Z[[™X\šÜÍÊ‹ÙOOOH×ÜÙ[Ú\È‰‰ŠÊØZ[ŠJOO›ZŠËKLJÛ

KX]”KOO’žJKKRÑRÒÐWÕSTJJKËKŽŒLJÛ

K˜[YNˆ¸àåøà®øàêøà«xà®xàk¸àâ8àâ9ég¹«¯ûï"9he:e 8àkùnaLHxàîújæ8àeLLˆxà ¸ànøàbøàkù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›

KZYÚ›
LÊK›ÛÝ–Û
ŠK

WK›ÛÝ]–ÍËKLJÛ
ÌŠWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×ØØ]X˜]]\È‰‰ŠÊØZ[ŠJOO›Z\ØØ\œY[
KËKLJÛ
ÍŒ
JKËKŽŒLJÛ
Œ
K˜[YNˆ¸àªøà¯øàä8àâ8àè¸à®xàk¹¥«ym%»ï":jæ8àeyí!Œxà º-çzfè¸àkùî+¹í!;ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
ML
KZYÚ›
Œ
_JK‹[œÚY
‹œÜ

JJNÙOOOH×Ý[Z\È‰‰ŠÊØZ[ŠJOO›ZŠËKLJÛ

KX]”KOO’žJKKRÒÐSP”ÒWÕSTJJKËKŽŒLJÛ
ŠK˜[YNˆ¸à¯øàêøàçøà®xàk¸àç¸àìøàâxà©xàê¸à®yég¹«¯ûï":emøàeyí!Íˆxàîùnayí!Œˆxà ¹he:e 8àkºjæ8àexàj9a¡z`ê8àk¹c.¹b!¸àkù£ª9k¦»ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
Í
KZYÚ›
MJK›ÛÝ–Û
Î
K
Î
WK›ÛÝ]–ÍËKLJÛ
ÍŠWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNËÊ›Z[[™X\šÜÍËY[™
‹ËÊ›Z[[™X\šÜË[YXØØJ‹ÙOOOH×ÛYXØØH‰‰Š

OOžØÛÛœÝÞMËKÞLLJÛ
RÓQPÐÐKœÛÝ]
NÙ›ÜŠÛÛœÝÙˆZYXØØR[ÊÞÞŠJ\‹œ\Ú

NØÊØZ[ŠJOO›ZYXØØTØ[˜ÝX\žJKÞÞŠKšÞŽšÞ‹˜[YNˆ¸à©8à®xàêxàï8àè9.éybcxàk¸àªøà¨¸àä;ï"9/'y¢oøàjøà¢8à¢ù£ª9k¦»ï&¹lbù¨.xàk¸àj¸àa9çìùfì¸àa8à zjæ8àeyí!H{ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
MŠKZYÚ›
JK›ÛÝ–Û
ŠK
ŠWK›ÛÝ]–ÚÞÞ‹[
ŠWK›ÛÝN‹KŒJNÛ‹[œÚY
‹œÜ

JNØÊØZ[ŠKÊOO›ZYXØØPØ[\
ËÞÞŠKËKŽKŽŒKÜ›Ý[™ˆLJNØÊØZ[Š
OOŠÚZYÚ‹ŒKš[N›[JKšÞŽšÞ‹Ž›
L
KÜ›Ý[™ˆLJ_JJ
NËÊ›Z[[™X\šÜË[YXØØKY[™
‹ËÊ›Z[[™X\šÜËYX\Ý
‹ÙOOOH×Ü[Y[XH‰‰Š‹œ\Ú
ÚÚ[™ˆ™[\ÙH‹ËK[
L
KŽ‹[
ÌÌ
Kž›
Ž
KžŽ›
MÌ
KY›
L
KÛÙ›
LŒ
_KÚÚ[™ˆ™[\ÙH‹ËJÛ
Ì
KŽŒLJÛ
ŽL
Kž›
ÌŒ
KžŽ›
ML
KY›
JKÛÙ›
LL
_JKÊØZ[ŠJOO›ZŠËKLŠÛ
ÌŠKX]”KÌ‹OO–JKK
JKËKŽŒLŠÛ
Œ
K˜[YNˆ¸àåxà¨øàêxàáøàêøàåxà¨øà¨¸àk¹b¡ùh-;ï"9n©ùn+yí!Œ8àîùæí9o¡9í!Lˆxà ¹í,:`ê8àkù© ¹åi{ï"H‹šY]ÎˆLXZ[ŽˆLŽ›
LŠKZYÚ›
ŒŠK›ÛÝ–Û
Œ
K

WK›ÛÝ]–ÍËKLŠÛ
ŒŠWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JKÊØZ[Š
OOŠÚZYÚ‹ŒKš[N›[JKËKŽKŽ›
Ì
KÜ›Ý[™ˆLJJNÙOOOH×ÙXØ˜][˜H‰‰Š‹œ\Ú
ÚÚ[™ˆ™[\ÙH‹‹[
Ì
KŽJÛ
L
Kž›
L
KžŽ›
L
KY›
ML
KÛÙ›
Î
_KÚÚ[™ˆ™[\ÙH‹‹[
L
KŽJÛ
Ì
Kž›
Î
KžŽ›
Ì
KY›
MÌ
KÛÙ›
Ì
_KÚÚ[™ˆ™[\ÙH‹‹[
L
KŽJÛ
L
Kž›
Ì
KžŽ›
Ì
KY›
L
KÛÙ›
Œ
_JKÊØZ[Š
OOŠÚZYÚ‹ŒKš[N›[JKËKŽKŽ›
LL
KÜ›Ý[™ˆLJJNËÊ›Z[[™X\šÜËYX\ÝY[™
‹ËÊ›Z[[™X\šÜËY˜\‹YX\Ý
‹ÙOOOH×Ø˜^š\˜H‰‰Š‹œ\Ú
ÚÚ[™ˆ™[\ÙH‹ËK[
L
KŽJÛ

Kž›
LŒ
KžŽ›
ŒŒ
KY›
N
KÛÙ›
ŒL
_KÚÚ[™ˆ™[\ÙH‹ËKŽ‹[
ÍŒ
Kž›

KžŽ›
Ì
KY›

KÛÙ›
Ì
_KÚÚ[™ˆ™[\ÙH‹ËK[
Ì
KŽJÛ

Kž›
LŒ
KžŽ›
L
KY›
JKÛÙ›
L
_JKÊØZ[Š
OOŠÚZYÚ‹ŒKš[N›[JKËKŽKŽ›
LL
KÜ›Ý[™ˆLJJNËÊ›Z[[™X\šÜËY˜\‹YX\ÝY[™
‹ÙOOOH×Ù\\Ý\È‰‰ŠÊØZ[ŠJOO›ZÙ[Ý\ÓXœ˜\žJLKKLÊKŒLKŽ‹M‹˜[YNˆ—LÌŒWLÌX—LÌŽWLÌŽWLÌ™WMM™Œ×M™ŽNNLŽ‹šY]ÎˆLXZ[ŽˆLŽ›
JKZYÚ›
MÊK›ÛÝ–ÍË×K›ÛÝ]–ÌLKM—K›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ú[XØ\›˜\ÜÝ\È‰‰ŠÊØZ[ŠJOO›ZX]\ÛÛ][JKKLM
KKŽ‹LM˜[YNˆ—LÌWLÌM—LÌ™LÌYLÌŽWNMÌWMYY—Y™ŒMŒØNMXŽXWMY˜NWMLM×Y™ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
ŒKŒ
KZYÚ›
ŠK›ÛÝ–ÌL‹LWK›ÛÝ]–ÍKLMK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×ÛY\›ÙH‰‰ŠÊØZ[ŠJOO›ZY\›ÙT\˜[ZYÊKÖÌ‹KKNKÌÌKKËËŒWKÌÍËMWKÍ‹ŽWKÍË‹KL—KÌŽKL‹K‹—KÍL‹K×WJKŒÎŽK˜[YNˆ—LÌLWLÌYLÌNLÌ™WMÌÎ—LÌ™WLÌLÌNWLÌ—LÌÌ×LÌÎWY™ŒMLÌM×LÌ™WMNL×MMÌÌY™ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
MŒ
KZYÚ›
Ž
K›ÛÝ–ÌM‹WK›ÛÝ]–ÌÎWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×ØZÜÝ[H‰‰ŠÊØZ[ŠJOO›ZZÜÝ[TÝ[YJKÖÌ‹KLË‹KKÍKMKKK×KÍ‹ŽLË‹KKŒWKÎ‹MKKËKWKÌË‹M‹ŽKŒ‹KŒ—KÍ‹Œ‹MË‹KKŽWJKKKŽ‹MK˜[YNˆ—LÌL—LÌY—LÌŽWLÌLLÌ™WMNL×MMÙ—LÌ™WMÍÙŒ×MÎLWY™ŒMŒØNMXŽXWY™ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
KŒ
KZYÚ›
L
K›ÛÝ–ÍKWK›ÛÝ]–ÍKKMWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOHX[š\×ÝÝÛˆ‰‰ŠÊØZ[ŠJOO›ZX[š\ÔÚ]JJKËKŽ‹LÌ˜[YNˆ—LÌÍ—LÌ—LÌÎLÌMWLÌØ—LÌŽWLÌ™WMLØÌ—NLL×LÌŽMÍLØH‹šY]ÎˆLXZ[ŽˆLŽŒÍ‹ŒZYÚ›
LŠK›ÛÝ–ÌÌWK›ÛÝ]–ÍËKLÌK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH›˜\›[Ý]\×Ù›Û[ÜÈ‰‰ŠÊØZ[ŠJOO›Z˜\›[Ý]\ÔÚ]JJKËKŽ‹LLK˜[YNˆ—LÌØWLÌX—LÌLLÌ˜×LÌÍ—LÌL×LÌŽWLÌ™WMLØÌ—NLL×LÌŽMÎMYWMMÙ—LÌ™WNMN‹šY]ÎˆLXZ[ŽˆLŽŽŒZYÚ›
LŠK›ÛÝ–ÍLLK›ÛÝ]–ÍËKLLWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH›˜]ZÜ˜]\È‰‰ŠÊØZ[ŠJOO›Z˜]ZÜ˜]\ÔÚ]JJKŽKŽ‹LŒ˜[YNˆ—LÌØWLÌM—LÌY—LÌNWLÌÍ—LÌL×LÌŽWLÌ™WLÌYWLÌXWLÌ×LÌL—MX˜WLÌ™WMÎMYWMMÙˆ‹šY]ÎˆLXZ[ŽˆLŽŒZYÚ›
M
K›ÛÝ–ÍLK›ÛÝ]–ÎKLŒK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH˜]šXš\×Ù[H‰‰ŠÊØZ[ŠJOO›Z]šXš\Ñ[TÚ]JJK‹KŽ‹LL˜[YNˆ—LÌL—LÌÎLÌXWLÌ×LÌŽWLÌ™WM™ÍMNÍY™ŒMŒØNMXŽXWY™ŒH‹šY]ÎˆLXZ[ŽˆLŽŒŒZYÚ›
M
K›ÛÝ–ÌÌÌK›ÛÝ]–Í‹KLLK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH˜ZÛÜš\È‰‰ŠÊØZ[ŠJOO›ZZÛÜš\ÔÚ]JJKËKŽ‹LM‹˜[YNˆ—LÌL—LÌŒ×LÌXWLÌŽWLÌ™WMYM—LÌ™WMÎMYWM˜˜™ˆ‹šY]ÎˆLXZ[ŽˆLŽŒÌ‹ŒZYÚ›
ÌŠK›ÛÝ–ÍÌK›ÛÝ]–ÍËKLM—K›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×Ú\›[ÜÛ\È‰‰ŠÊØZ[ŠJOO›Z\›[ÜÛ\ÔÚ]JJKËKŽ‹MŒ˜[YNˆ—LÌLÌX—LÌL—LÌLÌXWLÌŽWLÌ™WLÌÎLÌÎMÎMYWM˜˜™—LÌŽLÌÍ—LÌÎLÌNWLÌŽWLÌÍ—LÌMWLÌYLÌŒÈ‹šY]ÎˆLXZ[ŽˆLŽM‹ŒZYÚ›
Œ
K›ÛÝ–ÍÌK›ÛÝ]–ÍËKMŒK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOHšY\˜ZÛÛœÛ\È‰‰ŠÊØZ[ŠJOO›ZY\˜ZÛÛœÛ\ÔÚ]JJKŒ‹KŽ‹LŒ‹˜[YNˆ—LÌX—LÌ˜—LÌŒWLÌLLÌM—LÌL×LÌ™WMÎ—LÌŽLÌNLÌX—LÌX—LÌ—LÌ™WMNL×MMŽMNÌH‹šY]ÎˆLXZ[ŽˆLŽŒŒZYÚ›
LJK›ÛÝ–ÌÌÌK›ÛÝ]–Ì‹KLŒ—K›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOHš[[ÜÛ\È‰‰ŠÊØZ[ŠJOO›Z[[ÜÛ\ÔÚ]JJKËKŽ‹LM˜[YNˆ—LÌLÌXWLÌXWLÌLÌXWLÌŽWLÌ™WLÌXWLÌWLÌXWLÌŽWLÌYˆ‹šY]ÎˆLXZ[ŽˆLŽŒZYÚ›
ŒJK›ÛÝ–ÍLK›ÛÝ]–ÍËKLMK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOHšØ\˜[š\È‰‰ŠÊØZ[ŠJOO›ZØ\˜[š\ÔÚ]JJKËKŽ‹LŒ˜[YNˆ—LÌX—LÌNWLÌØ—LÌŽWLÌ™WMÍLWLÌŽMÎMYWM˜˜™ˆ‹šY]ÎˆLXZ[ŽˆLŽŒÌ‹ŒZYÚ›
LŠK›ÛÝ–ÍK›ÛÝ]–ÍËKLŒK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH˜Ø[›Ü\È‰‰ŠÊØZ[ŠJOO›ZØ[›Ü\ÔÚ]JJKËKŽ‹LÌ˜[YNˆ—LÌX—LÌÙWLÌLÌŽWLÌ™WLÌ˜—LÌNWLÌLÌŽWLÌ™WMÎMYWMMÙ—Y™ŒMŒØNMXŽXWY™ŒH‹šY]ÎˆLXZ[ŽˆLŽŒŽŒZYÚ›
LŠK›ÛÝ–ÌÍKÍWK›ÛÝ]–ÍËKLÌK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOHœÛ[XZ\×Ú\›Z[ÝH‰‰ŠÊØZ[ŠJOO›ZÛ[XZ\ÔÚ]JJK‹Ž‹LK˜[YNˆ—LÌ×LÌÎLÌX×LÌWLÌMLÌŽWLÌ™WLÌYWLÌXWLÌ×LÌL—LÌ™WMÎMYWM˜˜™—Y™ŒMŒØNMXŽXWY™ŒH‹šY]ÎˆLXZ[ŽˆLŽŒÌ‹ŒZYÚ›
LÊK›ÛÝ–ÌÌK›ÛÝ]–Í‹LWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH›[Ûœ×ÜÜœ\š]\È‰‰ŠÊØZ[ŠJOO›ZÜœ\š]\ÔÚ]JJKŒMŽ‹LL‹˜[YNˆ—LÌL—LÌŒ×LÌŽWLÌ˜—LÌLÌX—LÌWLÌMWLÌXWLÌÍ—LÌŽWLÌ™WLÌ˜—LÌNWLÌLÌŽWMÎMYWM˜˜™—LÌŽMÎˆ‹šY]ÎˆLXZ[ŽˆLŽŒŒZYÚ›

K›ÛÝ–ÌÌÌK›ÛÝ]–ÌMLL—K›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH×ÜÙ[]XÚXH‰‰ŠÊØZ[ŠJOO›Z™Z\™\Ú\”Ú]JJK‹Ž‹LL‹˜[YNˆ—LÌLÌM×LÌ˜×LÌ˜—LÌL—LÌX—LÌÌLÌ×LÌ˜×LÌX—LÌ™WMMØÙWMNÌWLÌŽLÌ˜—LÌX×LÌM—LÌYLÌL—LÌ™WMYXÌ×MNYˆ‹šY]ÎˆLXZ[ŽˆLŽŒÌ‹ŒZYÚ›
LÊK›ÛÝ–ÍÌK›ÛÝ]–Í‹LL—K›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOHŒL×ØÝ\×Üš]™\ˆ‰‰ŠÊØZ[ŠJOO›ZYÜš\Ó[™[™ÔÚ]JJKŽ˜[YNˆ—LÌÍ—LÌL×LÌŒLÌXWLÌŽWLÌ™WMYLÌŽNŒYˆ‹šY]ÎˆLXZ[ŽˆLŽŒÌ‹ŒZYÚ›
LŠK›ÛÝ–ÍÌK›ÛÝ]–ÍK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÙOOOH˜Ý\Ú\Ûˆ‰‰ŠÊØZ[ŠJOO›ZÝ\Ú\Û•Ø[Ú]JJKŒŽK˜[YNˆ—LÌY—LÌÍ—LÌ×LÌWLÌNWLÌŒ×LÌ™WMMØÙWMNÌWY™ŒMŒØNMXŽXWY™ŒH‹šY]ÎˆLXZ[ŽˆLŽŒŒZYÚ›
M
K›ÛÝ–ÌŒÌK›ÛÝ]–ÌWK›ÛÝN‹KŒJK‹[œÚY
‹œÜ

JJNÚYŠOOOH˜Ý\Ú\Û—Ú]Ø[ˆŸOOOH˜Ý\Ú\Û—Ú]Ø[—Ù\ÈŠ^Û]YOOOH˜Ý\Ú\Û—Ú]Ø[ˆÎN›
ØK™\
JËNØÊØZ[ŠKÊOO’JKËJK™[
ØK™\
KÌ‹ŽK˜[YNˆ—LÌ‘—LÌ×LÌQ—LÌ—LÌMLÌ—LÌQLÌŽWLÌNWLÌ×Q‘ŒLÌ—LÌŽWLÌQLÌ×LÌ‘WMNL×LÌL—LÌ×LÌÌWQ‘ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
ŠKZYÚ›
ÍÊK›ÛÝ–Û
ØK™\
KÌŠÛ
Œ
K
ØK™˜XØYR[ŠJÌ×K›ÛÝN‹KŒJ_ZYŠOOOHœ[^\˜WØ™[ØÛÝ\Š^Û]LLJÛ
‹•ÊKÌŠÛ
ŠKOMK[
‹™ÛÜ–ŠNØÊØZ[ŠËJOO‘Ü
ËKJK™ŽK˜[YNˆ—LÌWLÌ×LÌP—MÎMQWM‘ˆ‹šY]ÎˆLXZ[ŽˆLŽ›
Ì
KZYÚ›
ŒJK›ÛÝ–Û
‹•ÊKÌŠÍ
‹“
KÌŠÌ×K›ÛÝN‹KŒJKÊØZ[ŠËKJOO•œ
ËKKJK™ŽKŽŒKÜ›Ý[™ˆLJ_ZYŠOOOHœ[^\˜WØ™[Ü›ÛÙˆŠ^Û]OMK[
‹™ÛÜ–ŠJÛ

KÏK[
‹œ›ÛÙ–JNØÊØZ[ŠKJOO‘Ü
KËKKKÜ\ÎžÜ›ÛÙŽˆL__JKËKŽK˜[YNˆ—LÌWLÌ×LÌP—MÎMQWM‘ˆ‹šY]ÎˆLXZ[ŽˆLŽ›
Ì
KZYÚ›
ŒJKš^YN™ßJKÊØZ[ŠKJOO•œ
KËKKK

OO™ÊKËKŽKŽŒKš^YN™ßJKËœ\Ú
Ø˜\ÙVN™ËËKŽK\Ù\ˆLJ_ZYŠOOOH™[\[[™WÚÚ[H‰‰ŠËœ\Ú
ÚÚ[™ˆÙ\Ý‹ŒM_JKÊØZ[ŠJOO‘ÞJ‹Œ‹KJK‹LŒŽK˜[YNˆ—LÌQ—LÌÐ×LÌLMÎMQWM‘ˆ‹šY]ÎˆLXZ[ŽˆLŽ›
ÍŠKZYÚ›
MÊK›ÛÝ–Û
JK
ŠWK›ÛÝ]–ËLMWK›ÛÝN‹ŒŸJJKOOOHœ]˜WÚÚ^›™Z‰‰ŠÊØZ[ŠJOO•žJËKK
KËKŽ‹L‹˜[YNˆ—LÌL—LÌP—LÌ—LÌÑ—LÌWLÌÑQ‘ŒLÌWLÌÎLÌNWQ‘ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
M
KZYÚ›
\’
K›ÛÝ–ÍÌK›ÛÝ]–ÍËK—K›ÛÝN‹KŒJKÊØZ[ŠJOO•ÞJJKËKŽKŽŒKÜ›Ý[™ˆLJJKOOOH˜ØY\Ø\™XWÝX]™H‰‰ŠÊØZ[ŠJOO–JKKJK‹JÛ
JKŽK˜[YNˆ—LÌP—LÌNLÌWLÌP×LÌL—LÌ‘WMLŽ×MNÍ‹šY]ÎˆLXZ[ŽˆLŽ›
L
KZYÚ›
Œ
K›ÛÝ–Û
Œ
K
Œ
WK›ÛÝ]–ËKWK›ÛÝN‹KŒJKKœ\Ú
ÚÚ[™ˆÙ\Ý‹‹[
MJ_JJKOOOH˜Y[XWÛ›ÜÙØ]H‰‰˜ÊØZ[ŠJOO–^JËKKKJKËKŽ‹KK˜[YNˆ—LÌL—LÌNLÌPWLÌL—LÌ—LÌP—LÌLÌÎLÌPWLÌ×LÌÐWLÌ‘WMLÌM×NMN‹šY]ÎˆLXZ[ŽˆLŽ›
Œ
KZYÚ›
œ˜›ÙJK›ÛÝ–ÌÌŒ—K›ÛÝ]–ÍËKK›ÛÝN‹KŒJKOOOH˜[[ØÚØÛÛÛ›˜YH‰‰ŠÊØZ[ŠJOO”^JKLLŒLÌ
KËKŽK˜[YNˆ—LÌL—LÌŒ×LÌÍ—LÌL×LÌPWLÌQLÌL—LÌ‘WMLŒM×MÑŒWMNL×NLPWLÌH‹šY]ÎˆLXZ[ŽˆLŽ›
M
KZYÚ›
KJK›ÛÝ–ÌL‹MK›ÛÝ]–ÍËKWK›ÛÝN‹KŒJK‹œ\Ú
ÚÚ[™ˆ™X\Ý‹ŒY›
Œ
KÛÙ›
Œ
_JJKOOOH˜[[ØÚÙ\™H‰‰ŠÊØZ[ŠJOOœ^JËKKKJKËKŽ‹LN˜[YNˆ—LÌÌLÌWLÌÑLÌ‘WLÌL—LÌLÌQLÌŒ×MÎMQWM‘—Q‘ŒMŒÐNMPŽPWMQNWMLM×Q‘ŒH‹šY]ÎˆLXZ[ŽˆLŽ›
Ž
KZYÚ›
ŠK›ÛÝ–ÌK›ÛÝ]–ÍËKM—K›ÛÝN‹ŒŸJKÊØZ[ŠJOO–žJJKËKŽKŽŒKÜ›Ý[™ˆLJJKK[\S[Ù[	‰ˆZKš[™ÛÜŠ^Û]ZK[\S[Ù[OY›Ê
KÏYžÏÍËKOYž™ÏÌËKOYš[ÛK]K“
‹N›KSX]›Z[ŠK“Ì‹
N
JNØÊØZ[Š‹
OO’žJ‹ËK
K™ËŽ“K˜[YN™›˜[YKšY]ÎˆLXZ[ŽˆLŽ“X]›Z[ŠK•Ë
LÌ
JKÌ‹ZYÚK’›ÛÝ–ÝK•ËÌŠÌ‹K“ÌŠÌKWK›ÛÝ]–ÙËK]K“ÌŠËWK›ÛÝN™™›ÛÝOÏËKŒJKÊØZ[Š
OOŠÚZYÚŒš[N›[JK™ËŽ›JÌÌŽŒKÜ›Ý[™ˆL›ÛÝ–ÓX]›X^
K•ËÌ‹M
KŽK›ÛÝ]–ÙËJÌÌ—K›ÛÝN™™›ÛÝOÏËKŒJK›[™	‰œËœ\Ú
›[™
_ZYŠOOOHœÚ]ØWÛØ\Ú\È‰‰˜ÊØZ[ŠJOO›ZÚ]ØPYÚ\›ZJKK[
M
JKŽKŽ‹[
M
K˜[YNˆ—LÌL—LÌŒLÌP—LÌ—LÌ‘WMPÐNWMPÍÌWLÌŽNLM×MPL×MŒ‹šY]ÎˆLXZ[ŽˆLŽ›

KZYÚ›
ÎJK›ÛÝ–Û

K
LŠWK›ÛÝ]–ÎK[
N
WK›ÛÝN‹Œ_JKOOOH™Ú^˜WÜ]X]HŠ^Û][
ŒÌŒÊKÌŽÚÜ
‹KKY‹KYÛXZ[ŽˆL™X\ŽˆLJK‹œ\Ú
ÚÚ[™ˆ™X\Ý‹ŒÌY‹[
Î
KÛÙ›
MŒ
_J_ZYŠOOOHœØ\\X\˜WØÛÝ\Š^Û][
LJKOMËKÏKŒKYÌŽØÊØZ[ŠKŠOO“œ
KK‹ËÛ™X\ŽˆLJKKŽ™Ë˜[YNˆ—LÌŽLÌM×LÌ—LÌP—LÌ‘WNMŽWMWLÌLÌNWLÌ—LÌÌ×LÌÎH‹šY]ÎˆLXZ[ŽˆLŽ›
Œ
KZYÚ›
Œ‹JK›ÛÝ–Û
LŒJKÌŠÌËÌŠÌ—K›ÛÝN‹KŒJKÊØZ[ŠK‹
OOŠœ
KK‹ÊÛ
N
K
Î
K
MJK
KÚZYÚ›

Kš[N›[JKKŽ™ËŽŒKÜ›Ý[™ˆLJNÛ]OJKŠOO–ÝJÛ
JKÊÛ
ŠWNÙ›ÜŠ]ÓK‹‹×[Ù–ÖËLMMÌMËŽË—LÌM—LÌÐWLÌŽWMÌÎ—LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎH‹Œ—KÌŒ‹LM‹ÌËŒËK—LÌM—LÌ—LÌP—LÌP—LÌWMÌÎ—LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎH‹WKÍLŒMÎŽL‹K—LÌÍ—LÌÍ—LÌL×MÌÎ—LÌ‘WLÌLÌNWLÌ—LÌÌ×LÌÎH‹MWWJ^Û]ÐKWO[JKŠNØÊØZ[ŠKÊOO“Ü
KKËKÊKKŽ‘K˜[YN˜‹šY]ÎˆLŽ›
ÌŠK›ÛÝ–Û

KÌŠÍ‹

KÌŠÍ—_J_\‹œ\Ú
ÚÚ[™ˆ™X\Ý‹ŒY‹[
Ì
KÛÙ›
M
_J_ZYŠZKš[™ÛÜŠ[Z™X[Ú]Q]Z[ÊKÊNÛ]V×NÝž^Û]HZKš[™ÛÜ‰‰\[ÙˆÚ[™ÝÏH‰‰Ú[™ÝË”‘PSÔÐÐSWÐPÒÑ“ÔÉ‰Ú[™ÝË”‘PSÔÐÐSWÐPÒÑ“ÔÖÙWNÔYÙŠ
_×N–×_XØ]Ú

^ÔV×_Y›ÜŠ]ˆÙˆŠ^ÚYŠ‹šÚ[™OOH˜™[ŠXÊØZ[ŠËJOO‘Ü
Ë‹žK‹žŠK‹žŽ‹ž‹˜[YN‹›˜[YKšY]ÎˆLXZ[ŽˆLŽ›
Ì
KZYÚ›
ŒJK›ÛÝ–Û
L‹JJÌK
L‹JJÌW_JKÊØZ[ŠËKJOO•œ
Ë‹žK‹ž‹JK‹žŽ‹ž‹ŽŒKÜ›Ý[™ˆLJNÙ[ÙHYŠ‹šÚ[™OOH[\HŠ^Û]OY›Ê‹›[Ù[
KÙÏSX]˜ÛÜÊ‹œ›Ý
OÌN‹LNØÊØZ[ŠËJOO›ZŠË‹ž‹ž‹‹œ›ÝOO’žJKK‹›[Ù[
JK‹žŽ‹žŠÜÙÊ“X]›Z[ŠK“Ì‹
N
JK˜[YN‹›˜[YKšY]ÎˆLXZ[ŽˆLŽ“X]›Z[ŠK•Ë
LÌ
JKÌ‹ZYÚK’›ÛÝ–ÝK•ËÌŠÌ‹K“ÌŠÌKWK›ÛÝ]–Ð‹ž‹žŠÜÙÊŠK“Ì‹KJWK›ÛÝN‹KŒJ_Y[ÙHYŠ‹šÚ[™OOHX]™HŠXÊØZ[ŠËJOO–JË‹žK‹žŠK‹ž
Û
JKŽ‹ž‹˜[YN‹›˜[YKšY]ÎˆLXZ[ŽˆLŽ›
L
KZYÚ›
Œ
K›ÛÝ–Û
M
K
M
WK›ÛÝ]–Ð‹ž
Û
L
K‹ž—K›ÛÝN‹KŒJNÙ[ÙHYŠ‹šÚ[™OOH™Ø]HŠXÊØZ[ŠËJOO›ZŠË‹™‹™‹OO–^JKËKKKJJKËJÐ‹™Ž‹KJÐ‹™‹˜[YN‹›˜[YKšY]ÎˆLXZ[ŽˆLŽ›
Œ
KZYÚ›
œ˜›ÙJK›ÛÝ–ÌM‹WK›ÛÝ]–ÍËJÐ‹™‹™‹LWK›ÛÝN‹KŒJ_\™]\›žÚ][\Î›‹[™œËYÎœ‹ÙXN˜K™[ÝÎ›ß_Y[˜Ý[ÛˆZŠ‹ÞÞ‹›Ý›Š^Û]ÏX‹œ›[™ÝœÏX‹›Z™[YYœÏØ‹›Z™[YYœË›[™ÝŒY›ŠŠ_ßKÏSX]˜ÛÜÊ›Ý
KOSX]œÚ[Š›Ý
NÚYŠ‹›Z™[YYœÊY›ÜŠ]\œÎÚ‹›Z™[YYœË›[™ÝÚŠÊÊY›ÜŠ]Ùˆ‹›Z™[YYœÖÚ—K˜ÛÜ›™\œÊ^Û]TÌKTÌ—NÔÌO[Þ
Þ
˜Ë^ŠœKÌ—O[ÞŠÞ
œJÞŠ˜ßY›ÜŠ]\ÎÚ‹œ›[™ÝÚŠÏLÊ^Û]X‹œÚ—KX‹œÚŠÌ—KžX‹›–Ú—KžX‹›–ÚŠÌ—NØ‹œÚ—O[Þ
Þ
˜Ë^ŠœK‹œÚŠÌ—O[ÞŠÞ
œJÞŠ˜Ë‹›–Ú—O[ž
˜Ë[žŠœK‹›–ÚŠÌ—O[ž
œJÛžŠ˜ß\™]\›žÚZYÚœ‹šZYÚš[N›[™XXÛÛŽœ‹˜™XXÛÛŸ_Y[˜Ý[ÛˆÚ
KJ^ÚYŠZKš][\Ë›[™Ý
\™]\›ˆ[Û][™]È˜ËV×KÏV×NÙ›ÜŠ]ˆÙˆKš][\Ê^Û]O\‹™š^YOÏÊ‹™Ü›Ý[™Ì™J‹ž‹žŠKKŒJKÏ\‹˜Z[
KJ_ßNÛËœš[I‰œËœ\Ú
Ëœš[JK‹šY]ÏÛ‹œ\Ú
Û˜[YNœ‹›˜[YKXZ[ŽˆH\‹›XZ[‹œ‹žŽœ‹ž‹N˜KZYÚ›ËšZYÚ‹šZYÚLŽœ‹œŸL™XXÛÛŽ›Ë˜™XXÛÛŸ[JN›Ë˜™XXÛÛ‰‰›‹œ\Ú
Þœ‹žŽœ‹ž‹N˜KZYÚ›ËšZYÚŽœ‹œ‹™XXÛÛŽ›Ë˜™XXÛÛŸJ_\™]\›ˆËœÛÜ

‹JOO˜Kš
˜K˜^\‹š
œ‹˜^
KÙÙ[ÛY]žN™Ù[ÛY]žJ
K][\Î›‹™š[\ŠOœ‹›˜[YJK™XXÛÛœÎ›‹™š[\ŠOœ‹˜™XXÛÛŠK›X\
Oœ‹˜™XXÛÛŠKš[\ÎœËœÛXÙJMŠ__Y[˜Ý[ÛˆÜ
J^Û]O[™]È˜ÎÙ›ÜŠ]ÙˆJ^ÚYŠ™\Ù\
^Û]O]˜˜\ÙVKÏQYJˆØÙHŠKOQYJˆÍ™ØMÈŠKOQYJˆØÎXŒÎÈŠKQYJˆÙÍXˆŠNÙK˜›Þ
žK[
JKž‹ŒŒ
JKKŒKËKœX˜›KÊNÙ›ÜŠ]LÜLÜ
ÊÊ^Û]R
JKR

K
NÙK˜Þ[[™\ŠžML
Þ
LŒKKŒ‹žŠÌLŒ
ØŠLŒŠÞ
ŒMŠÞ
ŒM
JØŠ
KËKKœX˜›J_Y›ÜŠ]LÜÌÜ
ÊÊ^Û]R
LÊKR

ËŠKÏR

ŒËMÊKO]žMLŒ
Þ
ŒO]ž‹LŒ
ØŠLŒÚYŠX]˜XœÊK]ž
OÌ	‰“X]˜XœÊK]žŠOÌ
XÛÛ[YNÛ]OTÏ‹ŽMÙK˜›Þ
KKKŒ‹K
LŠÔÊŒÌ
K
LŠÞ
ŒŠK
OÌMJÔÊ
KOÝŽ“K›X\
ÏOÊŠŽJËŒM
˜ŠJKK˜\Ú\Š_Y›ÜŠ]LÜÌÜ
ÊÊ^Û]]ž‹LL‹\
ŒËÙK˜Þ[[™\ŠžMÌ\
Œ‹KKŒ‹
Œ
Ýž‹M‹
MJK

K
KJK‹K˜\Ú\Š_XÛÛ[Y_[]]˜˜\ÙVKÏQYJˆÌ˜ÍXÍˆŠKQYJˆØÙ˜ŽMŠKOQYJˆÎYÎŠKÏQYJˆØÎXÎMˆŠKÏQYJˆÙØØŒˆŠKLMLÙ›ÜŠ]OLÝOŽÝJÊÊY›ÜŠ]ÏLÙÏŽÙÊÊÊ^Û]OXO“X]œÚYÛŠŠJ“X]œÝÊX]˜XœÊŠK‹ŒŠJšO[JKÙŠŒ‹LJK[J
JÌJKÙŠŒ‹LJK[JËÙŠŒ‹LJK[J
ÊÌJKÙŠŒ‹LJNÙKœ]XY
Ýž
ÓK‹[
KŒŠKžŠÜKÝž
Ý‹‹[
KŒŠKžŠÜKÝž
Ý‹‹[
KŒŠKžŠÞKÝž
ÓK‹[
KŒŠKžŠÞKËÝž‹MLž—KKœÙXJ_[]JKËKK‹
OOžÛ]ÏSš
KŽ
K›X\

ÐKWJOO–ÐJ›KJ“WJNÙKœš[™ÊK‹[
‹ŒŠKËË›X\

ÐKWJOO–ÐJŒKŒKJŒKŒWJKËŠÛ
‹ŒŠKÛX]žØ\ÛÛœ‹Ø\X]•KœX˜›_J_NÙ
žMžŠÌM‹Í‹
ŠKKKœX˜›JK
žMLŒžŠÌLLŒÌ
KŠKKKœX˜›JKK˜›Þ
žM‹[
JKžŠÌÌÌ
ŒŠKMŒ
KŽJKYJˆØÌØŒŽˆŠKKœX˜›KŠKK˜›Þ
žLÌ‹[
KŒŠKžŠÎLŒŒ
KJK‹KœX˜›KŠKK˜›Þ
ž
ÍMŒ‹[
KŒŠKžŠÍLŒLŒŒ
KJK‹KœX˜›KŠNÙ›ÜŠ]OLÝOŒÝJÊÊ^Û]ÏR
KÊKOR
JËLJKOR
JŒËJK]žLLÌ
ÙÊŒNL]žŠÍÌLŠÛJŒÌ[
MŠÓJ
K[
MŠÙÊŒÍ
KÏ[O‹ŽLËO[
ŠÓJŠÏÌŒL
JNÙK˜›Þ
‹ŠÛ
ŒÊK‹KÏØÎ›Ë›X\
OO‘JŠŽ
ËŒMŠ“JJKÏÕK˜\Ú\Ž•KœX˜›J_YK˜›Þ
ž
ÌŒL‹[
JKžŠÌÌN
MŠK
KŽ
KYJˆØÌØŒŽˆŠKKœX˜›KŠ_\™]\›ˆK™Ù[ÛY]žJ
_]˜\ˆX[šY›Ü›H™XÍS[ÛVÌM—NÂ[šY›Ü›H™XÍS[Û–ÌM—NÂ[šY›Ü›H[S[Û“ŽÂ[šY›Ü›H™XÌÈTÝ[‘\ŽÂ™›Ø]ZÛXŠ™XÌÈ‹›Ø]Ë™XÌÈ™XÌÈ[›Ý]›Ø][›Ý]›Ø]JHÂˆ›Ø]HHÝ
‹
HHËˆHÝ
‹
NÂˆYˆ
XœÊŠHYKMJH™]\›ˆHˆˆÈLKˆˆKŽÂˆ›Ø]HXHÈŽÂˆYˆ
ˆˆŠHHHZ[ŠK
NÈ[ÙHHX^

NÂˆ™]\›ˆKŽÂŸB™›Ø]Z[Û”ÚYÝÊ™XÌÈÜ›Ø]Z[•
HÂˆYˆ
S[Û“ˆOHTÝ[‘\‹žHŒŠH™]\›ˆKŽÂˆ›Ø]]HKŽÂˆ™XÌÈH›Ü›X[^™JTÝ[‘\ŠNÂˆ›Üˆ
[HHÈHMŽÈJÊÊHÂˆYˆ
HHS[Û“ŠHœ™XZÎÂˆ™XÍHHS[ÛVÚWKˆHS[Û–ÚWNÂˆ™XÌÈHÜH™XÌÊKž‹žKžJNÂˆ›Ø]™XXÚH‹žH
ˆ[™Ý
žŠHÈX^
žKŒJH
ÈX^
Kž‹KÊH
ˆKNÂˆYˆ
[™Ý
žŠHˆ™XXÚ
HÛÛ[YNÂˆ›Ø]H‹HHYMKÚÈHKŽÂˆÚÈHZ[ŠÚËZÛXŠ™XÌÊK‹‹ž‹ŠKKž‹JJNÂˆÚÈHZ[ŠÚËZÛXŠ™XÌÊLK‹‹ž‹ŠKKž‹JJNÂˆÚÈHZ[ŠÚËZÛXŠ™XÌÊ‹‹ËKŠKKËJJNÂˆÚÈHZ[ŠÚËZÛXŠ™XÌÊ‹‹ËLKŠKKËJJNÂˆÚÈHZ[ŠÚËZÛXŠ™XÌÊ‹K‹ŠK‹žKJJNÂˆÚÈHZ[ŠÚËZÛXŠ™XÌÊ‹LK‹ŠK‹JJNÂˆYˆ
ÚÈˆHHZ[•
HÛÛ[YNÂˆ›Ø]ÚÜ™HHHÛÙHˆ
È
ˆŒLŽÂˆ]HZ[Š]KˆHÛ[ÛÝÝ\
‹ÛÙÚÜ™
JNÂˆBˆ™]\›ˆ]ÂŸB˜Ù[˜Ý[Ûˆœ
J^Û]O[™]ÈÛŠÝ™\^ÛÛÜœÎˆL›ÝYÚ™\ÜÎ‹ŽL‹Y][™\ÜÎŒÚYN›ÚKÚYÝÔÚYN•š_JNÜ™]\›ˆK›Û™Y›Ü™PÛÛ\[O]OžÙ›ÜŠ]ˆÙ–ÈS[ÛH‹S[Ûˆ‹S[Û“ˆ‹TÝ[‘\ˆ‹U[YH‹SšYÚ‹S[ÛÝ]‹PÝ]‹Q›ØÝ\È‹T™\È—J][šY›Ü›\ÖÛ—OZVÛ—NÝ™\^ÚY\]™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜]šX]H›Ø]SX]Â˜\žZ[™È›Ø]“X]Â˜\žZ[™È™XÌÈ“UÎÂ˜\žZ[™È™XÌÈ“SŽØ
Kœ™\XÙJˆÚ[˜ÛYH›Ú™XÝÝ™\^ˆ‹Ú[˜ÛYH›Ú™XÝÝ™\^‚“X]HSX]Â“UÈH
[Ù[X]š^
ˆ™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽÂ“SˆH›Ü›X[^™JX]Ê[Ù[X]š^
H
ˆØš™XÝ›Ü›X[
NØ
K™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜\žZ[™È›Ø]“X]Â˜\žZ[™È™XÌÈ“UÎÂ˜\žZ[™È™XÌÈ“SŽÂ[šY›Ü›H›Ø]U[YKSšYÚS[ÛÝ]Â[šY›Ü›H™XÍPÝ]Â[šY›Ü›H™XÌÈQ›ØÝ\ÎÂ[šY›Ü›H™XÌˆT™\ÎÂ˜
ÝÛŠÒ
ØˆËÈX\ÛÛœžNˆ™]\›œÈ›Ú[X\ÚÈ

K›ØÚÈ[
JK™[YYˆZYÚ
ŠBˆ™XÌÈZX\ÛÛœžJ™XÌˆ]‹›Ø]Ú›Ø]››Ø]Ë›Ø]ÙYY
HÂˆ›Ø]›ÝÈH›ÛÜŠ]‹žHÈÚ
NÂˆ›Ø]Ù™ˆHZÚ\ÚLŠ™XÌŠ›ÝËÙYY
JH
ˆ›Âˆ›Ø][ˆH›
ˆ
È
Èˆ
ˆZÚ\ÚLŠ™XÌŠ›ÝÈ
ˆKËÙYY
ÈËŠJJNÂˆ›Ø]ÛÛH›ÛÜŠ
]‹ž
ÈÙ™ŠHÈ[ŠNÂˆ›Ø]HHœ˜XÝ

]‹ž
ÈÙ™ŠHÈ[ŠH
ˆ[‹ˆHœ˜XÝ
]‹žHÈÚ
H
ˆÚÂˆ›Ø]HHZ[ŠK[ˆHJKˆHZ[Š‹ÚHŠKZ[ˆHZ[ŠKŠNÂˆ›Ø]XHHX^
ÚY
]‹ž
KÚY
]‹žJJNÂˆ›Ø]š\ÈHKˆHÛ[ÛÝÝ\
ŒN
ˆÚMH
ˆÚXJNÂˆ›Ø]›Ú[H
KˆHÛ[ÛÝÝ\
ÈHXKÈ
ÈXKZ[ŠJH
ˆš\ÎÂˆ›Ø][HZÚ\ÚLŠ™XÌŠÛÛ›ÝÊH
ÈÙYY
ˆËŒJHHNÂˆ›Ø]YÙHHÛ[ÛÝÝ\
‹È
ˆˆ
ÈXKZ[ŠNÂˆ™]\›ˆ™XÌÊ›Ú[[
ˆZ^
ŒÍKK‹š\ÊK
YÙHHKŠH
ˆš\ÊNÂˆX
Kœ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ›Ø]ZÚYHHZ[Û”ÚYÝÊ“UÈ
È›Ü›X[^™J“SŠH
ˆŒÍKËJNÂˆYˆ
S[ÛÝ]ˆH	‰ˆPÝ]ÈˆH	‰ˆ“UËžHˆPÝ]žŠHÈËÈØ[ØX›HÚ]\ÎˆÙYHH^Y\ˆ›ÝYÚH[Û[Y[ˆ™XÌˆÛ™ÈHÛÑœ˜YÐÛÛÜ™žHÈT™\È
ˆ‹ˆHKŽÂˆ™XÌˆÙˆH
Û™ÈHQ›ØÝ\ËžJH
ˆ™XÌŠT™\ËžÈT™\ËžKKŠNÂˆ›Ø]ÙHH[™Ý
ÙˆÈ™XÌŠPÝ]ž
ˆÎPÝ]ž
JNÂˆYˆ
•šY]ÔÜÚ][Û‹žˆQ›ØÝ\ËžˆHPÝ]žH	‰ˆÙHKˆ	‰ˆZÚ\ÚLŠ›ÛÜŠÛÑœ˜YÐÛÛÜ™žJJHˆÛ[ÛÝÝ\
KK‹ÙJH
ˆŽLŠH\ØØ\™ÂˆBˆ™XÌÈÈH›Ü›X[^™J“SŠNÂˆ™XÌÈH“UÈ
ˆKŽNÈËÈY]™\Âˆ™XÌˆ]ˆHXœÊËžJHˆÎÈžˆˆ
XœÊËž
HˆXœÊËžŠHÈ™XÌŠž‹žJHˆ™XÌŠžžJJNÂˆ[Ú[™H[
“X]
ÈJNÂˆ›Ø]ZH‹ZˆHŽL‹ZˆHŒŽÂˆ™XÌÈ\ÎÂˆ›Ø]Û›Ú\ÙHHZÙ˜›Jžˆ
ˆŒH
ÈžH
ˆŒÊNÂˆYˆ
Ú[™OH
HÈËÈš[™H[Y\ÝÛ™HØ\Ú[™Âˆ\ÈHZX\ÛÛœžJ]‹KŒMK‹ŒKŒL‹KŠNÂˆ›Ø]Ý™XZÈHZÙ˜›J™XÌŠ]‹ž
ˆŒÍK]‹žH
ˆŒˆ
ÈZÛ›Ú\ÙJ]ˆ
ˆŒJH
ˆ‹ŠJNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Kˆ
È\ËžH
ˆŒŠH
ˆ
KˆH\Ëž
ˆŒŒŠH
ˆ
ŽH
ÈŒMˆ
ˆÝ™XZÊNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HZ^
™XÌÊŽLËŽKŽŠK™XÌÊKŠKÛ[ÛÝÝ\
Œ‹ËÝ™XZÊJNÂˆ›Ø]]ÚHHZÙ˜›J™XÌŠ]‹ž
ˆŒË]‹žH
ˆŒJH
ÈÊNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HZ^
™XÌÊŽ‹ŽËÎ
K™XÌÊKŒËKŒKŽN
KÛ[ÛÝÝ\
ŒKÍK]ÚJJNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HKˆHŒH
ˆÛ[ÛÝÝ\
Kœ˜XÝ
]‹žHÈKŒMJJH
ˆÛ[ÛÝÝ\
‹Kœ˜XÝ
]‹žHÈKŒMJJNÂˆZH\Ëžˆ
ˆ
ÈÝ™XZÈ
ˆŒŽÈZˆHÌŽÈZˆHŒLŽÂˆH[ÙHYˆ
Ú[™OHJHÈËÈÝ\YÛÜ™HX\ÛÛœžKÙX]\™Yˆ\ÈHZX\ÛÛœžJ]‹L‹ŽKŒK‹ŠNÂˆ›Ø]]HÛ[ÛÝÝ\
MKŽZÙ˜›J]ˆ
ˆŠJNÂˆ›Ø]^Y\ˆHÛ[ÛÝÝ\
ŒŒL‹XœÊœ˜XÝ
žHÈ‹ˆ
ÈZÛ›Ú\ÙJ]ˆ
ˆŒJH
ˆŒMJHHJH
ˆ‹ŠNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Kˆ
È\ËžH
ˆŒŒŠH
ˆ
KˆH\Ëž
ˆJH
ˆ
KˆH]
ˆŒN
H
ˆ
ŽH
ÈŒN
ˆÛ›Ú\ÙJH
ˆZ^
Ž‹K‹^Y\ŠNÂˆZH\Ëžˆ
ÈZÛ›Ú\ÙJ]ˆ
ˆËŠH
ˆŒÍHH]
ˆŽÈZˆHŽMÎÈZˆHŒÎÂˆH[ÙHYˆ
Ú[™OHŠHÈËÈÜ˜[š]Bˆ\ÈHZX\ÛÛœžJ]‹KŒÍKKŽKŒËËŠNÂˆ›Ø]ÜXÚÈHZÛ›Ú\ÙJ]ˆ
ˆNŠNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Kˆ
È\ËžH
ˆŒLŠH
ˆ
KˆH\Ëž
ˆ
H
ˆ
Žˆ
ÈŒŽ
ˆÜXÚÊNÂˆZH\Ëžˆ
ˆŽ
ÈÜXÚÈ
ˆŒMH
ÈZÛ›Ú\ÙJ]ˆ
ˆŽJH
ˆNÈZˆHŽÈZˆHŒŽÂˆH[ÙHYˆ
Ú[™OHÊHÈËÈX˜›KØ[™[™Xœš\Âˆ›Ø]ˆHZÙ˜›Jžˆ
ˆŒÍH
ÈžH
ˆ
NÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HŽH
ÈŒÈ
ˆŽÂˆZHˆ
ÈZÛ›Ú\ÙJžˆ
ˆ‹ŒJH
ˆŒÎÈZˆHKŽÈZˆHŒÎÂˆH[ÙHYˆ
Ú[™OHMJHÈËÈÛX[ÛÜÙ[Hš]Y›ÜÙ\ˆØ\Ú[™Âˆ\ÈHZX\ÛÛœžJ]‹ŒKNŒËËŠNÂˆ›Ø]Y™ˆHZÛ›Ú\ÙJ]ˆ
ˆK
NÂˆ›Ø]Ú\ÈHZÛ›Ú\ÙJ]ˆ
ˆL‹ŒJNÂˆ›Ø]Ø[™HH
ˆÛ›Ú\ÙH
ÈŒÍ
ˆY™ˆ
ÈŒMˆ
ˆÚ\ÎÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Žˆ
ÈŒŒˆ
ˆØ[™
ÈŒM
ˆ\ËžJH
ˆ
KˆHŒŒÈ
ˆ\Ëž
NÂˆZH\Ëžˆ
ˆÌˆ
ÈÚ\È
ˆŒMNÈZˆHŽÈZˆHŒNÂˆH[ÙHYˆ
Ú[™OH
HÈËÈ]YœšXÚÂˆ\ÈHZX\ÛÛœžJ]‹ŒL‹ŒÍ‹ŒL‹ŠNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Kˆ
È\ËžH
ˆŒLŠH
ˆ
KˆH\Ëž
ˆŒÊNÂˆZH\Ëžˆ
ˆŒÎÈZˆHKŽÈZˆHŒMNÂˆH[ÙHYˆ
Ú[™OHJHÈËÈ\Ú\ˆ
\›ÜË[\\ÊBˆ\ÈHZX\ÛÛœžJ]‹ŽKK‹ŒNKŠNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Kˆ
È\ËžH
ˆŒJH
ˆ
KˆH\Ëž
ˆŒÊH
ˆ
ŽM
ÈŒH
ˆÛ›Ú\ÙJNÂˆZH\Ëžˆ
ˆŽÈZˆHŽŽÈZˆHŒMNÂˆH[ÙHYˆ
Ú[™OHLÈÚ[™OHM
HÈËÈ[\HX\ÛÛœžBˆ\ÈHZX\ÛÛœžJ]‹ŽËKËŒL‹KŠNÂˆ›Ø]Ü˜Z[ˆHZÛ›Ú\ÙJ]ˆ
ˆLËJNÂˆ›Ø]Ø\ÚHÛ[ÛÝÝ\
Œ‹ÌËZÛ›Ú\ÙJ]ˆ
ˆŽŠH
ÈŒN
ˆÛ›Ú\ÙJNÂˆ›Ø]›Ú[H\Ëž
ˆZ^
ŒŽKŒËØ\Ú
NÂˆ›Ø]™YHŽÂˆYˆ
Ú[™OHLÊHÂˆ™XÌˆ[™HH™XÌŠ]‹ž
ˆ]‹žH
ˆK
È]‹ž
ˆ
ŒÍH
Èˆ
ˆ\ËžJJNÂˆ™YH
ZÛ›Ú\ÙJ[™H
È‹ŒH
ˆÛ›Ú\ÙJHHJH
ˆ
KˆHÛ[ÛÝÝ\
ŒËK‹ÚY
[™KžJJJNÂˆBˆY™\ÙPÛÛÜ‹œ™Øˆ
H™XÌÊKŠH
È™XÌÊŒL‹ŒKŒŠH
ˆ
\ËžH
È™Y
NÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
ŽÍH
ÈŒLH
ˆÛ›Ú\ÙH
ÈŒMH
ˆØ\Ú
ÈŒH
ˆÜ˜Z[ŠH
ˆ
KˆH›Ú[
NÂˆZH\Ëžˆ
ˆ
MHŒÎ
ˆØ\Ú
H
ÈŒLˆ
ˆÜ˜Z[ˆ
ÈŒMÈ
ˆ™YÂˆZˆHŽNÈZˆHŒLŽÂˆH[ÙHYˆ
Ú[™OHŠHÈËÈ^ÜÙY™Y›ØÚÂˆ›Ø]^Y\ˆHžH
ˆŽH
ÈZÛ›Ú\ÙJ™XÌŠ]‹ž
ˆŒžH
ˆŒŠJH
ˆKÂˆ›Ø]˜[™HÛ[ÛÝÝ\
ŒKÍKXœÊœ˜XÝ
^Y\ŠH
ˆ‹ˆHKŠJNÂˆ›Ø]ÛÙHÛ[ÛÝÝ\
MKŽKœ˜XÝ
^Y\ˆ
ˆH
ÈŒÊJNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Ž
ÈŒMˆ
ˆ˜[™
H
ˆ
KˆHÛÙ
ˆŒLŠH
ˆ
ŽLˆ
ÈŒM
ˆÛ›Ú\ÙJNÂˆZH˜[™
ˆŽHÛÙ
ˆKŒˆ
ÈZÛ›Ú\ÙJ]ˆ
ˆKÊH
ˆŒÎÈZˆHŽMNÈZˆHŒÎÂˆH[ÙHYˆ
Ú[™OHLJHÈËÈÛÜ›ˆ]Y™[™\ˆÝ™\ˆÚ[ÝÈÝ\™YœšXÚÈÛÝ\œÙ\Âˆ™XÌˆ™YH]ŽÂˆ™YžH
ÏHŒÍˆ
ˆÛÜÊ]‹ž
ˆŽJH
ÈŒLÈ
ˆZÛ›Ú\ÙJ]ˆ
ˆKŠNÂˆ\ÈHZX\ÛÛœžJ™YŒLLËŒÌÌ‹ŒMŠNÂˆ›Ø]Ü˜Z[ˆHZÛ›Ú\ÙJ]ˆ
ˆM‹ŠNÂˆ›Ø]\Ý\ˆHÛ[ÛÝÝ\
ŒÍŽZÙ˜›J]ˆ
ˆŽ
H
ÈŒH
ˆÜ˜Z[ŠNÂˆ›Ø]›Ú[H\Ëž
ˆ
KˆHŽLˆ
ˆ\Ý\ŠNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
H
Žˆ
ÈŒŒH
ˆ\Ý\ˆ
ÈŒLÈ
ˆÜ˜Z[ˆ
È\ËžH
ˆŒLÊH
ˆ
KˆH›Ú[
ˆŠNÂˆZHZ^
\Ëžˆ
ˆLËŒÈ
ˆÜ˜Z[‹\Ý\ŠH
ÈŒMH
ˆÜ˜Z[ŽÂˆZˆHŽNNÈZˆHŒNNÂˆH[ÙHYˆ
Ú[™OHLŠHÈËÈ[X™\‹ˆ[YÛˆHÜ˜Z[ˆÚ]™]H[šÜÈÛˆÜ˜XÙ\Ë‚ˆ™XÌˆ›Ø\™HXœÊËžJHˆÎÈžˆˆ]ŽÂˆ›Ø]Ý™XZÈHZÛ›Ú\ÙJ™XÌŠ›Ø\™ž
ˆKˆ
ÈZÛ›Ú\ÙJ›Ø\™
ˆËŠK›Ø\™žH
ˆKÍJJNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HÍˆ
È
ˆÝ™XZÎÂˆZHÝ™XZÎÈZˆHŽLŽÈZˆHŒŽÂˆH[ÙHYˆ
Ú[™OHÊHÈZˆHNÈHËÈœ›Ûž™Bˆ[ÙHYˆ
Ú[™OHL
HÈËÈÜ[ˆÙXHÙY[ˆœ›ÛHHZYÚˆÚ[™š\\È[™Û]\‚ˆ›Ø]ÌHHZÙ˜›Jžˆ
ˆŒH
È™XÌŠU[YH
ˆŒ‹U[YH
ˆŒJJNÂˆ›Ø]ÌˆHZÛ›Ú\ÙJžˆ
ˆŒÌÈ
È™XÌŠ]U[YH
ˆŒŒKU[YH
ˆŒMÊJNÂˆ›Ø]\ÝH[™Ý
“UËžˆHØ[Y\˜TÜÚ][Û‹žŠNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HŽˆ
ÈŒŒˆ
ˆÌNÂˆZHÌH
ˆˆ
ÈÌˆ
ˆ
ˆÛ[ÛÝÝ\
Œ‹‹\Ý
NÈZˆHZ^
ŒM‹ŒÍÛ[ÛÝÝ\
‹Œ‹\Ý
JNÈZˆHŒNÂˆB˜
Kœ™\XÙJˆÚ[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[‚šYˆ
Ú[™OHJHÝ[[Z\ÜÚ]™T˜YX[˜ÙH
ÏHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
K
ÈŒH
ˆÚ[ŠU[YH
ˆKˆ
È“UËž
JH
ˆ
Kˆ
ÈSšYÚ
ˆKŠNØ
Kœ™\XÙJˆÚ[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[‚œ›ÝYÚ™\ÜÑ˜XÝÜˆHZŽØ
Kœ™\XÙJˆÚ[˜ÛYHY][™\ÜÛX\Ùœ˜YÛY[ˆ‹Ú[˜ÛYHY][™\ÜÛX\Ùœ˜YÛY[‚›Y][™\ÜÑ˜XÝÜˆHÚ[™OHÈÈŒÍHˆŽØ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹Ú[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ï‚››Ü›X[HZØ[\
]•šY]ÔÜÚ][Û‹›Ü›X[ZZŠNØ
Kœ™\XÙJˆÚ[˜ÛYHYÚ×Ùœ˜YÛY[Ø™YÚ[ˆ‹›YÚ×Ùœ˜YÛY[Ø™YÚ[‹œ™\XÙJ™Ù]\™XÝ[Û˜[YÚ[™›Ê\™XÝ[Û˜[YÚ\™XÝYÚ
NÈ‹Ù]\™XÝ[Û˜[YÚ[™›Ê\™XÝ[Û˜[YÚ\™XÝYÚ
NÂ‚BY\™XÝYÚ˜ÛÛÜˆ
HZÚYNØ
J_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›Z[[Û[Y[MH‹_Y[˜Ý[Ûˆœ

^Ü™]\›žÝU[YNžÝ˜[YNŒKQ›ØÝ\ÎžÝ˜[YN›™]ÈÊL
_KPÝ]žÝ˜[YN›™]È]
ŒM‹MKŒŽ
_KT™\ÎžÝ˜[YN›™]ÈJKJ_KR[\š[ÜŽžÝ˜[YNŒKS[ÛÝ]žÝ˜[YNŒKPØ[VŽžÝ˜[YN›™]ÈJJ_KT›ÛÛNžÝ˜[YN›™]È]
KL‹KL‹MKL‹LLŠ_KUØ]\“]™[žÝ˜[YN‹LLKQÜ›Ý[™NžÝ˜[YNŒKUÚ[™žÝ˜[YNŒ_KTš\NžÝ˜[YNŒKUÙ]žÝ˜[YNŒ_KU\œ˜Z[•^žÝ˜[YN›[KP›Ý[™ÎžÝ˜[YN›™]È]
L‹L‹‹ÍŠ_KTÚ[ÝÎžÝ˜[YN›™]È™JŒKKŠ_KQY\žÝ˜[YN›™]È™JŒKŒM‹ŒN
_KQ›ÝÎžÝ˜[YN›™]ÈJŒJ_KUØ]™P[\žÝ˜[YNŒKQ›Ø[NžÝ˜[YN‹_KSšYÚžÝ˜[YNŒKS™X\ŽžÝ˜[YN›™]ÈJKË
_KS™X\”ÎžÝ˜[YN›™]ÈJ‹KJ_KS[ÛNžÝ˜[YN\œ˜^K™œ›ÛJÛ[™ÝŒMŸK

OO›™]È]
_KS[ÛŽžÝ˜[YN\œ˜^K™œ›ÛJÛ[™ÝŒMŸK

OO›™]È]
_KS[Û“ŽžÝ˜[YNŒKTÝ[‘\ŽžÝ˜[YN›™]ÈÊK
_KQÜ›Ý[™^žÝ˜[YN›[KQÜ›Ý[™Z^žÝ˜[YNŒ__]˜\ˆÚXžÂˆ›Ø]™H•šY]ÔÜÚ][Û‹žŽÂˆYˆ
™S™X\‹žJHÈ›Ø]ÈHÛ[ÛÝÝ\
S™X\‹žS™X\‹žK™
NÈYˆ
ZÚ\ÚLŠ›ÛÜŠÛÑœ˜YÐÛÛÜ™žJJHˆÊH\ØØ\™ÈBŸB˜˜ÏXžÂˆYˆ
PÝ]ÈˆJHÂˆ™XÌˆ™ÈHÛÑœ˜YÐÛÛÜ™žHÈT™\È
ˆ‹ˆHKŽÂˆ™XÌˆˆH
™ÈHQ›ØÝ\ËžJH
ˆ™XÌŠT™\ËžÈT™\ËžKKŠNÂˆ›Ø]HH[™Ý
ˆÈ™XÌŠPÝ]ž
ˆŽKPÝ]ž
ˆKŒJJNÂˆYˆ
•šY]ÔÜÚ][Û‹žˆQ›ØÝ\ËžˆHPÝ]žH	‰ˆHKŠHÈ›Ø]ÙY\HÛ[ÛÝÝ\
KK‹JNÈYˆ
ZÚ\ÚLŠ›ÛÜŠÛÑœ˜YÐÛÛÜ™žJJHˆÙY\
ˆŽJH\ØØ\™ÈBˆBŸB˜žOXˆÚY›™YˆRÓ“×ÐÕUžÂˆ›Ø]ÈH’Ú[™Âˆ›ÛÛ\˜ÚH
ÈˆKH	‰ˆÈ‹JH
ÈˆH	‰ˆÈLJNÂˆYˆ
PÝ]ÈˆH	‰ˆ\˜Ú	‰ˆ•ÔÜËžHˆPÝ]žŠHÂˆ™XÌˆ™ÈHÛÑœ˜YÐÛÛÜ™žHÈT™\È
ˆ‹ˆHKŽÂˆ™XÌˆˆH
™ÈHQ›ØÝ\ËžJH
ˆ™XÌŠT™\ËžÈT™\ËžKKŠNÂˆ›Ø]ˆHPÝ]žÂˆ›Ø]HH[™Ý
ˆÈ™XÌŠˆ
ˆÎŠJNÂˆYˆ
•šY]ÔÜÚ][Û‹žˆQ›ØÝ\ËžˆHPÝ]žH	‰ˆHKŠHÂˆ›Ø]ÙY\HÛ[ÛÝÝ\
KK‹JNÂˆYˆ
ZÚ\ÚLŠ›ÛÜŠÛÑœ˜YÐÛÛÜ™žJJHˆÙY\
ˆŽLŠH\ØØ\™ÂˆBˆBˆYˆ
R[\š[ÜˆˆH	‰ˆ•ÔÜËžHˆŒÍŠHÂˆ™XÌˆÈH™XÌŠŠNÂˆYˆ
•ÔÜËžT›ÛÛKž
ÈKŒ
HËžHLKŽÈ[ÙHYˆ
•ÔÜËžˆT›ÛÛKžˆHKŒ
HËžHKŽÂˆYˆ
•ÔÜËžˆT›ÛÛKžH
ÈKŒ
HËžHHLKŽÈ[ÙHYˆ
•ÔÜËžˆˆT›ÛÛKÈHKŒ
HËžHHKŽÂˆ›ÛÛØ[˜[™H•ÔÜËžT›ÛÛKž
ÈKŒ•ÔÜËžˆT›ÛÛKžˆHKŒ•ÔÜËžˆT›ÛÛKžH
ÈKŒ•ÔÜËžˆˆT›ÛÛKÈHKŒÂˆYˆ
Ø[˜[™	‰ˆ
Ëž
ˆPØ[V‹žˆŒŒˆËžH
ˆPØ[V‹žHˆŒŒŠJH\ØØ\™ÂˆBŸBˆÙ[™Y‚˜	OX™›Ø]ZZYÚH‹Z›ÝYÚHŽKZ[\HŽÂžÂˆ™XÌÈˆH›Ü›X[^™J•Óœ›JNÂˆ™XÌˆ[™HHXœÊ‹žJHˆMHÈ•ÔÜËžˆˆ
XœÊ‹ž
HˆMHÈ•ÔÜËžžHˆ•ÔÜËžJNÂˆ›Ø]ÈH’Ú[™Âˆ›Ø]ÙX]\ˆHZÛ›Ú\ÙJ[™H
ˆË
NÂˆ›Ø]›XÚÈHZÚ\ÚLŠ›ÛÜŠ[™H
ˆLŠJNÂˆ™XÌÈ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
ŽMH
ÈŒH
ˆ›XÚÈ
ÈŒLˆ
ˆ
ÙX]\ˆHJJNÂˆ›ÛÛÜH‹žHˆMNÂ‹Ê›Z]Ø^KZÚ[™Ê‹ÈYˆ
ÈˆÎKJHÂˆËÈÝ\™˜XÙ\ÈÙˆÚ\È[™›ØYÈ
Œ‹LL‹L
NˆHÈˆ[šÚ[™ÈZY[Û™ÈÈ‹ÈØZ[ÛÝ]š[™ÈÝÛ™\ËˆËÈHHY][[™ÈÙˆHÜ˜]™[›ØYˆÛÜ™YÙK‚ˆYˆ
È‹JHÂˆËÈ[šÜÈX›Ý]ŒˆÛHÚYHÚ]Ø][ÙYÙX[\È[™]›Ú[ÎÈÛˆHÚY\ÈÙˆH[HÝ˜ZÙ\È[ˆ]™[‚ˆ™XÌˆHHÜÈ
ÈKHÈ[™Hˆ[™Kž^
Hˆ[™NÂˆ›Ø]ÙHÜÈˆËŒŽÂˆ›Ø]›ÝÈH›ÛÜŠKžH
ˆÙ
KœˆHœ˜XÝ
KžH
ˆÙ
NÂˆ›Ø][Û™ÈHKž
ˆH
ÈZÚ\ÚLŠ™XÌŠ›ÝËËŠJH
ˆËŽÂˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
ŒL‹KÚY
KžJH
ˆÙ
NÂˆ›Ø]ÙX[HH
KˆHÛ[ÛÝÝ\
ŒËŒKZ[Šœ‹KˆHœŠJJH
ˆÙÂˆ›Ø]]H
KˆHÛ[ÛÝÝ\
ŒŒL‹Z[Šœ˜XÝ
[Û™ÊKKˆHœ˜XÝ
[Û™ÊJJJH
ˆÙÂˆ›Ø]Û™HHZÚ\ÚLŠ™XÌŠ›ÝË›ÛÜŠ[Û™ÊJJNÂˆ›Ø]Ü˜Z[ˆHÚ[ŠKžH
ˆMŒˆ
ÈZÛ›Ú\ÙJH
ˆ™XÌŠKKŠJH
ˆKŠNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
Ž
ÈŒMˆ
ˆÛ™H
ˆÙ
ÈŒH
ˆÜ˜Z[ˆ
ˆÙ
ÈŒLˆ
ˆ
ÙX]\ˆHJJNÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆKX^
ÙX[K]
H
ˆŽ
NÂˆZZYÚHKˆHX^
ÙX[K]
NÈZ[\HŒNÈZ›ÝYÚHŽÂˆH[ÙHYˆ
ÈËJHÂˆËÈØZ[ÛÝÝ™[™Ý[™YžH˜[™ÈÙˆÙX˜š[™Ë\šYÚ[™]™[Ú]Hœ˜Z[š[™ÈÚ\™HH˜[™ÈÜ›ÜÜË‚ˆ™XÌˆÈH[™H
ˆKŽHÈ™XÌŠKŒKŽMJNÂˆ™XÌˆˆHXœÊœ˜XÝ
ÊHHJNÂˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
Œ‹ŒKX^
ÚY
Ëž
KÚY
ËžJJJNÂˆ›Ø]˜[™HX^
Û[ÛÝÝ\
‹‹ž
KÛ[ÛÝÝ\
ÍKN‹žJJNÂˆ™XÌˆHH
œ˜XÝ
È
ÈJHHJH
ˆ™XÌŠKŒKŽMJNÂˆ›Ø]H[™Ý
JNÂˆ›Ø]š[™ÈH
Û[ÛÝÝ\
ŒÍKŒŒ‹
HHÛ[ÛÝÝ\
Œ‹ŒË
JH
ˆÙÂˆ›Ø]ÙX]™HHÚ[Š[™Kž
ˆÌŠH
ˆÚ[Š[™KžH
ˆÌŠH
ˆ
KˆHÛ[ÛÝÝ\
ŒKŒ‹X^
ÚY
[™Kž
KÚY
[™KžJJJJNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
ŽMH
ÈŒ
ˆÙX]™H
ÈŒH
ˆ
ÙX]\ˆHJH
ÈŒH
ˆZÛ›Ú\ÙJ[™H
ˆ™XÌŠKŒË‹ŠJJNÂˆ˜\ÙH
HKˆHŒMÈ
ˆ˜[™
ˆ
H
ÈMH
ˆÙ
NÂˆ˜\ÙHHZ^
˜\ÙK™XÌÊŒ‹ŒM‹ŒLŠKš[™È
ˆŽJNÂˆZZYÚH˜[™
ˆˆ
ÈÙX]™H
ˆŒŽÈZ[\HŒÎÈZ›ÝYÚHŽMNÂˆH[ÙHYˆ
ÈJHÂˆËÈ]š[™ÈÙˆ\™ÙHÝÛ™\Èš]YYÙHÈYÙKÛÜ›ˆÛ[ÛÝH›Ú[ÈXÚÙYÚ]X\‚ˆ™XÌˆHH[™H
ˆKŽHÈÎÚHH›ÛÜŠJKÙˆHœ˜XÝ
JKYHÚNÂˆ›Ø]HHK‹ˆHKŽÂˆ›Üˆ
[HHLNÈHHNÈJÊÊH›Üˆ
[ˆHLNÈˆHNÈŠÊÊHÂˆ™XÌˆÈH™XÌŠ›Ø]
JK›Ø]
ŠJNÂˆ™XÌˆHÈ
È™XÌŠZÚ\ÚLŠÚH
ÈÊKZÚ\ÚLŠÚH
ÈÈ
ÈMËŒÊJH
ˆŽ
ÈŒNÂˆ›Ø]H[™Ý
HÙŠNÂˆYˆ
JHÈˆHNÈHHÈYHÚH
ÈÎÈH[ÙHYˆ
ŠHˆHÂˆBˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
Œ‹ËX^
ÚY
Kž
KÚY
KžJJJNÂˆ›Ø]›Ú[HÜÈ
KˆHÛ[ÛÝÝ\
ŒËŒKˆHJJH
ˆÙˆŽÂˆ›Ø]ÝÛ™HHZÚ\ÚLŠY
ÈKŒJNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
Ž
ÈŒ
ˆÝÛ™H
ˆÙ
ÈŒH
ˆ
ÙX]\ˆHJH
ÈŒH
ˆZÛ›Ú\ÙJ[™H
ˆLKŠJNÂˆ˜\ÙHHZ^
˜\ÙKY™\ÙPÛÛÜ‹œ™Øˆ
ˆ‹›Ú[
NÂˆZZYÚH
KˆH›Ú[
H
ˆ
È
ÈŒÈ
ˆZÛ›Ú\ÙJ[™H
ˆKŠJNÈZ[\HŒŽÈZ›ÝYÚHŽÂˆH[ÙHYˆ
ÈKJHÂˆËÈY][[™ÎˆÜ˜]™[[™ÛX[ÝÛ™\È˜[[YY\™‚ˆ™XÌˆHH[™H
ˆKŽHÈŒÍKÚHH›ÛÜŠJKÙˆHœ˜XÝ
JKYHÚNÂˆ›Ø]HHKŽÂˆ›Üˆ
[HHLNÈHHNÈJÊÊH›Üˆ
[ˆHLNÈˆHNÈŠÊÊHÂˆ™XÌˆÈH™XÌŠ›Ø]
JK›Ø]
ŠJNÂˆ™XÌˆHÈ
È™XÌŠZÚ\ÚLŠÚH
ÈÊKZÚ\ÚLŠÚH
ÈÈ
ÈKÊJH
ˆŽH
ÈŒNÂˆ›Ø]H[™Ý
HÙŠNÂˆYˆ
JHÈHHÈYHÚH
ÈÎÈBˆBˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
ŒKŽKX^
ÚY
Kž
KÚY
KžJJJNÂˆ›Ø]XˆHÛ[ÛÝÝ\
Œ‹ŒKJH
ˆÙÛ™HHZÚ\ÚLŠY
È‹ÊNÂˆ›Ø]ÛÜ›ˆHZÛ›Ú\ÙJ[™H
ˆKŒJNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
Ž
È
ŒÈ
ˆÛ™HHŒJH
ˆXˆ
ÈŒMˆ
ˆ
ÛÜ›ˆHJH
ÈŒH
ˆ
ÙX]\ˆHJJNÂˆZZYÚHXŽÈZ[\HŒLŽÈZ›ÝYÚHKŽÂˆH[ÙHÂˆËÈÛÜ™YÙNˆ›È™[YY‹Ú[˜ÙHH›ÜH\ÈÛ›HH™]È^[ÈÚYK‚ˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
ŽLˆ
ÈŒLˆ
ˆ
ÙX]\ˆHJJNÈZ[\HŽÈZ›ÝYÚHKŽÂˆBˆH[ÙB‹Ê›Z]Ø^KZÚ[™ËY[™
‹Â‹Ê›Z\™X[ZÚ[™Ê‹ÈYˆ
ÈˆNKJHÂˆËÈÝ\™˜XÙ\ÈÙˆHÝ™Y]\›š]\™H
Œ‹LL‹L
NˆŒX\[Ø\™KŒHÛÝŒˆ˜\ÚÙ]žH[™›ÜKŒÈ[H[šË˜\šË‚ˆ›Ø]žHHÚY
•ÔÜËžJKœHX^
ÚY
[™Kž
KÚY
[™KžJJNÂˆYˆ
ÈŒJHÂˆËÈ[™Û^™YX\[Ø\™NˆHšYÙ\ÈYžHHÚY[[ˆ[™]™[ˆÛ\‚ˆ›Ø]šYÙHHÚ[Š•ÔÜËžH
ˆÎˆ
ÈZÛ›Ú\ÙJ[™H
ˆKŠH
ˆ‹ŠH
ˆ
KˆHÛ[ÛÝÝ\
ŒËŒL‹žJJH
ˆÝ\
XœÊ‹žJKŽ
NÂˆ›Ø]Û\HZÛ›Ú\ÙJ™XÌŠ[™Kž
ˆ‹‹•ÔÜËžH
ˆ‹ŠJNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
ŽLˆ
ÈŒH
ˆšYÙH
ÈŒMH
ˆ
Û\HJH
ÈŒ
ˆ›XÚÊNÂˆZZYÚHšYÙH
ˆ
ÈZÛ›Ú\ÙJ[™H
ˆŒŠH
ˆŽÈZ[\HŒÈZ›ÝYÚHŽŽÂˆH[ÙHYˆ
ÈŒKJHÂˆËÈÛÝ™[ˆÛÝˆHÙX]™HÛÜÙHËÛÙÛ™H\\ˆÙ™‹‚ˆ›Ø]ÙX]™HHÚ[Š[™Kž
ˆLŒŠH
ˆÚ[Š[™KžH
ˆLŒŠH
ˆ
KˆHÛ[ÛÝÝ\
Œ‹ŒKœ
JNÂˆ›Ø]›ÛHZÛ›Ú\ÙJ[™H
ˆ™XÌŠË‹‹JJNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
ŽM
ÈŒH
ˆÙX]™H
ÈŒH
ˆ
›ÛHJH
ÈŒH
ˆ
ÙX]\ˆHJJNÂˆZZYÚHÙX]™H
ˆH
ÈNÈZ[\HŒŽÈZ›ÝYÚHŽMNÂˆH[ÙHYˆ
ÈŒ‹JHÂˆËÈ[HšXœ™NˆÛÚ[ÈÛˆH˜\ÚÙ]HZ]YÙX]™HÛˆHX]H^HÙˆH›ÜK‚ˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
ŒŒM‹X^
žKœ
JNÂˆ›Ø]ÛÚ[HÜÈÚ[Š[™Kž
ˆMLŠH
ˆÚ[Š[™KžH
ˆMLŠHˆÚ[Š•ÔÜËžH
ˆŽLŠNÂˆ›Ø]Ý˜[™HÚ[Š[™Kž
ˆÌÌˆ
ÈÛÚ[
ˆKJNÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
ŽH
È
ŒH
ˆÛÚ[
ÈŒH
ˆÝ˜[™
H
ˆÙ
ÈŒH
ˆ
ÙX]\ˆHJJNÂˆZZYÚH
ÛÚ[
ˆH
ÈH
ÈÝ˜[™
ˆŒMJH
ˆÙÈZ[\HŒÈZ›ÝYÚHŽLÎÂˆH[ÙHYˆ
ÈŒËJHÂˆËÈH[šÈÙˆH]H[Nˆ›ÝÜÈÙˆÛXYˆ˜\Ù\Ë‚ˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
Œ‹ŒX^
žKœ
JNÂˆ™XÌˆHH™XÌŠ[™Kž
ˆÍ‹•ÔÜËžH
ˆŒ‹ŠNÈKž
ÏH[Ù
›ÛÜŠKžJK‹ŠH
ˆNÂˆ™XÌˆHœ˜XÝ
JHHNÂˆ›Ø]ØØ\ˆHÛ[ÛÝÝ\
KŒKXœÊž
H
ÈXœÊžJH
ˆŽJH
ˆÙÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
Í
ÈŒÍ
ˆØØ\ˆ
ÈŒM
ˆ
ÙX]\ˆHJJNÂˆZZYÚHØØ\ŽÈZ[\HŒÎÈZ›ÝYÚHŽMÎÂˆH[ÙHÂˆËÈ˜\šÈ[™›ÝYÚZ]ÛˆÛ\Îˆ\œ›ÝÜÈ[Û™ÈHÜ˜Z[‹‚ˆ›Ø]ÙHKˆHÛ[ÛÝÝ\
ŒŒ‹œ
NÂˆ›Ø]\œ›ÝÈHÚ[Š[™Kž
ˆLŒˆ
ÈZÛ›Ú\ÙJ[™H
ˆ™XÌŠK‹K
JH
ˆ‹ŠH
ˆÙÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™Øˆ
ˆ
Žˆ
ÈŒH
ˆ\œ›ÝÈ
ÈŒMˆ
ˆ
ÙX]\ˆHJJNÂˆZZYÚH\œ›ÝÈ
ˆH
ÈNÈZ[\HŒLŽÈZ›ÝYÚHŽMNÂˆBˆH[ÙB‹Ê›Z\™X[ZÚ[™ËY[™
‹ÂˆYˆ
ÈˆL‹H	‰ˆÈLËJHÂˆËÈHÝ]YHØ\ÈØ\™Yœ›ÛHÛ™HÝ]Ü›ÜˆHÝXH™Y[™È^\™HÜ[œÈY˜XÙ[˜XÙ\Ë‚ˆ›Ø]ÙX[HHÚ[Š
•ÔÜËžH
ÈŒŒH
ˆ•ÔÜËž
H
ˆËˆ
ÈÙX]\ˆ
ˆKŽ
NÂˆ˜\ÙH
HŽMÈ
ÈŒÍH
ˆÙX[H
ÈŒH
ˆ
ÙX]\ˆHJNÂˆZZYÚH
ˆÙX]\ˆ
ÈŒMH
ˆÙX[NÈZ[\HŒŽÈZ›ÝYÚHŽMÂˆH[ÙBˆYˆ
ÈˆLH	‰ˆÈL‹JHÂˆËÈÛÛ\ÈÝ›Û™Ù\‹Ø\›Y\ˆ™Y›XÝ[ÛœÈ[ˆHÛÙHÛ\ÚY]›ÜžK‚ˆZ›ÝYÚHÈLKHÈŒÌˆˆŽÂˆZ[\HŽÂˆ˜\ÙHHY™\ÙPÛÛÜ‹œ™ØŽÂˆH[ÙHYˆ
ÈJHÈËÈš\™YÛ^KÛ^™H[™œ›Ûž™Hš][™ÜÂˆZ›ÝYÚHNÈZZYÚHZÛ›Ú\ÙJ[™H
ˆÎŠNÈZ[\HŒNÂˆ˜\ÙH
HŽMˆ
ÈŒ
ˆZÛ›Ú\ÙJ[™H
ˆKŠNÂˆH[ÙHYˆ
È‹JHÈËÈ]š[™ÈÛXœÂˆ™XÌˆˆH[™H
ˆ™XÌŠËŒKŒÊNÈ‹ž
ÏH[Ù
›ÛÜŠ‹žJK‹ŠH
ˆNÂˆ™XÌˆHœ˜XÝ
ŠNÈ›Ø]YÙHHZ[ŠZ[ŠžKˆHž
KZ[ŠžKKˆHžJJNÂˆ›Ø]ÝÛ™HHZÚ\ÚLŠ›ÛÜŠŠJNÂˆ›Ø]›Ú[HKˆHÛ[ÛÝÝ\
ŒNŒ‹YÙJNÂˆ˜\ÙH
HŽ
ÈŒŽ
ˆÝÛ™NÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆL‹›Ú[
NÂˆ›Ø]ÙX\ˆHZÛ›Ú\ÙJ[™H
ˆLËŠNÂˆZZYÚH
KˆH›Ú[
H
ˆ
H
ÈŒÍH
ˆÙX\ŠNÈZ[\HŒMÈZ›ÝYÚHŽÂˆH[ÙHYˆ
ÈËJHÈËÈÝ[‹YšYY]YœšXÚÈ[™\ˆ]Y\Ý\ˆ
Œ‹LL‹L
BˆËÈœšXÚÜÈ]Z\ˆYHÚ^™KX›Ý]ÌˆÛHÛ™È[ˆÛÝ\œÙ\ÈÙˆLHÛKˆH\Ý\ˆÛÝ™\œÈ[ÜÝÙˆHØ[[™\ÂˆËÈÛÛYH]Ø^H[ˆ]Ú\Ë[ÜÝÙˆ[™X\ˆHÜ›Ý[™È˜Z[ˆ\È[ˆÝÛˆH˜XÙH[™YÝ™XZÜË‚ˆ™XÌˆˆH[™H
ˆ™XÌŠKŽMËŠNÈ‹ž
ÏH[Ù
›ÛÜŠ‹žJK‹ŠH
ˆNÂˆ™XÌˆHœ˜XÝ
ŠNÈ›Ø]YÙHHZ[ŠZ[ŠžKˆHž
H
ˆË‹Z[ŠžKKˆHžJJNÂˆ›Ø]œšXÚÈHZÚ\ÚLŠ›ÛÜŠŠJNÂˆ›Ø]ÙˆHKˆHÛ[ÛÝÝ\
ŒKŽX^
ÚY
‹ž
KÚY
‹žJJJNÂˆ›Ø]žQÈH•ÔÜËžHHQÜ›Ý[™NÂˆ›Ø]ÙY\HZÛ›Ú\ÙJ[™H
ˆKÊH
ˆÍH
ÈZÛ›Ú\ÙJ[™H
ˆËŠH
ˆŒÈH
KˆHÛ[ÛÝÝ\
ŒKŽKžQÊJH
ˆŒŒŽÂˆ›Ø]\Ý\ˆHÛ[ÛÝÝ\
ŒÍ‹L‹ÙY\
NÂˆ›Ø]›Ú[H
KˆHÛ[ÛÝÝ\
Œ‹ŒM‹YÙJJH
ˆ
KˆH\Ý\ŠH
ˆÙŽÂˆ™XÌÈ]YH˜\ÙH
ˆ
Ž
ÈŒˆ
ˆœšXÚÈ
ˆÙˆ
ÈŒH
ˆ
KˆHÙŠJNÂˆ›Ø]Ý™XZÈHÛ[ÛÝÝ\
MKŽMKZÛ›Ú\ÙJ™XÌŠ[™Kž
ˆLK‹[™KžH
ˆŽJJJNÂˆ›Ø]›ÝÙ[HZÛ›Ú\ÙJ[™H
ˆ™XÌŠË‹KŠJNÂˆ™XÌÈH˜\ÙH
ˆ
KŒÈ
ÈŒÈ
ˆ
›ÝÙ[HJJH
ˆ
KˆHŒLÈ
ˆÝ™XZÊNÂˆ
HKˆHŒN
ˆÛ[ÛÝÝ\
ŒÍ‹ÙY\
H
ˆ
KˆHÛ[ÛÝÝ\
M‹ÙY\
JNÂˆ˜\ÙHHÜÈ˜\ÙH
ˆ
ŽLˆ
ÈŒH
ˆÙX]\ŠHˆZ^
Z^
]Y]Y
ˆŒ‹›Ú[
K\Ý\ŠNÂˆZZYÚHÜÈÙX]\ˆˆ
\Ý\ˆ
ˆ
È
ÈŒH
ˆ›ÝÙ[
H
È
KˆH\Ý\ŠH
ˆ
KˆH›Ú[
H
ˆJNÈZ[\HÜÈŒˆˆŒMÈZ›ÝYÚHŽMŽÂˆH[ÙHYˆ
ÈJHÈËÈ™\ÜÙY\Ú\‹ÙX]\™Y
Œ‹LL‹L
BˆËÈH\œš\Ù\È\™HÛÜ›‹›Ý[YÈH˜XÙ\È\™H]YÈ˜Z[ˆ\È[ˆÝÛˆ[NÈÛ™H›ØÚÈ\ÈH]HØ\›Y\‚ˆËÈÜˆÛÛÛ\ˆ[ˆH™^ˆH›Ú[È˜YHÚ]\Ý[˜ÙK‚ˆ™XÌˆˆH[™H
ˆ™XÌŠ‹ËKŒ
NÈ‹ž
ÏH[Ù
›ÛÜŠ‹žJK‹ŠH
ˆNÂˆ™XÌˆHœ˜XÝ
ŠNÈ›Ø]YÙHHZ[ŠZ[ŠžKˆHž
H
ˆKŽKZ[ŠžKKˆHžJJNÂˆ›Ø]ÙHHKˆHÛ[ÛÝÝ\
Œ‹ËX^
ÚY
‹ž
KÚY
‹žJJJNÂˆ›Ø]ÝÛ™HHZÚ\ÚLŠ›ÛÜŠŠJNÂˆ›Ø]˜YÈHZÛ›Ú\ÙJ[™H
ˆŒËŠH
ˆŒÎÂˆ›Ø]›Ú[H
KˆHÛ[ÛÝÝ\
ŒLˆ
È˜YËŒH
È˜YËYÙJJH
ˆÙNÂˆ›Ø]Ú\Ù[HZÛ›Ú\ÙJ[™H
ˆÍŠNÂˆ›Ø]]HÛ[ÛÝÝ\
Ì‹ŽKZÛ›Ú\ÙJ[™H
ˆKŠH
ˆˆ
ÈZÛ›Ú\ÙJ[™H
ˆËŠH
ˆ
NÂˆ™XÌÈYHHZ^
™XÌÊKŒËK‹ŽMJK™XÌÊŽMËK‹KŒ
KZÚ\ÚLŠ›ÛÜŠŠH
ÈËŒÊJNÂˆ˜\ÙH
H
ŽH
ÈŒLÈ
ˆÝÛ™H
ˆÙH
ÈŒH
ˆÚ\Ù[
H
ˆZ^
™XÌÊKŠKYKÙJH
ˆ
KˆHŒH
ˆ]
NÂˆYˆ
]Ü
HÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆN›Ú[
NÂˆ˜\ÙH
HKˆHŒH
ˆÛ[ÛÝÝ\
MKŽMKZÛ›Ú\ÙJ™XÌŠ[™Kž
ˆË‹[™KžH
ˆŠJJNÂˆBˆZZYÚHÜÈÚ\Ù[
ˆˆ
KˆH›Ú[
H
ˆŽ
ÈÚ\Ù[
ˆŒˆH]
ˆŒÎÈZ[\HŒLŽÈZ›ÝYÚHŽŽÂˆH[ÙHYˆ
ÈKJHÈËÈ[X™\‚ˆ™XÌˆHHXœÊ‹žJHˆMHÈ[™Hˆ[™Kž^Âˆ›Ø]Ü˜Z[ˆHÚ[ŠKžH
ˆÌˆ
ÈZÛ›Ú\ÙJH
ˆ™XÌŠ‹‹KŒŠJH
ˆ‹ŠNÂˆ›Ø]Û›ÝHÛ[ÛÝÝ\
Ž‹ŽMKZÛ›Ú\ÙJH
ˆKŠJNÂˆ˜\ÙH
HŽˆ
ÈŒÈ
ˆÜ˜Z[ˆ
ÈŒLˆ
ˆÙX]\ˆHŒH
ˆÛ›ÝÂˆZZYÚHÜ˜Z[ˆ
ˆH
ÈNÈZ[\HŒÎÈZ›ÝYÚHÍÂˆH[ÙHYˆ
È‹JHÈËÈ[YH\Ý\ˆÝ™\ˆœšXÚÎÈ[ÛÈH[™[ˆ[™X][™ÈÙˆHÛ\ˆ[Ù[È
Œ‹LL‹L
Bˆ›Ø]žQÈH•ÔÜËžHHQÜ›Ý[™NÂˆ›Ø]ÛÜ›ˆHÛ[ÛÝÝ\
KŽZÛ›Ú\ÙJ[™H
ˆ‹ŠH
ÈZÛ›Ú\ÙJ[™H
ˆLËŠH
ˆŒMˆ
È
KˆHÛ[ÛÝÝ\
ŒKŽžQÊJH
ˆŒN
NÂˆ™XÌˆˆH[™H
ˆ™XÌŠKŽMËŠNÈ‹ž
ÏH[Ù
›ÛÜŠ‹žJK‹ŠH
ˆNÂˆ›Ø]ÙˆHKˆHÛ[ÛÝÝ\
ŒKŽX^
ÚY
‹ž
KÚY
‹žJJJNÂˆ›Ø]›Ú[HÝ\
Z[Šœ˜XÝ
‹ž
H
ˆË‹œ˜XÝ
‹žJJKŒJH
ˆÙŽÂˆ™XÌÈX\H˜\ÙH
ˆ™XÌÊÍŽKŒŠH
ˆ
Ž
ÈŒM
ˆZÚ\ÚLŠ›ÛÜŠŠJH
ˆÙŠNÂˆX\
HKˆH›Ú[
ˆŒNÂˆ˜\ÙH
HKˆH
ÜÈˆˆŒH
ˆÛ[ÛÝÝ\
‹ŽMKZÛ›Ú\ÙJ™XÌŠ[™Kž
ˆLK‹[™KžH
ˆŽJJJJNÂˆ˜\ÙHHZ^
˜\ÙKX\ÛÜ›ˆ
ˆ
ÜÈŒMˆJJNÂˆZZYÚHÛÜ›ˆ
ˆ
KˆH›Ú[
ˆJNÈZ[\HŒÈZ›ÝYÚHŽNÂˆH[ÙHYˆ
ÈËJHÈËÈX\[™Ø[™ˆYˆ
QÜ›Ý[™Z^ˆH	‰ˆ‹žHˆŽJHÂˆËÈ™ZYÚ›Ý\š[™ÈÜ›Ý[™[\È
˜\™HX\Ü˜\ÜËšY[
H›[™[Û™ÈHØ[™\š[™ÈYÙH[œÝXYÙˆHÜšY[™K‚ˆ™XÌˆÈH•ÔÜËžŽÂˆ™XÍÝÛˆHZÕ
]™XÌŠ›ÛÜŠÈ
ÈJJJNÂˆYˆ
ÝÛ‹˜HˆMLˆ	‰ˆXœÊ•ÔÜËžHHÝÛ‹˜JHŒŠHÂˆ™XÌˆÈH™XÌŠZÙ˜›JÈ
ˆŽ
ÈËŒÊKZÙ˜›JÈ
ˆŽ
ÈNKŒJJHHNÂˆÈ
ÏH
™XÌŠZÛ›Ú\ÙJÈ
ˆËÈ
È‹ÊKZÛ›Ú\ÙJÈ
ˆËÈ
ÈLKŽJJHHJH
ˆNÂˆ™XÌˆHHÈ
ÈÈ
ˆŽÂˆ™XÌˆLH›ÛÜŠJKÙˆHÛ[ÛÝÝ\
ŒNŽ‹HHL
NÂˆ]™XÌˆÌH]™XÌŠL
NÂˆ™XÌÈÛHHZ^
Z^
ZÕ
Ì
Kœ™Ø‹ZÕ
Ì
È]™XÌŠK
JKœ™Ø‹Ù‹ž
KZ^
ZÕ
Ì
È]™XÌŠJJKœ™Ø‹ZÕ
Ì
È]™XÌŠKJJKœ™Ø‹Ù‹ž
KÙ‹žJNÂˆ˜\ÙH
HÛHÈX^
ÝÛ‹œ™Ø‹™XÌÊŒŠJNÂˆËÈœ›ØYÛ™\Îˆ›Ù[‹[\[™Ú[™\ÝÙ\]Ú\ÈXÜ›ÜÜÈHÜ[ˆÜ›Ý[™‚ˆ›Ø]Û™HHZÙ˜›JÈ
ˆŒÈ
ÈKÊNÂˆ˜\ÙH
HŽÈ
ÈŒˆ
ˆÛ™NÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆ™XÌÊKŒKK‹ŽJKÛ[ÛÝÝ\
KŽZÛ›Ú\ÙJÈ
ˆMH
ÈLËŒJJH
ˆJNÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆ™XÌÊŽKŽL‹ŽM
KÛ[ÛÝÝ\
MKŽKZÛ›Ú\ÙJÈ
ˆKŒÈ
ÈKŽJJH
ˆŒÍJNÂˆBˆBˆ›Ø]Ø[™HZÛ›Ú\ÙJ[™H
ˆ‹ŠH
ˆH
ÈZÛ›Ú\ÙJ[™H
ˆMKŠH
ˆŒˆ
ÈZÛ›Ú\ÙJ[™H
ˆŠH
ˆŒÎÂˆ˜\ÙH
HŽH
ÈŒM
ˆØ[™Âˆ›Ø]Üš]HÛ[ÛÝÝ\
ŽMÍKŽNMKZÚ\ÚLŠ›ÛÜŠ[™H
ˆŒËŠJJNÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆŒ‹Üš]
ˆJNÂˆZZYÚHØ[™
ÈÜš]ÈZ[\HŒŽÈZ›ÝYÚHKŽÂˆH[ÙHYˆ
ÈJHÈËÈ›ÛXYÙH[™YžH]ÈÝÛˆX]\šX[ˆZ›ÝYÚHŽÂˆH[ÙHÈËÈ›ØÚÂˆ›Ø]Ý˜]HHÚ[Š[™KžH
ˆNˆ
ÈZÛ›Ú\ÙJ[™H
ˆËŠH
ˆŠH
ˆH
ÈNÂˆ˜\ÙH
HŽˆ
ÈŒMˆ
ˆÝ˜]H
ÈŒH
ˆZÛ›Ú\ÙJ[™H
ˆŒŠNÂˆZZYÚHÝ˜]H
ˆˆ
ÈZÛ›Ú\ÙJ[™H
ˆŒŠH
ˆÈZ[\HŒŽÈZ›ÝYÚHŽÂˆBˆËÈÜ›Ý[™[™Îˆ\Ý[™ÚYHÛÛXÝ]H›ÛÝÙˆØ[È[™Øš™XÝË‚ˆYˆ
XœÊ‹žJHJHÂˆ›Ø]›ÛÝHÛ[ÛÝÝ\
‹‹•ÔÜËžHHQÜ›Ý[™JNÂˆ˜\ÙH
HZ^
ÌK‹›ÛÝ
NÂˆ˜\ÙHHZ^
˜\ÙK˜\ÙH
ˆ™XÌÊKŒ‹ŽM‹Ž
K
KˆH›ÛÝ
H
ˆŒÍJNÂˆBˆËÈ[\[™H\ÝX›Ý™H[žHØ]\ˆÝ\™˜XÙK‚ˆ›Ø]Ù][™HH
KˆHÛ[ÛÝÝ\
ŒŒK•ÔÜËžHHUØ]\“]™[
JH
ˆUÙ]Âˆ˜\ÙH
HKˆHÙ][™H
ˆŒÍNÈZ›ÝYÚHZ^
Z›ÝYÚŒÍKÙ][™H
ˆŽ
NÂˆY™\ÙPÛÛÜ‹œ™ØˆH˜\ÙNÂŸB˜Ù[˜Ý[ÛˆÊKK
^Ù›ÜŠ]ˆÙˆ
ZK[šY›Ü›\ÖÛ—OYVÛ—_Y[˜Ý[Ûˆ	
KO^ßJ^Û][™]ÈÛŠÝ™\^ÛÛÜœÎˆL›ÝYÚ™\ÜÎ‹ŽKY][™\ÜÎŒÚYN™KœÚY_š_JNÜ™]\›ˆ›Û™Y›Ü™PÛÛ\[O[OžÜÊ‹KÈU[YH‹Q›ØÝ\È‹PÝ]‹T™\È‹R[\š[Üˆ‹PØ[Vˆ‹T›ÛÛH‹UØ]\“]™[‹QÜ›Ý[™H‹UÙ]‹S™X\ˆ‹QÜ›Ý[™^‹QÜ›Ý[™Z^—JK‹™\^ÚY\[‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜]šX]H›Ø]Ú[™Â˜\žZ[™È›Ø]’Ú[™Â˜\žZ[™È™XÌÈ•ÔÜÎÂ˜\žZ[™È™XÌÈ•Óœ›NØ
Kœ™\XÙJˆÚ[˜ÛYH›Ú™XÝÝ™\^ˆ‹Ú[˜ÛYH›Ú™XÝÝ™\^‚’Ú[™HÚ[™Â•ÔÜÈH
[Ù[X]š^
ˆ™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽÂ•Óœ›HH›Ü›X[^™JX]Ê[Ù[X]š^
H
ˆØš™XÝ›Ü›X[
NØ
K‹™œ˜YÛY[ÚY\[‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜\žZ[™È›Ø]’Ú[™Â˜\žZ[™È™XÌÈ•ÔÜÎÂ˜\žZ[™È™XÌÈ•Óœ›NÂ[šY›Ü›H›Ø]U[YKR[\š[Ü‹UØ]\“]™[QÜ›Ý[™KUÙ]Â[šY›Ü›H™XÌÈQ›ØÝ\ÎÂ[šY›Ü›H™XÍPÝ]T›ÛÛNÂ[šY›Ü›H™XÌˆT™\ËPØ[V‹S™X\ŽÂ[šY›Ü›HYÚØ[\\Œ‘QÜ›Ý[™^Â[šY›Ü›H›Ø]QÜ›Ý[™Z^Â™XÍZÕ
]™XÌˆ
HÈ™]\›ˆ^[™]Ú
QÜ›Ý[™^Û[\
]™XÌŠ
K]™XÌŠMKL
JK
NÈB˜
ÝÛŠÊK››ÐÝ]ØÙYš[™HRÓ“×ÐÕU˜ˆˆŠJKœ™\XÙJˆÚ[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[‚˜
ÑÚ
ÚžJKœ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚˜
ÉJKœ™\XÙJˆÚ[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[‚œ›ÝYÚ™\ÜÑ˜XÝÜˆHZ›ÝYÚØ
Kœ™\XÙJˆÚ[˜ÛYHY][™\ÜÛX\Ùœ˜YÛY[ˆ‹Ú[˜ÛYHY][™\ÜÛX\Ùœ˜YÛY[‚šYˆ
’Ú[™ˆLH	‰ˆ’Ú[™LKJHY][™\ÜÑ˜XÝÜˆHÎØ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹Ú[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ï‚šYˆ
Z[\ˆŠH›Ü›X[HZØ[\
]•šY]ÔÜÚ][Û‹›Ü›X[ZZYÚZ[\
NØ
_K˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›Z]ÛÜ›ŠÊK››ÐÝ]È‹[˜ÈŽˆˆŠKY[˜Ý[ÛˆL
J^Û]O[™]ÈÛŠÝ™\^ÛÛÜœÎˆL›ÝYÚ™\ÜÎ‹ÎY][™\ÜÎŒÚYN›Ú_JNÜ™]\›ˆK›Û™Y›Ü™PÛÛ\[O]OžÜÊKÈU[YH‹UÚ[™‹S™X\ˆ‹PÝ]‹Q›ØÝ\È‹T™\È—JK[šY›Ü›\ËS™X\ZKS™X\”Ë™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚[šY›Ü›H™XÌˆS™X\‹T™\ÎÂ[šY›Ü›H™XÍPÝ]Â[šY›Ü›H™XÌÈQ›ØÝ\ÎÂ˜
ÝÛŠKœ™\XÙJˆÚ[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[‚˜
ÑÚ
Þ˜ÊK™\^ÚY\]™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚[šY›Ü›H›Ø]U[YKUÚ[™Ø
Kœ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆ›Ø]ÝÒHÛ[\
˜[œÙ›Ü›YYžK‹‹
NÂˆ›Ø]HU[YH
ˆKMH
È˜[œÙ›Ü›YYž
ˆŒÈ
È˜[œÙ›Ü›YYžˆ
ˆŽNÂˆ˜[œÙ›Ü›YYž
ÏH
Ú[Š
H
ˆŒŽ
ÈÚ[Š
ˆ‹ÊH
ˆŒ
H
ˆÝÒ
ˆUÚ[™Âˆ˜[œÙ›Ü›YYžˆ
ÏH
ÛÜÊ
ˆŽÊH
ˆŒ
H
ˆÝÒ
ˆUÚ[™Âˆ˜[œÙ›Ü›YYžH
ÏHÚ[Š
ˆKŽJH
ˆŒˆ
ˆÝÒ
ˆUÚ[™Ø
K™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆY™\ÙPÛÛÜ‹œ™Øˆ
HÛÑœ›Û˜XÚ[™ÈÈKŒˆŽŽØ
_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›ZY›ÛXYÙH‹_Y[˜Ý[Ûˆš
KO^ßJ^Û][™]ÈÛŠÝ™\^ÛÛÜœÎˆL›ÝYÚ™\ÜÎ™Kœ›ÝYÚ™\ÜÏÏËŽKY][™\ÜÎŒÚYN™K™ÝX›TÚYOÛÚN•š_JNÜ™]\›ˆ›Û™Y›Ü™PÛÛ\[O[OžÜÊ‹KÈU[YH‹UÚ[™‹S™X\ˆ‹PÝ]‹Q›ØÝ\È‹T™\È—JK‹[šY›Ü›\ËS™X\ZKS™X\”Ë‹™œ˜YÛY[ÚY\[‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚[šY›Ü›H™XÌˆS™X\‹T™\ÎÂ[šY›Ü›H™XÍPÝ]Â[šY›Ü›H™XÌÈQ›ØÝ\ÎÂ˜
ÝÛŠKœ™\XÙJˆÚ[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[‚˜
ÑÚ
Þ˜ÊK‹™\^ÚY\[‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚[šY›Ü›H›Ø]U[YKUÚ[™Â˜]šX]H›Ø]ÝØ^NØ
Kœ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆÚY™YˆTÑWÒS”ÕSÒS‘Âˆ™XÌÈ\H™XÌÊ[œÝ[˜ÙSX]š^Ì×VÌK[œÝ[˜ÙSX]š^Ì×VÌWK[œÝ[˜ÙSX]š^Ì×VÌ—JNÂˆÙ[ÙBˆ™XÌÈ\H™XÌÊŠNÂˆÙ[™Y‚ˆ›Ø]HU[YH
ˆKŒÍH
È\ž
ˆŒÍÈ
È\žˆ
ˆLNÂˆ›Ø]ÈHÝØ^H
ˆUÚ[™Âˆ˜[œÙ›Ü›YYž
ÏH
Ú[Š
H
ˆŒˆ
ÈÚ[Š
ˆ‹ŒÈ
È˜[œÙ›Ü›YYžH
ˆËŠH
ˆŒJH
ˆÎÂˆ˜[œÙ›Ü›YYžˆ
ÏHÛÜÊ
ˆÍÊH
ˆŒH
ˆÎÂˆ˜[œÙ›Ü›YYžHOHXœÊÚ[Š
ˆKŒÊJH
ˆŒˆ
ˆÎØ
_K˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›Z\ØØ]\ˆŠÊK™ÝX›TÚYOÈ‹YŽˆˆŠKY[˜Ý[Ûˆ
J^Û]O[™]ÈÛŠÝ™\^ÛÛÜœÎˆL›ÝYÚ™\ÜÎŒKY][™\ÜÎŒJNÜ™]\›ˆK›Û™Y›Ü™PÛÛ\[O]OžÜÊKÈTš\H‹UØ]\“]™[‹U[YH‹S[ÛH‹S[Ûˆ‹S[Û“ˆ‹TÝ[‘\ˆ—JK™\^ÚY\]™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜\žZ[™È™XÌÈ•ÔÜÎØ
Kœ™\XÙJˆÚ[˜ÛYH›Ú™XÝÝ™\^ˆ‹Ú[˜ÛYH›Ú™XÝÝ™\^‚•ÔÜÈH
[Ù[X]š^
ˆ™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽØ
K™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜\žZ[™È™XÌÈ•ÔÜÎÂ[šY›Ü›H›Ø]Tš\KUØ]\“]™[U[YNÂ˜
ÝÛŠÒ
Kœ™\XÙJˆÚ[˜ÛYHYÚ×Ùœ˜YÛY[Ø™YÚ[ˆ‹›YÚ×Ùœ˜YÛY[Ø™YÚ[‹œ™\XÙJ™Ù]\™XÝ[Û˜[YÚ[™›Ê\™XÝ[Û˜[YÚ\™XÝYÚ
NÈ‹Ù]\™XÝ[Û˜[YÚ[™›Ê\™XÝ[Û˜[YÚ\™XÝYÚ
NÂ‚BY\™XÝYÚ˜ÛÛÜˆ
HZÚYNØ
JKœ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ›Ø]ZÚYHHZ[Û”ÚYÝÊ•ÔÜÈ
È™XÌÊ‹ŒKŠKŠNÂˆ™XÌˆH•ÔÜËžŽÂˆ›Ø]Üš]HZÛ›Ú\ÙJ
ˆŒKŠH
ˆH
ÈZÛ›Ú\ÙJ
ˆŒËŠH
ˆNÂˆ›Ø]\™ÙHHZÛ›Ú\ÙJ
ˆŽJNÂˆ›Ø]š\H
Ú[ŠÝ
™XÌŠŽËMJJH
ˆMËˆ
ÈZÛ›Ú\ÙJ
ˆMJH
ˆKˆ
ÈZÛ›Ú\ÙJ
ˆ‹ŒÊH
ˆ‹ŠH
ˆH
ÈJH
ˆÛ[ÛÝÝ\
ŒËÍKZÛ›Ú\ÙJ
ˆŒLŠJNÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HŽH
ÈŒLˆ
ˆÜš]
ÈŒˆ
ˆ
\™ÙHHJNÂˆ›Ø]Ù]HKˆHÛ[ÛÝÝ\
ŒŒŒ‹•ÔÜËžHHUØ]\“]™[
NÂˆY™\ÙPÛÛÜ‹œ™Øˆ
HKˆHÙ]
ˆŒÌŽÂˆ›Ø]ZYÚHÜš]
ˆH
Èš\
ˆTš\H
ˆˆ
È\™ÙH
ˆŒÎÂˆ›Ø]›ÝYÚHZ^
K‹KÙ]
NØ
Kœ™\XÙJˆÚ[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[‚œ›ÝYÚ™\ÜÑ˜XÝÜˆH›ÝYÚØ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹Ú[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ï‚››Ü›X[HZØ[\
]•šY]ÔÜÚ][Û‹›Ü›X[ZYÚŒM
ÈTš\H
ˆŒ
NØ
_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›Z]\œ˜Z[ˆ‹_Y[˜Ý[ÛˆL
J^Û]O[™]ÈÛŠØÛÛÜŽŒMÍÍÌŒMK›ÝYÚ™\ÜÎ‹ŒKY][™\ÜÎŒ˜[œÜ\™[ˆL\Üš]NˆL[“X\[[œÚ]N‹ŽJNÜ™]\›ˆK›Û™Y›Ü™PÛÛ\[O]OžÜÊKÈU[YH‹U\œ˜Z[•^‹P›Ý[™È‹TÚ[ÝÈ‹QY\‹Q›ÝÈ‹UØ]™P[\‹Q›Ø[H‹SšYÚ—JNÛ]Xˆ[šY›Ü›H›Ø]U[YKUØ]™P[\Âˆ™XÌÈZÝØ]™J™XÌˆ
^ÂˆËÈ™]\›œÈZYÚ[™Ü˜YY[
ÙÙŠBˆ™XÌÈˆH™XÌÊŠNÂˆ™XÌˆHH™XÌŠŒÌ‹ŒNJKˆH™XÌŠKŒŒKJKÈH™XÌŠKKŒÌÊKH™XÌŠŒLËŒŠNÂˆ›Ø]LHHÝ
JJŒKŒ
ÈU[YJŒKŒKLˆHÝ
ŠJŒKˆ
ÈU[YJŒKKLÈHÝ
ÊJŒ‹ˆ
ÈU[YJŒ‹ŒKMHÝ

JŒË
ÈU[YJŒ‹ŽÂˆ‹žHÚ[ŠLJJ‹H
ÈÚ[ŠLŠJ‹ŒÈ
ÈÚ[ŠLÊJ‹ŒLÈ
ÈÚ[ŠM
J‹ŒÎÂˆ‹ž^ˆHÛÜÊLJJ‹JŒKŒ
™H
ÈÛÜÊLŠJ‹ŒÊŒKŠ™ˆ
ÈÛÜÊLÊJ‹ŒLÊŒ‹Š™È
ÈÛÜÊM
J‹ŒÊŒË
™Âˆ™]\›ˆˆ
ˆUØ]™P[\ÂˆXÝ™\^ÚY\]™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜\žZ[™È™XÌÈ•ÔÜÎÂ˜
ÛŠKœ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆ™XÌÈÜH
[Ù[X]š^
ˆ™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽÂˆYˆ
UØ]™P[\ˆŠH˜[œÙ›Ü›YYžH
ÏHZÝØ]™JÜžŠKžØ
Kœ™\XÙJˆÚ[˜ÛYH›Ú™XÝÝ™\^ˆ‹Ú[˜ÛYH›Ú™XÝÝ™\^‚•ÔÜÈH
[Ù[X]š^
ˆ™XÍ
˜[œÙ›Ü›YYKŠJKž^ŽØ
K™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜\žZ[™È™XÌÈ•ÔÜÎÂ[šY›Ü›HØ[\\Œ‘U\œ˜Z[•^Â[šY›Ü›H™XÍP›Ý[™ÎÂ[šY›Ü›H™XÌÈTÚ[ÝËQY\Â[šY›Ü›H™XÌˆQ›ÝÎÂ[šY›Ü›H›Ø]Q›Ø[KSšYÚÂ˜
ÝÛŠÛŠKœ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌˆ]ˆH
•ÔÜËžˆHP›Ý[™ËžJHÈ
P›Ý[™ËžÈHP›Ý[™ËžJNÂˆ™XÍH^\™L‘
U\œ˜Z[•^Û[\
]‹™XÌŠŒJK™XÌŠŽNNJJJNÂˆ›Ø]\Hœˆ
ˆ‹Âˆ›Ø]Y\HÛ[ÛÝÝ\
ŒKŒK\
NÂˆ™XÌÈØÈHZ^
TÚ[ÝËQY\Y\
NÂˆ™XÌˆœH•ÔÜËžŽÂˆ›Ø]›ˆHZÛ›Ú\ÙJœ
ˆKH
È™XÌŠU[YH
ˆŒÍK]U[YH
ˆŒÊJH
ˆˆ
ÈZÛ›Ú\ÙJœ
ˆLËˆHQ›ÝÈ
ˆU[YH
ˆKŠH
ˆÂˆ›Ø]˜[™HKˆHÛ[ÛÝÝ\
Œ‹ŒH
ÈQ›Ø[H
ˆŒK\
NÂˆ›Ø]\HH
ÈH
ˆÚ[Š\
ˆMKˆHU[YH
ˆ‹Œˆ
È›ˆ
ˆËŠNÂˆ›Ø]›Ø[HH˜[™
ˆÛ[ÛÝÝ\
KŽ›ˆ
ˆÍH
È\
ˆJNÂˆ›Ø[H
ÏH
KˆHÛ[ÛÝÝ\
ŒŒN\
JH
ˆH
ˆQ›Ø[NÂˆ›Ø[H
HŒÍH
ÈH
ˆQ›Ø[NÂˆ›Ø[HHÛ[\
›Ø[K‹KŠNÂˆY™\ÙPÛÛÜ‹œ™ØˆHZ^
ØË™XÌÊŽ‹ŽKŽ
H
ˆ
KˆHSšYÚ
ˆŠK›Ø[H
ˆŽJNÂˆY™\ÙPÛÛÜ‹˜HHÛ[\
Z^
NŽMÛ[ÛÝÝ\
Œ‹Ë\
JH
È›Ø[K‹KŠNØ
Kœ™\XÙJˆÚ[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[‚œ›ÝYÚ™\ÜÑ˜XÝÜˆHZ^
ŒKÍK›Ø[JNØ
Kœ™\XÙJˆÚ[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ïˆ‹Ú[˜ÛYH›Ü›X[Ùœ˜YÛY[ÛX\Ï‚ˆÂˆ™XÌˆH•ÔÜËžŽÂˆ™XÌˆ›HQ›ÝÈ
ˆU[YNÂˆ›Ø]HHŒÂˆ›Ø]HZÙ˜›J
ˆKˆH›
KHZÙ˜›J

È™XÌŠKŠJH
ˆKˆH›
KˆHZÙ˜›J

È™XÌŠ‹JJH
ˆKˆH›
NÂˆ™XÌˆÈH™XÌŠHˆH
HÈH
ˆŒMNÂˆ›Ø]ÌHZÛ›Ú\ÙJ
ˆ‹ŒÈ
È›
ˆ‹ŒH
ÈU[YH
ˆŒJKÞHZÛ›Ú\ÙJ

È™XÌŠKŠJH
ˆ‹ŒÈ
È›
ˆ‹ŒH
ÈU[YH
ˆŒJKÞˆHZÛ›Ú\ÙJ

È™XÌŠ‹JJH
ˆ‹ŒÈ
È›
ˆ‹ŒH
ÈU[YH
ˆŒJNÂˆÈ
ÏH™XÌŠÞHÌÞˆHÌ
HÈH
ˆŒNÂˆYˆ
UØ]™P[\ˆŠHÈ
ÏHZÝØ]™J
Kž^ŽÂˆ™XÌÈÛˆH›Ü›X[^™J™XÌÊYËžK‹YËžJJNÂˆ›Ü›X[H›Ü›X[^™J
šY]ÓX]š^
ˆ™XÍ
Û‹ŠJKž^ŠNÂˆX
_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›Z]Ø]\ˆ‹_]˜\ˆØÏVÞÚŒ™[ŽˆˆÌLŒ˜H‹ÜŽˆˆÌYŒ™MÈ‹Û™ˆˆÌLMXÈ‹Ý[ŽˆˆÎYMˆ‹ÚNŒKÎˆˆÌØMM‹ÎˆˆÌXÌXLMˆ‹N‹ÍK[Ž‹‹^™N‹MKÛÝYˆˆÌŒÌMHŸKÚ‹™[ŽˆˆÌÌNÌ‹ÜŽˆˆÌ˜ÌØMXÈ‹Û™ˆˆÌLŒMŒYH‹Ý[ŽˆˆÎYMˆ‹ÚN‹ŽKÎˆˆÌØMMˆ‹ÎˆˆÌXÌXLMˆ‹N‹Ë[Ž‹^™N‹MKÛÝYˆˆÌ˜ŒÍMLŸKÚK‹™[ŽˆˆÌÍYH‹ÜŽˆˆØÍNMÍˆ‹Û™ˆˆÌØL˜ÌÈ‹Ý[ŽˆˆÙ™ŽXMŒˆ‹ÚN‹ŽKÎˆˆÍ˜™ŽH‹ÎˆˆÍLÍŒˆ‹N‹MK[Ž‹‹^™N‹ÍKÛÝYˆˆÙLLŸKÚ‹‹™[ŽˆˆÌÙL‹ÜŽˆˆÙŒ˜ÎÈ‹Û™ˆˆÍ˜ML‹Ý[ŽˆˆÙ™˜™N‹ÚNŒ‹ŒKÎˆˆÎ˜L˜Í‹ÎˆˆÍØMXÍ‹N‹Œ‹[Ž‹Œ‹^™N‹ËÛÝYˆˆÙ™ŒŸKÚŽŒ‹™[ŽˆˆÌÙÎÍ‹ÜŽˆˆÙYÙˆ‹Û™ˆˆÎMÍN‹Ý[ŽˆˆÙ™™M˜Ìˆ‹ÚNŒËÎˆˆÎY˜™™L‹ÎˆˆÎXMÙXH‹N‹Ë[Ž‹Î^™N‹MKÛÝYˆˆÙ™™™™™ˆŸKÚŒLKK™[ŽˆˆÌÍÍÎ‹ÜŽˆˆØÙ™LXH‹Û™ˆˆÎMYˆ‹Ý[ŽˆˆÙ™™M‹ÚNŒËŒÍKÎˆˆØM˜Í™Mˆ‹ÎˆˆØMŒ‹N‹Ì‹[Ž‹Ž‹^™N‹KÛÝYˆˆÙ™™™™™ˆŸKÚŒMK™[ŽˆˆÌØÍ˜Ì‹ÜŽˆˆÙL™ØÎ‹Û™ˆˆÎMŽXÈ‹Ý[ŽˆˆÙ™™NXÍˆ‹ÚNŒËŒMKÎˆˆØL˜™™È‹ÎˆˆØLŽXÈ‹N‹Ë[Ž‹Ž^™N‹MKÛÝYˆˆÙ™™ŽXÈŸKÚŒMËŒ‹™[ŽˆˆÍ™˜N‹ÜŽˆˆÙŒ˜ÍH‹Û™ˆˆÎM˜M‹Ý[ŽˆˆÙ™˜ÌØH‹ÚNŒ‹KÎˆˆÎXXNÍˆ‹ÎˆˆÎXMÌ‹N‹[Ž‹‹^™N‹Ì‹ÛÝYˆˆÙ™™LŽŸKÚŒNŒË™[ŽˆˆÌØMÎ‹ÜŽˆˆÙYNMMŒˆ‹Û™ˆˆÍXLÙL˜È‹Ý[ŽˆˆÙ™ŽM‹ÚNŒKËÎˆˆÍØÍÙXL‹ÎˆˆÍ˜MŒÌ‹N‹MK[Ž‹K^™N‹ŽKÛÝYˆˆÙ™ŽYMÌˆŸKÚŒNKŒK™[ŽˆˆÌXÌ‹ÜŽˆˆÎMYM˜H‹Û™ˆˆÌ˜LŒˆ‹Ý[ŽˆˆÙ™ŽL‹ÚN‹ÍKÎˆˆÍMMŒH‹ÎˆˆÌ˜ÌŒŒŒ‹N‹Œ‹[Ž‹ŒÎ^™N‹ÍKÛÝYˆˆÎXM˜MÎŸKÚŒŒ™[ŽˆˆÌŒMLÌ‹ÜŽˆˆÌ˜ÌÍÍMˆ‹Û™ˆˆÌLŒMŒYH‹Ý[ŽˆˆØMŽM‹ÚN‹ŽMKÎˆˆÌØMˆ‹ÎˆˆÌXÌXLMˆ‹N‹Ì‹[Ž‹‹^™N‹‹ÛÝYˆˆÌ˜ÌÍLŸKÚŒ™[ŽˆˆÌLŒ˜H‹ÜŽˆˆÌYŒ™MÈ‹Û™ˆˆÌLMXÈ‹Ý[ŽˆˆÎYMˆ‹ÚNŒKÎˆˆÌØMM‹ÎˆˆÌXÌXLMˆ‹N‹ÍK[Ž‹‹^™N‹MKÛÝYˆˆÌŒÌMHŸWK›X\
OOŠË‹‹šK™[““
Kž™[ŠKÜ““
KšÜŠKÛ™“
K™Û™
KÝ[““
KœÝ[ŠKÓ“
KšÊKÓ“
KšÊKÛÝY“
K˜ÛÝY
_JJKSOJKK
OO–ÚVÌJÊVÌKZVÌJJVÌWJÊVÌWKZVÌWJJVÌ—JÊVÌ—KZVÌ—JJNÙ[˜Ý[ÛˆŒ
J^Û]OJIL
Ì
ILLÙ›ÜŠÝØË›[™ÝL‰‰šØÖÝ
ÌWKšYNÊ]
ÊÎÛ]ZØÖÝKÏZØÖÝ
ÌWK]Ý
K
K[‹š
KÓX]›X^
YKMËš[‹š
JKOZO›–ÚJÊÖÚK[–ÚJJœ‹ÏZO™SJ–ÚKÖÚKŠKÏ^]
K]Ý
ŽK‹Œ‹JJÝÝ
NËNKŽKJKJNÜ™]\›žÚÝ\Ž™K™[š]›Êž™[“ŠKÜš^›ÛŽ›ÊšÜ“ŠKÜ›Ý[™›Ê™Û™ŠKÝ[Ž›ÊœÝ[“ŠKÝ[’[[œÚ]N˜JœÚHŠK[ZTÚÞN›ÊšÓŠK[ZQÜ›Ý[™›ÊšÓŠK[ZR[[œÚ]N˜JšHŠK[Ž˜J™[ˆŠK^™N˜Jš^™HŠKÛÝY›Ê˜ÛÝYŠKšYÚ˜ß_Y[˜Ý[ÛˆÌ
KO[™]ÈÊ^Û]JIL
Ì
ILÚYŠMKŒ‰‰LNKŒŠ^Û]^]

MKŠKÌLËKŒËKŒÊKÏSX]›X^
ŒÍKX]œÚ[ŠX]”Jž]
‹JJJŒKŒŠËŒÊKSX]”J›‹OSX]˜ÛÜÊÊNÙKœÙ]
X]˜ÛÜÊŠJ˜KX]œÚ[ŠÊKX]œÚ[ŠŠJ˜J‹ŒŠËŒÊ_Y[ÙHKœÙ]
K‹ÎŠNÜ™]\›ˆK››Ü›X[^™J
_Y[˜Ý[ÛˆŒ
KO[™]ÈÊ^Û]J
IL
Ì
ILMKŠKÌLËÏSX]œÚ[ŠX]”Jž]
‹KŒ‹KŒŠJJŒKŒŠËŒËSX]”J›‹OSX]˜ÛÜÊÊNÜ™]\›ˆKœÙ]
X]˜ÛÜÊŠJ˜KX]œÚ[ŠÊKX]œÚ[ŠŠJ˜J‹ŒŠËŒÊK››Ü›X[^™J
_]˜\ˆOX˜\žZ[™È™XÌÈ‘\ŽÂ›ÚYXZ[Š
^Âˆ‘\ˆHÜÚ][ÛŽÂˆ™XÍH›Ú™XÝ[Û“X]š^
ˆ[Ù[šY]ÓX]š^
ˆ™XÍ
ÜÚ][Û‹KŠNÂˆÛÔÜÚ][ÛˆHž]ÝÎÂŸXSOX[šY›Ü›H™XÌÈV™[š]RÜš^›Û‹QÜ›Ý[™TÝ[ÛÛÜ‹PÛÝYÛÛÜ‹TÝ[‘\‹S[ÛÛ‘\ŽÂ[šY›Ü›H›Ø]U[YKPÛÝYÛÝ™\‹SšYÚR^™KTÝ[”Ú^™NÂ˜\žZ[™È™XÌÈ‘\ŽÂ‰ÝÛŸB™›Ø]Ý\‘šY[
™XÌÈ
^Âˆ™XÌÈH
ŒŒŒŽÂˆ™XÌÈHH›ÛÜŠ
NÂˆ›Ø]HZÚ\ÚLŠKžH
ÈKžŠŒMËŒÌJNÂˆ›Ø]Ý\ˆHÛ[ÛÝÝ\
ŽNMKK‹
NÂˆ™XÌÈˆHœ˜XÝ

KKNÂˆÝ\ˆ
HÛ[ÛÝÝ\
KŒ[™Ý
ŠJJŒKŽÂˆ›Ø]ÈHŠË
œÚ[ŠU[YJŒ‹ŠÚ
ŽLŠNÂˆ™]\›ˆÝ\ŠÎÂŸB›ÚYXZ[Š
^Âˆ™XÌÈH›Ü›X[^™J‘\ŠNÂˆ›Ø]HžNÂˆ™XÌÈÛÛHZ^
RÜš^›Û‹V™[š]ÝÊÛ[ÛÝÝ\
KŒ‹Œ‹
KŒŠJNÂˆ›Ø]™[ÝÈHÛ[ÛÝÝ\
ŒKŒL‹
NÂˆÛÛHZ^
ÛÛQÜ›Ý[™™[ÝÊNÂˆ›Ø]˜[™H^
XXœÊKŒJJŒNŠJR^™NÂˆÛÛHZ^
ÛÛRÜš^›ÛŠŒKŒ‹Û[\
˜[™
‹MK‹KŠJNÂˆ›Ø]ÙHX^
Ý
TÝ[‘\ŠKŠNÂˆ›Ø]Ý[•š\ÈHÛ[ÛÝÝ\
KŒL‹Œ‹TÝ[‘\‹žJNÂˆÛÛ
ÏHTÝ[ÛÛÜŠŠÝÊÙ‹ŠJ‹ŒŒŠÜÝÊÙŠJ‹MJJœÝ[•š\ÊŠK‹]SšYÚ
‹ŽJNÂˆÛÛ
ÏHTÝ[ÛÛÜŠœÛ[ÛÝÝ\
K‹]TÝ[”Ú^™KK‹]TÝ[”Ú^™J‹MKÙ
JŒMŠœÝ[•š\ÊŠK‹]SšYÚ
NÂˆËÈ[ˆšY[™ÈÛÝYXÚÈ]œ›ÛHHÝ[ˆÚYK‚ˆYŠŒŠ^Âˆ™XÌˆ]ˆHž‹Ê
ËŒLŠNÂˆ™XÌˆšYH™XÌŠU[YJ‹Œ‹U[YJ‹ŒŒŠNÂˆ›Ø]ÈHZÙ˜›J]Š‹ŽJÙšY
J‹JÛZÙ˜›J]ŠŒ‹ËYšY
ŒKÊJ‹ŒÍNÂˆ›Ø]ÛÝ™\ˆHÛ[ÛÝÝ\
Ì‹]PÛÝYÛÝ™\Š‹ŒÍ‹ŽNÊNÂˆÛÝ™\ˆ
HÛ[ÛÝÝ\
ŒŒŒ‹
NÂˆ™XÌÈ]HPÛÝYÛÛÜŠŠÎ
ËMJœÝÊÙËŠJJÝTÝ[ÛÛÜŠœÝÊÙLŠJ‹ŠœÝ[•š\ÎÂˆÛÛHZ^
ÛÛ]
›Z^
K‹MKSšYÚ
KÛÝ™\Š‹ŽŠNÂˆBˆËÈ[ÛÛˆ[™Ý\œË‚ˆYŠSšYÚ‹ŒJ^Âˆ›Ø]YHX^
Ý
S[ÛÛ‘\ŠKŠNÂˆÛÛ
ÏH™XÌÊŽKŽKKŠJœÛ[ÛÝÝ\
ŽNNMMKŽNNMËY
JŒËJSšYÚÂˆÛÛ
ÏH™XÌÊŒÍK‹ŠJœÝÊYŠJ‹ŒJSšYÚÂˆÛÛ
ÏH™XÌÊŽMKŽMËKŠJœÝ\‘šY[

JSšYÚ
œÛ[ÛÝÝ\
Œ‹ŒK
NÂˆBˆÛÑœ˜YÐÛÛÜˆH™XÍ
ÛÛKŠNÂŸXÙ[˜Ý[ÛˆL

^Ü™]\›ˆ™]È
Ý[šY›Ü›\ÎžÝV™[š]žÝ˜[YN›™]È™_KRÜš^›ÛŽžÝ˜[YN›™]È™_KQÜ›Ý[™žÝ˜[YN›™]È™_KTÝ[ÛÛÜŽžÝ˜[YN›™]È™_KPÛÝYÛÛÜŽžÝ˜[YN›™]È™_KTÝ[‘\ŽžÝ˜[YN›™]ÈÊK
_KS[ÛÛ‘\ŽžÝ˜[YN›™]ÈÊKŒË‹KÊK››Ü›X[^™J
_KU[YNžÝ˜[YNŒKPÛÝYÛÝ™\ŽžÝ˜[YN‹ŒÍ_KSšYÚžÝ˜[YNŒKR^™NžÝ˜[YN‹ŸKTÝ[”Ú^™NžÝ˜[YNYKM__K™\^ÚY\ŽKœ˜YÛY[ÚY\ŽšSKÚYN˜ZK\Üš]NˆLK\\ÝˆL›ÙÎˆL_J_Y[˜Ý[ÛˆÌ
KK‹Ê^Û]ZK[šY›Ü›\ÎÜ‹V™[š]˜[YKœÙ]‘ÐŠ‹‹™Kž™[š]
K‹RÜš^›Û‹˜[YKœÙ]‘ÐŠ‹‹™KšÜš^›ÛŠK‹QÜ›Ý[™˜[YKœÙ]‘ÐŠ‹‹™K™Ü›Ý[™
K‹TÝ[ÛÛÜ‹˜[YKœÙ]‘ÐŠ‹‹™KœÝ[ŠK‹PÛÝYÛÛÜ‹˜[YKœÙ]‘ÐŠ‹‹™K˜ÛÝY
K‹TÝ[‘\‹˜[YK˜ÛÜJ
K‹U[YK˜[YO[‹‹SšYÚ˜[YOYK›šYÚ‹R^™K˜[YOYKš^™K‹PÛÝYÛÝ™\‹˜[YO\ß]˜\ˆ“O^ÛY\ÛÎžÛX™[ˆ›Y\ÛÜÝ[ZXH‹Ø[™ˆˆØ˜˜MN‹ÛÚ[ˆˆÍÙ˜Íˆ‹›ØÚÎˆˆØMŽLÌÈ‹Ü™Y[œÎ–ÈˆÍ˜ÍØÍÈ‹ˆÍØŽH‹ˆÎNML‹ˆÍY™ŒØÈ—KÚX]ˆˆØÍYM˜È‹˜[ÝÎˆˆÎXŽYH‹™[YYŽ‹ŒÍK[™\ÎˆLKšYÙNŒKšYÙTŽÌšYÙUÎšYÙPžNˆ˜Ù[\ˆ‹™\[NŒÍšY[ÎŒK[\ÎŒKŒMKÝ\Ù\Î‹ŽMK™YYÎ‹ŽKÚXœÎ‹ŒK›ØÚÜÎ‹ŒK›Ý[\œÎŒÚ[ÝÎˆˆÍ™ØYH‹Y\ˆˆÌÌÍŒÙ‹›Ø[N‹K^™NŒKŒKÛÝY‹ŒŽKš[NžÛX™[ˆ›š[H‹Ø[™ˆˆØÙŒNÈ‹ÛÚ[ˆˆÍÌMYÈ‹›ØÚÎˆˆØÌ˜MØÈ‹Ü™Y[œÎ–ÈˆÍMMÍL™ˆ‹ˆÍØH‹ˆÍÍŽLÙˆ‹ˆÍÍ˜L™H—KÚX]ˆˆØÎXYMˆ‹˜[ÝÎˆˆÎMÍˆ‹™[YYŽ‹MK[™\ÎˆLKšYÙNŒLKšYÙTŽŒÍšYÙUÎŒNšYÙPžNˆØ]\ˆ‹™\[NŒšY[ÎŒK[\ÎŒKŒËÝ\Ù\Î‹ŽK™YYÎŒKÚXœÎ‹Œ‹›ØÚÜÎ‹Œ‹›Ý[\œÎŒÚ[ÝÎˆˆÍYMØÈ‹Y\ˆˆÌŒMÙˆ‹›Ø[N‹K^™N‹ŽKÛÝY‹ŒŒŸK\Ù\žÛX™[ˆ™\Ù\‹Ø[™ˆˆÙ˜ŒÎH‹ÛÚ[ˆˆØŒ‹›ØÚÎˆˆØMÎMŒ‹Ü™Y[œÎ–ÈˆÍØMØMÈ—KÚX]ˆˆØÎXYM˜È‹˜[ÝÎˆˆØŒÎXMÌ‹™[YYŽŒ‹‹[™\ÎˆLšYÙNŽKšYÙTŽŒšYÙUÎšYÙPžNˆ˜Ù[\ˆ‹™\[NŒšY[ÎŒ[\Î‹ŒKÝ\Ù\ÎŒ™YYÎ‹Œ‹ÚXœÎ‹Ë›ØÚÜÎ‹K›Ý[\œÎ‹ŒMKÚ[ÝÎˆˆÍ˜N‹Y\ˆˆÌ˜Í‹›Ø[N‹^™NŒKŒ‹ÛÝY‹ŒLŸKØ\Ú\ÎžÛX™[ˆ›Ø\Ú\È‹Ø[™ˆˆÙNH‹ÛÚ[ˆˆÎ˜‹›ØÚÎˆˆØNNÍŒˆ‹Ü™Y[œÎ–ÈˆÍXÍŒÍ‹ˆÍ˜ŽLÎH‹ˆÍÙM—KÚX]ˆˆØÎYŽH‹˜[ÝÎˆˆÎXÎMN‹™[YYŽŒ‹[™\ÎˆLšYÙNŒLšYÙTŽNšYÙUÎŒÍ‹šYÙPžNˆ˜Ù[\ˆ‹™\[NŒØ\Ú\ÔŽŒšY[ÎŒK[\ÎŒK‹Ý\Ù\Î‹ŒÍK™YYÎ‹ÚXœÎ‹‹›ØÚÜÎ‹K›Ý[\œÎ‹ŒKÚ[ÝÎˆˆÍYŽØÈ‹Y\ˆˆÌMŒÙˆ‹›Ø[N‹^™NŒKŒKÛÝY‹Œ_KÝ\NžÛX™[ˆœÝ\H‹Ø[™ˆˆØÍØŒH‹ÛÚ[ˆˆÎÍÍMH‹›ØÚÎˆˆØŒÎYÙˆ‹Ü™Y[œÎ–ÈˆÍ™MØMH‹ˆÍÙML—KÚX]ˆˆØÍYÌ‹˜[ÝÎˆˆØMNˆ‹™[YYŽ‹ŽK[™\ÎˆLKšYÙNŒËKšYÙTŽŒLšYÙUÎŒM‹šYÙPžNˆØ]\ˆ‹]X]NˆL™\[NŽKšY[Î‹Ë[\Î‹KÝ\Ù\Î‹ŒMK™YYÎ‹ŽÚXœÎ‹MK›ØÚÜÎ‹K›Ý[\œÎ‹ŒKÚ[ÝÎˆˆÍ™Ž˜H‹Y\ˆˆÌÌÍÙˆ‹›Ø[N‹K^™NŒKÛÝY‹ŒŸK™YÙXNžÛX™[ˆœ™YÙXH‹Ø[™ˆˆØÎXMÍÙ‹ÛÚ[ˆˆØLÎYH‹›ØÚÎˆˆÎM˜MMH‹Ü™Y[œÎ–ÈˆÍÍÍÍÍH—KÚX]ˆˆØÍMÍ˜H‹˜[ÝÎˆˆØNŒˆ‹™[YYŽŒKK[™\ÎˆLKšYÙNŒLËšYÙTŽŒÍšYÙUÎŒšYÙPžNˆØ]\ˆ‹™\[NŒšY[ÎŒ[\Î‹ŒL‹Ý\Ù\Î‹Œ‹™YYÎ‹ŒKÚXœÎ‹K›ØÚÜÎ‹ŽK›Ý[\œÎ‹ŒÍKÚ[ÝÎˆˆÌÙ˜ŒØY‹Y\ˆˆÌ˜ˆ‹›Ø[N‹‹^™N‹ÍKÛÝY‹ŒMKØ]\˜XÝžÛX™[ˆ˜Ø]\˜XÝ‹Ø[™ˆˆÙŒØÈ‹ÛÚ[ˆˆÍØMÈ‹›ØÚÎˆˆÍYÍ‹Ü™Y[œÎ–ÈˆÍNÌÌØH‹ˆÍÎ—KÚX]ˆˆØÍNŽ‹˜[ÝÎˆˆÎÍMLÈ‹™[YYŽŒKŒ‹[™\ÎˆLšYÙNËšYÙTŽŒËšYÙUÎŒŒšYÙPžNˆØ]\ˆ‹™\[NËšY[Î‹‹[\Î‹ŽKÝ\Ù\Î‹ŒË™YYÎ‹‹ÚXœÎ‹ŒË›ØÚÜÎ‹‹›Ý[\œÎŒKŒKÚ[ÝÎˆˆÍŽN‹Y\ˆˆÌXÍMÈ‹›Ø[N‹Ë^™N‹ŽKÛÝY‹ŒM_KÛØ\ÝžÛX™[ˆ˜ÛØ\Ý‹Ø[™ˆˆÙÍ˜L‹ÛÚ[ˆˆØLŽMŽ‹›ØÚÎˆˆØÍŒNL‹Ü™Y[œÎ–ÈˆÍ˜ÍÙ‹ˆÍØNL‹ˆÎNÍN—KÚX]ˆˆØÎŒÍ‹˜[ÝÎˆˆØNL˜H‹™[YYŽ‹K[™\ÎˆLKšYÙNŒ‹KšYÙTŽŒÌšYÙUÎŒÌšYÙPžNˆØ]\ˆ‹™\[NŒMšY[Î‹‹[\Î‹MKÝ\Ù\ÎŒKŒ‹™YYÎ‹ŒËÚXœÎ‹ŒÍK›ØÚÜÎ‹ŒË›Ý[\œÎŒÚ[ÝÎˆˆÍNŒØ‹Y\ˆˆÌMMØH‹›Ø[N‹Ë^™N‹ŽÛÝY‹ŒßK[NžÛX™[ˆ™[H‹Ø[™ˆˆØ™ŒH‹ÛÚ[ˆˆÍ™ŽMÈ‹›ØÚÎˆˆØNXØÈ‹Ü™Y[œÎ–ÈˆÍNÌÙˆ‹ˆÍØMˆ‹ˆÍÌÎMˆ‹ˆÍMLÎ—KÚX]ˆˆØ™˜YMÌˆ‹˜[ÝÎˆˆÎÙXH‹™[YYŽ‹ŒL‹[™\ÎˆLKšYÙNŒšYÙTŽŽšYÙUÎŒŒšYÙPžNˆ˜Ù[\ˆ‹X\œÚˆL™\[NŒšY[Î‹MK[\Î‹‹Ý\Ù\Î‹K™YYÎŒKŽÚXœÎ‹ŒË›ØÚÜÎŒ›Ý[\œÎŒÚ[ÝÎˆˆÍ˜ŽÈ‹Y\ˆˆÌ™MM‹›Ø[N‹ŒÍK^™NŒKŒMKÛÝY‹ŒßKÙXNžÛX™[ˆœÙXH‹Ø[™ˆˆØÎXÈ‹ÛÚ[ˆˆÎXN‹›ØÚÎˆˆÎMØM‹Ü™Y[œÎ–ÈˆÍ˜MØM—KÚX]ˆˆØÍ˜YMÌ‹˜[ÝÎˆˆØLM‹™[YYŽŒ[™\ÎˆLKšYÙNŒšYÙTŽŽLšYÙUÎŒŒšYÙPžNˆ˜Ù[\ˆ‹™\[NŒšY[ÎŒ[\ÎŒÝ\Ù\ÎŒ™YYÎŒÚXœÎŒ›ØÚÜÎŒ›Ý[\œÎŒÚ[ÝÎˆˆÌ™ÙLˆ‹Y\ˆˆÌØN‹›Ø[N‹Ž^™N‹ËÛÝY‹Œß_KSØš™XÝ™œ›ÛQ[šY\ÊØš™XÝ™[šY\Ê“JK›X\

ÚKWJOO–ÚKË‹‹™KÙ^NšKØ[™“
KœØ[™
KÛÚ[“
KœÛÚ[
K›ØÚÓ“
Kœ›ØÚÊKÜ™Y[œÓ™K™Ü™Y[œË›X\

KÚX]“
KÚX]
K˜[ÝÓ“
K™˜[ÝÊKÚ[ÝÓ“
KœÚ[ÝÊKY\“
K™Y\
_WJJKÓO[™]ÈÙ]
È™YÞ\‹™YÞ\Ù[H‹™YÞ\Ý[\H‹˜[^[™šXH‹œ™YÙXH—JNÙ[˜Ý[Ûˆ
KJ^ËÊ›Z\™YÚ[Û˜[Xš[ÛYJ‹ÚYŠ[›Z\ÞJ^Û›Z\ÞOLNÝž^Û]O[Z™YÐš[ÛYJKK
NÚYŠJ\™]\›ˆ_Yš[˜[^Û›Z\ÞOL_KÊ›Z\™YÚ[Û˜[Xš[ÛYKY[™
‹ËÊ›ZZZ˜^Š‹ÚYŠKšYOOH×ÛYXØØHŠ\™]\›ˆ‹šZ˜^Ÿ
‹šZ˜^[ZZ˜^š[ÛYJ‹™\Ù\
JNÚYŠKšYOOHšÚ[™Ü×Ý˜[^HŠ\™]\›ˆ‹šÚ[™ÜÕ˜[^_
‹šÚ[™ÜÕ˜[^O[ZZ˜^š[ÛYJ‹™\Ù\ÛX™[‰ÚÚ[™ÜË]˜[^IËØ[™‰ÈÙXÍ˜L‰ËÛÚ[‰ÈØÌ˜NNIË›ØÚÎ‰ÈØ™˜LØÉËÜ™Y[œÎ–ÉÈÎNŒ	×K™[YYŽŒKŒËšYÙNŒMKšYÙTŽŒLËšYÙUÎŒšYÙPžN‰ØÙ[\‰ËÚXœÎ‹Œ›ØÚÜÎŒK›Ý[\œÎ‹ßJJNËÊ›ZZZ˜^‹Y[™
‹ÚYŠKš\ÔÙXU›ÞXYÙJ\™]\›ˆ‹œÙXNËÊ›ZY˜\‹YX\ÝXš[ÛYJ‹ÚYŠRÑT—ÑPTÕÑÔ“ÕS‘ÚKšYJ\™]\›ˆRÑT—ÑPTÕÑÔ“ÕS‘ÚKšYK›XY_
RÑT—ÑPTÕÑÔ“ÕS‘ÚKšYK›XYO[Z˜\‘X\ÝÜ›Ý[™
KšY‹œÝ\K
JNËÊ›ZY˜\‹YX\ÝXš[ÛYKY[™
‹ËÊ›ZYX\ÝXš[ÛYJ‹ÚYŠKšYOOH×ÙXØ˜][˜HŠ\™]\›ˆ‹›YYX_
‹›YYXO[ZYÚ[™š[ÛYJ‹œÝ\K
JNËÊ›ZYX\ÝXš[ÛYKY[™
‹Û]YOË\œ˜Z[Ÿ™\Ù\‹YOË›[Ù_œ›Ý]H‹ÏZK[Y_ˆŽÜ™]\›ˆOOH›X\œÚÚ‹™[NOOHœ™YÙXHÚ‹œ™YÙXNOOH™Ü˜[š]HÚ‹˜Ø]\˜XÝOOH˜ÛY™ˆÚ‹œÝ\NOOH›[Y\ÝÛ™HÛOOHš\˜›ÜˆŸOOHœÜÚ‹˜ÛØ\Ýš‹›š[N›OOH›Ø\Ú\È‰‰OOH™\Ù\Ú‹›Ø\Ú\ÎOOH˜[]š][HÜÏOOH›Y\ÛÜÝ[ZXHŸÏOOH›]˜[Ú‹›Y\ÛÎš‹›š[NœÏOOH›Y\ÛÜÝ[ZXHÚ‹›Y\ÛÎ›OOH›Ø\Ú\ÈÚ‹›Ø\Ú\Îš‹™\Ù\Y[˜Ý[ÛˆÌ
J^Ü™]\›ˆÓKš\ÊK[YJ_Y[˜Ý[ÛˆÊKKŠ^Û]Ï[™]ÈÜ™]\›ˆËœÙ]]šX]JœÜÚ][Ûˆ‹™]È
KÊJKËœÙ]]šX]J˜ÛÛÜˆ‹™]È
KÊJKËœÙ]]šX]JœÝØ^H‹™]È
JJK‰‰œËœÙ][™^
ŠKË˜ÛÛ\]U™\^›Ü›X[Ê
KË˜ÛÛ\]P›Ý[™[™ÔÜ\™J
KßY[˜Ý[Ûˆ“JOLJ^ËÊ›Z\™X[Y\[J‹Ü™]\›ˆZ™X[[JKÚËËÜŸJNËÊ›Z\™X[Y\[KY[™
‹Û]OZÊJKV×KV×KÏV×KV×KOS
ˆÍØÍ˜MLˆŠKÏS
ˆÍYMŒÙŠKÏMËLLKŒJÙJ
J‹ŒL‹\O–ÙŠœ
œNÙ›ÜŠ]LÜZÜ
ÊÊ^Û]\ÚØ‹ËWOY

KOJŒKKŒMŠž
JŠJËŒJ“X]˜XœÊX]œÚ[Š
ŠJJNÙ›ÜŠ]OLÞOXÎÞJÊÊ^Û]Ï^KØÊ–Ýœ\Ú
ŠÓX]˜ÛÜÊÊJ‘KËJÓX]œÚ[ŠÊJ‘JNÛ]]šJËKJËJ“X]œÚ[Š
ŠJNÛ‹œ\Ú
‹‹”ŠKËœ\Ú

ž
‹ŒN
__Y›ÜŠ]LÜÜ
ÊÊY›ÜŠ]LÞÎÞ
ÊÊ^Û]\
ŠÊÌJJÞÏXŠØÊÌNÜ‹œ\Ú
‹ËŠÌKËÊÌKŠÌJ_[]OY
JKÏLMOVÈˆÍ™Î‹ˆÍYØLÙH‹ˆÍ˜ŽH‹ˆÍMÍÌ‹ˆÍØNMH—K›X\

KOS
ˆÎØHŠNÙ›ÜŠ]LÜÎÜ
ÊÊ^Û]\ÙÊ–
ÙJ
J‹ŒË\	LÏOOLÏXËKŒMJÙJ
J‹ŒŽ‹ŒJÙJ
J‹MKOKŠÙJ
J‹ŒŒ‹OKMJÙJ
J‹ŒÍKOSX]˜ÛÜÊ
KÏSX]œÚ[Š
K]›[™ÝÌËMËÏX‰‰™J
OOÓN›VÜ	[K›[™ÝNÙ›ÜŠ]LÓUÓ
ÊÊ^Û]SÕO^JJ‹Ï]ÊJ‹ÏSX]œÚ[ŠÊJJ‹QJJŠŠ‹‹KŒLÊ“X]œÚ[ŠX]”J“X]›Z[ŠKŠŒKŒMJJJŠKPŠ‹ŒÍJJËŒOK]Ê•‹^J•‹Ï]VÌJÒK]VÌWJÕÊËŒMKÏ]VÌ—JÑÎÝœ\Ú
ÊÖKUŠ‹KÊÞŠKœ\Ú
Ë
ËŒL‹ÊKœ\Ú
ËVKUŠ‹KË^ŠNÛ]ÙO]šJËšJË
ˆØMXMNŠKŠKŠ‹JNÛ‹œ\Ú
‹‹˜ÙK›X\
YOOžYJ‹ŽŠK‹‹˜ÙK‹‹˜ÙK›X\
YOOžYJ‹ŽŠJNÛ]OKŒJÐŠŒKŒNÜËœ\Ú
KKJ_Y›ÜŠ]LÓÓ
ÊÊ^Û]TŠÓ
ŒËOPŠÌÎÜ‹œ\Ú
‹KŠÌKKJÌKŠÌJK‹œ\Ú
ŠÌKJÌKŠÌ‹JÌKJÌ‹ŠÌŠ__[]S
ˆÎMLŒˆŠNÙ›ÜŠ]LÜÎÜ
ÊÊ^Û]\
Œ‹ŒJÙJ
K]›[™ÝÌËÏKŒKO]VÌJÓX]˜ÛÜÊ
J‹Œ‹O]VÌWKKŒ‹O]VÌ—JÓX]œÚ[Š
J‹Œ‹Ï[™]ÈÜŠË
K]Ë˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]LÕ‹˜ÛÝ[Õ
ÊÊ]œ\Ú
JÔ‹™Ù]

KJÔ‹™Ù]J
JŒKJÔ‹™Ù]Š
JK‹œ\Ú
‹‹ŠKËœ\Ú
ŒŠNÙ›ÜŠ]LÕ‹˜ÛÝ[Õ
ÊÊ\‹œ\Ú
ŠÕ
NÝË™\ÜÜÙJ
_\™]\›ˆÊ‹ËŠ_Y[˜Ý[ÛˆSJOLŠ^Û]OZÊJKV×KV×KÏV×KS
ˆÍ™ÙHŠKOS
ˆØMŽXMŒˆŠKÏS
ˆÍMMŒØHŠKÏLLNÙ›ÜŠ]LÚÎÚ
ÊÊ^Û]YJ
J–YJ
J‹ŒMOKJÙJ
J‹MKÏJJ
KKJJ‹ŒKOSX]˜ÛÜÊŠJ™OSX]œÚ[ŠŠJ™KŒN
ÙJ
J‹ŒL‹[JÓX]˜ÛÜÊŠJ™ËSJÓX]œÚ[ŠŠJ™ËKSX]œÚ[ŠŠJ‹ÏSX]˜ÛÜÊŠJ‹O]šJJ
OOÜŽ›ËKJ
J‹
KO]šJKKJNÚYŠœ\Ú
JØ‹JÔËKX‹KTËK
K‹œ\Ú
‹‹K›X\
OOžJ‹ÊK‹‹K›X\
OOžJ‹ÊK‹‹‘JKËœ\Ú
J‹ŽJK	LÏOOL
^Ýœ\Ú
KŒËKKŒ‹
ËŒËKKŒ‹JËŒK
NÛ]OS
ˆØŒÎX˜HŠNÛ‹œ\Ú
‹‹žK‹‹žK‹‹žJKËœ\Ú
KKJ__\™]\›ˆÊ‹Ê_Y[˜Ý[Ûˆ
KK‹ÏKËKŒKOKŒÍJ^ËÊ›Z\™X[Y\›ØÚÊ‹Ü™]\›ˆZ™X[›ØÚÊKK‹Ë‹KÑÜ‹ËÜ‹šK]JNËÊ›Z\™X[Y\›ØÚËY[™
‹Û]Ï[™]ÈÜŠKJKÏ[Ëš[™^ÛËÓ›Û’[™^Y

N›ËXË˜]šX]\ËœÜÚ][Û‹V×KV×KOV×KÏS

KOS
ŠKOZÊJKVÓJ
JŒLJ
JŒLJ
JŒLNÙ›ÜŠ]LÜ˜ÛÝ[Ü
ÊÊ^Û]Z™Ù]

KZ™Ù]J
KÏZ™Ù]Š
KO[ÜŠ
Œ‹ŒJÝ–ÌKÊŒ‹ŒJØŠŒKÊÝ–ÌWJKOLJÊKKJJ˜JŒŽÞ
QKŠQJœËÊQKKŒMI‰ŠKKŒMJÊŠËŒMJJ‹ŒŠK‹œ\Ú
ŠËŒMKÊNÛ]O]šJËK]
JØŠ‹ŠÊKKJJ‹‹JJNÙœ\Ú
‹‹žJKKœ\Ú
X]›X^
ŠËŒMJJœŠ_\™]\›ˆË™\ÜÜÙJ
KÊ‹J_]˜\ˆÓOZOOš
KKˆÍMŒÍ‹ˆÎNMXH‹Œ‹ŒKŠKLJKJOOš
KKOÈˆÌÙLÍÌŽˆˆÎÍØMŒˆ‹OÈˆÍØMÍXÈŽˆˆØÌ˜YNÈ‹NJNÙ[˜Ý[ÛˆJOL
^Û]OV×KV×KV×KÏVËŽMŽKŽ—KZO–Ú
‹ŽNK
‹ŽM—KÏVË‹ŒÌ‹ŒŒ—KVËŽ‹ÍËÌWKVËŽNKŽMKŽKÏVËŒLKŒKŒ×KOJ‹KÊOOžÙKœ\Ú
‹‹š‹‹™‹‹‹™‹‹š‹‹™‹‹JNÙ›ÜŠ]OLÛOŽÛJÊÊ]œ\Ú
‹‹™ÊK‹œ\Ú

_KÏJ‹KËKKŠOOžÛ]Z]KÌ‹Z
ÝKÌ‹Y[KÌ‹ÏY
ÛKÌ‹OYŠÙÎØJÜK×KÞK×KÞK—KÜK—KŸJKJÜ‹×KÞ‹×KÞK×KÜK×KK›X\
OO‘J‹ŽMÊJKJÞ‹—KÜ‹—KÜK—KÞK—KK›X\
OO‘J‹ŽJJKJÞ‹×KÞ‹—KÞK—KÞK×KK›X\
OO‘J‹ŽM
JKJÜ‹—KÜ‹×KÜK×KÜK—KK›X\
OO‘J‹ŽLŠJ_NÛÊKKKŠÖÌJKŠJJNÛÊKŒ‹Œ‹KŒ‹
NÛÊŽMKKŒËŒKKŒË‹ŠNÛÊKKËKŒLËŒËŠŽMJJKÊKËKŒLËŒËŠŽMJJKÊKËKŒËŒLËŽŠŽMJJKÊËKŒËŒLËŽŠŽMJJNÙ›ÜŠ]ˆÙ–ËKŒÍKŒLKŒLKŒÍJ[Ê‹ŽLËŒÍKŒÍKKŒKËÊNÛÊLËLKŒŒ‹ŒKŒËÊNÛÊKŒKŒ‹L‹ŒËL‹ŒK
KÊŒKŒ‹L‹ŒËL‹ŒK
NØJËKŒÍKLKËŒÍKLKËŒÍKLKLKËKŒÍKLKLKÊNÙ›ÜŠ]ÞÙ–ËKŒËŒŽJ^ÛÊÞŽ‹LKŒMKŒËŒÍKËÊKÊÞŽKLKŒMŒKŒË
NØJÝÞKŒMKÌKLKÝÞ
ËŒMKÌKLKÝÞ
ËŒMKŽKLKÝÞKŒMKŽKLKÊNß[ÊKLKŽKŒÍKŒËŒ‹ËÊKJËKLËŒKËKLËKŒKËKLŽKŒKËKLŽŒKÊNÚYŠOOOLJ^ÛÊŒ‹KKŒNL‹‹ŠŽLÊKŠJJNÛÊŒ‹KKKŒNŒKK‹ŠNÛÊŒ‹KŒÎŒMKŒŒ‹ŒÍKŒËÊNØJËŒLKKŒM‹ŒMKËŒŽKKŒM‹ŒMKËŒŽKKŒÍ‹ŒMKËŒLKKŒÍ‹ŒMKÊNßY[ÙHYŠOOOLŠ^ÛÊKŒMKŒKŒ‹Œ‹L‹ËŒ‹MKŒÎJNÙ›ÜŠ]Ù–ËK‹ŒMJY›ÜŠ]ˆÙ–ËKŒMŒÍJ[ÊK‹ŒÍKŒÍ‹ŒÍKËÊNÛÊKŒMKŒÍKŒK‹ŒÍKM‹ËÌ‹JNÛÊŒÌ‹KŒ‹ŒKŒM‹ŒKËËKŒÌ—JKÊŒŒ‹KŒÌ‹ŒËŒLËŒËË‹‹Œ×JNß\™]\›ˆÊKŠ_Y[˜Ý[ÛˆŒ
J^Û]Þ›Û™N™K›Ùš[Nš[ÛYN›‹[™›ÎœËØ[\Nœ‹ZYÚ]˜K]X[]N›ËX]Î˜ËÙYYšVN™‹ÑS•TŽ™OZNÚYŠ‹šÙ^OOOHœÙXHŠ\™]\›ˆ[Û]O[™]ÈZNÝK›˜[YOHœØØ]\ˆŽÛ]ÏV×KOZÊŒMMÍÍÊKO[ÏOOH›ÝÈËN›ÏOOH›YY][HËÍNŒK\ËØ]\“]™[ÏËLL[™]ÈÝ[™]ÈšK[™]ÈËÏ[™]ÈËO[™]ÈKOJËÊOOžÛ]ÙOLÜ™]\›ˆ‹™™\[OŒ	‰œËš\ÕØ]\‰‰ŠÙO]Ý
‹™™\[K‹™™\[J‹ŒKË™ÊJKËœ]X]P]	‰œËš\ÕØ]\‰‰ˆRËØ]\‰‰ŠÙOSX]›X^
ÙKÝ
KŒËœ]X]P]
Ë
JJÝ
KË™ÊJ‹Ž
JK‹›Ø\Ú\Ô‰‰ŠÙOSX]›X^
ÙKÝ
‹›Ø\Ú\Ô‹‹›Ø\Ú\ÔŠ‹ŒËX]š\Ý
ËYžYžŠJJJK‹›X\œÚ	‰ŠÙOSX]›X^
ÙKÊJKÙ_KOJËLKJOOžÛ]Ï[J
J–ÙOSX]œÝÊJ
K
JšÎÜ™]\›–Ùž
ÓX]˜ÛÜÊÊJ˜ÙJŒKŒMKžŠÓX]œÚ[ŠÊJ˜ÙW_KÏJËËÙO^ßJOOžÚYŠRË›[™Ý
^ÚË™\ÜÜÙJ
NÜ™]\›Ÿ[]O[™]È\ÊËË›[™Ý
KYO[™]È™NÒË™›Ü‘XXÚ

KJOOžÐKœÙ]
K[Kœ›ÝK[Ÿ
KœÙ]œ›ÛQ][\ŠJK‹œÙ]
KœÞÏÙKœËKœÞOÏÙKœËKœÞÏÙKœÊKËœÙ]
KžKžKKžŠK˜ÛÛ\ÜÙJËŠKKœÙ]X]š^]
K
KK˜É‰ŠYKœÙ]‘ÐŠK˜ÖÌKK˜ÖÌWKK˜ÖÌ—JKKœÙ]ÛÛÜ]
KYJJ_JKKš[œÝ[˜ÙSX]š^›™YYÕ\]OHLKš[œÝ[˜ÙPÛÛÜ‰‰ŠKš[œÝ[˜ÙPÛÛÜ‹›™YYÕ\]OHL
KK˜Ø\ÝÚYÝÏXÙK˜Ø\ÝOOHLKKœ™XÙZ]™TÚYÝÏHLK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
KK˜Y
JKËœ\Ú
Ê_KJËÊOOšÏ™‹žRÉ‰šÏ‹žJÒÉ‰–™‹žŒRÉ‰–‹žŒJÒßËœ™\Ù\™Y	‰œËœ™\Ù\™Y
ËÊKJË
OO“X]˜XœÊJÊË‹
KXJËK‹
JJÓX]˜XœÊJË
ËŠKXJËKŠJKÏV×KSX]œ›Ý[™
ŒŒ
›‹œ[\Ê“JNÙ›ÜŠ]ÏLÚÏ	‰—Ë›[™ÝŒŒ
“NÚÊÊÊ^Û]Ö×O^JMKKŒÍJNÚYŠŠËKšYOOIÝ×Ü›ÛYIÏÎŒËŒŠJXÛÛ[YNÛ]ÙO\ŠÊNÚYŠÙKØ]\ŸÙK™ÏMJXÛÛ[YNÛ]O\Ëš\ÕØ]\ÝÝ
‹ŽKÙK™ÊNŒYO]Ý
ŒÎŒ‹ÜŠ
‹ŒJÌËŒKÊ‹ŒKMËÊJKOSX]›X^
JËÙJJ‹J‹ÍJJŠŒLŠËŽ
žYJJÝ
ËKX]š\Ý
YžËYžŠKN
NÚYŠJ
O™_
ÊO‹JXÛÛ[YNÛ]OXJËÙJK™OLKMJÛJ
JŒKŒN×Ëœ\Ú
Þ–N•KKŒKŽ’ËÎ˜™KÞ˜™JŠŽJÛJ
J‹ŒŠKÞŽ˜™JŠŽJÛJ
J‹ŒŠK›Ý›J
J–[ŠJ
KKJJ‹Œ[ŽŠJ
KKJJ‹ŒJ_ZYŠÊ“J
KËœØØ]\‘ÝX›KÊKËš\ÕØ]\‰‰›‹œ™YYÏŒ
^Û]ÏV×KSX]œ›Ý[™
YLÊ›‹œ™YYÊ“JNÙ›ÜŠ]ÏLÒÏ	‰šË›[™ÝL
“NÒÊÊÊ^Û]ØÙKWO^JÌKŒŠNÚYŠŠÙKKÊJXÛÛ[YNÛ]YO\ŠÙKJKO^YKØ]\ÞYK™OÌNŒžYK™ÏÏÌNŒO[‹›X\œÚ	‰ˆ^YKØ]\ËŒJÝ
ËÜŠÙJ‹Œ‹J‹ŒŠJNŒÚYŠJ
O“X]›X^
J‹ŽJJXÛÛ[YNÛ]™OSX]›X^
JÙKKYJK‹KŒJK	OKÊÛJ
J‹ÎÚËœ\Ú
Þ˜ÙKN˜™KKŒ‹ŽœKÎ‰K›Ý›J
J–J_]ÊSJ
ÌÊKËœØØ]\‘ÝX›KËØØ\Ý›ÏOOHšYÚŸJ_[]V×KOV×KÏV×KÏSX]œ›Ý[™
ÙLÊ“JNÙ›ÜŠ]ÏLÚÏÎÚÊÊÊ^Û]Ö×O^JLKŒÍJNÚYŠŠËK
JXÛÛ[YNÛ]ÙO\ŠÊNÚYŠÙKØ]\ŠXÛÛ[YNÛ]OQJËÙJKYOXJËÙJKO[J
NÚYŠOJ›‹œÚXœÉ‰œOŒÍI‰‹›[™ÝŒ
“J^Û]OKŒN
ÛJ
J‹ŒÍÐ‹œ\Ú
Þ–NžYKKŒŽ’ËÎ•KÞN•JŠŽ
ÛJ
J‹JK›Ý›J
J–J_Y[ÙHYŠOJ›‹œÚXœÊË
›‹œ›ØÚÜÉ‰’K›[™ÝÍŒ
“J^Û]OKŒJÓX]œÝÊJ
K‹ŠJ‹ÊÝÝ
KKYK]ŠJ›J
J‹ŽÒKœ\Ú
Þ–NžYKUJ‹ŒNŽ’ËÎ•KÞN•JŠŠÛJ
J‹JK›Ý›J
J–[ŠJ
KKJJ‹ŒßJ__ZYŠ‹˜›Ý[\œÏŒ
^Û]ÏSX]œ›Ý[™
ŒŒ
›‹˜›Ý[\œÊ“JNÙ›ÜŠ]LÖÉ‰‘Ë›[™ÝŒ
“NÖ
ÊÊ^Û]ÒËÙWO^JÌK
NÚYŠŠËÙKJJXÛÛ[YNÛ]O\ŠËÙJKYO\Ëš\ÕØ]\ÝÝ
LKØ]\ÌœK™ÊN‹ŒÎÚYŠKØ]\‰‰œK™Œ‹ŒŸJ
OžYJ‹MJËŒJXÛÛ[YNÛ]OKŒÍJÓX]œÝÊJ
KKŽ
JŒ‹O\KØ]\Ý‹K˜JËÙKJNÑËœ\Ú
Þ’ËN•KYJ‹ŒKŽ˜ÙKÎ™KÞN™JŠMJÛJ
J‹
K›Ý›J
J–[ŽŠJ
KKJJ‹J__]ÊÓJ
ÍJKËœØØ]\‹ŠKÊL

ÍËLJKËœØØ]\‹JKÊL

ÎK‹šÙ^OOOH˜Ø]\˜XÝŠKËœØØ]\‹ÊNÛ]O]	‰žÜš]™\ŽŒKÝÛŽ‹ŽKš[N‹ŽK\˜›ÜŽŒKÜ‹ËÛÛÛ›˜YN‹Ž[Y[›ÜÎ‹Ž›Ü‹MKX\œÚÜ‹Ë\Û[™‹ŒÍKØ\Ú\Î‹_VÝ›[ÙW_V×NÚYŠ‹šÝ\Ù\ÏŒ
^Û]ÏS
ËØ[ˆØŽXLŽÈŠKVÚËšJË
ˆÙÎMˆŠKJKšJË
ˆÎØMXÈŠKŒÍJKšJË
ˆÙM™ØÍˆŠKŠWKÏSX]˜][ŒŠË™›ÝÑ\‹žKË™›ÝÑ\‹ž
KÙOJKK™K	K]™JOOžÚYŠŠKK
KšYOOIÝ×Ü›ÛYIÏÌLŒKŠJÓX]›X^
™K	JJ‹JJ\™]\›ˆLNÛ]\ŠKJNÚYŠØ]\ŸËš\ÕØ]\‰‰™ÏKŸ
KJO‹ŒÌŠ\™]\›ˆLNÛ]ÝSX]›Z[ŠJKX™KÌ‹KIKÌŠKJJØ™KÌ‹JÉKÌŠKJKK
JNÙ›ÜŠ]]ÙˆŠZYŠX]˜XœÊ]žYJO
]œÞ
Ø™JJ‹JËŒI‰“X]˜XœÊ]ž‹UJO
]œÞŠÉJJ‹JËŒJ\™]\›ˆLNÜ™]\›ˆ‹œ\Ú
Þ™KN—ÝKŒŽ•KÞ˜™KÞN]ÞŽ‰K›Ý–™KÎ–ÛJ
J–›[™ÝK›X\
]O›]
ŠŽLŠÛJ
J‹ŒM
JKŽ›J
JŒßJKLKOSX]œ›Ý[™
L
–J›‹šÝ\Ù\Ê“JNÙ›ÜŠ]OLÙOI‰ž‹›[™ÝÍŒ
“NÙJÊÊ^Û]O[J
J–™OL‹JÓX]œÝÊJ
KKŠJŒ‹	OYž
ÓX]˜ÛÜÊJJŠ
Ø™JK]YžŠÓX]œÚ[ŠJJŠKJØ™JK™O]Ý
Ì™JJŠMJËJ›ÜŠ	J‹ŒMK]
‹ŒMJJNÚYŠJ
O–™JXÛÛ[YNÛ]LÊÛJ
JŒËÝL‹Ž
ÛJ
JŒË]LKŽJÛJ
J‹ŒÎØÙJX]œ›Ý[™
	JŒŠKÌ‹X]œ›Ý[™
]
ŒŠKÌ‹Ý]J
OŽOÌ“X]”KÌŠ_[]YOSX]œ›Ý[™

ÊÛ‹šÝ\Ù\ÊJJ“JNÙ›ÜŠ]OLÙOYNÙJÊÊ^Û]ÕK™WO^JKŽ
NÚYŠŠK™JKØ]\ŸŠK™K
JXÛÛ[YNÛ]]MJÊJ
JŒM
NÙ›ÜŠ]™OLÖ™O]Ö™JÊÊ^Û][J
J–Ý[J
JŒLŽØÙJJÓX]˜ÛÜÊ
J—Ý™JÓX]œÚ[Š
J—Ý‹ŠÛJ
JŒ‹‹‹
ÛJ
JŒ‹KŽ
ÛJ
J‹ŒËÊÊJ
OOÌ“X]”KÌŠJ___^Û]^Ú\˜›ÜŽ‹ÍKš[N‹‹\Û[™‹MK[Y[›ÜÎ‹‹ÝÛŽ‹MKÛÛÛ›˜YN‹Kš]™\Ž‹ŒÍKX\œÚÜ‹Ø\Ú\Î‹ŒÍKÜ‹Œ‹›Ü‹Œ_VÝË›[ÙWOÏËLV×NËÊ›Z\™YÚ[Û˜[\ÝXÚÊ‹Ô[Z™YÔÝXÚÊKŠNËÊ›Z\™YÚ[Û˜[\ÝXÚËY[™
‹Ù›ÜŠ]ÙˆŠ^ÚYŠJ
O”ŠXÛÛ[YNÛ]KMJÛJ
J‹ŒËÞRœÞ
ŠÊÛJ
J‹ŒJKÞRœÞŠ™‹JœÞ‹\ÞŠJ‹KÞOLKMJÛJ
J‹ŒŽÕL‹œ\Ú
Þ’žSX]œÚ[Šœ›Ý
J˜‹N’žJÒœÞKŽ’ž‹SX]˜ÛÜÊœ›Ý
J˜‹ÞÞKÞ‹›Ý’œ›ÝÎ’˜ËŽ›J
JŒŸJNÚYŠË›[ÙOOOHš\˜›Üˆ‰‰›J
OJUL‹œ\Ú
Þ’žSX]œÚ[Šœ›Ý
J˜‹N’žJÒœÞJÜÞKŽ’ž‹SX]˜ÛÜÊœ›Ý
J˜‹ÞœÞ
‹ŽM‹ÞNœÞJ‹ŽMKÞŽœÞŠ‹ŽM‹›Ý’œ›ÝÎ’˜ËŽŒJ_^‹œ\Ú
‹‹•LŠ_KÊ›Z\™YÚ[Û˜[\ØØ]\Š‹ÛZ™YÕ™Y\ÊÞ›Û™N™Kš[ÛYN›‹[™›ÎœËØ[\Nœ‹ZYÚ]˜KN“K›™›KXÚÎžKZÙ[Ž”‹ÛÜN•[œÝËX]Î˜ËÙYYšÝ\Ù\ÎžŸJNÙ›ÜŠ]ÈÙ–ÌK—J]ÊZ™YÒÝ\ÙJKÊ_JÊKËœØØ]\‹‹™š[\ŠO–OOZÊJNËÊ›Z\™YÚ[Û˜[\ØØ]\‹Y[™
‹Ü™]\›žÙÜ›Ý\K\ÜÜØX›\Î™ß_]˜\ˆšOLLYO^Þ‹L‹Œ‹L‹N‹ŒNŒÍ‹™\Î‹Œ_NÖYKÏSX]œ›Ý[™

YKžKVYKž
KÖYKœ™\ÊNÖYKšSX]œ›Ý[™

YKžŒKVYKžŒ
KÖYKœ™\ÊNÝ˜\ˆ[Ï^Þ‹KKŒ‹KKNŒMKKŒNŒL_KšO^ÞËKŽ_NÙ[˜Ý[ÛˆÚ
J^Ü™]\›ˆ\Ê]
KJJ_Y[˜Ý[ÛˆÓJKJ^Û]ZK›[™ÝÊšJŒÊKV×KÏV×KV×KOV×NÙ›ÜŠ]ÏLÛÏÛÊÊÊ^Û]Ï[ÊžšJŒËSX]œ›Ý[™
VØÊÎWJKLKÌKLKÌOLKÌÏKLKÌOHLNÙ›ÜŠ]LÜÎÜ
ÊÊ^Û]XÊÜ
žšKZVÞKÏZVÞ
ÌWKOZVÞ
Ì—NÚYŠS[X™\‹š\Ñš[š]JŠ_S[X™\‹š\Ñš[š]JÊ_S[X™\‹š\Ñš[š]JJJ^ÛOHLØœ™XZßX‰‰ŠXŠK™	‰ŠXŠKOI‰ŠOPJKO™É‰ŠÏPJ_ZYŠJXÛÛ[YNÛ]OZVØÊÍKYYK_Ë]OKNÚYŠYJ^ÚYŠOOLJ^ÓO‹ŽI‰œ‹œ\Ú
ÊNØÛÛ[Y_ZYŠOOMÉ‰Š^ÓO‹ŽI‰˜Kœ\Ú
ÊNØÛÛ[Y_JOOLŸOOMÊI‰“O‹ŽI‰˜Kœ\Ú
Ê_ZOONÜËœ\Ú
ÊN›‹œ\Ú
Ê_\™]\›žÛXZ[Ž›‹›ÛXYÙNœËØ]\‘˜XÙ\Îœ‹Ü›Ý[™˜XÙ\Î˜__Y[˜Ý[Ûˆ
KJ^Û]YK›[™Ý
ŒË[™]È›Ø]Ì\œ˜^J
ŒÊKÏ[™]È›Ø]Ì\œ˜^J
ŒÊK[™]È›Ø]Ì\œ˜^J
ŒÊKO[™]È›Ø]Ì\œ˜^J
KÏLÏLÙ›ÜŠ]ˆÙˆJY›ÜŠ]LÙÎÙ
ÊÊ^Û]OYŠÙ
žšNÛ–Û×OZVÝWK–ÛÊÌWOZVÝJÌWK–ÛÊÌ—OZVÝJÌ—KÖÛ×OZVÝJÌ×KÖÛÊÌWOZVÝJÍKÖÛÊÌ—OZVÝJÍWK–Û×OUÚ
VÝJÍ—JK–ÛÊÌWOUÚ
VÝJÍ×JK–ÛÊÌ—OUÚ
VÝJÎJKVØÊÊ×OZVÝJÎWKÊÏLß[][™]ÈÜ™]\›ˆœÙ]]šX]JœÜÚ][Ûˆ‹™]È
‹ÊJKœÙ]]šX]J››Ü›X[‹™]È
ËÊJKœÙ]]šX]J˜ÛÛÜˆ‹™]È
‹ÊJKœÙ]]šX]JšÚ[™‹™]È
KJJK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
K˜ÛÛ\]P›Ý[™[™Ð›Þ

KY[˜Ý[ÛˆSJKK
^Û]VYKÊ–YKšÏ[™]È›Ø]Ì\œ˜^JŠK™š[
LKÌ
K[™]ÈZ[\œ˜^JŠKOJ‹
OOžÛ]OZVÙ—KÏZVÙŠÌWKOZVÙŠÌ—KOZVÙŠÞšWKZVÙŠÞšJÌWKZVÙŠÞšJÌ—KZVÙŠÌŠžšWKZVÙŠÌŠžšJÌWKÏZVÙŠÌŠžšJÌ—KOJÊÝŠØŠKÌËOSX]›X^
X]™›ÛÜŠ
X]›Z[ŠKK
KVYKž
KÖYKœ™\ÊJKOSX]›Z[ŠYKËLKX]˜ÙZ[

X]›X^
KK
KVYKž
KÖYKœ™\ÊJKÏSX]›X^
X]™›ÛÜŠ
X]›Z[ŠKÊKVYKžŒ
KÖYKœ™\ÊJKSX]›Z[ŠYKšLKX]˜ÙZ[

X]›X^
KÊKVYKžŒ
KÖYKœ™\ÊJKJTÊJŠK^
JÊSJJŠKTÊNÚYŠJX]˜XœÊ
OYKNJJY›ÜŠ]Ï]Î×ÏTŽ×ÊÊÊ^Û]VYKžŒ
ÊÊËJJ–YKœ™\ÎÙ›ÜŠ]QNÐ^NÐŠÊÊ^Û]OVYKž
ÊŠËJJ–YKœ™\ËÏJ
TÊJŠK^
JÊSJJŠTÊJKÕÏJ
Ë[JJŠK^
JÊK^
JŠTÊJKÕLKQËUÎÚYŠÏLYKMÏLYKMLYKM
XÛÛ[YNÛ]OWÊ–YKÊÐŽÊOœÖÖWJÌYKMX]˜XœÊK\ÖÖWJOLYKM	‰™OOLJI‰ŠÖÖWOPK–ÖWOY
___NÙ›ÜŠ]ˆÙˆ
XJ‹JNÙ›ÜŠ]ˆÙˆJXJ‹ŠNÛ]Ï[™]È[Ì\œ˜^JŠKÏLLÙ›ÜŠ]LÙŽÙŠÊÊ\–Ù—I‰ŠÖÚ
Ê×OYŠNÚYŠZ
\™]\›ˆ‹™š[
JKË™š[
KŒ
KÝÜœË\NœŸNÙ›ÜŠØÏÊ^Û][ÖØÊÊ×KY‰VYKËOY‹ÖYKßÏVÙŒÙ‹LN‹LKYKËLOÙŠÌN‹LKOŒÙ‹VYKÎ‹LKOYKšLOÙŠÖYKÎ‹LWNÙ›ÜŠ]HÙˆÊ[OL	‰ˆ\–ÛWI‰Š–ÛWO\–Ù—KÖÛWO\ÖÙ—KÖÚ
Ê×O[J_\™]\›žÝÜœË\NœŸ_Y[˜Ý[Ûˆ
KJ^Û]VYKÊ–YKšLYNKÏ[™]È›Ø]Ì\œ˜^J
NÙ›ÜŠ]ÏLÛÏÛÊÊÊ\ÖÛ×OZVÛ×OOOYOÌ›ŽÛ]LKOSX]”ÔT•ŽÙ›ÜŠ]ÏLÛÏYKšÛÊÊÊY›ÜŠ]ÏLØÏYKÎØÊÊÊ^Û][Ê–YKÊØË\ÖÚNØÏŒ	‰ŠSX]›Z[Š‹ÖÚLWJÜŠJKÏŒ	‰ŠSX]›Z[Š‹ÖÚVYK×JÜŠKÏŒ	‰ŠSX]›Z[Š‹ÖÚVYKËLWJØJJKÏYKËLI‰ŠSX]›Z[Š‹ÖÚVYKÊÌWJØJJJKÖÚOYŸY›ÜŠ]ÏVYKšLNÛÏLÛËKJY›ÜŠ]ÏVYKËLNØÏLØËKJ^Û][Ê–YKÊØË\ÖÚNØÏYKËLI‰ŠSX]›Z[Š‹ÖÚ
ÌWJÜŠJKÏYKšLI‰ŠSX]›Z[Š‹ÖÚ
ÖYK×JÜŠKÏYKËLI‰ŠSX]›Z[Š‹ÖÚ
ÖYKÊÌWJØJJKÏŒ	‰ŠSX]›Z[Š‹ÖÚ
ÖYKËLWJØJJJKÖÚOYŸY›ÜŠ]ÏLÛÏÛÊÊÊ\ÖÛ×O\ÖÛ×O[‹ÌÎNNNœÖÛ×J–YKœ™\ÎÜ™]\›ˆßY[˜Ý[ÛˆJKJ^Û][™]ÈX\Ù›ÜŠ]ˆÙˆJ^Û]OJVÜŠÌWJÚVÜŠÞšJÌWJÚVÜŠÌŠžšJÌWJKÌËÏZVÜ—KÏZVÜŠÌ—KZVÜŠÞšWKZVÜŠÞšJÌ—KZVÜŠÌŠžšWKOZVÜŠÌŠžšJÌ—KÏSX]˜XœÊ
[ÊJŠKXÊKJ‹XÊJŠ[ÊJKÌ‹OSX]œ›Ý[™
JŒŒ
KÌŒÝœÙ]
K
™Ù]
J_
JÙÊ_[][[ÏKLNÙ›ÜŠ]Ü‹W[Ùˆ
XOœÉ‰ŠÏXK\ŠNÜ™]\›ˆŸY[˜Ý[ÛˆZÙXTÚY]
KËÊ^ËÊ›Z\ÙXK\ÚY]
‹Û]ÏYK™ÜšYÏQÖÌK›[™ÝQË›[™ÝUÊ’ÏYKœÙXTÚY]ßK\Ý[™]È›Ø]Ì\œ˜^JŠK™š[
YNJKOV×NÙ›ÜŠ]OLÞOÞJÊÊY›ÜŠ]LÞÎÞ
ÊÊZYŠÖÞWVÞHOOHŸˆŠ^Ù\ÝÞJ•ÊÞOLÜKœ\Ú
J•ÊÞ
_Y›ÜŠ]ÏLÚÏK›[™ÝÚÊÊÊ^Û]O\VÚ×KZIUËOZKÕßÙ›ÜŠ]ÙW[Ù–ÖÌKKËLKKÌWKÌLWWJ^Û]^
ÙO^JÙNÚYŠOUßOR
XÛÛ[YNÛ]VJ•ÊÖÚYŠ\ÝÚ—O™\ÝÚWJÌJ^Ù\ÝÚ—OY\ÝÚWJÌNÜKœ\Ú
Š___[][™]ÈZ[\œ˜^JŠ
K[Ë™\\•[_ŒMŽÙ›ÜŠ]OLÚOŽÚJÊÊ^Û]SX]›Z[Š‹X]›X^
\ÝÚWKKŒÍJJ™
NÜÚJOSX]œ›Ý[™
‹Ì‹
ŒMJNÜÚJ
Ì×OLM_[]^[™]ÈÜÊËÚJNÝ^›XYÑš[\QÝ^›Z[‘š[\QÝ^Ü˜\Ï]^Ü˜\YÛŽÝ^›™YYÕ\]OHLÚœ\Ú
^
NÛ][Ë›]™[ÏËKŒK[Ë™^[™Ù[Ï[™]È[ŠÊÌŠ–
ÌŠ–X]›Z[ŠÊÌŠ–Œ
KX]›Z[Š
ÌŠ–Œ
JNÙÙ[Ëœ›Ý]V
SX]”KÌŠNÙÙ[Ë˜[œÛ]J
ËLJKÌ‹
LJKÌŠNÙÙ[Ë˜ÛÛ\]P›Ý[™[™ÔÜ\™J
NÛ]O[™]ÈÝ
Ù[ËËØ]\ŠNÛKœÜÚ][Û‹žO[ŽÛKœ™XÙZ]™TÚYÝÏHLÛK›˜[YOHØ]\ˆŽÛKœ™[™\“Ü™\LŽØË˜Y
JNÚœ\Ú
Ù[ÊNÛ]ÏYK—×ÜœßKÏJËLJKÌŽÙ\œ˜Z[•^]^Ù˜›Ý[™Ï[™]È]
KJ’ÊÓËKJ’ÊÓË
ËKJJ’ÊÓË
KJJ’ÊÓÊNÙØ]\“]™[[Š’ÎÙš\ÕØ]\HLÙš\ÔÙXOHLÖ	‰Š\œ˜Z[”SX]›X^
\œ˜Z[”Ÿ
’ÊJNÙœÙXPÛÛÜœÏ[Ë˜ÛÛÜœÏÞÜÚ[ÝÓ“
Ë˜ÛÛÜœËœÚ[ÝÊKY\“
Ë˜ÛÛÜœË™Y\
K›Ø[N›Ë˜ÛÛÜœË™›Ø[_N›[Y[˜Ý[ÛˆL
J^Û]Þ›Û™N™K]N›Ùš[N›‹X]ÎœË]X[]NœŸOZKOZKœ˜\Ý\‘]_ÏHHYKš[™ÛÜ‹Ï[™]ÈZNØË›˜[YOHœÝ]XË]ÛÜ›ŽÛ]V×KXÓJÊK^Ú[™ÛÜŽ›ËØ]\“]™[›[š[ÛYN›[\ÔÙXNˆLKÜ›Ý[™NŒ›ÝÑ\Ž›™]ÈJJK\ÕØ]\ŽˆLK[\Î–×KÛ[ÚÙ\Î–×_KOY
‹›XZ[ŠKÏ[™]ÈÝ
KËÛÜ›
NÚYŠË˜Ø\ÝÚYÝÏHLËœ™XÙZ]™TÚYÝÏHLË›˜[YOH˜\˜Ú]XÝ\™H‹Ë˜Y
ÊKœ\Ú
JK‹™›ÛXYÙK›[™Ý
^Û]ÙOY
‹™›ÛXYÙJKYO[™]ÈÝ
ÙKË™›ÛXYÙJNÛYK˜Ø\ÝÚYÝÏHLYKœ™XÙZ]™TÚYÝÏHLYK›˜[YOH™›ÛXYÙH‹Ë˜Y
YJKœ\Ú
ÙJ_ZYŠÊ^ÚYŠ™Ü›Ý[™OLK›Ü[Z\Š^Û]ÙOSØÊJNÙ›[Û[Y[ÏV×K˜™XXÛÛœÏV×K›[Û”š[\ÏV×NÛ]YOZÚ
ÙK

OOŒ
NÚYŠYJ^Û]Ï[™]ÈÝ
YK™Ù[ÛY]žKË›[Û[Y[
NÐË›˜[YOH›[Û[Y[È‹Ëœ™XÙZ]™TÚYÝÏHLË˜Ø\ÝÚYÝÏHLË˜Y
ÊKœ\Ú
YK™Ù[ÛY]žJK›[Û[Y[Ï[YKš][\Ë˜™XXÛÛœÏ[YK˜™XXÛÛœË›[Û”š[\Ï[YKœš[\ßZYŠÙK˜™[ÝË›[™Ý
^Û]ÏRÜ
ÙK˜™[ÝÊKO[™]ÈÝ
ËË›[Û[Y[
NÝK›˜[YOH˜™[ÝÈ‹Kœ™XÙZ]™TÚYÝÏHLË˜Y
JKœ\Ú
Ê_Y\œ˜Z[”LM›Ü[Z\HLYKœÙXTÚY]	‰›ZÙXTÚY]
KËÊNÝž^Û]YK—×ÜÜ˜ßNÒ‹š\™	‰›Z\™]XÚ
Ë‹ËœØØ]\‹ÑÜ›Ý\™ZKY\Ú‘ÝÙ[ÛY]žN•]šX]NœKK—×ÜœßK
NÒ‹™›Y]	‰›Z›Y]]XÚ
Ë‹ËœØØ]\‹ÑÜ›Ý\™ZKY\Ú‘ÝÙ[ÛY]žN•]šX]NœK
_XØ]Ú
ZJ^ØÛÛœÛÛKØ\›Š–Ú\™H‹ZJ_\™]\›žÙÜ›Ý\˜Ë[™›Î™ZYÚŠ
OOŒ\ÜÜÙNŠ
OOš™›Ü‘XXÚ
ÙOOœÙK™\ÜÜÙJ
J__[]O[
KŠNÙ˜š[ÛYO[NÛ]O]SJK‹Ø]\‘˜XÙ\Ë‹™Ü›Ý[™˜XÙ\ÊKY‹Ø]\‘˜XÙ\Ë›[™ÝÚJ‹Ø]\‘˜XÙ\ÊN“ØÊJKœÙXK›[™ÝËKŒN›[ÙØ]\“]™[]‹š\ÕØ]\]ˆOO[[Û]\
K\KŠK\
K\KJKLÏLOLÙ›ÜŠ]ÙOLÜÙOK\K›[™ÝÜÙJÊÊSK\VÜÙWOOOL‰‰ŠŠÊËÊÏ\ÙIVYKËJÏ\ÙKÖYKß
NÛ]OX‹ÓK\K›[™ÝÚYŠš\ÔÙXOHHYKš\ÔÙXU›ÞXYÙ_O‹ŒËŠ^ÔËÏX‹KÏXŽÛ]ÙOLYOLÏLÙ›ÜŠ]YOLÝYOK\K›[™ÝÝYJÊÊZYŠK\VÝYWOOOLŠ^Û]O]YIVYKËTËÙOJYKÖYKß
KPNÜÙJÏQJ‘KYJÏUÙJ•ÙKÊÏQJ•Ù_[]OKJ“X]˜][ŒŠŠËÙK[YJKÙO[™]ÈJX]˜ÛÜÊJKX]œÚ[ŠJJK™OXÌ
JNÊ™I‰’ÙKžOŒ^™I‰’ÙKžO
I‰’ÙK›][\TØØ[\ŠLJK™›ÝÑ\‹˜ÛÜJÙJ_[]OJÙKYJOOžÛ]Ï^]
X]™›ÛÜŠ
ÙKVYKž
KÖYKœ™\ÊKYKËLJNÜ™]\›ˆ]
X]™›ÛÜŠ
YKVYKžŒ
KÖYKœ™\ÊKYKšLJJ–YKÊÐßKÏJÙKYJOOžÛ]Ï^]
ÙKYKžYKžJKO^]
YKYKžŒYKžŒJNÜ™]\›ˆX]š\Ý
ÙKPËYK]J_KJÙKYJOOžÛ]ÏSX]›X^
[Ëž\ÙKÙK[[ËžJKOSX]›X^
[ËžŒ[YKYK[[ËžŒJNÜ™]\›ˆX]š\Ý
ËJ_KJ

OOžÛ]ÙOVÞJLËJKJNKJKJËKLÊKJËKLËJWK™š[\ŠYOO“K\VÛYWOOOLJK›X\
YOO“KÜÛYWJNÜ™]\›ˆÙK›[™ÝÜÙKœ™YXÙJ
YKÊOO›YJÐË
KÜÙK›[™Ý‹KŒJJ
KÏP˜ÊKšYž›Û™HŠKWÉNNMÊ‹ŒÍËJÏŒL
INNLJ‹KO]ÏËLLÏSØÊJKÏQË›[™›X\
ÙOOŠË‹‹œÙ_JJKV×KOQË›YË›X\
ÙOOŠË‹‹œÙ_JJNÚYŠKšYOOH˜˜Xž[Ûˆ‰‰“[X™\‹š\Ñš[š]JŠJY›ÜŠÛÛœÝ][HÙˆËš][\ÊZYŠ][K˜Z[OO[Z˜Xž[Û”]X^JZ][K™š^YO]ŽÙ›ÜŠ]ÙHÙˆËš][\Ê\ÙK™›ÛÝ	‰•‹œ\Ú
ÚÚ[™ˆœ™XÝ‹œÙK™›ÛÝ]ÜÙK™›ÛÝ]ÌNœÙKžŽœÙK™›ÛÝ]ÜÙK™›ÛÝ]ÌWNœÙKž‹žœÙK™›ÛÝÌKžŽœÙK™›ÛÝÌWKX\™Ú[ŽŽK\™Ù]›[Ú[šÎœÙKœÚ[šßš^YœÙK™›ÛÝ_JNÛ]QËœÙX_×KÏJÙKYKÊOOžÚYŠÙKšÚ[™OOH™[\ÙHŠ\™]\›ŠX]š\Ý

YK\ÙKž
KÜÙKœž
Ë\ÙKžŠKÜÙKœžŠKLJJ“X]›Z[ŠÙKœžÙKœžŠNÚYŠÙKšÚ[™OOHš[žŸÙKšÚ[™OOHÙ\ÝŠ\™]\›ˆYK\ÙKžÚYŠÙKšÚ[™OOH™X\ÝŠ\™]\›ˆÙKž[YNÚYŠÙKšÚ[™OOH››ÜŠ\™]\›ˆË\ÙKžŒÚYŠÙKšÚ[™OOHœÛÝ]Š\™]\›ˆÙKžŒPÎÛ]OSX]˜XœÊYK\ÙKž
K\ÙKœžÙOSX]˜XœÊË\ÙKžŠK\ÙKœžŽÜ™]\›ˆOŒÙOŒÓX]š\Ý
X]›X^
K
KX]›X^
ÙK
JN“X]›X^
KÙJ_KVK›[™ÝŒÏJÙKYJOOžÛ]ÏLÙ›ÜŠ]HÙˆJ^Û]ÙOZÊKÙKYJNÒÙOKœÛÙ	‰ŠÏSX]›X^
ËÝ
KœÛÙ]KœÛÙ
‹ŒËÙJJJ_\™]\›ˆßNÙœ]X]P]VÒÎ›[œ™\Ù\™YJÙKYKÏLŠOO•‹œÛÛYJOOšÊKÙKYJOÊ_ËœÛÛYJOOšÊKÙKYJOÊ‹I‰KšÚ[™OOHœ™XÝŠNÛ]ÙOYKšYOOH™[\[[™HÞØ^\Îˆž‹ŽŒNKŽ_N™KšYOOH˜[^[™šXHÞØ^\ÎˆžŠÈ‹ŽŒŒKŽ_N›[Ù[˜Ý[ÛˆJÙKYJ^Û]Ï^JÙKYJKO]ÊÙKYJKÙO\Ð×K™O^Ð×KYOSK\VÐ×OOOLŽÚYŠYOÞ™JÏ]JŠš\ÔÙXOÌNŒ
N’ÙJÏ]KÙI‰YJ^Û]ÙOXÙK˜^\ÏOOHžÛYNœÙKÙOJJÙJ‹ŒJÓËËÊKKJJŒŠ˜ÙK›‹XÙK˜^\ÏOOHžÓX]˜XœÊÙKVšKž
KJÙKœŠÚÙJN›YKVšKž‹JÙKœŠÚÙJNÓŒÊYOHLKÙOSŠNž™OSX]›Z[Š™KSŠ_Y›ÜŠ]ÙHÙˆÊ^Û]ÙOZÊÙKÙKYJNÚÙOÝYOÊYOHLKÙOKZÙJN’ÙOSX]›X^
ÙKZÙJNYI‰Š™OSX]›Z[Š™KÙJJ_Y›ÜŠ]ÙHÙˆŠ^Û]ÙOZÊÙKÙKYJJÊJÙJ‹ŒÊÓYJ‹ŒÊÐ‹ÊKKJJŽNÚÙOÝYOÞ™OSX]›X^
™KZÙJNŠYOHL™OKZÙJNY_
ÙOSX]›Z[ŠÙKÙJJ_[]OTŠÙKYJNÜ™]\›žØÎËØ]\ŽYKÎ’ÙKž™KÎ‘KÜ“KÜÐ×__Y[˜Ý[ÛˆYJÙKYKÊ^Û]O[KÙO]Ý
KŒ‹MËœÊK™OLYO\ÙJÓO[YJÐŽÚYŠK™[™\Ê^Û]ÙOQJYJ‹Œ‹J‹Œ‹ÊJŒNÙOUXÊ
YJÕÙJJ‹ŒK
KUÙJ‹JJ‹ŒËÊNÞ™JÏJÙJŒKŒJÑJYJ‹ŒKJ‹ŒKÊJ‹JJKœ™[YYŸY[ÙH™JÏJJYJ‹ŒÍKJ‹ŒÍK
KKŒÍJJKœ™[YYŽÚYŠ™JRÙJÝ
KKKË™ÊKKœšYÙOŒ	‰ˆV
^Û]ÙO]KœšYÙPžOOOHØ]\ˆ‰‰™š\ÕØ]\ÐË™Î“X]š\Ý
ÙKVšKžYKVšKžŠKÙO]Ý
KœšYÙT‹KœšYÙTŠÝKœšYÙUËÙJK]KœšYÙOLMOËŒJÌKŒJ•XÊYJ‹ŒŒ‹J‹ŒŒ‹JJËŒŠ‘JYJ‹ŒJ‹ŒÊN‹MJËJ‘JYJ‹ŒËJ‹ŒË
JÕXÊYJ‹Œ‹J‹Œ‹ÊJ‹ŒÍNÞ™JÏZÙJKœšYÙJ“ŠÝ
NËœÊ_\™]\›ˆKœ]X]I‰Š™JÏ]Ý
‹KË™ÊJŒK
Ý
K‹ËœÊJKX]›X^
™J_Y[˜Ý[ÛˆJÙKYKÏ\JÙKYJKOHLJ^ÚYŠËØ]\Š^Û]YOYš\ÔÙXOÞ]
ŒŒŠÐË™
‹MKŒŒ‹ÊNž]
ŒMŠÐË™
‹KŒM‹KŒÍJNÜ™]\›ˆK]Y_[]ÙNÚYŠËœÏL
RÙOPËÜKŒÍNÙ[Ù^Û]˜^J]
ÙK[Ëž
ËŒK[ËžKKŒJK]
YK[ËžŒ
ËŒK[ËžŒKKŒJJKšSK\VÜ˜—OOOLÕKŒŽ“X]›Z[ŠKÜÜ˜—K
ËŒJNÒÙO^œÊšKŒ‹KŒ‹Ý
KŒÊÌKÊ‘J
ÙJÓ
J‹ŒŒË
YJÐŠJ‹ŒŒËŠKËœÊJ_Yš\ÕØ]\‰‰ŠÙOSX]›X^
ÙKJËŒJJNÛ]™ORÙNÚYŠš\ÕØ]\‰‰Š™O^œÊKKŒLËÙKÝ
KKË™ÊJJKËœÏŒÞ™JÏ^YJÙKYKÊNž™OSX]›Z[Š™KËÜKŒÊKJ\™]\›ˆ™NÙ›ÜŠ]YHÙˆÊ^ÚYŠYKžOOO]›ÚY
XÛÛ[YNÛ]OZÊYKÙKYJKÙO]Ý
LKKJNÕÙOŒ	‰ˆPËØ]\‰‰Š™O^œÊ™KJÝYKžKÙJJ_ZYŠPËØ]\‰‰–
^Û]YO]Ý
‹ÌËœÊNÙ›ÜŠ]HÙˆJ^Û]ÙOZÊKÙKYJNÚYŠÙOKœÛÙ
^Û]ÙO]Ý
KœÛÙQKœÛÙ
‹ŒËÙJJYNÞ™JÏZÙJŠK›Y
ÊJ
ÙJÓ
J‹ŒLK
YJÐŠJ‹ŒLK
KKŒÍJJJÊJ
ÙJÓ
J‹ŒK
YJÐŠJ‹ŒKÊKKJJŒKŒŠ___Y›ÜŠ]YHÙˆŠ^ÚYŠYK\™Ù]OO[[
XÛÛ[YNÛ]O]Ý
YK›X\™Ú[‹ÊYKÙKYJJNÑOŒ	‰Š™O^œÊ™KYK\™Ù]JJ_\™]\›ˆ™_Y›ÜŠ]ÙHÙˆŠ\ÙK\™Ù]JÙK™š^YOO]›ÚYÜÙK™š^Y™JÙKžÙKž‹JÙKžÙKžŠJJK\ÙKœÚ[šÎÙœØ[\O\KšZYÚ]YK™Ü›Ý[™OLËÊ›ZX[š[X[Ê‹Ýž^Úœ\Ú
‹‹›Z[š[X[Ð]XÚ
ËKËœØØ]\‹ÑÜ›Ý\™ZKY\Ú‘ÝÙ[ÛY]žN•]šX]NœJJ_XØ]Ú
ZJ^ØÛÛœÛÛKØ\›Š–Ø[š[X[×H‹ZJ_KÊ›ZX[š[X[ËY[™
‹Û]OQËš][\Ëœ™YXÙJ
ÙKYJOO“X]›X^
ÙKX]š\Ý
YKžVšKžYKž‹VšKžŠJÊYKœŸ
JK
K™OQËš][\Ë›[™ÝÓX]›X^
JÌÌ
NŒŒL	OSX]œ›Ý[™

OOH›ÝÈÌMLœOOH›YY][HÌŒLŒÌ
JŠ™OŒÌKŒÎŒJJNÙ\œ˜Z[”X™NÛ]][™]È[Š‹‹	K	JNÝ]œ›Ý]V
SX]”KÌŠNÛ]™O]]˜]šX]\ËœÜÚ][Û‹[™]È›Ø]Ì\œ˜^J™K˜ÛÝ[
ŒÊKÝ\ÙOO“X]œÚYÛŠÙJJŠŒLJ“X]˜XœÊÙJJËŽJ“X]œÝÊX]˜XœÊÙJKÊJK]S
Ë™X\ˆØ˜LÎHŠKOSX]˜][ŒŠ™›ÝÑ\‹žK™›ÝÑ\‹ž
K	SX]˜ÛÜÊJKSX]œÚ[ŠJNÙ›ÜŠ]ÙOLÜÙO™K˜ÛÝ[ÜÙJÊÊ^Û]YOVšKž
×Ý
™K™Ù]
ÙJJJ˜™KÏVšKžŠ×Ý
™K™Ù]ŠÙJJJ˜™KO\JYKÊKÙOYJYKËJNÖ™KœÙ]VŠÙKYKÙKÊNÛ]™O[YJÓYOPÊÐ‹O[KœØ[™œÛXÙJ
KÙOQJ™J‹ŒYJ‹ŒÊNÑO]šJKKœÛÚ[
ÙKKJJ‹ŒÍJËŒJNÛ]ÙOLÚYŠK™™\[OŒ	‰™š\ÕØ]\‰‰ŠÙO]Ý
K™™\[KK™™\[J‹ŒËK™ÊJKK›Ø\Ú\Ô‰‰ŠÙOSX]›X^
ÙKÝ
K›Ø\Ú\Ô‹K›Ø\Ú\ÔŠ‹ŒÍKX]š\Ý
YKVšKžËVšKžŠJJJKK›X\œÚ	‰ŠÙOSX]›X^
ÙKÍJJK	‰™š\ÕØ]\‰‰ˆ]KØ]\‰‰ŠÙOSX]›X^
ÙKÝ
KŒÊYKÊJJÝ
KK™ÊJÝ
L‹KœÊJJKÙJKŠË
‘J™J‹ŒKYJ‹ŒKÊKÙO‹Œ‰‰›K™šY[ÏŒ
^Û][YJ‰
ÐÊšOK[YJš
ÐÊ‰OMKŒ‹™OL‹ŠÌK
’
X]™›ÛÜŠÍKŒŠKÊKOSX]™›ÛÜŠÞJK™OSX]™›ÛÜŠKÙ™JKOR
JÌÌK™KLMÊKYO[OMOÛK™Ü™Y[œÓÓX]™›ÛÜŠJŽNJI[K™Ü™Y[œÓ›[™ÝN›OÍOÛKÚX]›OŽOÛK™˜[ÝÓ›KœÛÚ[YOSX]›Z[ŠÞKSKKJÞKSJJKSX]›Z[ŠKÙ™KP™KKJKÙ™KP™JJKO]Ý
ŒËX]›Z[ŠYJžK
™™JKÌKŒŠNØYO]šJYKKœÛÚ[J‹MJKO]šJKYKÙJ›K™šY[Ê_Y[ÙHÙO‹Œ‰‰ŠO]šJKK™Ü™Y[œÓÌKÙJ‹ŠJNÙš\ÕØ]\‰‰K™ÏK‰‰ˆ]KØ]\‰‰ŠO]šJKšJKœÛÚ[K™Ü™Y[œÓÌKŒÊKÝ
K‹Œ‹K™ÊJ‹MJJKKØ]\‰‰ŠO]šJKœÛÚ[KœØ[™ŒÍJJNÛ]]Ý
KŒ‹KKÙKSX]›X^
K
JJ‹ŽNÑO]šJKKœ›ØÚÓŠKKœÏ‰‰ŠO]šJ]KÝ
KŒËËKœÊÊJ™J‹ŒŒKYJ‹ŒŒKÊKKJJŒ‹
JJKÜÙJŒ×OQVÌKÜÙJŒÊÌWOQVÌWKÜÙJŒÊÌ—OQVÌ—_]]œÙ]]šX]J˜ÛÛÜˆ‹™]È
ÊJK]˜ÛÛ\]U™\^›Ü›X[Ê
K]˜ÛÛ\]P›Ý[™[™ÔÜ\™J
NÛ]YO[™]ÈÝ
]Ë\œ˜Z[ŠNÜYKœ™XÙZ]™TÚYÝÏHLYK˜Ø\ÝÚYÝÏ\ˆOOH›ÝÈ‹YK›˜[YOH\œ˜Z[ˆ‹Ë˜Y
YJKœ\Ú
]
NÛ]][[ÚYŠš\ÕØ]\Š^Û]ÙO[™]ÈZ[\œ˜^JYKÊ–YKš

NÙ›ÜŠ]ÙOLÒÙOYKšÒÙJÊÊY›ÜŠ]™OLÞ™OYKÎÞ™JÊÊ^Û]YORÙJ–YKÊÞ™KOVYKž
Ê™JËJJ–YKœ™\ËÙOVYKžŒ
ÊÙJËJJ–YKœ™\ËÙORKYJKÙJNÜÙVÝYJO^]
X]œ›Ý[™
]
ÙK‹
KÌ‹
ŒMJKMJKÙVÝYJ
ÌWO^]
X]œ›Ý[™
]
ÝYWK
KÎ
ŒMJKMJKÙVÝYJ
Ì×OLM_[]YO[™]ÈÜÊÙKYKËYKšÚJNÛYK›XYÑš[\QYK›Z[‘š[\QYKÜ˜\Ï[YKÜ˜\YÛ‹YK›™YYÕ\]OHLœ\Ú
YJK\œ˜Z[•^[YNÛ]ÏYš\ÔÙXOÜOOH›ÝÈÎŒMLŒ‹O[™]È[ŠŠ˜™KŠ˜™KËÊNÚYŠKœ›Ý]V
SX]”KÌŠKš\ÔÙXJ^Û]ÙO]K˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]™OLÞ™OÙK˜ÛÝ[Þ™JÊÊ^Û]YORÙK™Ù]
™JKØ™KORÙK™Ù]Š™JKØ™NÒÙKœÙ]VŠ™KšKž
×Ý
YJJ˜™KšKžŠ×Ý
JJ˜™J__Y[ÙHK˜[œÛ]JšKžšKžŠNÝK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
K][™]ÈÝ
KËØ]\ŠK]œÜÚ][Û‹žORK]œ™XÙZ]™TÚYÝÏHL]›˜[YOHØ]\ˆ‹]œ™[™\“Ü™\L‹Ë˜Y
]
Kœ\Ú
J_Y˜›Ý[™Ï[™]È]
YKžYKžŒYKžKYKžŒJK›[Û[Y[ÏV×K˜™XXÛÛœÏV×K›[Û”š[\ÏV×NÚYŠKšYOOH™[\[[™WÜWÜÞY[™H‰‰“[X™\‹š\Ñš[š]JŠJY›ÜŠÛÛœÝ][HÙˆËš][\ÊZYŠ][K˜Z[OO[ZÞY[™P˜[šÊZ][K™š^YO]ŽÛ]ÝZÚ
Ë
ÙKYJOO™JÙKYJJNÚYŠÝ
^Û]ÙO[™]ÈÝ
Ý™Ù[ÛY]žKË›[Û[Y[
NÜÙK›˜[YOH›[Û[Y[È‹ÙKœ™XÙZ]™TÚYÝÏHLÙK˜Ø\ÝÚYÝÏHLË˜Y
ÙJKœ\Ú
Ý™Ù[ÛY]žJK›[Û[Y[ÏPÝš][\Ë˜™XXÛÛœÏPÝ˜™XXÛÛœË›[Û”š[\ÏPÝœš[\ß[]ÚOYŒ
Þ›Û™N™K›Ùš[N›‹š[ÛYN™K›[Û[Y[Ú]I‰ˆYKœ\›ÜÔÚ]OÞË‹‹›KÝ\Ù\ÎŒN›K[™›Î™Ø[\NœKZYÚ]™K]X[]Nœ‹X]ÎœËÙYY—ËVN›[ËÑS•TŽ–š_JNÜ™]\›ˆÚI‰ŠË˜Y
ÚK™Ü›Ý\
Kœ\Ú
‹‹˜ÚK™\ÜÜØX›\ÊJKÙÜ›Ý\˜Ë[™›Î™Ø]\Ž’]\œ˜Z[ŽœYK\ÜÜÙJ
^Ú™›Ü‘XXÚ
ÙOOœÙK™\ÜÜÙI‰œÙK™\ÜÜÙJ
J___]˜\ˆÏZOOšKÌKŽKOLLÙO^ÜÝ\žNŒØ]\ŽŒK]š[™ÎŒ‹]YœšXÚÎŒË\Ú\ŽÛÛÙK\Ý\Ž‹X\Ë›ÛXYÙNŽ›ØÚÎŽ_KÝZOOžÛ]O\\œÙR[
KœÛXÙJJKMŠNÜ™]\›–ÊOŒM‰ŒMJKÌMK
OŽ	ŒMJKÌMK
IŒMJKÌMW_KXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\Ë˜OV×_]šJK‹Ë‹J^Û]ÛËËOYKÙ‹WO]ÙËKWO[‹Y‹[ËYXË]KZYË[ËÏ[KXËOSKZO\
K^
”ËO^
˜‹]ŠKÏ]Š”Ë\
˜‹SX]š\Ý
KKÊNÚYŠJYKNJJ^ÚYŠKÏT‹KÏT‹ËÏT‹J^Û]JÊÙŠÙÊKÌËXVÌKÏJÊÙ
ÛJKÌËXVÌWKJ
ÝJÓJKÌËXVÌ—NÕ
‘J×ÊžJÓ
Ï	‰ŠÙ‹KËKWOVÙËKK‹WKOKQKOK^KÏK]Ê_Y›ÜŠ]ÕË[Ù–ÖÛËËKÙ‹WKÙËKWWJ]\Ë˜Kœ\Ú
ËKKËÖÌKÖÌWKÖÌ—KŠ__\]XY
K‹Ë‹KÊ^Ý\ËšJK‹‹KÊK\ËšJK‹Ë‹KÊ_X›Þ
K‹Ë‹KËÏ]ÙK˜\Ú\‹[[
^Û]YK\ËÌ‹YJÜËÌ‹O[‹XKÌ‹Ï[ŠØKÌ‹O]
Ü‹OVÙK
Ü‹Ì‹—KJŠOO–Ü—NÝ\Ëœ]XY
Š‹KJKŠKJKŠKÊKŠ‹KÊKËËJK\Ëœ]XY
Š‹ÊKŠÊKŠKÊKŠ‹KÊKËËJK\Ëœ]XY
Š‹JKŠJKŠKJKŠ‹KJKËËJK\Ëœ]XY
ŠJKŠÊKŠKÊKŠKJKËËJK\Ëœ]XY
Š‹JKŠ‹ÊKŠ‹KÊKŠ‹KJKËËJ_\š\ÛJK‹Ë‹O[[ÏHL
^Û]ÏYK›[™ÝYKœ™YXÙJ
KÊOOJÙÖÌK
KØËYKœ™YXÙJ
KÊOOJÙÖÌWK
KØËVÚ

ÛŠKÌ‹—NÙ›ÜŠ]OLÝOÎÝJÊÊ^Û]ÏYVÝWKOYVÊJÌJIX×NÝ\Ëœ]XY
ÙÖÌKÖÌWWKÛVÌKVÌWWKÛVÌK‹VÌWWKÙÖÌK‹ÖÌWWKË‹
_ZYŠÊY›ÜŠ]OLNÝOËLNÝJÊÊ]\ËšJÙVÌVÌK‹VÌVÌWWKÙVÝWVÌK‹VÝWVÌWWKÙVÝJÌWVÌK‹VÝJÌWVÌWWK_Ë‹Ú‹LK—J_Y]J
^Ü™]\›ˆ™]È›Ø]Ì\œ˜^J\Ë˜J__KOJKK‹ÏL
OO\œ˜^K™œ›ÛJÛ[™Ý›ŸK
‹JOO–ÚJÓX]˜ÛÜÊÊØKÛŠ“X]”JŒŠJJÓX]œÚ[ŠÊØKÛŠ“X]”JŒŠJJKZJKJOOžÛ]SX]œÚ[ŠJŒLËŒJÙJŒÌLKÊJÍÍNMLÎÜ™]\›ˆSX]™›ÛÜŠ
_KÛÏ^ÞKNŒLK‘˜XÙN‹K_KÌZOOžš
ÛËž‘˜XÙKJNÙ[˜Ý[ÛˆŒ
KK
^Û]ZKœÚ]RZYÚÎÚYŠ[Š\™]\›ˆ[Û]ÏSX]œ›Ý[™
JKSX]œ›Ý[™

NÚYŠ[‹›[™ÝÏÏ[–Ü—K›[™Ý
\™]\›ˆ[Û]O[–Ü—VÜ×NÜ™]\›ˆOÏÛ[Y[˜Ý[Ûˆ
J^ËÊ›ZY›ÛÜ‹^J‹ÚYŠK™›ÛÜ–HO[[
\™]\›Š
OOšK™›ÛÜ–NÚYŠK˜XÜ›ÜÛ\ÒZYÚ
\™]\›ˆ
ŠOOšK˜XÜ›ÜÛ\ÒZYÚ
ŠJËŒÌÜ™]\›ˆKœÚ]RZYÚÏÊK
OOžÛ]]Œ
KK
NÜ™]\›ˆOO[[Û[›ŠËŒLßNšKšYOOHœ\›Ü×ØÛÝ\ÊK
OO™OYÛËž	‰™OYÛËžI‰KK‰‰LLÙÌ
X]›X^
KKX]›Z[ŠLK
JJJËŒLÎ›[›[Y[˜Ý[ÛˆL
KKYK›[™Ý
^ÚYŠKœÚ]RZYÚÊ^Û]Ï]ÊJŒÊNÙ›ÜŠ]LÜÎÜŠÊÊ^Û]O\ŠœJŒËÏJVØWJÙVØJÜWJÙVØJÌŠœWJKÌËÏJVØJÌ—JÙVØJÜJÌ—JÙVØJÌŠœJÌ—JKÌË]Œ
KËÊNÚYŠ
Y›ÜŠ]LÙÎÙŠÊÊYVØJÙŠœJÌWJÏZ\™]\›ˆLZYŠKšYOOHœ\›Ü×ØÛÝ\Š\™]\›ˆLNÛ]]ÊJŒÊNÙ›ÜŠ]ÏLÜÏŽÜÊÊÊ^Û]\ÊœJŒËOJVÜ—JÙVÜŠÜWJÙVÜŠÌŠœWJKÌËÏJVÜŠÌ—JÙVÜŠÜJÌ—JÙVÜŠÌŠœJÌ—JKÌÎÚYŠOÛËž
ËŒŸO™ÛËžKKŒŸÏKLŸÏŒLLŠXÛÛ[YNÙ›ÜŠ]OLÑOÎÑJÊÊ^Û]O\ŠÑJœNÙVÞJÌWJÏYÌ
X]›X^
KKX]›Z[ŠLKVÞJÌ—JJJ_[]ÏYVÜ—KYVÜŠÌWKYVÜŠÌ—KYVÜŠÜWKXËOYVÜŠÜJÌWKZÏYVÜŠÜJÌ—KY‹OYVÜŠÌŠœWKXËOYVÜŠÌŠœJÌWKZYVÜŠÌŠœJÌ—KY‹]J‹YÊ“KYÊ›KY
‹Y
“K]J›KÏSX]š\Ý
Š_NÜÏTËÏTË‹ÏTÎÛ]OVÙVÜŠÌ×KVÜŠÍKVÜŠÍWWNÜ
VÌJÞ
VÌWJØŠVÌ—O	‰ŠK\K^KXŠNÙ›ÜŠ]OLÑOÎÑJÊÊ^Û]O\ŠÑJœNÙVÞJÌ×O\VÞJÍO^VÞJÍWOXŸ_\™]\›ˆL]˜\ˆœÏLKŽOTÝ
ˆÙØÙˆŠKOTÝ
ˆØÎX™YˆŠKÛTÝ
ˆØÌØNMHŠKÏTÝ
ˆÌ™ŽŒÈŠKLTÝ
ˆÙNYYYŒŠK“OTÝ
ˆÙ™˜ŒÍXHŠNÙ[˜Ý[ÛˆJKJ^Û]ZK™ÜšYJKÊOO™ÏL	‰™ÏLI‰OL	‰OMÝÙ×VÝWN›[ÏZKœ\›ÜÓ]™[KVË‹‹šKœ˜[\\×K‹‹šKœ˜[\ÝÛŸ×WNÙ›ÜŠ]OKMNÝOLLÝJÊÊY›ÜŠ]ÏLÙÏLMNÙÊÊÊ^Û]O[ŠËJNÚYŠOOOHˆÈŸOOOH•ÈŸO	‰Š‹š[˜ÛY\ÊÊ_OOOKM_ÏOOLÏOOLMJJXÛÛ[YNÛ]OJÊÝJILÒÛŽ’Û‹›X\
OŠ‹ŽMJNÙK˜›Þ
ËKŒL‹KKŒ‹ŒKKŒ‹KÙKœ]š[™Ê_Y›ÜŠ]OKMNÝOLLÝJÊÊY›ÜŠ]ÏLÙÏLMNÙÊÊÊ]O	‰ŠKœ˜[\ÝÛŸ×JKš[˜ÛY\ÊÊ_K˜›Þ
ËK‹KKŒ‹NKKŒ‹KÙK˜\Ú\ŠNÛ]OJKËOYœÊOOžÛ]OVZ
KÊJ‹ŒÙK˜›Þ
KËKJÓKKK›X\
OŠŠŽMÊÓJJKÙK˜\Ú\‹J_NÙ›ÜŠ]OLÝOLLÝJÊÊY›ÜŠ]ÏLÙÏLMNÙÊÊÊ^Û]O[ŠËJNÚYŠOOOHˆÈŠXJËJNÙ[ÙHYŠOOOH•ÈŠ^ØJËJNÛ]OYÏOOLÖËLKN™ÏOOLMOÖÌKNOOOLLÖÌWN–ÌLWKYËSVÌJ‹LK]KSVÌWJ‹LKKSVÌWKSVÌNÙKœ]XY
Ý‹^
‹Œ‹MKXŠ‹Œ—KÝŠÞ
‹Œ‹MK
ØŠ‹Œ—KÝŠÞ
‹Œ‹KŽK
ØŠ‹Œ—KÝ‹^
‹Œ‹KŽKXŠ‹Œ—KLÙKœ\Ý\‹ÙËKWJKKœ]XY
Ý‹^
‹ŒÍKŒMKXŠ‹ŒÍWKÝŠÞ
‹ŒÍKŒMK
ØŠ‹ŒÍWKÝŠÞ
‹MKSVÌJŒKŒMK
ØŠ‹MKSVÌWJŒKKÝ‹^
‹MKSVÌJŒKŒMKXŠ‹MKSVÌWJŒKKÝ
ˆÙXÙLÌˆŠKÙKœ]š[™ËÙËLKWJ_Y[ÙHOOOHÈÙK˜›Þ
ËKKœÊËŒÍKKK›X\
OO“J‹ŽMÊKÙK˜\Ú\‹JN›OOOH”ˆ‰‰ŠK˜›Þ
ËKŒL‹JËŒKŒ‹‹ÎKÙKœ›ØÚÊKK˜›Þ
ÊËŒŒ‹KKŒMKŒÌ‹KK›X\
OO“J‹ŽMJKÙKœ›ØÚÊKK˜›Þ
ËKŒK‹JËŒ‹ŒËL‹KÙKœ›ØÚÊJ_[]Ï]ÌKÏVË‹‹›×K›X\

KÊOOOOOHÈÙÎ‹LJK™š[\ŠOOOL
NÙ›ÜŠ]OLÝOLMNÝJÊÊXJKMJNÙ›ÜŠ]OKMÝOKLNÝJÊÊXJJKJMKJKJËKœÊ‹ŽJKJL‹KœÊ‹ŽJNÙ›ÜŠ]HÙˆÊY›ÜŠ]ÏKLÎÙÏKLNÙÊÊÊYK˜›Þ
KËKœÊËŒÍKKK›X\
OO›J‹ŽMÊKÙK˜\Ú\‹JNÙ›ÜŠ]HÙ–ÌK‹LËMJXJKL‹œÊ‹MJNÙ›ÜŠ]OMÝOLLNÝJÊÊHXËš[˜ÛY\ÊJI‰ˆ\‹š[˜ÛY\ÊJI‰™K˜›Þ
KKŒL‹MKŒ‹ŒKKŒ‹Û‹›X\
ÏO™Ê‹ŽM
KÙKœ]š[™ÊNÙ›ÜŠ]HÙˆÊYK˜›Þ
KMKœÊ‹Œ‹KKÙK˜\Ú\‹JNÛ]ZKœ˜[\\ZKœ˜[\ÝÛ‹JKËKK‹
OOžÙ›ÜŠ]LØLØŠÊÊ^Û]ÏX‹ÌLOJŠÌJKÌLO[JÊK[JJ”ËO[JÊK[JJKÏ]ŠÊ]ŠJ”Ë]ŠÊ]ŠJNÙKœ]XY
ÝKËWKÙËËWKÙË‹WKÝK‹WK‰LÒÛŽ’Û‹›X\
O•
‹ŽMJKÙKœ]š[™ËÊJÙÊKÌ‹X]›Z[ŠËŠKL‹
JÞJKÌ—JNÙ›ÜŠ]Ù–ÝK×J^Û]ÏSX]›Z[ŠË
KSX]›X^
Ë
KSX]›Z[Š‹
KOSX]›X^
‹
NÊWÏ‹Œ_KP‹ŒJI‰™Kœ]XY
ÕËWKÕ‹WKÕKWKÕWKKÙK˜\Ú\‹ÊJÙÊKÌ‹
ÊÓ
KÌ‹
JÞJKÌ—J___NÚ	‰™
ÌKKKÌWJËKKKMKœÊ‹ŽMJK‰‰Š
–ÌKKK–ÌWJËKKKMKLKŒJKK˜›Þ

–ÌJÙ–ÌWJKÌ‹LK‹M‹–ÌWKY–ÌJÌKŒËŽKËÙK˜\Ú\ŠJNÙ›ÜŠ]HÙ–Ú—J]I‰™K˜›Þ

VÌJÝVÌWJKÌ‹œÊËŒ‹LË‹VÌWK]VÌJÌKŒKŒŒ‹KŽKÙK˜\Ú\‹JNÚK™[˜[˜ÙI‰™K˜›Þ
K™[˜[˜ÙVÌKL‹KŽKŒKŒ‹KÙKœ]š[™ÊNÙ›ÜŠ]HÙˆK™\›š]\™_×J]K\OOOH›[\‰‰™K˜›Þ
KžKžKKŒ‹KÝ
ˆÎÙŒˆŠKÙKœ]š[™Ê_Y[˜Ý[ÛˆJKJ^Û]YÊÝÌJKÌ‹MËKÏMNÙK˜›Þ
‹K‹ËŠ‹ŠKÙK˜\Ú\ŠNÙ›ÜŠ]OKLŽÛOLLŽÛJÊÊY›ÜŠ]OLÓOLMNÓJÊÊ^Û]SX]›Z[ŠKŒ‹X]˜XœÊK[ŠJKSX]›Z[ŠKŒ‹X]˜XœÊK\ÊJNÓX]˜XœÊK[ŠOX]˜XœÊK\ÊOK˜›Þ
KKŒL‹KKŒ‹ŒKKŒ‹
JÛJILÒÛŽ’Û‹›X\
Ož
‹ŽMJKÙKœ]š[™Ê_[]KŒ‹OKŒËÏ]XKÌŽÙK˜›Þ
‹Ë[ËŠ‹KKÙK˜\Ú\‹JKK˜›Þ
‹ÊÛËŠ‹KKÙK˜\Ú\‹JKK˜›Þ
‹[ËËK‹ŠKÙK˜\Ú\‹JKK˜›Þ
ŠÛËËK‹ŠKÙK˜\Ú\‹JNÛ]ÏYÊÝ›ØÝ
KÌ‹ÓX]˜ÛÜÊX]”KÎ
KYÊÝ›ØÝJKÌ‹ÓX]˜ÛÜÊX]”KÎ
KYÊÝšŠKSX]”KÎONÏMŽÙ›ÜŠ]OLÛOÎÛJÊÊ^Û]O[KÙËJJÌJKÙËXÊÊXÊJ“KXÊÊXÊJ‹^J‹ËK
KÏ^J‹ËK
NÙ›ÜŠ]OLÐONÐJÊÊ^Û]OJJÌJI]KOUK›X\
ÏOÊŠŽMÊËŒÊŠ
JÛJILŠJJNÙKœ]XY
Ø–ÐWVÌKŠ“K–ÐWVÌWWKØ–ÑWVÌKŠ“K–ÑWVÌWWKÔÖÑWVÌKŠ‹ÖÑWVÌWWKÔÖÐWVÌKŠ‹ÖÐWVÌWWKKÙK˜\Ú\‹Û‹ŠŠJÝŠKÌ‹×J__YKœš\ÛJJ‹Ë
ŒKŒ‹K
K‹ŠÙÊÝ™Ø[\žJKKÙK˜\Ú\‹JNÙ›ÜŠ]OLÛONÛJÊÊ^Û]OY
ÊJËJKÝJ“X]”JŒ‹SX]˜ÛÜÊJKSX]œÚ[ŠJNÙ›ÜŠ]Ù–ËŒŒ‹KŽŽJ^ÚYŠK›ØÝÛÜ‘˜XÙOOO[I‰žŒÊXÛÛ[YNÛ]JÊÊXÊJž
J“X]˜ÛÜÊX]”KÎ
JËŒMKÏ[ŠÝŠ˜‹O\ÊÜ
˜‹OK\O]‹ÏYŠžÙKœ]XY
ÔËQJ‹ŒKËK^J‹ŒWKÔÊÑJ‹ŒKËJÞJ‹ŒWKÔÊÑJ‹ŒKÊËŽMKJÞJ‹ŒWKÔËQJ‹ŒKÊËŽMKK^J‹ŒWKËÙK˜\Ú\‹Û‹Ë×J__^Û]OY
ÊK›ØÝÛÜ‘˜XÙJËJKÝJ“X]”JŒ‹OSX]˜ÛÜÊJKSX]œÚ[ŠJKXÊ“X]˜ÛÜÊX]”KÎ
JËŒ‹[ŠÓJœ\ÊÝŠœÏK]‹OSNÙKœ]XY
ÞTÊ‹Œ‹‹PJ‹Œ—KÞ
ÔÊ‹Œ‹ŠÐJ‹Œ—KÞ
ÔÊ‹Œ‹‹ŒKŠÐJ‹Œ—KÞTÊ‹Œ‹‹ŒK‹PJ‹Œ—KËÙK˜\Ú\‹Û‹K×JKK˜›Þ
TÊ‹ŽŠÓJ‹ŒL‹‹PJ‹ŽŠÝŠ‹ŒL‹ŒÌ‹‹ŒËŒÌ‹KÙK˜\Ú\ŠKK˜›Þ

ÔÊ‹ŽŠÓJ‹ŒL‹ŠÐJ‹ŽŠÝŠ‹ŒL‹ŒÌ‹‹ŒËŒÌ‹KÙK˜\Ú\ŠKK˜›Þ

ÓJ‹ŒM‹ŒKŠÝŠ‹ŒM‹ŒÍKÙK˜\Ú\‹J_ZYŠKœÝZ\’XY
^Û]ÛKWOZKœÝZ\’XYÙK˜›Þ
KKŒ‹KKKŒËKKËÙK˜\Ú\ŠKK˜›Þ
KKŽKŒMKK‹KÙK˜\Ú\ŠKK˜›Þ
JËŽKŒMKK‹KÙK˜\Ú\ŠKK˜›Þ
KKKŽK‹KŒMKÙK˜\Ú\Š__Y[˜Ý[ÛˆSJKJ^Û]ÏSX]”KÎYÊÝ›ØÝJKÌ‹ÓX]˜ÛÜÊX]”KÎ
JŒKŒ‹OYÊÝ˜Þ[
KÌ‹ÏYÊÝšÊNÙKœš\ÛJJËKK‹ÊKK‹KŒL‹KÙK˜\Ú\‹ÛŠNÙ›ÜŠ]OLÛOLLÛJÊÊY›ÜŠ]OLÓOLMNÓJÊÊ^Û]SX]š\Ý
KMËKKMJNÝœŠ‹ŽLßKKŒŸK˜›Þ
KKŒL‹KKŒ‹Œ‹KŒ‹
JÛJILÒÛŽ’Û‹›X\
Oœ
‹ŽMJKÙKœ]š[™Ê_[]Ï^JËKK‹ÊK^JËKK‹KŒŽÊNÙ›ÜŠ]OLÛOÛJÊÊ^Û]OJJÌJINÙKœ]XY
ØÖÛWVÌKÖÛWVÌWWKØÖÓWVÌKÖÓWVÌWWKØÖÓWVÌK‹ÖÓWVÌWWKØÖÛWVÌK‹ÖÛWVÌWWKKÙK˜\Ú\‹ÍËKŒËWJKKœ]XY
ÚÛWVÌKÛWVÌWWKÚÓWVÌKÓWVÌWWKÚÓWVÌK‹ÓWVÌWWKÚÛWVÌK‹ÛWVÌWWKKÙK˜\Ú\‹ÍËJÊÖÛWVÌKMËJJŒËŒËJÊÖÛWVÌWKMJJŒ×JKKœ]XY
ØÖÛWVÌK‹ÖÛWVÌWWKØÖÓWVÌK‹ÖÓWVÌWWKÚÓWVÌK‹ÓWVÌWWKÚÛWVÌK‹ÛWVÌWWKKÙK˜\Ú\‹ÍËKMKWJ_[]L^JËKKKŠKO^JËKKJ‹ŽMËŠKÏ[OO›ILÏOOLNÙ›ÜŠ]OLÛOŽÛJÊÊ^Û]OJJÌJIYŽÚYŠÊJJ^ÙKœ]XY
ÙÛWVÌKÛWVÌWWKÙÓWVÌKÓWVÌWWKÙÓWVÌKMKÓWVÌWWKÙÛWVÌKMKÛWVÌWWKKÙK˜\Ú\‹ÍËKŒËWJKKœ]XY
ÙÛWVÌK‹KÛWVÌWWKÙÓWVÌK‹KÓWVÌWWKÝVÓWVÌKËVÓWVÌWWKÝVÛWVÌKËVÛWVÌWWKKÙK˜\Ú\‹ÍËKËWJNØÛÛ[Y_YKœ]XY
ÙÛWVÌKÛWVÌWWKÙÓWVÌKÓWVÌWWKÝVÓWVÌKËVÓWVÌWWKÝVÛWVÌKËVÛWVÌWWKK›X\
OŠŠŽMÊËŒÊŠILŠJJKÙK˜\Ú\‹ÍËKËÌ‹WJ_YKœš\ÛJJËKKJ‹ŽNKŠKŒ‹MKËÙK˜\Ú\‹Ý
ˆÌØŒ™LŒˆŠJKKœš\ÛJJËKKKŒKL
KMKŽMKÝ
ˆÍ˜XMŠKÙK˜\Ú\‹Ý
ˆÙNLØHŠJNÙ›ÜŠ]OLÛONÛJÊÊ^Û]O[JŒ‹ŒÎKKŒJÛILÊ‹ŒŒŽÙKœš\ÛJJËJÓX]˜ÛÜÊJJ‹JÓX]œÚ[ŠJJ‹ŒKKJKŽMKKŒJÛILŠ‹Œ‹“KÙKœÝ\žKÝ
ˆÙ™™ŒÌŠJ_ZYŠKœš\ÛJJËKKJŒKŒŠKËÊÙÊÝ™[JKKÙK˜\Ú\‹JKKœÝZ\’XY
^Û]ÛKWOZKœÝZ\’XYÙK˜›Þ
KKŒ‹KKŒËŽËÙK˜\Ú\ŠNÙ›ÜŠ]ˆÙ–ËKMKMWJYK˜›Þ
JÝ‹KŒL‹‹ŽKÙK˜\Ú\Š__]˜\ˆÓO^ÜØ\Ø[šX[ŽžÝØ[ˆˆØŒÎLÌ‹Ø[ŽˆˆÎYŽŒH‹˜[™ˆˆÙØÙ˜ˆ‹›ÛÜŽˆˆØÙ™˜MH‹›ÛÜŒŽˆˆØÌ˜ŒÎMÈ‹ÛÛˆˆÙ˜ÎY‹Ø[Œ‹ŒËÚ[™ÙK›]YœšXÚßK[^\˜NžÝØ[ˆˆÙØÍÎYˆ‹Ø[ŽˆˆØÎXŒŽH‹˜[™ˆˆÙNXŽ‹›ÛÜŽˆˆØØ˜ÎL‹›ÛÜŒŽˆˆØ™XNÈ‹ÛÛˆˆÙLÙMˆ‹Ø[Ë‹Ú[™ÙK˜\Ú\ŸKYÞ\žÝØ[ˆˆÙØÎ‹Ø[ŽˆˆØ™XLÎ‹˜[™ˆˆÍÙXXL‹›ÛÜŽˆˆØÍXXŽ‹›ÛÜŒŽˆˆØŽNYMÍÈ‹ÛÛˆˆÙ™ŽMˆ‹Ø[ŒË‹Ú[™ÙK˜\Ú\ŸK[Ý\ÙZ[ÛŽžÝØ[ˆˆÙNYLÙˆ‹Ø[ŽˆˆÎXMÌÍ‹˜[™ˆˆÍ˜M™H‹›ÛÜŽˆˆÙ˜Î‹›ÛÜŒŽˆˆØ™ŒNXˆ‹ÛÛˆˆÙY™NYH‹Ø[Œ‹‹Ú[™ÙKœ\Ý\ŸKÛXŽžÝØ[ˆˆØ™˜YNH‹Ø[ŽˆˆØNMÍØH‹˜[™ˆˆÎMØMŒˆ‹›ÛÜŽˆˆØXLÎH‹›ÛÜŒŽˆˆØMŽMÎ‹ÛÛˆˆØÍŒÎLÈ‹Ø[Œ‹‹Ú[™ÙKœ›ØÚßK›ØÚÎžÝØ[ˆˆØÍNM˜È‹Ø[ŽˆˆØYÍN‹˜[™ˆˆÙLÎH‹›ÛÜŽˆˆØÎNMÍ‹›ÛÜŒŽˆˆØN˜H‹ÛÛˆˆÙŽXØˆ‹Ø[KÚ[™ÙKœ›ØÚßKš[ÛY]\ŽžÝØ[ˆˆØÍMMØÈ‹Ø[ŽˆˆØYNŽ‹˜[™ˆˆÎÍ™ŒÈ‹›ÛÜŽˆˆØŽNYÎ‹›ÛÜŒŽˆˆØYLM˜È‹ÛÛˆˆØÎXXŽˆ‹Ø[ŒËŒ‹Ú[™ÙK˜\Ú\Ÿ_NÙ[˜Ý[Ûˆ“JKJ^ÚYŠÚ[™ÝË“RÕ•QWÔÐÐSI‰Ú[™ÝË“RÕ•QWÔÐÐSVÚKšYJ]Ú[™ÝË“RÕ•QWÔÐÐSVÚKšYJKKÞKÝÙKØ\™Q[™\˜PØ\][[\TÝÛ™PØ\™\‹Üœ›Û›ZÜœ›ÛJNÚYŠKšYOOH˜[^[™šXWÜÛ\ÈŠ[ZØ[›ÜXÑšY[
KJNÚYŠKšYOOH™YWØÛÝ\ŠYYPÛÝ\
KKK˜ÛÛ[[’ËÊNÚYŠKšYOOH™YWØ˜\œ]YWÜØ[˜ÝX\žHŠXZ[YP˜\œ]YJJNÛ]^Ë‹‹™ÓVÚK˜\˜ÚÝ[_œØ\Ø[šX[ˆ—K‹‹šK˜\˜ÚÝ™\œšY\ßß_KZK™ÜšYZÕÏ[–ÌK›[™ÝZÒ[‹›[™ÝÏJ
OOžL	‰žZÒ	‰œL	‰œZÕÏÛ–ÞVÜNˆˆÈ‹J
OOšKœÚ]RZYÚÉ‰šKœÚ]RZYÚÖÞI‰šKœÚ]RZYÚÖÞVÜHOO[[	‰šKœÚ]RZYÚÖÞVÜHOO]›ÚYÚKœÚ]RZYÚÖÞVÜNŒOTÝ
Ø[
KÏTÝ
Ø[ŠKÏTÝ
˜˜[™
KTÝ
™›ÛÜŠKTÝ
™›ÛÜŒŠKTÝ
˜ÛÛ
KOZKØ[Ø[ÏSX]›Z[Š‹‹ŠKœÚ]RZYÚßÖÌWJK™›]

K™š[\ŠO\[ÙˆOH›[X™\ˆŠJKOHˆÕÐÔ”ÓSÔˆŽÙ›ÜŠ]LÜZÒÜ
ÊÊY›ÜŠ]LÞZÕÎÞ
ÊÊ^Û]\Ê
KÏ\Š
NÚYŠJOOHˆŸOOH“HŠJ^ÚYŠOOHŸˆŠ^ÙK˜›Þ
ËKKKŒ‹Œ‹KŒ‹Ý
ˆÌÙ™ÌÈŠKÙKœ\Ý\ŠKK˜›Þ
ËLKŒ‹KŒ‹ŽKŒ‹‹ÙK˜\Ú\ŠNØÛÛ[Y_ZYŠˆOOHˆÈ‰‰˜ˆOOH•ÈŠ^Û]OZK˜\˜ÚÝ[OOOH›[Ý\ÙZ[ÛˆÊ
Ü
ILÚ™ŽŠ
Ü
ILÚš›X\
OO‘J‹ŽMJNÙK˜›Þ
ËKŒL‹KŒ‹ŒKKŒ‹KÙKœ]š[™Ê_ZKØ[ÜÉ‰šKØ[ÜÖÜI‰\[ÙˆKØ[ÜÖÜVÞOOH›[X™\ˆŸK˜›Þ
ËKŽKKŒ‹X]›X^
ŒKËYÊËŽKKŒMJKKŒ‹‹ÙK˜\Ú\Š__[]OJ]KÏXJOOžÛ]OZKØ[ÜÉ‰šKØ[ÜÖÞI‰\[ÙˆKØ[ÜÖÞVÜOOH›[X™\ˆÚKØ[ÜÖÞVÜN›[ÚYŠHOO[[
^Û]ÏVZ

J‹ŒËYËLNÙK˜›Þ
‹KKTŠÝËKË›X\
O•
ŠŽN
ÝÊJKšÚ[™ÊNÜ™]\›Ÿ[]OVZ

J‹ŒËO\Š
KJKœÚ]RZYÚÏÌKNŒ
NÙK˜›Þ
KKŠÑJÊŠ
K^JKKË›X\
ÏOÊŠŽN
ÑJJKšÚ[™ÊKK˜\˜ÚÝ[OOOH™YÞ\‰‰™K˜›Þ
Š
JØ‹KŒÌ‹KŒ‹ŒËKŒ‹ËÙKœ\Ý\‹Ý
ˆÙL˜Ø˜LÈŠJKK˜\˜ÚÝ[OOOHœØ\Ø[šX[ˆ‰‰™K˜›Þ
Š
JØŠ‹MKKŒËŒNKŒËËÙKœ\Ý\ŠKK˜\˜ÚÝ[OOOH›[Ý\ÙZ[Ûˆ‰‰™K˜›Þ
Š
KKŒ‹MKKŒ‹ËÙKœ\Ý\Š_KJ‹ÏY
OOžÛ]O\Š
NÂšYŠKšYOOIÚØ\›˜Z×Ú\ÜÝ[IÊ^ÜZ[Ø\›˜ZÐÛÛ[[ŠKK‹ÊNÜ™]\›ŽßBšYŠKšYOOIÙ\Û˜WÚ\ÜÝ[IÊ^Û˜]]™Q\Û˜PÛÛ[[ŠK˜[ÙKKŒÌË‹Ë
ÓX]™›ÛÜŠÌŠJNÜ™]\›ŽßBšYŠKšYOOIÙYWÚ[›™\—Ú[	ßKšYOOIÛ^Ü—ØÛÛÛ›˜YIÊ^Ú[›™\‘›Ü˜[Ø\][
KK‹KšYOOIÛ^Ü—ØÛÛÛ›˜YIÊNÜ™]\›ŽßBšYŠKšYOOIÙ[™\˜WÚ[	ßKšYOOIÙ[™\˜WÜ›ÛÙ—ÚÚ[ÜÚÉÊ^ÂˆÛÛœÝÜJK˜ÛÛžT›ÝÉ‰šK˜ÛÛžT›ÝÖÞJ_K˜ÛÛŸŒÌËØ\][ZYÚZK˜ÛÛØÜŠŒËŒMNŒKŒÜš[™ÏPJØ‹XØ\][ZYÚÂˆKœš\ÛJJÜŠŒKŒËLŠKKJËŒŒ‹Ý
	ÈØÎXY‰ÊKÙK˜\Ú\ŠNÂˆKœš\ÛJJÜ‹MŠKJËŒŒ‹Üš[™ËËÙK˜\Ú\ŠNÂˆØ\™Q[™\˜PØ\][
K˜[ÙKÜš[™ËÜŠŒKŒŒKØ\][ZYÚ
NÂˆ™]\›ŽÂŸB™Kœš\ÛJJ‹L
KKJËŒŒ‹Ë›X\
OO‘J‹ŽM
KÙK˜\Ú\ŠKKœš\ÛJJŒÌËLŠKJËŒŒ‹JØ‹KKËÙK˜\Ú\ŠKK˜\˜ÚÝ[OOOH™YÞ\ÊKœš\ÛJJL‹LŠKJØ‹KKJØ‹KŒMKÝ
ˆØÎXMÍØHŠKÙK˜\Ú\‹Ý
ˆÍ™ŽŽˆŠJKK˜›Þ
JØ‹KŒMKŒ‹ŒMKŒ‹ËÙK˜\Ú\ŠJN™Kœš\ÛJJ
KJØ‹KKJØ‹Ë›X\
OO‘J‹ŽJKÙK˜\Ú\Š_NÚYŠK›Y\™ÙUØ[Ê^ËÊ›ZˆHX\]YHØØ[HÚ]XÚÈX\ÛÛœžH
[ÛœÊNˆHØ[[\È\™H›Ú[™Y[È™XÝ[™Û\ËÛ™H›ØÚÈXXÚÛÈ]HÝ]X]Ø^HšY]ÈÚÝÜÈÛÛYX\ÛÛœžH[œÝXYÙˆHÜšYÙˆ[\Ê‹ØÛÛœÝ\ÙY[™]ÈÙ]

NÙ›ÜŠ]LÞZÒÞŠÊÊY›ÜŠ]LÞZÕÎÞ
ÊÊ^ÚYŠÊŠHOOHˆÈŸ\ÙYš\Ê
È‹ŠÞŠJXÛÛ[YNÛ]ÏLNÝÚ[J
ÝÏZÕÉ‰œÊ
ÝËŠOOOHˆÈ‰‰ˆ]\ÙYš\Ê
ÝÊÈ‹ŠÞŠJ]ÊÊÎÛ]LNÙ›ÜŠÞŠÚZÒÚ
ÊÊ^Û]ÚÏHLÙ›ÜŠ]ÏLÚÏÎÚÊÊÊZYŠÊ
ÚËŠÚ
HOOHˆÈŸ\ÙYš\Ê
ÚÊÈ‹ŠÊŠÚ
JJ^ÛÚÏHLNØœ™XZßZYŠ[ÚÊXœ™XZßY›ÜŠ]OLÜOÜJÊÊY›ÜŠ]ÏLÚÏÎÚÊÊÊ]\ÙY˜Y

ÚÊÈ‹ŠÊŠÜJJNØÛÛœÝÞ^
ÊËLJKÌ‹Þ^ŠÊLJKÌŽÙK˜›Þ
ÞŠŠKÞ‹ËKKšÚ[™ÊNÚK˜\˜ÚÝ[OOOH™YÞ\‰‰™K˜›Þ
ÞŠŠJÝKKŒÌ‹Þ‹ÊËŒ‹ŒË
ËŒ‹ËÙKœ\Ý\‹Ý
ˆÙL˜Ø˜LÈŠJ__Y›ÜŠ]LÜZÒÜ
ÊÊY›ÜŠ]LÞZÕÎÞ
ÊÊ^Û]\Ê
KÏ\Š
NÚYŠOOHˆÈŠ^ÚYŠZK›Y\™ÙUØ[ÊSJ
_Y[ÙHYŠOOH•ÈŠ^ÓJ
NÛ]O^OOLÖËLKNžOO[ZÕËLOÖÌKNœOO[ZÒLOÖÌWN–ÌLWKO^PVÌJ‹LKO\PVÌWJ‹LKÏKPVÌWKPVÌKSX]›Z[ŠKKKKŒŠKÏSX]›Z[ŠKKUKŒÊNÙKœ]XY
ÑK]Ê‹Œ‹ÊÕKTŠ‹Œ—KÑJÝÊ‹Œ‹ÊÕJÔŠ‹Œ—KÑJÝÊ‹Œ‹ÊÕ
×ËJÔŠ‹Œ—KÑK]Ê‹Œ‹ÊÕ
×ËKTŠ‹Œ—KLÙKœ\Ý\‹ÞÊÌKJKKœ]XY
ÑK]Ê‹ŒÍKÊËŒM‹KTŠ‹ŒÍWKÑJÝÊ‹ŒÍKÊËŒM‹JÔŠ‹ŒÍWKÑJÝÊ‹MKPVÌJŒKÊËŒM‹JÔŠ‹MKPVÌWJŒKKÑK]Ê‹MKPVÌJŒKÊËŒM‹KTŠ‹MKPVÌWJŒKKÝ
ˆÙY™LØÍŠKÙKœ]š[™ËÞËLKJ_Y[ÙHYŠOOHÈŠYK˜›Þ
ËKJËŒËKK›X\
OOJ‹ŽMŠKšÚ[™ÊNÙ[ÙHYŠOOH“ÈŠ^ÚYŠKšYOOH™\Û˜WÚ\ÜÝ[HŠ]ŠK˜ÛÛ[[’JNßY[ÙHYŠOOH”ŠYK˜›Þ
ËŒ‹K˜ÛÛ[[’KŒ‹šÚ[™ÊNÙ[ÙHYŠOOH”ˆŠYK˜›Þ
KŒL‹Ë
ËŒKŒ‹‹ÎËÙKœ›ØÚÊKK˜›Þ

ËŒŒ‹ËKŒMKŒÌ‹KKÙKœ›ØÚÊNÙ[ÙHYŠOOH”ÈŠ^Û]OTÝ
ˆÍ™MŒÌÈŠKOTÝ
ˆÙM™ŽŠNÙK˜›Þ
ËŽM‹KŽKŽM‹KÙKÛÛÙÝ
ˆÍXLÙŒŽŠJNÛ]OVÖÌLWKÌWKËLKKÌKWK™š[\Š
ÝË—JOOˆ[Kš[˜ÛY\ÊÊ
ÝË
ÔŠJI‰œÊ
ÝË
ÔŠHOOHˆŠNËÊ›Z\\\\ËXØ\ÙJ‹ÚYŠÚ[™ÝË“RÔTT•TÉ‰šK˜\˜ÚÝ[OOOH›[Ý\ÙZ[ÛˆŠ^Û]ZOJLKŒKÌKKÛÛX][œÊOO™Kœ]XY
LKŒKÌKKÝ
ÛÛ
KX][œÊNÙ›ÜŠ]ÝË—[ÙˆJ]Ú[™ÝË“RÔTT•TË˜Ø\ÙQ˜XÙJZK
ÝÊ‹Ë
ÔŠ‹Ë‹ŽM‹KŽK
ÊÜ
ŒLÊÝÊŒÊÔŠJ_Y[ÙHÊ›Z\\\\ËXØ\ÙKY[™
‹Ù›ÜŠ]ÝË—[ÙˆJY›ÜŠ]LÕÕ
ÊÊY›ÜŠ]ÏL×ÏÎ×ÊÊÊ^Û]^
ÝÊ‹K\
ÔŠ‹KOJËLJJ‹ŒŽÏTÊËŒÊÕ
‹ÏS
ÊˆOOLÒNŒ
KPŠÊÈOOLÒNŒ
NÙK˜›Þ
ËË‹ˆOOLËŒ‹ŒËŒËÈOOLËŒ‹ŒËÝ
ˆÌØŒ˜LXÈŠKÙKÛÛÙ
NÙ›ÜŠ]OLÖOÎÖJÊÊYKœš\ÛJJÊÊˆOOLÊKLJJ‹ŒÎÊ‹ŒŠKŠÊÈOOLÊKLJJ‹ŒÎ”Š‹ŒŠKŒÍKŠKÊËŒ
ÖILŠ‹ŒKÊËŒLŠÖILŠ‹ŒKKÙKœÝ\žJ__Y[ÙHYŠOOH“ˆŠYK˜›Þ
ËŽKŒKŽKÝ
ˆÍÙNHŠKÙKœ›ØÚÊKK˜›Þ
ÊËŒKÍKMKÍÝ
ˆÎM™ŒHŠKÙKœ›ØÚËÝ
ˆÍ™MMÈŠJKK˜›Þ
ÊÌKŽŽ‹Œ‹Ž‹Ý
ˆÎXMØM˜ÈŠKÙKœ›ØÚÊKKœ]XY
ÞKŒŒ‹ÊËK
ËŒÍÍWKÞ
ËŒŒ‹ÊËK
ËŒÍÍWKÞ
ËŒŒ‹ÊÌKK
ËŒÍÍWKÞKŒŒ‹ÊÌKK
ËŒÍÍWKËÙKœ›ØÚËÞÊÌKJNÙ[ÙHYŠOOHHŠYK˜›Þ
ËŽ‹ŽMKŽ‹KÙK˜\Ú\‹Ý
ˆÙM˜ŽŠJKK˜›Þ
ÊËŽMKŽNŒL‹ŽNËÙK˜\Ú\ŠNÙ[ÙHYŠOOH•Š^Û]OTÝ
ˆÍØMXLØHŠNÙK˜›Þ
ÊËNŽKŒËŒ‹KÙKÛÛÙ
NÙ›ÜŠ]ÑKW[Ù–ÖËKŒÎKŒKËŒÎKŒKËKŒÎŒKËŒÎŒWJYK˜›Þ

ÑKË
ÞKŒ‹NŒ‹KÙKÛÛÙ
NËÊ›Z\\\\Ë]X›J‹ÚYŠÚ[™ÝË“RÔTT•TÉ‰šKšYOOH›[Ý\ÙZ[Û—ÜØÜš\Üš][HŠ]Ú[™ÝË“RÔTT•TËX›UÜ

LKŒKÌKKÛÛX][œÊOO™Kœ]XY
LKŒKÌKKÝ
ÛÛ
KX][œÊKÊËK
ÊÜ
ŒÊNÙ[ÙHÊ›Z\\\\Ë]X›KY[™
‹ÙK˜›Þ
KŒMKÊËKŒËŒËŒŒ‹Ý
ˆÙNYØ˜ÈŠKÙKœÝ\žJ_Y[ÙHYŠOOHˆŠYK˜›Þ
ËŽK‹ŽKK›X\
OOJ‹ŽMJKšÚ[™ÊNÙ[ÙHYŠOOH–ˆŠY›ÜŠ]OLÐOŽÐJÊÊYK˜›Þ
ËKJÐJ‹ŒMJËŒÍKŽKŒŠÐJ‹ŒŒ‹ŒMKËšÚ[™J_Y›ÜŠ]LÜZÒÜ
ÊÊY›ÜŠ]LÞZÕÎÞ
ÊÊ^Û]\Ê
NÚYŠH—ˆ‹š[˜ÛY\ÊŠJXÛÛ[YNÛ]ÏJK™^]ÛÚßßJVØ—_
OOH—ˆÈ\Ž˜OOHˆÈ™ÛÜˆŽˆ™ÝÛˆŠKO\Š
KO\OOLÖÌLWNœOO[ZÒLOÖÌWNžOOLÖËLKNžOO[ZÕËLOÖÌKN–ÌLWNÚYŠÏOOH\ŠY›ÜŠ]OLNÞOMÎÞJÊÊYK˜›Þ

ÑVÌJŠJ‹ŠKK
ÑVÌWJŠJ‹ŠKVÌOËŽŒKŒ‹J‹ŒËVÌWOËŽŒKŒ‹ILÚ™‹ÙKœ]š[™Ë
NÙ[ÙHYŠÏOOH™ÝÛˆŠ^ÙK˜›Þ
KKŒËŽM‹Œ‹ŽM‹ËÙK˜\Ú\ŠNÙ›ÜŠ]OLNÞOMNÞJÊÊYK˜›Þ

ÑVÌJŠJ‹ŒËKJKK^J‹ŒŒ‹
ÑVÌWJŠJ‹ŒËKJKVÌOËŒÎ‹ŽKŒKVÌWOËŒÎ‹ŽK‹›X\
ÏOÊŠK^J‹ŒJJKÙKœ]š[™Ê__ZYŠKšYOOIÙ\Û˜WÚ\ÜÝ[IÊ[Z\Û˜R[\š[ÜŠKKÞKÝÙ_JNÚYŠKšYOOIÙ[™\˜WÚ[	ÊY[™\˜TZ[Y˜^JKK˜ÛÛ[[’JNÙ›ÜŠ]ÙˆK˜\˜Ú^˜\ß×JZYŠšÚ[™OOH˜›Þ‰‰™K˜›Þ
žž_ž‹Ëš™Ý
˜ÛÛØ[
KšÏÏÝšÚ[™ÜÔÝ
Ü
N›[
KšÚ[™OOHœ[™[‰‰™Kœ]XY
œÌKœÌWKœÌ—KœÌ×KÝ
˜ÛÛ
KšÏÏÝÙKœ\Ý\‹˜ÊKšÚ[™OOH›X\šÜÈŠY›ÜŠ]LÞ›ŽÞ
ÊÊ^Û]\žL
Þ
œœÝ\Ï^	MOOOLÙK˜›Þ
ž‹ž‹ÊŠÏÌN‹ŠKÏËŒÍN‹ŒŒ‹™Ý
ÏÈˆÌ™XÈŽˆˆÍYLÎŠKÙK˜\Ú\Š__Y[˜Ý[ÛˆJKJ^Û]LM‹ŒŒMŒŒMŒŒMŒŒMŒŒMMMKÌKŽKÏMËKZKœ›ÛÙÙ[\–‹OTÝ
ˆÙØÍÎYˆŠKÏTÝ
ˆØÎŒNÈŠKÏTÝ
ˆØÙŽNˆŠNÙ›ÜŠ]KLŽÙLLŽÙŠÊÊY›ÜŠ]LÙLMNÙ
ÊÊSX]˜XœÊ\ÊO]Ì‹KŒÉ‰“X]˜XœÊ‹\ŠO[‹Ì‹KŒÉ‰™K˜›Þ
KŒL‹‹KŒ‹ŒKKŒ‹

ÙŠILØÎ˜Ë›X\
OOJ‹ŽMÊKÙKœ]š[™ÊNÙK˜›Þ
ËKMK‹KŒKLË‹KŒKËÙK˜\Ú\ŠNÛ]J‹JOOžÙ›ÜŠ]ÏLÙÏÎÙÊÊÊYK˜›Þ
‹J™ËÌKŽJŒKŽJ‹MKOËÍ‹YÊ‹ŒŒŽ‹Œ‹ŒKOËŒŽ‹Í‹YÊ‹ŒŒ‹KÙK˜\Ú\‹Ê_NÙ›ÜŠ]LÙŽÙŠÊÊ^Û]\‹[‹ÌŠËMJÙŠŠ‹LKŒJKÌNÚ
Ë]ÌŠËŒM‹LJK
ÊÝÌ‹KŒM‹LJ_Y›ÜŠ]LNÙMÙŠÊÊ^Û]\Ë]ÌŠËMJÙŠŠLKŒJKÌMÚ
‹[‹ÌŠËŒM‹L
K
ŠÛ‹Ì‹KŒM‹L
_Y›ÜŠ]Ù‹[ÙˆKœÝZ\’XYß×JYK˜›Þ
‹KŒ‹ŽMKŒËŽMKËÙK˜\Ú\ŠKK˜›Þ
‹KL‹KKŒËÙK˜\Ú\ŠKK˜›Þ
‹KL‹ŒKKËÙK˜\Ú\Š_Y[˜Ý[ÛˆSJKJ^Û]ZK˜\˜Ú™X]\™\ßßKTÝ
ˆÙXÙM™HŠKÏTÝ
ˆÙÙ˜™ˆŠKTÝ
ˆØŒMÌØÈŠKOTÝ
ˆÙM™ØØˆŠKÏTÝ
ˆÎXMÌÍŠNÙ›ÜŠ]ØË[Ùˆ˜ÛÛ[[œß×JYKœš\ÛJJËŒÍ‹L
KŒ‹ËÙK˜\Ú\ŠKKœš\ÛJJËŒËLŠKŒ‹‹MK‹ÙK˜\Ú\ŠKKœš\ÛJJË
K‹MK‹ŽKËÙK˜\Ú\ŠNÙ›ÜŠ]ØË‹W[ÙˆØ[ß×J^Û]ÏSX]˜XœÊ‹XÊ_KOSX]˜XœÊZ
_NÙK˜›Þ

ÊÙŠKÌ‹

Ù
KÌ‹ËKKKÙKœ\Ý\‹Ý
ˆØÙ˜ÍŒŠJKK˜›Þ

ÊÙŠKÌ‹

Ù
KÌ‹ÊËŒMKJËŒËÙKœ\Ý\Š_Y›ÜŠ]ØË‹[Ùˆœ›ÛÙœß×JYK˜›Þ

ÊÙŠKÌ‹‹ŽK

Ù
KÌ‹X]˜XœÊ‹XÊKŒM‹X]˜XœÊZ
K‹ÙKœÝ\žKŠKK˜›Þ

ÊÙŠKÌ‹‹Ž‹

Ù
KÌ‹X]˜XœÊ‹XÊJËŒKŒ‹X]˜XœÊZ
JËŒKËÙK˜\Ú\ŠNÚYŠ™^Y˜J^Û]Þ˜ËŽšŽ™ŸO]™^Y˜KLMŽÙ›ÜŠ]OLÝOŽÝJÊÊY›ÜŠ]ÏLÙÏÙÊÊÊ^Û]OSX]”JÙËÙ
“X]”KOSX]”JÊÊÌJKÙ
“X]”KYŠÝJ‹MKJ‹ÊOO–ØÊÓX]˜ÛÜÊ
J˜‹Ë
ÓX]œÚ[Š
J˜—NÙKœ]XY

K‹JÝJ‹JK
K‹JÝJ‹JK
KŠËMKJÝJ‹JK
KŠËMKJÝJ‹JKËÙK˜\Ú\‹ØËMKJKKœ]XY

K‹
K
K‹
K
K‹JÝJ‹JK
K‹JÝJ‹JK‹ÙK˜\Ú\‹ØËŒËJ_YK˜›Þ
ËY‹LKŠ™ŠÌ‹‹ËŒ‹KÙKœ\Ý\‹Ý
ˆØÙ˜ÍŒŠJ__Y[˜Ý[ÛˆÌ
J^ÚYŠZK˜\˜ÚÙKœÝ\™^YYÛÝ\
\™]\›ˆ[Û]O[™]ÈÜ™]\›ˆK˜\˜ÚÙOOHœ\›ÜË[]™[ÙJKJNšK˜\˜ÚÙOOHœ\›ÜË]\œ˜XÙHÜJKJNšK˜\˜ÚÙOOHœ\›ÜËYØ[\žHÛSJKJNšK˜\˜ÚÙOOHš[Ý“JKJNšK˜\˜ÚÙOOH˜™[\›ÛÙˆÞJKJNšK˜\˜ÚÙOOHœ\š\]ÜÈ‰‰žSJKJKK™]J
_Y[˜Ý[ÛˆŒ
J^Ü™]\›ˆK˜\˜ÚÙOOHœ\›ÜËYØ[\žHÖÞÞËKNŒKŒKŽKÝÙ\ŽŽK˜[™ÙNŒMØØ[NŒËKÞËŒKNŒKŒKŽKŒËÝÙ\Ž˜[™ÙNŽKØØ[NŒ‹ŒŸWN–×_Y[˜Ý[ÛˆL
J^Û]O[O›‹ÌKŽNÚYŠKšYOOHœ\›Ü×ØÛÝ\Š\™]\›–ÞÚÚ[™ˆ™œˆ‹ÞËKÞŽ‹KKYJMJKž™JMJJÌKžŒ™JMJJÌKžN™JLËŒÊJÌKžŒN™JLËŒÊJÌKL‹L‹™JMÊJÌŸWNÚYŠKšYOOHœ\›Ü×Ý\œ˜XÙHŠ\™]\›–ÞÚÚ[™ˆ˜Þ[‹ÞËKÞŽKŽ™JÝ›ØÝ
KÌ‹ÓX]˜ÛÜÊX]”KÎ
JËŒKL‹LK™JÝšŠJÌK_WNÚYŠKšYOOHœ\›Ü×Û[\›ˆŠ\™]\›–ÞÚÚ[™ˆ˜Þ[‹ÞËKÞŽKŽ™JÝ˜Þ[
KÌŠËŒKL‹LK™JÝšÊJÌ_WNÚYŠKšYOOH™Ú^˜WÜ]X]HŠ^Û]YJŒÌŒÊKÌŽÜ™]\›–ÞÚÚ[™ˆ™œˆ‹ÞŽKK[‹ÞŽŒ‹K[‹ž›ŠËŒËžŒ›ŠËŒËžN‹ŒËžŒN‹ŒËL‹LK™JM‹ŠJÌ_W_ZYŠKšYOOHœØ\\X\˜WØÛÝ\Š^Û]YJLJNÜ™]\›–ÞÚÚ[™ˆ™œˆ‹ÞËKÞŽ‹ŒK[‹Ì‹ž™JLŒJKÌŠËžŒ›‹ÌŠËžN™J
KÌ‹žŒN™JÌ
KÌ‹L‹LK™JŒ‹JJÌ_W_[]J‹Ë‹KÊOOŠÚÚ[™ˆ™œˆ‹ÞŠŠÜÊKÌ‹ÞŽŠŠØJKÌ‹žŠË[ŠKÌ‹žŒŠK\ŠKÌ‹žNŠË[ŠKÌ‹žŒNŠK\ŠKÌ‹L‹LK›ßJNÚYŠKšYOOH˜Ý\Ú\Û—Ú]Ø[ˆŸKšYOOH˜Ý\Ú\Û—Ú]Ø[—Ù\ÈŠ^Û]ZKšYOOH˜Ý\Ú\Û—Ú]Ø[ˆÎN™JËJJËKÏYJËJKYJL‹ÍJKKŒËOYJŠJÌNÜ™]\›–Ý
‹\ËNŠË‹JÜ‹JØKJÍŠJK
‹\ËNŠË‹KXKK\‹JÍŠJK
‹\ËN‹\ÊËŒËKXKJØKJ
JW_ZYŠKšYOOHœ[^\˜WØ™[ØÛÝ\Š^Û]LLJÙJMJJÙJŠKÏMKYJ‹ŒŠNÜ™]\›–Ý
‹YJMJKKŒ‹ŠÙJMJJËŒ‹ËYJËJKKŒ‹ÊÙJËJJËŒ‹JŒJJW_ZYŠK[\S[Ù[	‰ˆZKš[™ÛÜŠ^Û]ZK[\S[Ù[ÏY›ÊŠK[‹žÏÍËKO[‹ž™ÏÌËNÜ™]\›–Ý
‹\Ë•ËÌ‹KŒ‹ŠÜË•ËÌŠËŒ‹K\Ë“KŒ‹JËŒKË’
ÌJW_\™]\›ˆKšYOOH™[\[[™WÚÚ[HÖÝ
‹Œ‹YJLŒ
K‹ŒŠÙJJKKYJN
KJÙJN
KJN
JWNšKšYOOHœ]˜WÚÚ^›™ZÖÝ
NLNKKYJ‹ŒŠKJL
JK
NLKKL‹KJŒ
JK
NLKKKLJŒ
JK
NKKŒKLJŒ
JK
L‹KLŒKLJŒ
JK
MËKLL‹ŒKJŒ
JWNšKšYOOH˜ØY\Ø\™XWÝX]™HÖÝ
KKYJÊKYJMŠKKYJŒŠKKYJÌJKJÙJÌJKJMÊJWNšKšYOOH˜Y[XWÛ›ÜÙØ]HÖÝ
LL‹ËKKYJ‹JKKKJLËJJWNšKšYOOH˜[[ØÚÙ\™HÖÝ
ËKYJMŠKËJÙJMŠKKKYJMŠKKKJŒ
JWNšKšYOOH˜[[ØÚØÛÛÛ›˜YHÖÝ
KYJŠKKLLÌMJKJJK
MKMK
ÙJŠKLLÌMJKJJWN–×_Y[˜Ý[ÛˆØÊKKŠ^Ù›ÜŠ]ÈÙˆJ^ÚYŠËžLœËžL
ÜË’
XÛÛ[YNÚYŠËšÚ[™OOH˜Þ[Š^ÚYŠX]š\Ý
K\Ë˜Þ‹\Ë˜ÞŠOËœŠ\™]\›ˆLØÛÛ[Y_[]J\ËžL
KÜË’O\Ë˜ž
ÊË˜žK\Ë˜ž
Jœ‹Ï\Ë˜žŒ
ÊË˜žŒK\Ë˜žŒ
JœŽÚYŠX]˜XœÊK\Ë˜Þ
OI‰“X]˜XœÊ‹\Ë˜ÞŠOÊ\™]\›ˆL\™]\›ˆL_Y[˜Ý[ÛˆL
KOHLJ^Û]ZVÌKš[™^OO[[[™]ÈÙ]
Øš™XÝšÙ^\ÊVÌK˜]šX]\ÊJKÏ[™]ÈÙ]
Øš™XÝšÙ^\ÊVÌK›[Üœ]šX]\ÊJK^ßKO^ßKÏZVÌK›[Üœ\™Ù]Ô™[]]™KÏ[™]ÈØË›[Üœ\™Ù]Ô™[]]™O[ÎÛ]LÙ›ÜŠ]LÙK›[™ÝÊÊÙŠ^Û]ZVÙ—KOLÏLÚYŠOOJš[™^OO[[
J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÈ‹ˆ[Ù[ÛY]šY\È]\Ý]™HÛÛ\]X›H]šX]\ÎÈXZÙHÝ\™H[™^]šX]H^\ÝÈ[[Û™È[Ù[ÛY]šY\ËÜˆ[ˆ›Û™HÙˆ[KˆŠK[Ù›ÜŠ]H[ˆ˜]šX]\Ê^ÚYŠ[‹š\ÊJJ\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÉËˆ[Ù[ÛY]šY\È]\Ý]™HÛÛ\]X›H]šX]\ÎÈXZÙHÝ\™H‰ÊÛJÉÈˆ]šX]H^\ÝÈ[[Û™È[Ù[ÛY]šY\ËÜˆ[ˆ›Û™HÙˆ[K‰ÊK[Ü–ÛWOOO]›ÚY	‰Š–ÛWOV×JK–ÛWKœ\Ú
˜]šX]\ÖÛWJKJÊßZYŠHOO[‹œÚ^™J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÈ‹ˆXZÙHÝ\™H[Ù[ÛY]šY\È]™HHØ[YH[X™\ˆÙˆ]šX]\ËˆŠK[ÚYŠÈOOY›[Üœ\™Ù]Ô™[]]™J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÈ‹ˆ›[Üœ\™Ù]Ô™[]]™H]\Ý™HÛÛœÚ\Ý[›ÝYÚÝ][Ù[ÛY]šY\ËˆŠK[Ù›ÜŠ]H[ˆ›[Üœ]šX]\Ê^ÚYŠ\Ëš\ÊJJ\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÈ‹ˆ›[Üœ]šX]\È]\Ý™HÛÛœÚ\Ý[›ÝYÚÝ][Ù[ÛY]šY\ËˆŠK[ÚYŠ›[Üœ]šX]\ÖÛWK›[™ÝOOZVÌK›[Üœ]šX]\ÖÛWK›[™Ý
\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÉËˆ[Ù[ÛY]šY\È]\Ý]™HHØ[YH[X™\ˆÙˆ[Üœ\™Ù]È›ÜˆH‰ÊÛJÉÈˆ[Üœ]šX]K‰ÊK[ØVÛWOOO]›ÚY	‰ŠVÛWOV×JKVÛWKœ\Ú
›[Üœ]šX]\ÖÛWJKÊÊßZYŠÈOO\ËœÚ^™J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÈ‹ˆXZÙHÝ\™H[Ù[ÛY]šY\È]™HHØ[YH[X™\ˆÙˆ[Üœ]šX]\ËˆŠK[ÚYŠJ^Û]NÚYŠ
[OYš[™^˜ÛÝ[Ù[ÙHYŠ˜]šX]\ËœÜÚ][ÛˆOO]›ÚY
[OY˜]šX]\ËœÜÚ][Û‹˜ÛÝ[Ù[ÙH™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ]Ù[ÛY]žH][™^ŠÙŠÈ‹ˆHÙ[ÛY]žH]\Ý]™HZ]\ˆ[ˆ[™^ÜˆHÜÚ][Ûˆ]šX]HŠK[ØË˜YÜ›Ý\
KŠK
Ï[__ZYŠ
^Û]LV×NÙ›ÜŠ]OLÝOK›[™ÝÊÊÝJ^Û]ÏZVÝWKš[™^Ù›ÜŠ]OLÛOË˜ÛÝ[ÊÊÛJYœ\Ú
Ë™Ù]
JJÙŠNÙŠÏZVÝWK˜]šX]\ËœÜÚ][Û‹˜ÛÝ[XËœÙ][™^

_Y›ÜŠ]ˆ[ˆŠ^Û]]Ì
–Ù—JNÚYŠY
\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ[HžZ[™ÈÈY\™ÙHHŠÙŠÈˆ]šX]KˆŠK[ØËœÙ]]šX]J‹
_Y›ÜŠ]ˆ[ˆJ^Û]XVÙ—VÌK›[™ÝÚYŠOOL
^ØË›[Üœ]šX]\ÏXË›[Üœ]šX]\ßßKË›[Üœ]šX]\ÖÙ—OV×NÙ›ÜŠ]OLÝOÊÊÝJ^Û]ÏV×NÙ›ÜŠ]OLÓOVÙ—K›[™ÝÊÊÓJYËœ\Ú
VÙ—VÓWVÝWJNÛ]O]Ì
ÊNÚYŠ[J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙQÙ[ÛY]šY\Ê
H˜Z[YÚ[HžZ[™ÈÈY\™ÙHHŠÙŠÈˆ[Üœ]šX]KˆŠK[ØË›[Üœ]šX]\ÖÙ—Kœ\Ú
J___\™]\›ˆßY[˜Ý[ÛˆÌ
J^Û]K‹ÏKLKLÙ›ÜŠ]LÚK›[™ÝÊÊÚ
^Û]ZVÚNÚYŠOOO]›ÚY	‰ŠOY‹˜\œ˜^K˜ÛÛœÝXÝÜŠKHOOY‹˜\œ˜^K˜ÛÛœÝXÝÜŠ\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙP]šX]\Ê
H˜Z[YˆY™™\]šX]K˜\œ˜^H]\Ý™HÙˆÛÛœÚ\Ý[\œ˜^H\\ÈXÜ›ÜÜÈX]Ú[™È]šX]\ËˆŠK[ÚYŠOO]›ÚY	‰ŠY‹š][TÚ^™JKOOY‹š][TÚ^™J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙP]šX]\Ê
H˜Z[YˆY™™\]šX]Kš][TÚ^™H]\Ý™HÛÛœÚ\Ý[XÜ›ÜÜÈX]Ú[™È]šX]\ËˆŠK[ÚYŠOO]›ÚY	‰ŠY‹››Ü›X[^™Y
KˆOOY‹››Ü›X[^™Y
\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙP]šX]\Ê
H˜Z[YˆY™™\]šX]K››Ü›X[^™Y]\Ý™HÛÛœÚ\Ý[XÜ›ÜÜÈX]Ú[™È]šX]\ËˆŠK[ÚYŠÏOOKLI‰ŠÏY‹™ÜU\JKÈOOY‹™ÜU\J\™]\›ˆÛÛœÛÛK™\œ›ÜŠ•‘QKY™™\‘Ù[ÛY]žU][Îˆ›Y\™ÙP]šX]\Ê
H˜Z[YˆY™™\]šX]K™ÜU\H]\Ý™HÛÛœÚ\Ý[XÜ›ÜÜÈX]Ú[™È]šX]\ËˆŠK[ÜŠÏY‹˜ÛÝ[
[]O[™]ÈJŠKÏ[™]È
KŠKÏLÙ›ÜŠ]LÚK›[™ÝÊÊÚ
^Û]ZVÚNÚYŠ‹š\Ò[\›X]™YY™™\]šX]J^Û]XËÝÙ›ÜŠ]OLÏY‹˜ÛÝ[ÝOÎÝJÊÊY›ÜŠ]OLÛOÛJÊÊ^Û]OY‹™Ù]ÛÛ\Û™[
KJNÛËœÙ]ÛÛ\Û™[
JÙKJ__Y[ÙHKœÙ]
‹˜\œ˜^KÊNØÊÏY‹˜ÛÝ[
\™]\›ˆÈOO]›ÚY	‰ŠË™ÜU\O\ÊKß]˜\ˆSOVÈ—LÌL—LÌ‘—LÌÐWLÌ×LÌLˆ‹—LÌÍ—LÌP—LÌLLÌ×LÌÍ—LÌL×LÌŽH‹—LÌQ—LÌP×LÌPH‹—LÌL—LÌŒ×LÌÐH‹—LÌ‘—LÌNLÌ×LÌŽH‹—LÌ‘—LÌLÌŽH‹—LÌWLÌP—LÌ‘ˆ‹—LÌWLÌPWLÌLˆ‹—LÌWLÌNH‹—LÌÍ—LÌPWLÌÎWLÌNH‹—LÌÍ×LÌLWLÌÎLÌPWLÌLˆ‹—LÌ‘—LÌˆ‹—LÌLÌP×LÌÑ‹—LÌNLÌM—LÌÎWLÌQLÌLˆ‹—LÌÍ—LÌQ—LÌNH‹—LÌ‘—LÌWLÌMLÌŽH‹—LÌÌLÌÌ‹—LÌÍ×LÌ×LÌÐWLÌŒ‹—LÌNLÌÑ—LÌŒ×LÌÐWLÌŒÈ—KÓOVÈ—LÌL—LÌLÌPWLÌŒÈ‹—LÌL—LÌLÌQLÌÐ—LÌPWLÌŽH‹—LÌWLÌP—LÌPWLÌPWLÌŽH‹—LÌÎWLÌQLÌÍ—LÌPWLÌŽH‹—LÌWLÌP—LÌŒ×LÌŽH‹—LÌÐWLÌP—LÌ—LÌÈ‹—LÌWLÌL—LÌŒÈ‹—LÌM—LÌL×LÌQ—LÌÎLÌPˆ‹—LÌ—LÌPWLÌPWLÌŒÈ‹—LÌWLÌM—LÌQLÌŽH‹—LÌLÌP—LÌ×LÌLÈ‹—LÌÍ—LÌPWLÌÎWLÌQLÌŽH‹—LÌMLÌWLÌQLÌPWLÌŽH‹—LÌNLÌ—LÌH‹—LÌP×LÌPWLÌŒÈ‹—LÌWLÌNWLÌLÌPWLÌŒÈ‹—LÌÍ×LÌL×LÌÍ×LÌMWLÌL—LÌŽH‹—LÌWLÌÎLÌQLÌŽH‹—LÌMLÌ×LÌÎWLÌQLÌŽH‹—LÌLÌQLÌŒÈ‹—LÌÍ×LÌL×LÌPWLÌŒÈ‹—LÌL—LÌL—LÌÐ—LÌPWLÌŽH‹—LÌWLÌL×LÌQLÌQ—LÌ—LÌÑWLÌŽH‹—LÌWLÌ—LÌL‹—LÌ×LÌWLÌÍˆ‹—LÌPWLÌÐ×LÌWLÌPWLÌPWLÌŽH‹—LÌWLÌLLÌŒÈ‹—LÌL—LÌP—LÌÌLÌ×LÌ×LÌPˆ—K“O^Âˆ›ÜÜ×ÛX[šNžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØXMÎLÈ‹Z\ŽˆˆÌÌÌLXÈ‹Z\”Ý[Nˆ›Û™È‹™X\™ˆ™›ÜšÙY‹XYˆ™›ÛY˜[™‹XYÛÛˆˆÙØ˜XH‹ˆ[šXÎˆˆÙÙ˜ŒÈ‹[Žˆ˜[šÛH‹™[ˆˆÎMÈ‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÎMÍLLØÈŸK›ÜÎ–×_KˆYNžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØNMÎXH‹Z\ŽˆˆÌLXŒM‹Z\”Ý[Nˆ˜Ý\›H‹™X\™ˆœÚÜ‹[šXÎˆˆÙ™H‹[Žˆ˜[šÛH‹™[ˆˆÍYMŽH‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÌ˜ÍMÈŸK›ÜÎ–ÈœØÜ›Û‹œØ]Ú[—_K]YÎžÜÙ^ˆ›H‹ÚÚ[ŽˆˆÎY™Lˆ‹Z\ŽˆˆÍ˜MŒN‹Z\”Ý[NˆœÚÜ‹™X\™ˆ™[‹™X\™ÛÛˆˆÎŽMÙ‹[šXÎˆˆÍÙŽÌˆ‹[Žˆ˜[šÛH‹™[ˆˆÍLØL˜H‹X[NžÜÝ[NˆœÚ]Û‹ÛÛÜŽˆˆÍXÍLÎŸK›ÜÎ–ÈœÝY™ˆ—_KØ\Ø[šX[—ÜØÚÛ\ŽžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØMØMN‹Z\ŽˆˆÌXÌMLL‹Z\”Ý[NˆœÚÜ‹™X\™ˆ™[‹[šXÎˆˆÎMŒ™ˆ‹[ŽˆšÛ™YH‹›Ý\Ù\œÎˆˆÍ˜MMˆ‹›ÛÝÎˆˆÌØL˜LYH‹™[ˆˆÌ™ŒŒŒNH‹XYˆšÛÛZ‹XYÛÛˆˆÙØÌ‹š[NˆˆÙXYˆ‹›ÜÎ–È˜ÛÙ^—_K[^\˜WÛ›Ø›NžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØLÍÍLˆ‹Z\ŽˆˆÌ˜LYLMH‹Z\”Ý[Nˆ˜Ý\›H‹™X\™ˆœÚÜ‹[šXÎˆˆØŒŽÈ‹[ŽˆšÛ™YH‹›Ý\Ù\œÎˆˆÍØMÌÎH‹›ÛÝÎˆˆÍLÍŒ‹™[ˆˆÌØL˜LXÈ‹š[NˆˆÍXÌ™H‹X[NžÜÝ[Nˆ˜Ø\H‹ÛÛÜŽˆˆÍ˜ŒÎÍˆŸK›ÜÎ–×_K›ÛX[—ØÙ[\š[ÛŽžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØNÎXH‹Z\ŽˆˆÌ˜LŒN‹Z\”Ý[NˆœÚÜ‹™X\™ˆ››Û™H‹[šXÎˆˆÎLØL™‹[ŽˆšÛ™YH‹\›[ÜŽˆˆÎŽˆ‹™[ˆˆÍŒØLˆ‹XYˆš[Y]‹XYÛÛˆˆÎXNXÎM‹X[NžÜÝ[Nˆ˜Ø\H‹ÛÛÜŽˆˆÍØL˜LŒHŸK›ÜÎ–Èš]\È—_KÜ™YZ×Ü[ÜÛÜ\ŽžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØŒŒˆ‹Z\ŽˆˆÎŽMØˆ‹Z\”Ý[NˆœÚÜ‹™X\™ˆ›Û™È‹™X\™ÛÛˆˆÎXNMH‹[šXÎˆˆÙYØÍ‹[Žˆ˜[šÛH‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÍ˜ÎÈŸK›ÜÎ–ÈœÝY™ˆ—_KYÞ\X[—ÜšY\ÝžÜÙ^ˆ›H‹ÚÚ[ŽˆˆÎÍXÌÙH‹Z\Ž›[Z\”Ý[Nˆ˜˜[‹™X\™ˆ››Û™H‹[šXÎˆˆÙY™NYH‹[Žˆ˜[šÛH‹™[ˆˆÙL™Ø™‹X[NžÜÝ[NˆœÚ]Û‹ÛÛÜŽˆˆÙMÙ˜ÙŸK›ÜÎ–×_K[Ú[Z\ÝÞ›ÜÚ[[ÜÎžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØMÍMLˆ‹Z\ŽˆˆÌØL™L‹Z\”Ý[NˆœÚÜ‹™X\™ˆ™[‹[šXÎˆˆÍØÍŒˆ‹[Žˆ˜[šÛH‹™[ˆˆÌØÌÌŒˆ‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÍŒÙŒÍHŸK›ÜÎ–È™›\ÚÈ‹œØ]Ú[—_KØ\Ú\×ÚX[\ŽžÜÙ^ˆ™ˆ‹ÚÚ[ŽˆˆÎXÍ˜MÈ‹Z\ŽˆˆÌŒLNˆ‹Z\”Ý[Nˆ›Û™È‹™X\™ˆ››Û™H‹[šXÎˆˆÎXŽMŽH‹[Žˆ˜[šÛH‹™[ˆˆÍ˜LŒÍˆ‹XYˆ™Z[‹XYÛÛˆˆÍX™MÎH‹›ÜÎ–È˜˜\ÚÙ]—_KÝ\\—Ü™YžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØMÍXH‹Z\ŽˆˆÌYŒMÌLˆ‹Z\”Ý[Nˆ˜Ý\›H‹™X\™ˆ™[‹[šXÎˆˆÙL™Ìˆ‹[Žˆ˜[šÛH‹™[ˆˆÍØMXLØH‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÎŒ™ŒHŸK›ÜÎ–ÈœØÜ›Û—_KÝ\\—Ø›YNžÜÙ^ˆ™ˆ‹ÚÚ[ŽˆˆØ˜H‹Z\ŽˆˆÌNˆ‹Z\”Ý[Nˆ˜[ˆ‹™X\™ˆ››Û™H‹[šXÎˆˆÙNL™‹[Žˆ˜[šÛH‹™[ˆˆØÍØŽNN‹XYˆšXY˜[™‹XYÛÛˆˆÌ™MÙH‹X[NžÜÝ[Nˆœ[H‹ÛÛÜŽˆˆÌ™ŽˆŸK›ÜÎ–È˜ÛÙ^—_KÝ\\—ÙÜ™Y[ŽžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØLMÌMˆ‹Z\ŽˆˆÍÍÍÌ˜H‹Z\”Ý[NˆœÚÜ‹™X\™ˆœÚÜ‹™X\™ÛÛˆˆÎNÍØH‹[šXÎˆˆØÙ™ŽYˆ‹[ŽˆšÛ™YH‹™[ˆˆÍXŒÌ‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÍXÍ˜LÙŸK›ÜÎ–ÈœØ]Ú[‹œÜšYÈ—_K›ÜÜ×ÛÛ™Ú[\ÎžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØŒŒˆ‹Z\ŽˆˆÍMÎ‹Z\”Ý[NˆœÚÜ‹™X\™ˆ›Û™È‹™X\™ÛÛˆˆÍ˜MŒXH‹[šXÎˆˆÙÙÌ‹[Žˆ˜[šÛH‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÍØM˜MÌˆŸK›ÜÎ–È˜ÛÙ^—_K›ÜÜ×Ù[Ûž\Ú]\ÎžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØNÎXH‹Z\ŽˆˆÎXNMH‹Z\”Ý[NˆœÚÜ‹™X\™ˆ›Û™È‹™X\™ÛÛˆˆØŒXXL‹[šXÎˆˆÙMØØˆ‹[Žˆ˜[šÛH‹X[NžÜÝ[NˆœÚ]Û‹ÛÛÜŽˆˆÎMŒŸK›ÜÎ–ÈœÝY™ˆ—_K›ÜÜ×ÜØ[]Y[žÜÙ^ˆ›H‹ÚÚ[ŽˆˆØMÎXH‹Z\ŽˆˆÍXML‹Z\”Ý[NˆœÚÜ‹™X\™ˆ™[‹™X\™ÛÛˆˆÍØMÌŽ‹[šXÎˆˆÙÙ˜ŽH‹[Žˆ˜[šÛH‹™[ˆˆÍ˜MLŒÍˆ‹X[NžÜÝ[NˆœÚ]Û‹ÛÛÜŽˆˆÙNLØÈŸK›ÜÎ–ÈœØÜ›Û—_K›ÜÜ×Ø[˜]Û]\ÎžÜÙ^ˆ›H‹ÚÚ[ŽˆˆØYÙŒ‹Z\ŽˆˆÌØLÌŽ‹Z\”Ý[NˆœÚÜ‹™X\™ˆ™[‹[šXÎˆˆÙ™Ìˆ‹[Žˆ˜[šÛH‹X[NžÜÝ[Nˆ™XYÈ‹ÛÛÜŽˆˆÍXÍØÍØÈŸK›ÜÎ–ÈœØÜ›Û—__K^ÛY\ÛÎžÝ[šXÎ–ÈˆØLLÍ‹ˆÎM˜MH‹ˆØNXM˜H‹ˆÍ™XM‹ˆØÎXH‹ˆÍØLØL™H—KX[N–ÈˆÍLØMN‹ˆÍØMXLØH‹ˆÌ™MXH‹ˆÎML™H‹ˆÍXM˜MH—K™Z[–ÈˆÌÙMLŽ‹ˆÍØLØLÌ‹ˆØÎH‹ˆÍMLØH—_KYÞ\žÝ[šXÎ–ÈˆÙNLY‹ˆÙØ˜È‹ˆØÙ˜ÍN‹ˆØŽXN‹ˆÙL™XÍ‹ˆÎYÍ˜H—KX[N–ÈˆØÎÎˆ‹ˆÌÙMÌ‹ˆÎMXLØH‹ˆÙMØØˆ‹ˆÍ˜MØM˜H—K™Z[–ÈˆÌ™M˜H‹ˆÙÙ‹ˆÎLØL™H‹ˆÍXM˜MÌˆ—_KÞ\šXNžÝ[šXÎ–ÈˆØŒŽÈ‹ˆØLMŒ™ˆ‹ˆØÍØŒH‹ˆÍ˜MXMH‹ˆÎLØLØH—KX[N–ÈˆÍXL™H‹ˆÍ˜ŒÎÍˆ‹ˆÌØMMXH‹ˆÎM˜LØH—K™Z[–ÈˆÍXL™H‹ˆØÎXH‹ˆÌ™MXH—__KSOVÈˆØŒÎMŒÈ‹ˆØLÍÌÍˆ‹ˆÎMH‹ˆÎXLÙH‹ˆØŽN˜È‹ˆÍØÍLŒÎ—KÓOVÈˆÌYLMŒL‹ˆÌ˜LYŒMˆ‹ˆÌØL˜ÌŒ‹ˆÍLØL˜È‹ˆÍ™MXÈ‹ˆÎNÙH—NÙ[˜Ý[ÛˆSJOHˆ‹J^Û]V×KJ‹‹œÊOOœËœÛÛYJOšKš[˜ÛY\ÊŠJNÜ™]\›ˆŠ—LÌWLÌŒÈŠI‰œ\Ú
˜˜\ÚÙ]ŠKŠ—MÌÍMÍLMH‹—MÌÍLÌLˆ‹—MNMWMŒŒÎ‹—MÍLMHŠI‰œ\Ú
OOOH™ˆÈš˜\’XYŽˆš˜\ˆŠKŠ—MÐÍŒ‹—MLÐÑWMÐMˆŠI‰œ\Ú
OOOH™ˆÈ˜˜\ÚÙ]XYŽˆ˜˜\ÚÙ]ŠKŠ—NŒÎWNN‘‹—M‘LŒWLÌMÈŠI‰œ\Ú
œÛHŠKŠ—MÑŒˆ‹—M‘ŒWMQLˆŠI‰œ\Ú
›™]ŠKŠ—MÑL‹—MÑŒH‹—MÑLŠI‰œ\Ú
œ›ÜHŠKŠ—MŒÎ×LÌˆ‹—MŒÎÈŠI‰œ\Ú
˜œ›ÛÛHŠKŠ—NÍÍÈ‹—Nˆ‹—NMŽWMMMˆŠI‰œ\Ú
œØXÚÈŠKŠ—M‘ŽNLN‹—M‘ŽMQ‹—MLNNWMPMÈ‹—M‘ŽMÌŽH‹—NPQ‹—MÑNH‹—NÍÍ×MÌ‘‹—MQLÌÈ‹—NLÌÈ‹—MŒ—MÑNH‹—M‘ŽMÐÌŒH‹—NLNLÌNH‹—MM‘Œ×MQŒˆ‹—MMM—LÌŠI‰œ\Ú
Š—M‘ŽMÌŽH‹—NPQM‘Ž‹—MÑNHŠOÈ˜ÛÙ^ŽˆœØÜ›ÛŠKŠ—MÑMM‹—MÐÑŽ‹—MQLÈ‹—MÑMWMÑQ‹—MMÍ×MÌŽH‹—MQLˆŠI‰œ\Ú
˜ÛÝŠKŠ—MQPQ‹—MÍMLH‹—MÎP×MLÎH‹—MÌŽNMÌŠI‰œ\Ú
œÜšYÈŠKŠ—MÌ‘—MÌˆŠI‰œ\Ú
›[\ŠKŠ—MMŽ‹—MNHŠI‰œ\Ú
š˜\ˆŠKŠ—MÍÑŒÈŠI‰œ\Ú
˜Ú\Ù[ŠKŠ—MPÍH‹—MŽMLNHŠI‰œ\Ú
œÝY™ˆŠKË‹‹›™]ÈÙ]

WKœÛXÙJŠ_Y[˜Ý[Ûˆ
KO[[H›Y\ÛÈŠ^Û]YOËšY_ž‹ÏP˜ÊŠÈŸŠÊOË›˜[Y_ˆŠJKZÊÊKOX“VÚWKÏHX_I‰™KÝÛœÙ›ÛßOOOH›Ø\Ú\×ÚX[\ˆ‰‰™I‰™Kœ›ÛOOOH[ÈŸÊ›ZX™X\š[™Ë\ÝØÚÊ‹ÛZÝØÚÑšYÝ\™JKJKÎÚYŠI‰ˆ[ÊXÏR”ÓÓ‹œ\œÙJ”ÓÓ‹œÝš[™ÚYžJJJNÙ[Ù^Û]YOË›˜[Y_ˆ‹YOË›ÛÚÏËœÙ^
SKœÛÛYJOOšš[˜ÛY\ÊJJOÈ™ˆŽ”ÓKœÛÛYJOOšš[˜ÛY\ÊJJOÈ›HŽ›[
NÙŸ
ZOOOH›Ø\Ú\×ÚX[\ˆÜŠ
OÈ™ˆŽˆ›HŽœŠ
OŒOÈ™ˆŽˆ›HŠNÛ]UÝ_›Y\ÛËO[OO›VÜŠ
J›K›[™ÝKÏXOÒ”ÓÓ‹œ\œÙJ”ÓÓ‹œÝš[™ÚYžJJJNžßNØÏ^ÜÙ^™‹ÚÚ[ŽJSJKZ\ŽJÓKœÛXÙJOOH™ˆÍŠJKZ\”Ý[N™OOH™ˆÜŠ
OOÈ›Û™ÈŽˆ˜[ˆŽœŠ
OÈ˜Ý\›HŽˆœÚÜ‹™X\™™OOH™ˆÈ››Û™HŽ–È››Û™H‹œÚÜ‹™[‹™[—VÜŠ
JK[šXÎJ[šXÊK[Ž™OOH™ˆÈ˜[šÛHŽœŠ
OMOÈšÛ™YHŽˆ˜[šÛH‹™[JÈˆÍYMŽH‹ˆÌØL˜LXÈ‹ˆÍØMXLØH‹ˆØLMXH—JKX[NœŠ
OOÞÜÝ[N™OOH™ˆÈœ[HŽJÈ™XYÈ‹œÚ]Û—JKÛÛÜŽJ›X[J_N›[XY™OOH™ˆÜŠ
OŽÈ™Z[ŽˆšXY˜[™ŽOOH›Y\ÛÈ‰‰œŠ
OŒÍOÈšÛÛZŽOOH™YÞ\‰‰œŠ
OŒÈ˜Ø\ŽœŠ
OŒMOÈ\˜˜[ˆŽˆ››Û™H‹XYÛÛJOOH™ˆÙ™Z[–ÈˆÙÙ˜™H‹ˆØÎXH‹ˆÎM˜MH‹ˆÙL™ØÙ—JK›Ý\Ù\œÎOOH™YÞ\‰‰™OOH›H‰‰œŠ
OOÝJÈˆÍ˜MMˆ‹ˆÍXMLØH‹ˆÍØMÌÎH—JN›[›ÜÎ‘SJŠ_KËœ›ÜÉ‰ˆXËœ›ÜË›[™Ý	‰šHOOH›Ø\Ú\×ÚX[\ˆ‰‰ŠËœ›ÜÏYËœ›ÜËœÛXÙJJJKË›Ý\Ù\œÉ‰ŠË˜›ÛÝÏHˆÌØL˜LYHŠKOOOHœ›ÛX[—ØÙ[\š[Ûˆ‰‰“Øš™XÝ˜\ÜÚYÛŠËØ\›[ÜŽˆˆÎŽˆ‹XYˆš[Y]‹XYÛÛˆˆÎXNXÎMŸJKÊ›ZX™X\š[™Ë\Ù^
‹ÛZÝØÚÔÙ^
ËKKSKÓJKÊ›ZX™X\š[™Ë\Ù^Y[™
‹ÚOOOH™YÞ\X[—ÜšY\Ý‰‰“Øš™XÝ˜\ÜÚYÛŠËÚZ\”Ý[Nˆ˜˜[‹XYˆ››Û™H‹™X\™ˆ››Û™H‹[šXÎˆˆÙY™NYHŸJ_\™]\›ˆI‰™Kœ›ÛOOOH™Þ[H‰‰šOOOHœ[^\˜WÛ›Ø›H‰‰ŠËšXYH›[Ù]\È‹ËšXYÛÛHˆÙM™ØÍ‹Ë[šXÏHˆÙM™ØÍ‹Ë›X[O^ÜÝ[Nˆ˜Ø\H‹ÛÛÜŽˆˆÍXÌ™HŸJKI‰™K›ÛÚÉ‰“Øš™XÝ˜\ÜÚYÛŠË”ÓÓ‹œ\œÙJ”ÓÓ‹œÝš[™ÚYžJK›ÛÚÊJJKËœÙ^OOH™ˆ‰‰ŠË˜™X\™H››Û™HŠKËšZYÚJËœÙ^OOH™ˆËŽMMNŒJJŠŽMŠÜŠ
J‹Œ
JŒKË˜Z[KŽM
ÜŠ
J‹ŒL‹ËœÙYY\Ëß]˜\ˆOZOOžÛ]O\\œÙR[
Ýš[™ÊJKœ™\XÙJˆÈ‹ˆŠKMŠNÜ™]\›–Ý\Ê
OŒM‰ŒMJKÌMJK\Ê
OŽ	ŒMJKÌMJK\Ê
IŒMJKÌMJW_KÌ[™]ÈÝÌ[™]ÈšKŒ[™]ÈË[™]ÈËL[™]ÈK›XÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\Ë›\ÝV×_XY
KÜ›VÌKŽœÏVÌKÎœVÌKKWKÚYN˜OL_O^ßJ^Û]ÏYKš[™^ÙKÓ›Û’[™^Y

N™K˜ÛÛ™J
NÙK™\ÜÜÙJ
KË™[]P]šX]J]ˆŠKLœÙ]
ÖÌKÖÌWKÖÌ—JKÌœÙ]œ›ÛQ][\ŠL
KŒœÙ]
–ÌK–ÌWK–Ì—JKœÙ]
–ÌK–ÌWK–Ì—JKÌ˜ÛÛ\ÜÙJÌŒ
KË˜\SX]š^
Ì
NÛ]ÏUJ
K›X\
O™
˜JK[Ë˜]šX]\ËœÜÚ][Û‹˜ÛÝ[[™]È›Ø]Ì\œ˜^J
ŒÊNÙ›ÜŠ]LÙÙ
ÊÊY–Ù
Œ×OXÖÌK–Ù
ŒÊÌWOXÖÌWK–Ù
ŒÊÌ—OXÖÌ—NÜ™]\›ˆËœÙ]]šX]J˜ÛÛÜˆ‹™]È
‹ÊJK\Ë›\Ýœ\Ú
ÊK\ßXZ[

^ÚYŠ]\Ë›\Ý›[™Ý
\™]\›ˆ[Û]OQL
\Ë›\ÝLJNÜ™]\›ˆ\Ë›\Ý™›Ü‘XXÚ
O™\ÜÜÙJ
JK\Ë›\ÝV×KK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
K__KÚOJKOLMLLLÏVLOSX]”JOO›™]ÈœÊKK‹Ë‹JKÏJKKMLL
OO›™]ÈØJKKŠKÚOJKKLLÏHLJOO›™]ÈŠKK‹KÊK[JKOLM‹LV
OO›™]ÈœŠK›X\

ÜË—JOO›™]ÈJËŠJKKŠNÙ[˜Ý[ÛˆZ
KKLVÏNKKŒJ^Û]O[™]ÈœŠK›X\

Ù‹JOO›™]ÈJ‹
JKKŠKÏXK˜]šX]\ËœÜÚ][Û‹ÏZVÌVÌWKZVÚK›[™ÝLWVÌWNÙ›ÜŠ]LÙË˜ÛÝ[ÙŠÊÊ^Û][Ë™Ù]
ŠKO[Ë™Ù]ŠŠKÏ[Ë™Ù]JŠKOSX]˜][ŒŠJKOSX]˜XœÊ
ËXÊKÊXßJJKLJÓX]œÚ[ŠJœÊÓX]œÚ[ŠJŒËŒJJŒK
JœŠŠŒJÓJNÛËœÙ]
‹
ŠKËœÙ]Š‹JŠ_\™]\›ˆK˜ÛÛ\]U™\^›Ü›X[Ê
K_]˜\ˆ›JKK
OO›™]ÈÜÊKK
K\ÏJKKM‹LN
OO›™]ÈØJKKŠKÓOVÖËŒMKËŒLŒWKËŒLM‹ŒLWKËŒLŒM—KËŒL‹ŒŒKËŒKŒŒÌ—KËŒŒ‹Œ×KËŒËŒL—WKÓOVÖËŒ‹KËŒMŒWKËŒLL‹ŒLWKËŒLNŒMKËŒLL‹ŒNWKËŒM‹ŒŒŒ—KËŒNŒŒÎKËŒŽŒWKZVÖËŒMKŒKËŒLËKŒWKËŒLLËKŒMKËŒLŽKŒ—KËŒM‹KŒÎKËŒMNKL—KËŒMM‹KŽWK“OVÖËŒMKŒKËŒLKŒWKËŒLNKŒMKËŒLÍKŒKËŒMKŒ×WNËËÈ[ÜHÙˆH\™Ù[\žH
Œ‹LL‹L
KˆHšYÝ\™\ÈÙˆHÑšY[Ù\™H\›™YÚ\\ÎˆHÛÛ™H›ÜˆH™\ÜËH˜[‹ËÈ›ÜˆHXYÚ]ÝÈ›Üˆ^Y\Ë›Þ\È›Üˆ™Y]ˆ\™HXXÚ\œÛÛˆ\È[Ù[Y\ÈÛÛ[[Ý\ÈÝ\™˜XÙ\ÎˆH˜XÙHÚ]‹ËÈœ›ÝÜË^YHÛØÚÙ]Ë^Y\Ë›ÜÙK\È[™Ú[‹X\œËZ\ˆ[™™X\™Ü›ÝÛˆœ›ÛHHØØ[[™ÈÚ]H[X‹™Y][‚‹ËÈØ[™[ËÚÙ\ÈÜˆ›ÛÝÎÈ[™™\ÜÙY[ˆHÛÝ\ÈÙˆZ\ˆ™YÚ[Û‹Ú]HXÛÜ˜][Ûˆ]HÝ\š]š[™ÈØ\›Y[Â‹ËÈ[™HXÝ\™\ÈÙˆH[YHÚÝË‚‹ËÂ‹ËÈÚ]]™\ÝÈÛˆ
˜[YY[ˆHØ[YIÜÈ›Ý\È\ÈÙ[È[ž][™È›Ý\ÝY\È[ˆ\Ý[X]JN‚‹ËÈHÝ]\™Kˆ›ÛX[‹\\š[Ù\šX[ÈÙˆÙ[\Èˆ
ZÚHØ\Ú\ÊNˆYX[ˆ\Ý[X]YÝ]\™HMËÈÛH›ÜˆY[‹MMKŽHÛH›ÜˆÛÛY[‚‹ËÈ
Ú°î›Û	ÜÈ›Ü›][YNÈ[ÛË’[Y\\È˜\\ÈY›Ü›Z]H[ˆ›ÛX[ˆ\š[Ù\šX[Èœ›ÛHÙ[\Èˆ‹Œ
Kˆ›ÛX[ˆ[™‹ËÈž^˜[[™HYÞ\X[œÈÙ\™HHÚÜ\ÝÙˆHYÞ\X[ˆÙ\šY\È
˜^\ˆŒLJKˆHÜ™XY
ÙKHÛJH\È\ÜÝ[YY‚‹ËÈH›ÜÜ[ÛœÈÙˆH›ÙNˆH\ÝX[[›ÜÛY]šXÈœ˜XÝ[ÛœÈÙˆÝ]\™H
\›Ú[LËÚÝ[\ˆŽ‹Ú[ˆŽË‹ËÈ[›ÝÈŒËÜš\ÝKÛ™YHŒŽNÈš[\È	ˆÛÛ[šHNMŽÈÚ[\‹š[ÛYXÚ[šXÜÈÙˆ[X[ˆ[Ý™[Y[
K‚‹ËÈHH[šXÈÙˆ›ÛX[ˆ[™]H[\]YHYÞ\[™Þ\šXNˆÛÝ™[ˆÈÚ\KÚYK™[YÚ]HÝ\œ\È[YÝ™\ˆB‹ËÈ™[Ù[ˆÚ]Û™ÈÛY]™\ÈžHH\™Ù[\žNÈXÛÜ˜]YÚ]ÛÈ™\XØ[˜[™È
Û]šJH[›š[™ÈÝ™\ˆB‹ËÈÚÝ[\œÈÝÛˆœ›Û[™˜XÚË›Ý[™[È
Ü˜šXÝ[JH[™Ü]X\™\È
X[YJHÛˆHÚÝ[\œÈ[™™X\ˆH[K[™‹ËÈ˜[™È]HÝY™œÈ
YÞ\Ù[™HÝØ[œÙXKÛÜXÈˆ^[\ÎÈ‰H[šXÜÎÈÝ]Y™™\‹^[\ÈÙˆ]H[\]Z]K‹ËÈY]›ÜÛ][ˆ]\Ù][HNNMJKˆ˜[™È[ˆ\šÈ\œKXœ›ÝÛˆ
\œH[Z]]YÚ]XY\ˆ[™ÛØY
K™YÜˆ›YKX›XÚÎÂ‹ËÈÜ›Ý[™ÈÙˆ[™YY[™[ˆÜˆÛÛÛÜˆYYÛÛÛˆH][[^HÜ˜Z]ÈÙˆH˜^][HÚÝÈHØ[YHÛ]šHÛˆY[ˆ[™ÛÛY[‹‹ËÈHY[ˆÚ]ÚÜZ\ˆ[™ÚÜ™X\™ËHÛÛY[ˆÚ]HZ\ˆ\Y[™˜]Ûˆ˜XÚËÛÛX\œš[™ÜË‚‹ËÈHX[\ÎˆH[X][ÛˆÝ™\ˆHYÚÝ[\ˆ[™[™\ˆHšYÚ\›NÈHÛÛX[‰ÜÈ[H[ÛÈÝ™\ˆHXY‚‹ËÈHH”\X[ˆˆ™\ÜÈÙˆ[^\˜K]˜H[™\˜H
Û™Ë\ÛY]™Y™[Y[šXÈÈHÛ™YHÚ]HXÛÜ˜]Y˜[™ÝÛ‚‹ËÈHœ›Û[™]H[K›Ý\Ù\œÈÚ]H˜[™ÝÛˆHœ›Û›ÛÝÊKÛÜ›ˆ™\ÚYHÜ™YZÈ™\ÜÎÈ›Ý\X\ˆ[ˆB‹ËÈÞ[˜YÛÙÝYHZ[[™ÜÈÙˆ\˜H
ÍJH[™ÛˆH[™\˜\žH™[YYœÈÙˆ[^\˜K‚‹ËÈHØ\Ø[šX[ˆ™\ÜÎˆÛ™YK[[™Ý™[Y[šXÈÚ]Û™ÈÛY]™\ËH[HÜ]X\™Y[ˆH\™[™›Ý\Ù[\šY\Ë‹ËÈÛÜÙH›Ý\Ù\œË[šÛH›ÛÝÎÈ™[Ø\È
[˜ÞXÛÜYYXH\˜[šXØKÛÝ[™È]‹ˆ[ˆHØ\Ø[šX[ˆ\š[ÙŽÈØ[™\HŒN
K‚‹ËÈHšY\ÝÈÙˆ[^\˜NˆHÞ[[™šXØ[]
[Ù]\ÊK™X\™[™XYÚ]™Y
[™\˜\žH\ÝÎÈ[^\˜HÜ˜Z]›Ú™XÝ‹ËÈX\š\È[š]™\œÚ]NÈØ][ÙÝYHÙˆH[^\™[™HšY\Ý	ÜÈ\Ý›Ü[Y][KQÒËZY[™\™ÊK‚‹ËÈH›ÛÝÙX\ˆÙˆYÞ\ˆØ[™[ÈÙˆ[HXY‹\\\ÈÜˆX]\ˆ
™[YZZ™\‹[˜ÚY[YÞ\X[ˆ›ÛÝÙX\ˆ›Ú™XÝ
K‚‹ËÈH\˜XšXKXšXH[™ZÜÝ[NˆHÜ˜\YÝÙ\ˆØ\›Y[[™HX[HÝ™\ˆHÚÝ[\œËˆ\È™\ÝÈÛˆ]\ˆ\ØÜš\[ÛœÂ‹ËÈ[™Ûˆ™]ÈXÝ\™\Ë[™\ÈHX\ÝÙ\Z[‹‚‹ËÈYX\Ý\™\ÎˆHšYÝ\™HÝ[™ÈŽNÙˆ]ÈÝÛˆ[š]È[Ú]H\›Ú[]Lˆ
Hœ˜[YHÙˆHÛšYËÚÜÙB‹ËÈØ[Ú[™È[™[Ú[™È[š[X][Ûˆ\ÈÙ\
NÈHÚÛH\È[ˆØØ[YÈH\œÛÛ‰ÜÈÝ]\™H
H[š]ÙˆHšY[HKŽHJK‚‚˜ÛÛœÝRÔÕUT‘HHÛNˆKÍËŽˆKMNKÙˆŒM_NÂ‹ËÈÚXÚ™\ÜÈH›Û™IÜÈ[ÜHÙX\‹ˆ›Û™\È›Ý˜[YYÛÈžHZ\ˆ[YK‚˜ÛÛœÝRÑ‘TÔ×Ö“Ó‘TÈH


HOˆÂˆÛÛœÝˆHßNÂˆÛÛœÝ]H
™YÚ[Û‹YÊHOˆYËœÜ]
	È	ÊK™›Ü‘XXÚ
YOˆÈ–ÚYHH™YÚ[ÛŽÈJNÂˆ]
	ÙYÞ\	Ë	Ü›Ý]WÛØ\Ú\ÈÙ[\È\ÝšXÝÚÙ[\×ØÛÝ\ÈØYWÚ[[X[X]›ØYÙ˜^][H›ØYÛš[WÝX™\ÈÛÜÜ×ØÜ›ÜÜÜ›ØYÈØÙ]\È›ØYØ™\™[šZÙWÙYH›ØYÛØ\Ù\È[™\˜WÝ[\HXžYÜ×ÜÙ]HØ\˜[š\ÈÛ[XZ\×Ú\›Z[ÝH[Ûœ×ÜÜœ\š]\È×Ý[˜WÙ[ÙÙX™[×Ý[˜WÙØ[\šY\È×Ø[X\›˜H×ÚÚ\™ØH×Ü\˜Y]Ûš][H×ØØ]X˜]]\È›ØYÛXžXWØÛØ\Ý×Ü›ØYÛX\›X\šXØHŒMWÜÚ[˜ZWÜ›ØY	ÊNÂˆ]
	ÛXšXIË	Ý×Ú™X™[Ø˜\šØ[×ÛY\›ÙH×Ü›ØYÛZYWÛš[H×Ü›ØYØ˜^]YH×Ü›ØYØ]˜\˜IÊNÂˆ]
	Ø\˜XšXIË	Ý×ÜØ[˜XH×ÛYXØØH×Ü›ØYÛ˜Zœ˜[ˆ×Ü›ØYÚZ˜^ˆ×ÜÚX˜[H›ØYÚ[˜Ù[œÙH×Ü›ØYÚ[˜Ù[œÙH×ØZÜÝ[H×Ü›ØYØY[\È×Ü™YÙXWÜÛÝ]×Ø˜X™[X[™X‰ÊNÂˆ]
	ÜÞ\šXIË	Ü[^\˜H\ÝšXÝÜ[^\˜WØÛÛÛ›˜YH[^\˜WØ™[ØÛÝ\[^\˜WÜWØ™[›Ý]WÜÞ\šXH›Ý]WÙ]\˜]\ÈŒMWÙ]\˜]\×Ü]ŒMWÜÞ\šX[—ØÜ›ÜÜÜ›ØYÈ\˜H\ÝšXÝÙ\˜WØÛÝ\È\˜WÜÞ[˜YÛÙÝYWÚ[×ÙY\ÜØH×Ûš\ÚXš\È×Ú]˜H×Ü›ØYÞ™]YÛXH×Ü›ØYÜ™\ØY[˜H×Ü›ØYÜÚ[™Ø\˜IÊNÂˆ]
	ÙÜ™YZÉË	Û]˜[Ü]˜H]˜WÚÚ^›™Z]˜WÜÚ\WÝØ[È×Ø›ÜÝ˜H×Ü›ØYÚ]\˜[ˆ×Ü[Y[XHYYXWÙXYÙXH×Ø›ÜÜÜ\ÉÊNÂˆ]
	ÛY\ÛÉË	Ý×Ü›ØYÚÚÜ˜\Ø[ˆ×ÙXØ˜][˜H×Ü›ØYÜ\XH×Ü›ØYÛX\™ÚX[˜H×Ü›ØYÚ[™ZÝ\Ú×Ü›ØYÙØ[™\˜H×Ü›ØYÜÛÙÙX[˜H×ÛY\ˆ×Ø˜XÝ˜H×Ü\\Ú\\˜H×Ý^[H×Ø˜^š\˜H×Ø[^[™šXWÙ\ØÚ]H×Ü›ØYÞ˜X‰ÊNÂˆ™]\›ˆŽÂŸJJ
NÂ‹ËÈÝÈX[žHY[ˆÙX\ˆH”\X[ˆˆ™\ÜÈ˜]\ˆ[ˆHÜ™YZËžH›Û™H
Þ\šXH[™\\ˆY\ÛÜÝ[ZXJK‚˜ÛÛœÝRÔT•PSˆHÝ×Ú]˜NˆŽK×Ü›ØYÜÚ[™Ø\˜NˆË\˜NˆK\ÝšXÝÙ\˜WØÛÝ\ÎˆK[^\˜NˆK\ÝšXÝÜ[^\˜WØÛÛÛ›˜YNˆK[^\˜WØ™[ØÛÝ\ˆ[^\˜WÜWØ™[ˆK×ÙY\ÜØNˆ×Ûš\ÚXš\Îˆ_NÂ™[˜Ý[ÛˆZ[ÜT™YÚ[ÛŠ›Û™JHÂˆYˆ
^›Û™JH™]\›ˆ	ÛY\ÛÉÎÂˆÛÛœÝYH›Û™Kœ\™[Ú]H	‰ˆRÑ‘TÔ×Ö“Ó‘TÖÞ›Û™Kœ\™[Ú]WH	‰ˆSRÑ‘TÔ×Ö“Ó‘TÖÞ›Û™KšYHÈ›Û™Kœ\™[Ú]Hˆ›Û™KšYÂˆYˆ
RÑ‘TÔ×Ö“Ó‘TÖÚYJH™]\›ˆRÑ‘TÔ×Ö“Ó‘TÖÚYNÂˆÛÛœÝH›Û™K[YH	ÉÎÂˆYˆ
ÉÙYÞ\	Ë	ÙYÞ\Ù[IË	ÙYÞ\Ý[\IË	Ø[^[™šXIË	Ü™YÙXI×Kš[˜ÛY\Ê
JH™]\›ˆ	ÙYÞ\	ÎÂˆYˆ
OOH	ÛY\ÛÜÝ[ZXIÊH™]\›ˆ	ÛY\ÛÉÎÂˆ™]\›ˆ	ÙÜ™YZÉÎÂŸB™[˜Ý[ÛˆZ›™ÊÙYY
HÈ]ÈH
ÙYYˆ
HNÈ™]\›ˆ

HOˆÈÈH
È
ˆMLH
ÈLLÎLŒŒÊHˆÈ™]\›ˆÈÈŽMMÌŽMŽÈNÈB˜ÛÛœÝZXÚÈH
‹JHOˆVÓX]™›ÛÜŠŠ
H
ˆK›[™Ý
H	HK›[™ÝNÂ‹ËÈÛÛÝ\œÈÙˆÛÝ
[™YY[™[ˆ[™ÛÛÛ[™HÛÛ[[ÛˆY\ÎˆXY\ˆ™YÙ[Y[ÝËÛØY›YKZ\ˆZ^\™\ÊK‚˜ÛÛœÝRÐÓÕHÂˆ[™[ŽˆÉÈÙMÙLÙ	Ë	ÈÙX™‰Ë	ÈÙNYLÙÉË	ÈÙ˜ØØ	×KÛÛÛˆÉÈÙØÍ˜N	Ë	ÈØÎXŽNMIË	ÈØŽXN	Ë	ÈÎØÍŒ‰Ë	ÈÍ™ŒI×KˆYYˆÉÈÎXÌÙŒ˜ÉË	ÈØŒŒŒØIË	ÈØÍXMÉË	ÈÍŒÎ	Ë	ÈÍY˜IË	ÈÍØLØIË	ÈÎM™ŒÙI×Kˆ˜[™ˆÉÈÍLŽLØIË	ÈÍL˜ÌØIË	ÈÌ™Œ‰Ë	ÈÌØL˜M	Ë	ÈÎÌ™Œ	Ë	ÈÌ˜Œ™I×KˆX[NˆÉÈÙÙXÉË	ÈØŽMŽ	Ë	ÈÍÙ˜ML	Ë	ÈÍXMLØIË	ÈÎMLÍ	Ë	ÈÌÙMÌ	Ë	ÈÍ˜MÍN	Ë	ÈÙL™XÍ	×Kˆ™Z[ˆÉÈÙL™XÍ	Ë	ÈØŽXN	Ë	ÈÍØLØIË	ÈÌÙMÌ	Ë	ÈÎM™ŒÙIË	ÈÍXÍMYI×KˆØ\Ø[šX[ŽˆÉÈÎLØŒ˜ÉË	ÈØLÍXLÍIË	ÈÌÙXM™IË	ÈÍ˜XLØIË	ÈØÍLÍXIË	ÈÍXLØIË	ÈÍØL™ŒØI×Kˆ›Ý\Ù\œÎˆÉÈÍ˜MM‰Ë	ÈÍXMLØIË	ÈÍØMÌÎIË	ÈÎMÍN	Ë	ÈÍMML‰×BŸNÂ‹ËÈÛÛ\]HHÛÚÈÙˆH\œÛÛˆ›ÜˆH™YÚ[Ûˆ
HÛ[HXÚÜÈÙ^ÛÛÝ\œÈ[™›ÜÎÈ\ÈYÈÚ]^HÙX\ŠK‚‹ËÈ™\Ù]ˆÛ™HÙˆH˜[YYÚ\˜XÝ\œËÚÜÙHÛÛÝ\œÈÝ^H\È˜]Û‹‚™[˜Ý[ÛˆZ™\ÜÔÜXÊË›Û™KœË™\Ù]
HÂˆÛÛœÝ™YÚ[ÛˆHZ[ÜT™YÚ[ÛŠ›Û™JKˆHZ›™Ê
ËœÙYYJHˆX™YNNMJKˆHËœÙ^OOH	Ù‰ÎÂˆÛÛœÝØ]\ÜÈH

HOˆÈ]HHÈ›Üˆ
]HHÈHÈJÊÊHH
ÏHŠ
NÈ™]\›ˆX]›X^
L‹X]›Z[Š‹
HHŠH
ˆKÌÊJNÈNÂˆËœÝ]\™HH
ˆÈRÔÕUT‘K™ˆˆRÔÕUT‘K›JH
È
™\Ù]ÈŒÍHˆJH
ˆØ]\ÜÊ
H
ˆRÔÕUT‘KœÙÂˆËšZYÚHËœÝ]\™HÈKŽHÈŽNÂˆËœ™YÚ[ÛˆH™YÚ[ÛŽÂˆÛÛœÝHÜÛY]™Nˆ	ÛÛ™ÉË›ÛÝˆ	ÜØ[™[	ËÝ[Nˆ	Ý[šXÉËÛ]šNˆ[Ü˜Žˆ[[Nˆ[ÝY™Žˆ[Ù[™Nˆ[™XÚÐ˜[™ˆ[™]Ù[ˆ˜[ÙK™[ˆY_NÂˆË™™\ÜÈHÂˆÛÛœÝšYH›Û™HÈ
›Û™Kœ\™[Ú]H›Û™KšY
Hˆ	ÉÎÂˆYˆ
™\Ù]
HÂˆËÈH˜[YYÚ\˜XÝ\œÈÙY\Z\ˆÛÛÝ\œÎÈZ\ˆ™\ÜÈÙ]ÈHÝ]ÙˆZ\ˆÚ[™‚ˆYˆ
Ë›Ý\Ù\œÊHÈœÝ[HH	Ü\X[‰ÎÈ™›ÛÝH	Ø›ÛÝ	ÎÈœÛY]™HH	ÛÛ™ÉÎÈYˆ
Ëš[JHÈš[HHËš[NÈ˜ÝY™ˆHËš[NÈ˜Ù[™HHËšXYOOH	ÚÛÛZ	ÈÈ[ˆËš[NÈ›™XÚÐ˜[™HËš[NÈHBˆ[ÙHYˆ
Ë˜\›[ÜŠHÈœÝ[HH	Ý[šXÉÎÈ™›ÛÝH	Ø›ÛÝ	ÎÈœÛY]™HH	ÛÛ™ÉÎÈË›Ý\Ù\œÈH	ÈÍLÙLÍ	ÎÈBˆ[ÙHÈœÛY]™HHË›[ˆOOH	ÚÛ™YIÈÈ	Ù[›ÝÉÈˆ	ÛÛ™ÉÎÈ™›ÛÝHË˜›ÛÝÈÈ	Ø›ÛÝ	Èˆ	ÜØ[™[	ÎÈYˆ
Ëš[JHš[HHËš[NÈBˆYˆ
ËšZ\”Ý[HOOH	Ø˜[	ÊH™›ÛÝH	ÜØ[™[	ÎÂˆËÈHšY\ÝÈÙˆ[^\˜K[™\ˆH[Ù]\Ë\™HÚÝÛˆÚ]H™X\™[™HXYÚ]™YˆYˆ
ËšXYOOH	Û[Ù]\ÉÊHÈË˜™X\™H	Û›Û™IÎÈËšZ\”Ý[HH	Ø˜[	ÎÈBˆYˆ
ŠHš™]Ù[HYNÂˆ™]\›ˆÎÂˆBˆÛÛœÝXÚÈHHOˆZXÚÊ‹JKÚ[˜ÙHHOˆŠ
HÂˆÛÛœÝÜ›Ý[™H

HOˆÚ[˜ÙJMJHÈXÚÊRÐÓÕ›[™[ŠHˆÚ[˜ÙJŠHÈXÚÊRÐÓÕÛÛÛ
HˆXÚÊRÐÓÕ™YY
NÂˆËš[HH[ÈË˜\›[ÜˆH[ÂˆYˆ
™YÚ[ÛˆOOH	ÙYÞ\	È™YÚ[ÛˆOOH	ÙÜ™YZÉÈ
™YÚ[ÛˆOOH	ÜÞ\šXIÈ	‰ˆ
ˆXÚ[˜ÙJRÔT•PS–ÞšYHÏÈJJJJHÂˆËÈH[šXÈÚ]Û]šK[™›ÜˆX[žHHX[HÝ™\ˆ]ˆË[šXÈHÜ›Ý[™

NÈË›Ý\Ù\œÈH[ÈË˜›ÛÝÈH[ÂˆœÛY]™HHˆÈ
Ú[˜ÙJÍJHÈ	ÛÛ™ÉÈˆ	Ù[›ÝÉÊHˆ
Ú[˜ÙJJHÈ	ÛÛ™ÉÈˆÚ[˜ÙJÊHÈ	Ù[›ÝÉÈˆ	ÜÚÜ	ÊNÂˆË›[ˆHˆÈ	Ø[šÛIÈˆÚ[˜ÙJMJHÈ	ÚÛ™YIÈˆÚ[˜ÙJJHÈ	ÛZY	Èˆ	Ø[šÛIÎÂˆYˆ
Ú[˜ÙJŽJJH˜Û]šHHØÛÛÜŽˆXÚÊRÐÓÕ˜˜[™
KˆŒM‹ÎˆÚ[˜ÙJJHÈŒNˆŒ‹Ò[NˆÚ[˜ÙJŠ_NÂˆYˆ
˜Û]šH	‰ˆÚ[˜ÙJ
JH›Ü˜ˆHØÛÛÜŽˆ˜Û]šK˜ÛÛÜ‹[›™\ŽˆË[šXËÚ\NˆÚ[˜ÙJÍJHÈ	Ü›Ý[™	Èˆ	ÜÜ]X\™IßNÂˆYˆ
˜Û]šH	‰ˆœÛY]™HOOH	ÛÛ™ÉÈ	‰ˆÚ[˜ÙJŠJH˜ÝY™ˆH˜Û]šK˜ÛÛÜŽÂˆYˆ
ŠHÂˆË›X[HHÚ[˜ÙJÊHÈÜÝ[Nˆ	Ü[IËÛÛÜŽˆXÚÊRÐÓÕ™Z[
_Hˆ[ÂˆËšXYHË›X[HÈ	Ý™Z[	ÈˆÚ[˜ÙJJHÈ	ØØ\	Èˆ	Û›Û™IÎÂˆËšXYÛÛHË›X[HÈË›X[K˜ÛÛÜˆˆXÚÊÉÈÍXLØL™IË	ÈÌÙMÌ	Ë	ÈØÎXIË	ÈÍØLØI×JNÂˆËšZ\”Ý[HH	Ø[‰ÎÈš™]Ù[HÚ[˜ÙJŽ
NÂˆH[ÙHÂˆË›X[HHÚ[˜ÙJ™YÚ[ÛˆOOH	ÙYÞ\	ÈÈŒÍHˆMJHÈÜÝ[Nˆ	ÙXYÉËÛÛÜŽˆXÚÊRÐÓÕ›X[J_Hˆ[ÂˆËšXYH™YÚ[ÛˆOOH	ÙYÞ\	È	‰ˆÚ[˜ÙJŒLŠHÈ	ØØ\	Èˆ	Û›Û™IÎÂˆËšXYÛÛHXÚÊÉÈÙÙ˜™IË	ÈØÎXIË	ÈÎM˜MI×JNÂˆËšZ\”Ý[HHÚ[˜ÙJŠHÈ	ØÝ\›IÈˆ	ÜÚÜ	ÎÂˆË˜™X\™HÚ[˜ÙJJHÈ	ÜÚÜ	ÈˆÚ[˜ÙJJHÈ	Ù[	Èˆ	Û›Û™IÎÂˆBˆ™›ÛÝHˆÈ
Ú[˜ÙJŽJHÈ	ÜØ[™[	Èˆ	ÜÚÙIÊHˆ™YÚ[ÛˆOOH	ÙYÞ\	ÈÈ
Ú[˜ÙJMJHÈ	ÜØ[™[	Èˆ	Ø˜\™IÊHˆ
Ú[˜ÙJMJHÈ	ÜØ[™[	Èˆ	ÜÚÙIÊNÂˆYˆ
Ëœ›ÜÏËœÛÛYJOˆÉÛ™]	Ë	ÜÛIË	Øœ›ÛÛIË	ÜØXÚÉË	Ø˜\ÚÙ]XY	Ë	Ú˜\’XY	×Kš[˜ÛY\Ê
JH	‰ˆYŠHÈ™›ÛÝH	Ø˜\™IÎÈœÛY]™HH	ÜÚÜ	ÎÈË›[ˆH	ÚÛ™YIÎÈË›X[HH[ÈBˆH[ÙHYˆ
™YÚ[ÛˆOOH	ÜÞ\šXIÈ™YÚ[ÛˆOOH	ÛY\ÛÉÊHÂˆËÈH™[Y[šXÈÙˆH\X[œÈ[™\œÚX[œÈÝ™\ˆ›Ý\Ù\œË[™›ÛÝÂˆÛÛœÝ\œÈH™YÚ[ÛˆOOH	ÛY\ÛÉÎÂˆË[šXÈH\œÈÈXÚÊRÐÓÕœØ\Ø[šX[ŠHˆÚ[˜ÙJJHÈXÚÊRÐÓÕ™YY
HˆÜ›Ý[™

NÂˆœÝ[HHˆÈ	Ý[šXÉÈˆ	Ü\X[‰ÎÈœÛY]™HH	ÛÛ™ÉÎÂˆYˆ
ŠHÂˆË›[ˆH	Ø[šÛIÎÈË›Ý\Ù\œÈH[È™›ÛÝH	ÜÚÙIÎÂˆË›X[HHÜÝ[Nˆ	Ü[IËÛÛÜŽˆXÚÊRÐÓÕ™Z[
_NÈËšXYH	Ý™Z[	ÎÈËšXYÛÛHË›X[K˜ÛÛÜŽÈËšZ\”Ý[HH	Ø[‰ÎÈš™]Ù[HYNÂˆYˆ
\\œÈ	‰ˆÚ[˜ÙJŠJHš[HHXÚÊRÐÓÕ˜˜[™
NÂˆH[ÙHÂˆË›[ˆH	ÚÛ™YIÎÈË›Ý\Ù\œÈHXÚÊRÐÓÕ›Ý\Ù\œÊNÈË˜›ÛÝÈHXÚÊÉÈÌØL˜LYIË	ÈÍLÍŒ	Ë	ÈÍXMÌÌ	×JNÈ™›ÛÝHÚ[˜ÙJÍJHÈ	Ø›ÛÝ	Èˆ	ÜÚÙIÎÂˆÛÛœÝ˜[™HXÚÊ\œÈÈÉÈØÍLÍXIË	ÈÙXÎXL	Ë	ÈÌ˜Œ™IË	ÈÍØL™ŒØI×HˆRÐÓÕ˜˜[™˜ÛÛ˜Ø]
ÉÈØÍLÍXI×JJNÂˆš[HHÚ[˜ÙJŽ
HÈ˜[™ˆ[È˜ÝY™ˆHš[NÈ›™XÚÐ˜[™HÚ[˜ÙJJHÈ˜[™ˆ[ÂˆYˆ
\\œÈ	‰ˆÚ[˜ÙJÊJHÈ˜Ù[™HH˜[™È›Ý\Ù\˜[™H˜[™ÈBˆË›X[HHÚ[˜ÙJ\œÈÈŒMHˆŒÊHÈÜÝ[Nˆ	ØØ\IËÛÛÜŽˆXÚÊRÐÓÕ›X[J_Hˆ[ÂˆËšXYH\œÈÈ
Ú[˜ÙJJHÈ	ÚÛÛZ	ÈˆÚ[˜ÙJŒÊHÈ	ÚXY˜[™	Èˆ	Û›Û™IÊHˆ
Ú[˜ÙJŒŠHÈ	ÚXY˜[™	Èˆ	Û›Û™IÊNÂˆËšXYÛÛHXÚÊÉÈÙØÌ	Ë	ÈØÎXIË	ÈÎM˜MIË	ÈÙÙ˜™IË	ÈÍØL™ŒØI×JNÂˆËšZ\”Ý[HH\œÈÈ	ÛÛ™ÉÈˆÚ[˜ÙJŠHÈ	ØÝ\›IÈˆ	ÜÚÜ	ÎÂˆË˜™X\™H\œÈÈ
Ú[˜ÙJŽ
HÈ	Ù[	Èˆ	ÜÚÜ	ÊHˆÚ[˜ÙJŠHÈ	ÜÚÜ	Èˆ	Ù[	ÎÂˆBˆH[ÙHÂˆËÈ\˜XšXKXšXKZÜÝ[NˆHÜ˜\›Ý[™HØZ\Ý[™HX[HÝ™\ˆHÚÝ[\œÂˆœÝ[HHˆÈ	Ý[šXÉÈˆ	ÝÜ˜\	ÎÈ˜™[HŽÂˆË[šXÈHÚ[˜ÙJŠHÈXÚÊRÐÓÕÛÛÛ
HˆXÚÊRÐÓÕ›[™[ŠNÈË›Ý\Ù\œÈH[ÈË˜›ÛÝÈH[ÂˆË›[ˆHˆÈ	Ø[šÛIÈˆ™YÚ[ÛˆOOH	ÛXšXIÈÈ	ÚÛ™YIÈˆÚ[˜ÙJŠHÈ	ÛZY	Èˆ	ÚÛ™YIÎÂˆœÛY]™HHˆÈ	ÛÛ™ÉÈˆ	ÜÚÜ	ÎÂˆYˆ
ŠHÈË›X[HHÜÝ[Nˆ	Ü[IËÛÛÜŽˆXÚÊRÐÓÕ™Z[
_NÈËšXYH	Ý™Z[	ÎÈËšXYÛÛHË›X[K˜ÛÛÜŽÈËšZ\”Ý[HH	Ø[‰ÎÈš™]Ù[HYNÈBˆ[ÙHÂˆË›X[HHÚ[˜ÙJÊHÈÜÝ[Nˆ	ÜÚ]Û	ËÛÛÜŽˆXÚÊRÐÓÕÛÛÛ˜ÛÛ˜Ø]
RÐÓÕ›[™[ŠJ_Hˆ[ÂˆYˆ
Ú[˜ÙJ
JHš[HHXÚÊRÐÓÕ˜˜[™
NÂˆËšXYH™YÚ[ÛˆOOH	Ø\˜XšXIÈ	‰ˆÚ[˜ÙJŒÍJHÈ	Ý\˜˜[‰Èˆ	Û›Û™IÎÈËšXYÛÛHXÚÊÉÈÙL™ØÙ	Ë	ÈØÎXIË	ÈÎM˜MI×JNÂˆËšZ\”Ý[HH™YÚ[ÛˆOOH	Ø\˜XšXIÈÈ	ÛÛ™ÉÈˆ	ØÝ\›IÎÈË˜™X\™H™YÚ[ÛˆOOH	Ø\˜XšXIÈÈ
Ú[˜ÙJÊHÈ	ÜÚÜ	Èˆ	Ù[	ÊHˆ	Û›Û™IÎÂˆBˆ™›ÛÝHÚ[˜ÙJŠHÈ	ÜØ[™[	Èˆ	Ø˜\™IÎÂˆBˆYˆ
ŠHË˜™X\™H	Û›Û™IÎÂˆ™›ÛÝÛÛHXÚÊÉÈÍ˜L™IË	ÈÍØMXLØIË	ÈÍXLÙLŽ	Ë	ÈØLÎŒ	×JNÂˆYˆ
™›ÛÝOOH	ÜØ[™[	È	‰ˆÚ[˜ÙJ
JH™›ÛÝÛÛH	ÈØNXMŽ	ÎÈËÈ[HXY‚ˆ™]\›ˆÎÂŸB‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB‹ËÈÝ\™˜XÙ\ËˆHÚY]\ÈHÜšYÙˆÚ[È
›ÝÜÈ‹ÛÛ[[œÈJHÚ]Û[ÛÝ›Ü›X[ÎÈXXÚÙ[ZÙ\ÈHÛÛÝ\ˆÜˆ\ÈYÝ]‚™[˜Ý[ÛˆZÚY]
KËÊHÂˆÛÛœÝˆHË›[™ÝHHÖÌK›[™ÝÜ˜\HËÜ˜\OOH˜[ÙK^HË˜^\ÎÂˆÛÛœÝ]H
‹JHOˆÖÚˆÈˆˆHˆÈˆHHˆ—VÝÜ˜\È
H
ÈJH	HHˆHÈˆHHHÈHHHˆWNÂˆÛÛœÝˆHË›X\

›ÝËŠHOˆ›ÝË›X\

JHOˆÂˆÛÛœÝHH]
‹H
ÈJKˆH]
‹HHJKÈH]
ˆ
ÈKJKH]
ˆHKJNÂˆÛÛœÝ^HVÌHH–ÌK^HHVÌWHH–ÌWK^ˆHVÌ—HH–Ì—KžHÖÌHHÌKžHHÖÌWHHÌWKžˆHÖÌ—HHÌ—NÂˆ]ˆHÝ^H
ˆžˆH^ˆ
ˆžK^ˆ
ˆžH^
ˆž‹^
ˆžHH^H
ˆžNÂˆÛÛœÝHH^
‹JKÈHÜÌHHVÌKÌWHHVÌWKÌ—HHVÌ—WNÂˆ]HX]š\Ý
–ÌK–ÌWK–Ì—JNÂˆYˆ
YKLLŠHÈˆHÎÈHX]š\Ý
–ÌK–ÌWK–Ì—JHNÈBˆˆHÛ–ÌHÈ–ÌWHÈ–Ì—HÈNÂˆ™]\›ˆ–ÌH
ˆÖÌH
È–ÌWH
ˆÖÌWH
È–Ì—H
ˆÖÌ—HÈË[–ÌK[–ÌWK[–Ì—WHˆŽÂˆJJNÂˆËÈË˜ÛÛ
‹JNˆHÛÛÝ\ˆ›ÜˆXXÚÚ[[œÝXYÙˆXXÚÙ[›[™YXÜ›ÜÜÈHÙ[È
›Üˆ˜XÙ\ÊBˆÛÛœÝÈHË˜ÛÛÈË›X\

›ÝËŠHOˆ›ÝË›X\

ËJHOˆË˜ÛÛ
‹JJJHˆ[ÂˆÛÛœÝÛ™HHËÛ™K]H
‹KÊHOˆÈÛÛœÝHÖÚ—VÚWKˆH–Ú—VÚWKHÛ™HÈÛ™J‹JHˆNÈYˆ
ÊHÈHÖÚ—VÚWNÈKœœ\Ú
ÌKÌWKÌ—JNÈK›‹œ\Ú
–ÌK–ÌWK–Ì—JNÈK˜Ëœ\Ú
ÖÌH
ˆÖÌWH
ˆÖÌ—H
ˆ
NÈNÂˆ›Üˆ
]ˆHÈˆˆHNÈŠÊÊH›Üˆ
]HHÈH
Ü˜\ÈHˆHHJNÈJÊÊHÂˆÛÛœÝÈHÜ˜\È
H
ÈJH	HHˆH
ÈKÛÛHË˜Ù[ÈË˜Ù[
‹JHˆË˜ÛÛÜˆ
ÈÈHˆ[
NÂˆYˆ
XÛÛ
HÛÛ[YNÂˆÛÛœÝHHÖÚ—VÚWKˆHÖÚ—VÚ×KÈHÖÚˆ
ÈWVÚ×KHÖÚˆ
ÈWVÚWNÂˆÛÛœÝHHÐÖÌHHVÌKÖÌWHHVÌWKÖÌ—HHVÌ—WKÈHÑÌHH–ÌKÌWHH–ÌWKÌ—HH–Ì—WNÂˆÛÛœÝ[ˆHÙVÌWH
ˆÖÌ—HHVÌ—H
ˆÖÌWKVÌ—H
ˆÖÌHHVÌH
ˆÖÌ—KVÌH
ˆÖÌWHHVÌWH
ˆÖÌWNÂˆYˆ
X]š\Ý
[–ÌK[–ÌWK[–Ì—JHYKLM
HÛÛ[YNÂˆÛÛœÝˆH–Ú—VÚWKHH–Úˆ
ÈWVÚ×KÈH[–ÌH
ˆ
–ÌH
ÈVÌJH
È[–ÌWH
ˆ
–ÌWH
ÈVÌWJH
È[–Ì—H
ˆ
–Ì—H
ÈVÌ—JNÂˆÛÛœÝHHÖÚ‹WKÚ‹×KÚˆ
ÈK×KÚˆ
ÈKWWNÂˆ›Üˆ
ÛÛœÝˆÙˆÈˆÈÌK‹‹×HˆÌ‹KË—JH]
VÝ—VÌKVÝ—VÌWKÛÛ
NÂˆBŸB‹ËÈHÜ›ÜÜË\ÙXÝ[ÛˆÙˆHÙ][™ÛH
Hœ›Û
ÞŽÈKÌˆHH\œÛÛ‰ÜÈY
Þ
K‚™[˜Ý[ÛˆZÙXÝ[ÛŠ‹
HÂˆÛÛœÝÈHX]œÚ[Š
KÈHX]˜ÛÜÊ
KHH‹œNÂˆ™]\›ˆÝ‹œ˜H
ˆX]œÚYÛŠÊH
ˆX]œÝÊX]˜XœÊÊKJK
ÈHÈ‹œ™ˆˆ‹œ˜ŠH
ˆX]œÚYÛŠÊH
ˆX]œÝÊX]˜XœÊÊKJWNÂŸB‹ËÈÙ^\ÎˆÝÌÌK˜K™‹˜‹WK\ØÙ[™[™Ëˆ^\È	ÞIÎˆ\ÈHZYÚ
ÌÌJHH
ŠHÙˆHZYNÂ‹ËÈ^\È	Þ‰Îˆ[œÈ›ÜØ\™
ÌÌJHH
JK™ˆH\Ø\™˜ˆHÝÛØ\™ˆHÙXÝ[Ûˆ]‚™[˜Ý[ÛˆZÙXÊ‹
HÈÛÛœÝˆHŠ
NÈ™]\›ˆÝÞˆ–ÌWKÞŽˆ–Ì—K˜NˆX]›X^
YKM‹–Ì×JK™ŽˆX]›X^
YKM‹–ÍJK˜ŽˆX]›X^
YKM‹‹›[™ÝˆHÈ–ÍWHˆ–ÍJKNˆ‹›[™ÝˆˆÈ–Í—HˆŽ_NÈB‹ËÈHÙˆ›ÝÜÎˆ\ÝÙˆÜˆH[˜Ý[Ûˆ
K
HOˆ›ÜˆÛÛ[[œÈÙˆZ\ˆÝÛˆZYÚ
›ÝÜÈH\ÝÙˆHœ›ÛHÈJK‚‹ËÈÛÛÎˆ[™Û\ËÜˆH[˜Ý[Ûˆ
ÙXÝ[ÛŠHOˆ[™Û\Ëˆ™[YYŠK‹ÙXÊHOˆÝ]Ø\™Ù™œÙ]ˆ™]\›œÈÙÜšYY]_K‚™[˜Ý[ÛˆZÙ
Ù^\Ë›ÝÜËÛÛËÈHßJHÂˆÛÛœÝˆHZÝ\™JÙ^\ÊK^\ÈHË˜^\È	ÞIËÜšYH×KY]HH×NÂˆÛÛœÝÈHÙ^\ÖÌVÌKHHÙ^\ÖÚÙ^\Ë›[™ÝHWVÌKÛ[\HOˆÈÈÈˆˆHÈHˆÂˆÛÛœÝ\ÈHËœ›ÝÓÙˆÈ›ÝÜÈˆ›ÝÜË˜\ÙHHZÙXÊ‹Û[\
Ëœ›ÝÓÙˆÈ
È
ÈJHÈˆˆ›ÝÜÖÌJJNÂˆÛÛœÝ[™Û\ÌH\[ÙˆÛÛÈOOH	Ù[˜Ý[Û‰ÈÈ[ˆÛÛÎÂˆ›Üˆ
ÛÛœÝHÙˆ\ÊHÂˆÛÛœÝ›ÝÈH×K\›ÝÈH×NÂˆÛÛœÝÙXÌHËœ›ÝÓÙˆÈ˜\ÙHˆZÙXÊ‹Û[\
JJNÂˆÛÛœÝ[™ÈH[™Û\ÌÛÛÊÙXÌ
NÂˆ›Üˆ
ÛÛœÝÙˆ[™ÊHÂˆÛÛœÝHËœ›ÝÓÙˆÈËœ›ÝÓÙŠK
HˆKˆHËœ›ÝÓÙˆÈZÙXÊ‹Û[\

JHˆÙXÌÂˆ]ØK—HHZÙXÝ[ÛŠ‹
NÂˆYˆ
Ëœ™[YYŠHÈÛÛœÝHËœ™[YYŠK‹ŠNÈYˆ

HÈÛÛœÝHX]š\Ý
KŠHNÈH
ÏH
ˆHÈÈˆ
ÏH
ˆˆÈÈHBˆYˆ
Ë›Y
Hˆ
ÏHË›Y
K‹ŠHÂˆ›ÝËœ\Ú
^\ÈOOH	ÞIÈÈÝ‹˜Þ
ÈK‹˜Þˆ
È—HˆÝ‹˜Þ
ÈK‹˜Þˆ
È‹JNÂˆ\›ÝËœ\Ú
ÝKJNÂˆBˆÜšYœ\Ú
›ÝÊNÈY]Kœ\Ú
\›ÝÊNÂˆBˆÛÛœÝ^\ÔH
‹JHOˆÈÛÛœÝHY]VÚ—VÚWVÌ—KˆHZÙXÊ‹Û[\

JNÈ™]\›ˆ^\ÈOOH	ÞIÈÈÝ‹˜Þ‹˜Þ—HˆÝ‹˜Þ‹˜Þ‹NÈNÂˆ™]\›ˆÙÜšYY]K^\Îˆ^\ÔŸNÂŸB˜ÛÛœÝZ˜[™ÙHH
K‹ŠHOˆ\œ˜^K™œ›ÛJÛ[™Ýˆˆ
È_K
ËÊHOˆH
È
ˆHJH
ˆÈÈŠNÂ˜ÛÛœÝZš[™ÈHˆOˆ\œ˜^K™œ›ÛJÛ[™ÝˆŸK
ËÊHOˆÈ
ˆˆ
ˆX]”HÈŠNÂ‹ËÈÛÛ[[œÈ]]Ú]™[ˆÜÚ][ÛœÈ
ÛˆHœ›Û[™ÛˆH˜XÚÊH]Z\ˆYHXÙ\ÈÛˆ]™\žHÙXÝ[Û‹ÛÈ]‹ËÈ˜[™È[›š[™ÈÝÛˆHØ\›Y[]™HÝ˜ZYÚYÙ\ËˆÎˆ\ØÙ[™[™ËÞ[[Y]šXÈX›Ý]‚™[˜Ý[ÛˆZØ\›Y[ÛÛÊË”ÚYJHÂˆ™]\›ˆÙXÈOˆÂˆÛÛœÝHOˆX]œÚYÛŠ
H
ˆX]˜\Ú[ŠX]›Z[ŠŽNMKX]œÝÊX]›Z[ŠKX]˜XœÊ
HÈÙXËœ˜JKHÈÙXËœJJJNÂˆÛÛœÝœ›ÛHË›X\

KHHœ›ÛÙœ›Û›[™ÝHWKÝ]Hœ›ÛœÛXÙJ
NÂˆ›Üˆ
]ÈHNÈÈ”ÚYNÈÊÊÊHÝ]œ\Ú
H
È
X]”HHˆ
ˆJH
ˆÈÈ”ÚYJNÂˆ›Üˆ
]ÈHË›[™ÝHNÈÈHÈËKJHÝ]œ\Ú
X]”HHœ›ÛÚ×JNÂˆ›Üˆ
]ÈHNÈÈ”ÚYNÈÊÊÊHÝ]œ\Ú
X]”H
ÈH
È
X]”HHˆ
ˆJH
ˆÈÈ”ÚYJNÂˆ™]\›ˆÝ]ÂˆNÂŸB‹ËÈHÙˆXXÚÛÛ[[ˆÙˆZØ\›Y[ÛÛÈ
[ÛˆHÚY\ÊK[™Ú]\ˆ]\ÈÛˆH˜XÚË‚™[˜Ý[ÛˆZØ\›Y[ÛÛ
Ë”ÚYJHÂˆÛÛœÝÝ]HË›X\
OˆÞJNÂˆ›Üˆ
]ÈHNÈÈ”ÚYNÈÊÊÊHÝ]œ\Ú
Û[JNÂˆ›Üˆ
]ÈHË›[™ÝHNÈÈHÈËKJHÝ]œ\Ú
ÞÖÚ×KWJNÂˆ›Üˆ
]ÈHNÈÈ”ÚYNÈÊÊÊHÝ]œ\Ú
Û[WJNÂˆ™]\›ˆÝ]ÂŸB‹ËÈHÛX[]ÚZYÛˆHÝ\™˜XÙH
H›Ý[™[HÜ]X\™JNˆ

H\ÈHÚ[ÙˆHÝ\™˜XÙNÈH]Ú\È˜]Û‚‹ËÈÚ\™H[œÚYJKŠHØ^\ËH[™ˆœ›ÛHLHÈHXÜ›ÜÜÈ]ˆÛÛÝ\ŠKŠHÚ]™\ÈH]\›‹‚™[˜Ý[ÛˆZ]Ú
KÙÛÛÝ\‹ÈHßJHÂˆÛÛœÝˆHË›ˆL\ÈHZ˜[™ÙJLKKŠKÙ^\ÈHÙšÙ^\ËˆHZÝ\™JÙ^\ÊNÂˆÛÛœÝÈHÙ^\ÖÌVÌKHHÙ^\ÖÚÙ^\Ë›[™ÝHWVÌNÂˆÛÛœÝÈH\Ë›X\
ˆOˆ\Ë›X\
HOˆÂˆÛÛœÝH
ÈH
ˆHX]›X^
ËX]›Z[ŠK
Èˆ
ˆ
JKÈHZÙXÊ‹
NÂˆ]ØK—HHZÙXÝ[ÛŠË
NÂˆÛÛœÝ^˜HH
Ùœ™[YYˆÈÙœ™[YYŠK‹ÊHˆ
H
È
Ë™\ÈŒ
KHX]š\Ý
KŠHNÂˆH
ÏH^˜H
ˆHÈÈˆ
ÏH^˜H
ˆˆÈÂˆ™]\›ˆÜË˜Þ
ÈKË˜Þˆ
È—NÂˆJJNÂˆÛÛœÝÚ\HHËœÜ]X\™HÈ
KŠHOˆX]›X^
X]˜XœÊJKX]˜XœÊŠJHHˆ
KŠHOˆH
ˆH
Èˆ
ˆˆNÂˆÛÛœÝÝ\HˆÈŽÂˆZÚY]
KËÝÜ˜\ˆ˜[ÙK^\Îˆ
‹JHOˆÈÛÛœÝHÖÚ—VÚWVÌWKÈHZÙXÊ‹X]›X^
ËX]›Z[ŠK
JJNÈ™]\›ˆÜË˜ÞË˜Þ—NÈKˆÙ[ˆ
‹JHOˆÈÛÛœÝHHLH
È
H
ÈJH
ˆÝ\ˆHLH
È
ˆ
ÈJH
ˆÝ\È™]\›ˆÚ\JKŠHÈÛÛÝ\ŠKŠHˆ[È_JNÂŸB‹ËÈHX™H[Û™ÈHÛ[[™HÙˆÚ[ÈÞK—HÚ]˜Y]\Èˆ
[X™\ˆÜˆ[˜Ý[ÛˆÙˆHœ˜XÝ[Ûˆ[Û™ÊK‚™[˜Ý[ÛˆZX™P[Û™ÊKË‹ÛÛÚY\ÈH
HÂˆÛÛœÝHËˆH›[™ÝÈH×NÂˆ›Üˆ
]ÈHÈÈŽÈÊÊÊHÂˆÛÛœÝHHÓX]›X^
ÈHJWKˆHÓX]›Z[ŠˆHKÈ
ÈJWNÂˆ]H–ÌHHVÌKHH–ÌWHHVÌWKˆH–Ì—HHVÌ—NÈÛÛœÝHX]š\Ý
KŠHNÈÏHÈHÏHÈˆÏHÂˆ]^H^HHK^ˆHÈYˆ
X]˜XœÊJHˆŽJHÈ^HNÈ^HHÈBˆ]žH^H
ˆˆH^ˆ
ˆKžHH^ˆ
ˆH^
ˆ‹žˆH^
ˆHH^H
ˆÈÛÛœÝLˆHX]š\Ý
žžKžŠHNÈžÏHLŽÈžHÏHLŽÈžˆÏHLŽÂˆÛÛœÝžHH
ˆžˆHˆ
ˆžKžHHˆ
ˆžH
ˆž‹žˆH
ˆžHHH
ˆžœˆH\[ÙˆˆOOH	Ù[˜Ý[Û‰ÈÈŠÈÈ
ˆHJJHˆŽÂˆËœ\Ú
Zš[™ÊÚY\ÊK›X\
OˆÈÛÛœÝÈHX]˜ÛÜÊ
H
ˆœ‹ÈHX]œÚ[Š
H
ˆœŽÈ™]\›ˆÔÚ×VÌH
Èž
ˆÈ
Èž
ˆËÚ×VÌWH
ÈžH
ˆÈ
ÈžH
ˆËÚ×VÌ—H
Èžˆ
ˆÈ
Èžˆ
ˆ×NÈJJNÂˆBˆZÚY]
KËØÛÛÜŽˆÛÛ^\ÎˆˆOˆÚ—_JNÂŸB‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB‹ËÈH˜XÙHÙˆH]š[™È\œÛÛ‹\È\Ý™\ˆH[™HÙˆH˜XÙNˆXÜ›ÜÜËH\Ø\™œ›ÛHHÚ[‹[ˆXY[š]Â‹ËÈ
HXY\ÈX›Ý]‹Ž[š]Èœ›ÛHÚ[ˆÈÜ›ÝÛ‹Hœ›ÝÈ]KMJKˆ™]\›œÈH\‚™[˜Ý[ÛˆZ]š[™Ñ˜XÙJKX[JHÂˆÛÛœÝÈHZ™[ÜÈHZÝ\^HX]˜XœÊ
K^YVHHKŒË^HNÂˆÛÛœÝœ›ÝÖHHKMˆ
ÈŒ
ˆX]œÚ[ŠX]”H
ˆX]›X^
X]›Z[ŠK
^HŒJHÈŽJJJNÂˆÛÛœÝ›ÜÙUHX]›X^
X]›Z[ŠK
KˆHJHÈŒŠJK›ÜÙSÛˆHÜÊÍŽ‹JH
ˆ
HHÜÊKKL‹JJNÂˆÛÛœÝ^HHLŽÂˆ]HÂˆ
ÏH
X[HÈŒˆˆŒÍJH
ˆÊKœ›ÝÖKŒÊH
ˆÜÊŒŒM^
H
ˆ
HHÜÊŽ‹ŽN^
JNÈËÈœ›ÝÈšYÙ\ÂˆOHŒÍH
ˆÊ^^ŒŠH
ˆÊK^YVKŒMJNÈËÈHÛÝÜÈÙˆH^Y\Âˆ
ÏHŒˆ
ˆÊ^^ŒMÊH
ˆÊK^YVKŒ
NÈËÈH^YX˜[È[™YÂˆ
ÏH
ŒH
ÈŒÈ
ˆX]œÝÊ›ÜÙUKŒŠJH
ˆÊŒH
ÈŒH
ˆ›ÜÙU
H
ˆ›ÜÙSÛŽÈËÈH›ÜÙBˆ
ÏHŒ
ˆÊ^ŒMËŒ
H
ˆÊKŽ‹ŒÊNÈËÈ]ÈÚ[™ÜÂˆ
ÏHŒH
ˆÊŠH
ˆÊK^KŒŠNÈËÈH[Ý[™ÙˆH[Ý]ˆ
ÏHŒˆ
ˆÊK^H
ÈŒËŒ
H
ˆ
HHÜÊŒNŒÌ‹^
JH
ÈŒÈ
ˆÊK^HHŒËŒJH
ˆ
HHÜÊŒMŒŽ^
JHHŒÍH
ˆÊK^KŒMŠH
ˆ
HHÜÊŒŒ‹ŒÍ^
JNÂˆ
ÏH
X[HÈŒHˆŒÊH
ˆÊŒÊH
ˆÊKŒMŒM
HHŒÈ
ˆÊŒJH
ˆÊKŒÌËŒJNÈËÈHÚ[‚ˆ
ÏHŒÈ
ˆÊ^NŒÊH
ˆÊKŽ‹ŒÊNÈËÈHÚYZÈ›Û™\Âˆ™]\›ˆÂŸB‚‹ËÈKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKB‹ËÈHšYÝ\™KˆÜXÈHHÛÚÈ
Ù^ÚÚ[‹Z\‹Z\”Ý[K™X\™[šXË[‹™[X[KXYXYÛÛ›Ý\Ù\œË‹ËÈ›ÛÝË\›[Ü‹š[K›ÜË™\ÜËZYÚ
NÈX]HHX]\šX[ÙˆšYÝ\™\ÎÈHH[™Ú[™IÜÈÛ\ÜÙ\Ë‚™[˜Ý[ÛˆZ\œÛÛ”šYÊÜXËX]
HÂˆÛÛœÝ[ˆHOˆ›[Š	ÈÎ	ÊKˆHÜXËœÙ^OOH	Ù‰ËÈHÜXË˜Z[KHÜXË™™\ÜÈßNÂˆÛÛœÝZ^H
K‹
HOˆK›X\

‹ÊHOˆˆ
È
–Ú×HHŠH
ˆ
K[HH
KÊHOˆK›X\
ˆOˆˆ
ˆÊNÂˆÛÛœÝÚÚ[ˆH[ŠÜXËœÚÚ[ŠKZ\ˆH[ŠÜXËšZ\ˆ	ÈÌ˜LYŒM‰ÊK™X\™ÈH[ŠÜXË˜™X\™ÛÛÜXËšZ\ˆ	ÈÌ˜LYŒM‰ÊNÂˆÛÛœÝ[šXÈH[ŠÜXË[šXÊK˜[™H˜Û]šHÈ[Š˜Û]šK˜ÛÛÜŠHˆ[ÂˆÛÛœÝ›Ý\Ù\œÈHÜXË›Ý\Ù\œÈÈ[ŠÜXË›Ý\Ù\œÊHˆ[X[HHÜXË›X[HÈ[ŠÜXË›X[K˜ÛÛÜŠHˆ[ÂˆÛÛœÝ\›[ÜˆHÜXË˜\›[ÜˆÈ[ŠÜXË˜\›[ÜŠHˆ[™[ÈH[ŠÜXË˜™[	ÈÍXMŒÌ‰ÊNÂˆÛÛœÝY\Ú\ÈH×KZÈH

HOˆ
Üˆ×KŽˆ×KÎˆ×_JNÂˆÛÛœÝ\ÈHÝÜœÛÎˆZÊ
KÚÚ\ˆZÊ
K™XÚÎˆZÊ
KXYˆZÊ
_K\›UHHÛZÊ
KZÊ
WK\›SHÛZÊ
KZÊ
WKYÕHHÛZÊ
KZÊ
WKYÓHÛZÊ
KZÊ
WNÂˆÛÛœÝ[ˆHÜXË›[ˆOOH	ÚÛ™YIÈÈ	ÚÛ™YIÈˆÜXË›[ˆOOH	ÛZY	ÈÈ	ÛZY	Èˆ	Ø[šÛIÎÂˆÛÛœÝ[VHHœÝ[HOOH	ÝÜ˜\	ÈÈ
[ˆOOH	ÚÛ™YIÈÈKŒHˆKŒÍŠHˆ[ˆOOH	ÚÛ™YIÈÈKŒŒˆˆ[ˆOOH	ÛZY	ÈÈKŒÍHˆKNÂˆÛÛœÝÚH
ˆÈŒMˆŒLŠH
ˆË\HŒH
ˆÎÂˆËÈKKKKKKKKKKKKKKKHHÜœÛÎˆ[šXÈ
Üˆ˜\™HÚÚ[ˆ[™\ˆHÜ˜\
K™[X[HÝ™\ˆHÚÝ[\ˆKKKKKKKKKKKKKKKBˆÛÛœÝÈH
K›JHOˆ
ˆÈ›HˆJH
ˆÎÂˆÛÛœÝ\\ˆHÂˆËKŒËKŒÊŒKŒL
KÊŒÍŒÍ
KÊŒ‹ŒŠKŽWKˆËŒÍKKŒ‹ÊŒMŒM
KÊŒŽŒŠKÊŒÌ‹ŒÍ
KŽWKˆËŒËÊŒËŒ
KÊŒŒ‹ŒN
KÊŒŒ‹ŒŠKŽWKˆËŒM‹ŒËÊŒKŒJKÊŒÍŒÊKÊŒŽŒ
KŽKˆËŒMKŒÊŒLŒLŠKÊŒÍKŒ
KÊŒŽŒ
KŽKˆËŒ‹Œ‹ÊŒL‹ŒLŠKÊŒÌ‹ŒŠKÊŒŽŒ
KŽ—KˆËŒKŒ‹ÊŒLKŒN
KÊŒŒŠKÊŒŒŒŠKŽ—KˆËŒÌ‹KŒÊŒL‹ŒL
KÊŒMŒLŠKÊŒM‹ŒM
KÌ—KˆËŒŽL‹KŒ‹ÊŒËŒÍŠKÊŒKŒ
KÊŒËŒŠKŽKˆËŒÌKKŒ‹ÊŒŒ
KÊŒÍ‹ŒÍ
KÊŒŒÎ
KŽL—WNÂˆÛÛœÝ˜[™H˜Û]šHÈÙ˜Û]šKžH˜Û]šKÈÈ‹˜Û]šKž
È˜Û]šKÈÈ—HˆËŒ‹Œ—NÂˆÛÛœÝÞH˜Ù[™HÈŒMˆˆŒLŽÂˆÛÛœÝÈHËKŒ‹X˜[™ÌWKX˜[™ÌKKŒÍXÞÞŒÍ˜[™ÌK˜[™ÌWKŒ—KœÛÜ

KŠHOˆHHŠNÂˆÛÛœÝÛÛÕHZØ\›Y[ÛÛÊËJKÛÛHZØ\›Y[ÛÛ
ËJNÂˆÛÛœÝ[˜[™H
KJHOˆÈÛÛœÝHHÛÛÚWKˆHÛÛÊH
ÈJH	HWNÈYˆ
VÌHOOH[–ÌHOOH[VÌWHOOH–ÌWJH™]\›ˆÂˆÛÛœÝHHX]˜XœÊ
VÌH
È–ÌJHÈŠNÈ™]\›ˆHˆ˜[™ÌH	‰ˆH˜[™ÌWHÈHˆHÞÈˆˆÈNÂˆÛÛœÝ˜\™HHœÝ[HOOH	ÝÜ˜\	ÎÂˆYˆ
˜\™JH›Üˆ
ÛÛœÝHÙˆ\\ŠHÈVÌ×H
HŽNÈVÍH
HŽNÈVÍWH
HŽNÈBˆÛÛœÝÜœÛÕÈHËKŒËKŒKŒ‹ŒKŒŒ‹ŒËŒÎŒŒKŒL‹ŒMKŒMËŒNMKŒŒ‹ŒŒM‹ŒÌ‹ŒŽŒŽMŒÌWNÂˆÂˆÛÛœÝHZÙ
\\‹ÜœÛÕËÛÛÕÜ™[YYŽˆ

HOˆˆŒÈ	‰ˆŒLHÈŒÈ
ˆX]œÚ[Š
ˆLÈ
ÈJH
ˆZ™[
ŒKŒLŠHˆŒH	‰ˆˆŒHÈŒMH
ˆX]œÚ[Š
ˆÊHˆJNÂˆÛÛœÝHH™ÜšYÌK›[™ÝÂˆÛÛœÝÙ[ÛÛH
‹JHOˆÂˆÛÛœÝH
ÜœÛÕÖÚ—H
ÈÜœÛÕÖÚˆ
ÈWJHÈ‹ˆH[˜[™
KJNÂˆYˆ
˜\™JH™]\›ˆˆŒŒˆ	‰ˆŒÎ	‰ˆ˜™[È™[ÈˆÚÚ[ŽÂˆYˆ
\›[ÜŠH™]\›ˆŒÈÈ\›[Üˆˆ[J\›[Ü‹
ˆ	HŠHÈŽHˆKŒ
NÂˆYˆ
˜™[OOH˜[ÙH	‰ˆˆŒŒˆ	‰ˆŒÎ
H™]\›ˆ™[ÎÂˆYˆ
›™XÚÐ˜[™	‰ˆˆŒŽLŠH™]\›ˆ[Š›™XÚÐ˜[™
NÂˆYˆ
ˆOOHH	‰ˆ˜[™	‰ˆ
˜Û]šKÒ[HˆLJJH™]\›ˆ˜[™ÂˆYˆ
ˆOOHˆ	‰ˆ˜Ù[™JH™]\›ˆ[Š˜Ù[™JNÂˆ™]\›ˆ[šXÎÂˆNÂˆZÚY]
\ËÜœÛË™ÜšYØ^\Îˆ˜^\ËÙ[ˆÙ[ÛÛÛ™Nˆ
‹JHOˆ\›[Üˆ	‰ˆÜœÛÕÖÚ—HˆŒÎÈŽLˆ
ÈŒH
ˆ

H
ÈŠH	HŠHˆ_JNÂˆËÈ›Ý[™[ÈÛˆHÚÝ[\œËœ›Û[™˜XÚÂˆYˆ
›Ü˜ˆ	‰ˆX˜\™H	‰ˆX\›[ÜŠH›Üˆ
ÛÛœÝ˜XÚÈÙˆÌWJH›Üˆ
ÛÛœÝÈÙˆËLKWJHÂˆÛÛœÝÙXÈHZÙXÊ™‹ŒŒMJKHHX]˜\Ú[ŠX]›Z[ŠŽNKX]œÝÊ˜Û]šKžÈÙXËœ˜KHÈÙXËœJJJNÂˆZ]Ú
\ËÜœÛËÚÙ^\Îˆ\\ŸK˜XÚÈÈX]”HHÈ
ˆHˆÈ
ˆKŒŒMKŒ‹Œ‹
KŠHOˆÈÛÛœÝˆHX]š\Ý
KŠNÈ™]\›ˆˆŒÎ
ˆˆMH	‰ˆˆŽ
HÈ[šXÈˆ˜[™ÈKÜÜ]X\™Nˆ›Ü˜‹œÚ\HOOH	ÜÜ]X\™IßJNÂˆBˆYˆ
˜\™H	‰ˆ˜™[OOH˜[ÙJHÈËÈH\\ˆYÙHÙˆHÜ˜\›ÛY]HØZ\ÝˆÛÛœÝš[™ÈHZš[™ÊŽ
K›X\
OˆÈÛÛœÝÈHZÙXÊ™‹ŒJKØK—HHZÙXÝ[ÛŠË
NÈ™]\›ˆØH
ˆKŒ‹ŒKË˜Þˆ
Èˆ
ˆKŒ—NÈJNÂˆš[™Ëœ\Ú
š[™ÖÌJNÈZX™P[Û™Ê\ËÜœÛËš[™ËŒ‹[šXËŠNÂˆBˆBˆËÈH™[Ý™\ˆH[šXËÚ]HÛÝ˜]ÛˆÝ™\ˆ]ˆYˆ
˜™[OOH˜[ÙH	‰ˆX˜\™JHÂˆÛÛœÝšÈHÖËŒNÊŒKŒÊKÊŒKŒŒJKÊŒKŒŒÊKŽWKËŒÊŒKŒÊKÊŒKŒŒJKÊŒKŒŒÊKŽWWNÂˆÛÛœÝHZÙ
šËËŒNŒKZš[™ÊŽ
JNÂˆZÚY]
\ËÜœÛË™ÜšYØ^\Îˆ˜^\ËÛÛÜŽˆ\›[ÜˆÈ[Š	ÈÍ˜MLŒÍ‰ÊHˆ™[ßJNÂˆBˆËÈKKKKKKKKKKKKKKKHHÚÚ\ÙˆH[šXÈ
ÜˆHÜ˜\
KÚ]]È›ÛÈKKKKKKKKKKKKKKKBˆÛÛœÝ›\™HH[ˆOOH	Ø[šÛIÈÈKŒˆNÂˆÛÛœÝÝÙ\ˆHÂˆÚ[VHHŒ‹Œ‹ÊŒLŽŒL
H
ˆ›\™KÊŒMŒM
H
ˆ›\™KÊŒKŒL
H
ˆ›\™KŽL—KˆÊ[VHHŒ
HÈˆHŒŒÊŒLŒLŒŠKÊŒŒJKÊŒNŒLŠKŽWKˆËKŒÊŒLNŒLŠKÊŒ‹Œ
KÊŒM‹ŒJKŽWKˆÌKŒÊŒLŒLLŠKÊŒÎŒÎ
KÊŒKŒM
KŽWKˆËŒKKŒ‹ÊŒM‹ŒN
KÊŒŽŒŽ
KÊŒÍŒÎ
KŽWKˆËŒKÊŒKŒ
KÊŒŒŠKÊŒ‹ŒŒŠKŽWWKœÛÜ

KŠHOˆVÌHH–ÌJNÂˆÛÛœÝ›ÛÈHH
È

ÜXËœÙYY
H	HÊK›ÛH
ÜXËœÙYY
H	HÎÂˆÛÛœÝ›ÛH

HOˆÈÛÛœÝÈHX]›X^
X]›Z[ŠK
ŒˆH
HÈJJNÈ™]\›ˆÈ
ˆÈ
ˆ
ŒH
ˆX]œÚ[Š
ˆ›ÛÈ
È›Û
ÈK
ˆX]œÚ[Š
ˆÊJH
ÈŒ
ˆX]œÚ[Š
ˆMÈ
È‹ŒJJH
ÈŒH
ˆÎÈNÂˆÂˆÛÛœÝÚÚ\ÈHÚ[VK[VH
ÈŒ‹[VH
ÈŒ‹[VH
ÈŒ‹‹‹›Z˜[™ÙJ[VH
ÈŒ˜\™HÈŒMHˆŒKM
WNÂˆÛÛœÝHZÙ
ÝÙ\‹ÚÚ\ËÛÛÕÜ™[YYŽˆ›ÛJNÂˆÛÛœÝHH™ÜšYÌK›[™Ý\›[Ü•ÈHKŒLŽÂˆZÚY]
\ËœÚÚ\™ÜšYØ^\Îˆ˜^\ËÙ[ˆ
‹JHOˆÂˆÛÛœÝH
ÚÚ\ÖÚ—H
ÈÚÚ\ÖÚˆ
ÈWJHÈ‹ˆH[˜[™
KJNÂˆYˆ
\›[Üˆ	‰ˆˆ\›[Ü•ÊH™]\›ˆ[J\›[Ü‹
ˆ	HŠHÈŽHˆKŒ
NÂˆYˆ
š[H	‰ˆ[VH
ÈŒˆ	‰ˆˆ[VH
ÈŒ
H™]\›ˆ[Šš[JNÂˆYˆ
ˆOOHH	‰ˆ˜[™	‰ˆ
˜Û]šKÒ[HÈYHˆˆKŒŠJH™]\›ˆ˜[™ÂˆYˆ
ˆOOHˆ	‰ˆ˜Ù[™JH™]\›ˆ[Š˜Ù[™JNÂˆ™]\›ˆ[šXÎÂˆ_JNÂˆYˆ
›Ü˜ˆ	‰ˆX\›[Üˆ	‰ˆ˜[™
HÈËÈ›Ý[™[È
ÜˆÜ]X\™\ÊH™X\ˆH[Kœ›Û[™˜XÚË™\ÚYHHÛ]šBˆÛÛœÝHX]›X^
[VH
ÈŒËKŒŒJNÂˆ›Üˆ
ÛÛœÝ˜XÚÈÙˆÌWJH›Üˆ
ÛÛœÝÈÙˆËLKWJHÂˆÛÛœÝÙXÈHZÙXÊ™‹
KHX]˜\Ú[ŠX]›Z[ŠŽNKX]œÝÊ
˜Û]šKž
ÈŒJHÈÙXËœ˜KHÈÙXËœJJJNÂˆZ]Ú
\ËœÚÚ\ÚÙ^\ÎˆÝÙ\‹™[YYŽˆ›ÛK˜XÚÈÈX]”HHÈ
ˆˆÈ
ˆŒËŒÍ
KŠHOˆÈÛÛœÝˆHX]š\Ý
KŠNÈ™]\›ˆˆŒÍˆ
ˆˆM	‰ˆˆŠHÈ[šXÈˆ˜[™ÈKÜÜ]X\™Nˆ›Ü˜‹œÚ\HOOH	ÜÜ]X\™IßJNÂˆBˆBˆBˆËÈKKKKKKKKKKKKKKKHX[\ÈKKKKKKKKKKKKKKKBˆÛÛœÝÝHÜXË›X[OËœÝ[NÂˆYˆ
Ý	‰ˆX[JHÂˆÛÛœÝÝ]H
Ù^\ËËˆH
HOˆÙ^\Ë›X\
HOˆÜVÌKVÌWKVÌ—H
È‹VÌ×H
ˆÈ
ÈŒVÍH
ˆÈ
ÈŒVÍWH
ˆÈ
ÈŒKVÍ—WJNÂˆÛÛœÝ›ÙHHË‹‹›Ý]
ÝÙ\‹™š[\ŠHOˆVÌHŒÊKKŒÊK‹‹›Ý]
\\‹™š[\ŠHOˆVÌHHŒÊKKŒ
WKœÛÜ

KŠHOˆVÌHH–ÌJNÂˆÛÛœÝÛÛÈHZš[™Ê
K\ÈHZ˜[™ÙJKŒŠKY›ÛH

HOˆ›Û

H
ˆKŒˆ
ÈŒˆ
ˆX]œÚ[Š
ˆŒÊNÂˆÛÛœÝYÙPÛÛH[JX[KŽŠNÂˆ]›ÝÛHHÝOOH	ÙXYÉÈÈX]›X^
[VH
ÈŒËKŒÍŠHˆÝOOH	ØØ\IÈÈX]›X^
[VHHŒKKŒÊHˆÝOOH	Ü[IÈÈX]›X^
[VH
ÈŒKKŒÊHˆKŒLŽÂˆYˆ
ÝOOH	ÜÚ]Û	È	‰ˆœÝ[HOOH	ÝÜ˜\	ÊH›ÝÛHHKŒNÂˆÛÛœÝÜHOˆÂˆÛÛœÝÈHX]œÚ[Š
KÈHX]˜ÛÜÊ
NÂˆYˆ
ÝOOH	ÙXYÉÊH™]\›ˆŒMÈ
ÈŒLÍH
ˆÎÈËÈÝ™\ˆHYÚÝ[\‹[™\ˆHšYÚ\›Bˆ™]\›ˆŒÌNÂˆNÂˆYˆ
ÝOOH	ØØ\IÈÝOOH	Ü[IÈÝOOH	ÜÚ]Û	ÊHÂˆËÈ[ˆÜ[ˆX[H[™ÜÈœ›ÛHHÚÝ[\œÎˆ™[ÝÈ[H]˜[ÈÛX\ˆÙˆHØZ\Ý
XXÚÙXÝ[Ûˆ\ÈÚYH\ÈBˆËÈÚY\ÝX›Ý™H]
H[™Ý]ÚYHH\›\È]ÛÝ™\œË[™]ÈYÙ\È[ˆÝ˜ZYÚÝÛ‹ˆHØ\H\ÈHÚ[^\ËˆËÈ[›™YÚ]H›Ý[™œ›ÛØÚÛˆHšYÚÚÝ[\ˆ[™Ü[ˆÝÛˆHšYÚÚYK\ÈÛˆH[™\˜\žH\ÝÈÙ‚ˆËÈ[^\˜NÈH[H[™HÚ]Û\™HÜ[ˆ[ˆœ›Û‚ˆ]^HÌNÂˆÛÛœÝ[H›ÙKœÛXÙJ
KœÛÜ

KŠHOˆ–ÌHHVÌJK›X\
HOˆÈ^HÓX]›X^
^ÌKVÌ×JKX]›X^
^ÌWKVÍJKX]›X^
^Ì—KVÍWJWNÈ™]\›ˆÜVÌKVÌWKVÌ—K^ÌK^ÌWK^Ì—KVÍ—WNÈJKœ™]™\œÙJ
NÂˆÛÛœÝˆHZÝ\™J[
KÌH[ÌVÌKLH[Ú[›[™ÝHWVÌKÙXÐ]HOˆZÙXÊ‹X]›X^
ÌX]›Z[ŠL
JJNÂˆÛÛœÝ\›SÝ]\Ú
ÊËŒ‹ŒŽ
J˜ÊŠÝOOIØØ\IÏÌKŽMNœÜXË˜[^Ø[É‰œÝOOIÜ[IÏÌ‹ŒNŒKŒÊNÂˆÛÛœÝYÙ\ÈHOˆÂˆYˆ
ÝOOH	ØØ\IÊHÈÛÛœÝÌHLKH
ÈŒÈ
ˆZÝ\
Œ‹ŒË
KHŒˆHMˆ
ˆZÝ\
ŒNŒŽK
NÈ™]\›ˆØÌ
ÈÌH
Èˆ
ˆX]”WNÈBˆÛÛœÝÈH
ÝOOH	ÜÚ]Û	ÈÈŒÈˆŒÍ
HHŒMˆ
ˆZÝ\
ŒL‹Œ‹
NÂˆÛÛœÝÜ[\ÜXË˜[^Ø[É‰œÝOOIÜ[IÏÛZÝ\
ŒÍKŒ
NŒÂˆ™]\›ˆÝÊÛÜ[ŠŠÜXË˜[^Ø[ÏË›ØYÌKMNŒKŒJKŠ“X]”K]Ë[Ü[ŠŒKŒ—NÂˆNÂˆÛÛœÝ˜\HH
JHOˆÂˆÛÛœÝÈHX]œÚ[Š
NÂˆ]HY›Û

H
ˆ
H
ÈKH
ˆZÝ\
KŒË
JNÂˆYˆ
ÝOOH	ØØ\IÈÈˆKŒŠH
ÏHX]›X^
\›SÝ]HX]˜XœÊJJH
ˆÈ
ˆÈ
ˆZÝ\
ŒËŒK
NÂˆ™]\›ˆÂˆNÂˆÛÛœÝ’HH’ˆHŒÂˆ›Üˆ
ÛÛœÝÜ\ËWHÙˆÖÉÜÚÚ\	Ë›ÝÛKŒWKÉÝÜœÛÉËŒËŒÌWWJHÂˆÛÛœÝLHX]›X^
Ë›ÝÛJNÈYˆ
HHL
HÛÛ[YNÂˆÛÛœÝÈH×NÂˆ›Üˆ
]ˆHÈˆH’ŽÈŠÊÊHÂˆÛÛœÝHL
È
HHL
H
ˆˆÈ’‹ÝK—HHYÙ\Ê
KˆHÙXÐ]

K›ÝÈH×NÂˆ›Üˆ
]HHÈHH’NÈJÊÊHÂˆÛÛœÝHH
È
ˆHJH
ˆHÈ’NÈ]ØK—HHZÙXÝ[ÛŠ‹
NÂˆÛÛœÝH˜\JJKHX]š\Ý
KŠHNÈH
ÏH
ˆHÈÈˆ
ÏH
ˆˆÈÂˆ›ÝËœ\Ú
Ý‹˜Þ
ÈK‹˜Þˆ
È—JNÂˆBˆËœ\Ú
›ÝÊNÂˆBˆZÚY]
\ÖÜ\KËÝÜ˜\ˆ˜[ÙK^\Îˆ
‹JHOˆÈÛÛœÝHÖÚ—VÚWVÌWKˆHÙXÐ]

NÈ™]\›ˆÝ‹˜Þ‹˜Þ—NÈKˆÙ[ˆ
‹JHOˆ\OOH	ÜÚÚ\	È	‰ˆˆOOHÈYÙPÛÛˆHOOHHOOH’HHHÈ[JX[KŽLŠHˆX[_JNÂˆBˆYˆ
ÝOOH	ØØ\IÊHÈËÈHœ›ÛØÚˆÛÛœÝˆHÙXÐ]
ŒŽ
KØK—HHZÙXÝ[ÛŠ‹LKŒMJKHX]š\Ý
KŠKHÈOˆÝ‹˜Þ
ÈH
ˆ
H
ÈÈÈ
KŒŽ‹˜Þˆ
Èˆ
ˆ
H
ÈÈÈ
WNÂˆZX™P[Û™Ê\ËÜœÛËÜ
KŒŠK
ŒŠWKŒLK[Š	ÈØÎXMIÊKL
NÂˆBˆH[ÙH›Üˆ
ÛÛœÝÜ\ËWHÙˆÖÉÜÚÚ\	Ë›ÝÛKŒWKÉÝÜœÛÉËŒËŒÌWWJHÂˆÛÛœÝSÙˆH
K
HOˆÈÛÛœÝHHX]›X^
Ë›ÝÛJKˆHX]›Z[ŠKÜ

JNÈ™]\›ˆˆHHÈHˆH
È
ˆHJH
ˆNÈNÂˆÛÛœÝHZÙ
›ÙK\ËÛÛËÜ›ÝÓÙŽˆSÙ‹™[YYŽˆ

HOˆY›Û

H
È
ˆŒHÈKŒˆ
_JNÂˆZÚY]
\ÖÜ\K™ÜšYØ^\Îˆ˜^\ËÙ[ˆ
‹JHOˆÂˆYˆ
X]˜XœÊ›Y]VÚˆ
ÈWVÚWVÌ—HH›Y]VÚ—VÚWVÌ—JHYKMJH™]\›ˆ[Âˆ™]\›ˆ\OOH	ÜÚÚ\	È	‰ˆˆOOHÈYÙPÛÛˆX[NÂˆ_JNÂˆYˆ
\OOH	ÝÜœÛÉÈ	‰ˆÝOOH	ÙXYÉÊHÈËÈHØ]\™YYÙH][œÈXÜ›ÜÜÈHÚ\Ý[™H˜XÚÂˆÛÛœÝÈHZš[™Ê
K›X\
OˆÈÛÛœÝHX]›Z[ŠÜ

KŒÊKÈHZÙXÊ™‹
KØK—HHZÙXÝ[ÛŠË
KÈHH
ÈŒÍHÈX]š\Ý
KŠNÈ™]\›ˆØH
ˆËHŒË˜Þˆ
Èˆ
ˆ×NÈJNÂˆËœ\Ú
ÖÌJNÈZX™P[Û™Ê\ËÜœÛËËÈOˆŒÍH
ÈŒH
ˆX]œÚ[ŠÈ
ˆÌJKYÙPÛÛÊNÂˆBˆBˆBˆËÈKKKKKKKKKKKKKKKHH™XÚÈ[™HXYKKKKKKKKKKKKKKKBˆÂˆÛÛœÝšÈHÖËKŒËKŒŒÎŒÌ‹ŒÍ‹ŽMWKËŒ‹KŒŒÌKŒ‹ŒËŽMWKËŒ‹Œ‹ŒŽŒŒËŽMWKËŒKŒ‹Œ‹ŒŒ‹Œ‹ŽMWWNÂˆÛÛœÝHZÙ
šËZ˜[™ÙJKŒËŒKŠKZš[™ÊM
JNÂˆZÚY]
\Ë›™XÚË™ÜšYØ^\Îˆ˜^\ËÛÛÜŽˆÚÚ[ŸJNÂˆBˆÛÛœÝHHŒÍKÞHHKŒŽšHKŒ˜XÙRÈHˆÈŽˆˆNÂˆÛÛœÝXYÈH×NÈ›Üˆ
]HHÈH‹ŽŽÈH
ÏHHˆKŒLˆ	‰ˆHKˆÈŒÍˆ
HˆŒˆ	‰ˆHŽMJHÈŒHˆHKŽHÈŒHˆŒŠHXYËœ\Ú
ÞH
ÈH
ˆJNÈXYËœ\Ú
ÞH
ÈH
ˆ‹ŽŠNÂˆÛÛœÝXY[™ÈH×NÈ›Üˆ
]HHLNÈHNÈH
ÏHX]˜XœÊJHˆÈËHˆX]˜XœÊJHLÈHˆŒŠHXY[™Ëœ\Ú
H
ˆX]”HÈN
NÂˆËÈHXYˆœ™XYMHÛK[™ÝNKKÚ[ˆÈÜ›ÝÛˆŒÎÈH˜]È]]È[™Û\ÈX›Ý]LHÛHXÜ›ÜÜÈ
Y[YX[œÊBˆÛÛœÝÈHÖØÞHHH
ˆŒ‹šH
ˆŒ‹H
ˆ‹H
ˆ×KØÞH
ÈH
ˆŒL‹šH
ˆ‹H
ˆÍH
ˆŽWKØÞH
ÈH
ˆŒÍKšH
ˆŒ‹H
ˆŽ‹H
ˆKŒ—KˆØÞH
ÈH
ˆ‹šH
ˆÍH
ˆŽKH
ˆKŒWKØÞH
ÈH
ˆŽKšH
ˆŽ‹H
ˆŽLËH
ˆKŒŒ—KØÞH
ÈH
ˆKŒËšH
ˆŽLËH
ˆŽKH
ˆKŒÍ—KˆØÞH
ÈH
ˆKNšH
ˆŽMH
ˆŽM‹H
ˆK—KØÞH
ÈH
ˆKŽMKšH
ˆŽLËH
ˆŽMH
ˆK—KØÞH
ÈH
ˆ‹ŒÍKšH
ˆŽH
ˆŽ‹H
ˆKŒKˆØÞH
ÈH
ˆ‹‹šH
ˆM‹H
ˆMH
ˆŽ—KØÞH
ÈH
ˆ‹Ž‹šH
ˆŒKH
ˆŒKH
ˆŒMWK›X\
HOˆÜVÌKVÌWKVÌ—KVÌ×H
ˆ
ˆÈŽMHˆJKVÍH
ˆ
ˆÈŽMÈˆJKVÍWH
ˆ
ˆÈŽMˆˆJKŽMWJNÂˆÛÛœÝÈHÜXËšZ\”Ý[H	ÜÚÜ	Ë\ÒZ\ˆHÈOOH	Ø˜[	È	‰ˆH\ÜXËšZ\‹™X\™HˆÈ	Û›Û™IÈˆ
ÜXË˜™X\™	Û›Û™IÊNÂˆËÈÚ\™HHZ\ˆÜ›ÝÜËžHH[™ÛH›Ý[™HXY
HHZYHÙˆHœ›ÝËHHH˜\JNˆH›Ü™ZXYBˆËÈÛÜ›™\œÈÙˆH[\\ËHÚYX\›ˆ[ˆœ›ÛÙˆHX\‹Ý™\ˆHX\‹ÝÛˆÈH˜\KˆZYÚÈ[ˆXY[š]Ë‚ˆÛÛœÝZ\’Ù^\ÈHZÝ\™JÖÌ‹ŒWKË‹‹ŒM×KÌKŒ‹ŒKÌKŒ‹KMWKÌKŒÎKŒÍ—KÌK‹KŒ—KÌKŽMKKKÌ‹‹KŒ—KÌËŒMM‹ŽWJNÂˆÛÛœÝY[[ÈH›ˆOˆÈÛÛœÝHH™]ÈX\

NÈ™]\›ˆOˆÈ]ˆHK™Ù]

NÈYˆ
ˆOOH[™Yš[™Y
HKœÙ]
ˆH›Š
JNÈ™]\›ˆŽÈNÈNÂˆÛÛœÝZ\›[™HHY[[ÊOˆZ\’Ù^\ÊX]˜XœÊX]˜][ŒŠX]œÚ[Š
KX]˜ÛÜÊ
JJJVÌWH
È
ˆÈŒˆ
JNÂˆËÈÝÈ˜\ˆHÚ[\È[ˆHZ\ˆ
ÈKHÛÙYÙHÛÈ]HÛÛÝ\ˆ[™H\˜YH[ŠBˆÛÛœÝZ\ÛÝˆH
JHOˆ\ÒZ\ˆÈZÝ\
Z\›[™J
HHŒKZ\›[™J
H
ÈŒKJHˆÂˆËÈH™X\™ˆ\ÈH[™Hœ›ÛHH[Ý\ÝXÚH[™\ˆH›ÜÙHÝ™\ˆHÚYZÜÈÈHÚYX\›œËÚ]H\È˜\™K‚ˆÛÛœÝ™X\™Ù^\ÈHZÝ\™JÖÌÍKËŒÍKÌWKËŒ‹ŽKËŽL‹ŽNKÌKŒ‹KŒÍ—KÌKKKKÌKÍKKŒ—WJNÂˆÛÛœÝ™X\™ÛÝˆH
JHOˆÂˆYˆ
™X\™OOH	Û›Û™IÊH™]\›ˆÂˆÛÛœÝHX]˜XœÊX]˜][ŒŠX]œÚ[Š
KX]˜ÛÜÊ
JJK^HX]˜XœÊ
NÂˆYˆ
ˆKŽHHˆKJH™]\›ˆÂˆÛÛœÝÜH™X\™Ü

NÂˆÛÛœÝ\ÒHŒH
ˆX]œÜ\
X]›X^
HH
^ÈŒŽJH
ˆ
^ÈŒŽJJJNÂˆ™]\›ˆZÝ\
Ü
ÈŒÜHŒJH
ˆZÝ\
KŽKK‹
H
ˆZÝ\
\ÒHŒK\Ò
ÈŒKX]˜XœÊHHLŠJNÂˆNÂˆÛÛœÝ™X\™ÜHY[[ÊOˆ™X\™Ù^\ÊX]›Z[ŠKÍK
JVÌWJNÂˆÛÛœÝ™X\™H™X\™OOH	ÜÚÜ	ÈÈŒHˆ™X\™OOH	Û›Û™IÈÈˆŒNÂˆÂˆÛÛœÝHZÙ
ËXYËXY[™ËÜ™[YYŽˆ
JHOˆÂˆÛÛœÝÈHX]˜ÛÜÊ
KHHÈKHH
HÞJHÈKÈHZÝ\
KÊNÂˆ]HÈˆÈZ]š[™Ñ˜XÙJKYŠH
ˆH
ˆÈ
ˆ˜XÙRÈˆÂˆÛÛœÝÈHZ\ÛÝŠJNÂˆYˆ
ÊH
ÏHÈ
ˆ
ÈOOH	ØÝ\›IÈÈŒˆ
ÈŒÈ
ˆX]œÚ[Š
ˆJH
ˆX]œÚ[ŠH
ˆŒŠHˆŒJH
ˆZÝ\
Z\›[™J
KZ\›[™J
H
ÈŒMKJNÂˆÛÛœÝ˜ÈH™X\™ÛÝŠJNÂˆYˆ
˜ÊH
ÏH˜È
ˆ™X\™
ˆ
H
ÈŒÈ
ˆX]œÚ[Š
ˆÌ
ÈH
ˆM
JNÂˆ™]\›ˆÂˆ_JNÂˆËÈHÛÛÝ\œÈÙˆH˜XÙKÚ[žHÚ[ˆ^Y\È
YËÚ]K\š\ÊKœ›ÝÜË\Ë›ÜÝš[ËH]HÛÛÝ\ˆÛˆBˆËÈÚYZÜÎÈHZ\ˆ[™H™X\™Ú]ÛÙYÙ\È
HÚÜ™X\™]ÈHÚÚ[ˆÚÝÈ›ÝYÚ
BˆÛÛœÝ^YPÈH[Š	ÈÌ˜LXŒL‰ÊKÚ]HH[Š	ÈØÎX˜ØN	ÊK\ÚH[Š	ÈÌXLLŒÉÊK\ÈHZ^
ÚÚ[‹[Š	ÈÎMÎ	ÊKŒÍ
NÂˆÛÛœÝØ\›HHZ^
ÚÚ[‹[Š	ÈØMLÙIÊKŒLŠKÚYHH[JÚÚ[‹Î
NÂˆÛÛœÝ˜XÙPÛÛH
JHOˆÂˆÛÛœÝÈHX]˜ÛÜÊ
K^HX]˜XœÊ
NÂˆ]ÛÛHÚÚ[ŽÂˆYˆ
ÈˆŒŠHÂˆÛÛœÝœ›ÛHZÝ\
Œ‹ÊNÂˆÛÛHZ^
ÛÛØ\›Kœ›Û
ˆZ™[
^‹ŒŠH
ˆZ™[
KŽMKŒŒŠJNÈËÈHÚYZÜÂˆÛÛHZ^
ÛÛÚYKœ›Û
ˆŒÍH
ˆZ™[
^KŒŠH
ˆZ™[
KKŒ
JNÈËÈH›ÛÙˆH\\ˆYˆÛÛHZ^
ÛÛÚYKœ›Û
ˆˆ
ˆZ™[
^ŒKŒJH
ˆZ™[
KÎKŒÊJNÈËÈH›ÜÝš[ÂˆËÈH\Ë[™H[™H™]ÙY[ˆ[BˆÛÛœÝHŒÍH
ˆX]œÜ\
X]›X^
HH
^ÈŒŠH
ˆ
^ÈŒŠJJNÂˆÛÛHZ^
ÛÛ\Ëœ›Û
ˆZÝ\
KŒL‹ŒL‹HX]˜XœÊHHLMHHŒLˆ
ˆX]œÚYÛŠHHLMJJJJNÂˆÛÛHZ^
ÛÛÚYKœ›Û
ˆÈ
ˆZ™[
KLMKŒLŠH
ˆZÝ\
ŒŽKŒ‹^
JNÂˆËÈH^YNˆ[ˆ[[Û™™]ÙY[ˆHYËH[›™\ˆÛÜ›™\ˆÝÎÈH\š\È[™\ˆH\\ˆYÈH\Ú\ÂˆÛÛœÝHH
^HJHÈŒNK]HHX]˜XœÊJNÂˆYˆ
]HKŒÊHÂˆÛÛœÝÈHX]›X^
HHH
ˆJKUHHKŒÈ
ÈŒH
ˆX]œÝÊËÊH
ÈŒLˆ
ˆKSHKŒÈHŒH
ˆX]œÝÊËŽJH
ÈŒˆ
ˆNÂˆÛÛœÝ[‘^YHHZÝ\
ŒM‹X]›Z[ŠUHHKHHS
JH
ˆZÝ\
KŽ]JNÂˆÛÛœÝ\š\ÈHZÝ\
ŒŒŒ‹X]š\Ý
^HKHHKŒÌJJNÂˆÛÛHZ^
ÛÛZ^
Ú]K^YPË\š\ÊKœ›Û
ˆ[‘^YJNÂˆÛÛHZ^
ÛÛ\Úœ›Û
ˆŽH
ˆZ™[
HHUKŒŒMŠH
ˆZÝ\
KŒL‹ŽK]JJNÂˆBˆËÈHœ›ÝÜÎˆXÚÈ]H[›™\ˆ[™[›š[™ÈÝ]Ø\™
Ù\ÛˆHÚ]™[ˆXY
BˆYˆ
ÜXËšZ\ŠHÂˆÛÛœÝ–HHKMˆ
ÈŒ
ˆX]œÚ[ŠX]”H
ˆX]›X^
X]›Z[ŠK
^HŒJHÈŽJJJKÌˆHŒLˆHŒˆ
ˆZÝ\
Œ‹Ž^
NÂˆÛÛHZ^
ÛÛ[JZ\‹Ž
Kœ›Û
ˆZ™[
K–KÌŠH
ˆZÝ\
ŒKŒMË^
H
ˆZÝ\
ŽÌ‹^
JNÂˆBˆBˆÛÛœÝ˜ÈH™X\™ÛÝŠJNÂˆYˆ
˜ÊHÛÛHZ^
ÛÛ™X\™Ë˜È
ˆ
™X\™OOH	ÜÚÜ	ÈÈÎˆŽMŠJNÂˆÛÛœÝÈHZ\ÛÝŠJNÂˆYˆ
ÊHÛÛHZ^
ÛÛZ\‹ÊNÂˆ™]\›ˆÛÛÂˆNÂˆZÚY]
\ËšXY™ÜšYØ^\Îˆ

HOˆÌÞH
ÈH
ˆKŒËšK˜ÛÛˆ
‹JHOˆÂˆÛÛœÝHH›Y]VÚ—VÚWNÂˆ™]\›ˆ˜XÙPÛÛ
VÌKVÌWHÈK
VÌ—HHÞJHÈJNÂˆKÛ™Nˆ
‹JHOˆÈÛÛœÝHH
›Y]VÚ—VÚWVÌ—HHÞJHÈKÈHX]˜ÛÜÊ›Y]VÚ—VÚWVÌJNÈ™]\›ˆÈKŒˆÈŽMˆˆHHŒH
ˆZ™[
KŒ‹ŒMJNÈ_JNÂˆËÈHX\œÂˆ›Üˆ
ÛÛœÝÈÙˆËLKWJHÂˆÛÛœÝZÈHÖØÞH
ÈH
ˆŽNÈ
ˆH
ˆŽKšHH
ˆŒKH
ˆŒKH
ˆŒH
ˆŒKØÞH
ÈH
ˆKŒL‹È
ˆH
ˆŽMKšHH
ˆŒ‹H
ˆŒH
ˆŒM‹H
ˆŒM—KØÞH
ÈH
ˆKŒÎÈ
ˆH
ˆŽNKšHH
ˆŒKH
ˆŒKH
ˆŒ‹H
ˆŒ—KØÞH
ÈH
ˆK‹È
ˆH
ˆŽNšHH
ˆŒL‹H
ˆŒH
ˆŒM‹H
ˆŒM—KØÞH
ÈH
ˆKÌ‹È
ˆH
ˆŽLËšHH
ˆŒL‹H
ˆŒËH
ˆŒ‹H
ˆŒ—WNÂˆÛÛœÝHHZÙ
ZËZ˜[™ÙJZÖÌVÌKZÖÍVÌKŠKZš[™ÊL
KÜ™[YYŽˆ

HOˆKŒ
ˆH
ˆZ™[
ÞH
ÈH
ˆKŒÍ‹H
ˆŒN
H
ˆX]›X^
X]˜ÛÜÊHÈ
ˆKŒŠJ_JNÂˆÛÛœÝÛÝ™\™YH
ÜXËšXYOOH	Ý™Z[	È
\ÒZ\ˆ	‰ˆ
ÈOOH	ÛÛ™ÉÈ
ˆ	‰ˆÈOOH	Ø[‰ÊJJJNÂˆYˆ
XÛÝ™\™Y
HZÚY]
\ËšXYK™ÜšYØ^\ÎˆK˜^\ËÛÛÜŽˆ[JÚÚ[‹ŽMJ_JNÂˆYˆ
š™]Ù[	‰ˆŠHZX™P[Û™Ê\ËšXYÖÜÈ
ˆH
ˆKŒÞH
ÈH
ˆŽL‹šHH
ˆŒ—KÜÈ
ˆH
ˆKŒ‹ÞH
ÈH
ˆËšHH
ˆŒ—WKÈOˆŒŽ
ÈŒÍH
ˆZ™[
ËKŒÊK[Š	ÈÙØNØÉÊKŠNÂˆBˆËÈÛ™ÈZ\ˆÈHÚÝ[\œËHÛ›Ý]H˜\KHÛ™ÈÜˆ›ÜšÙY™X\™ˆÛÛœÝH\ËšXYÂˆYˆ
\ÒZ\ˆ	‰ˆÈOOH	ÛÛ™ÉÊHÂˆÛÛœÝÈHÖØÞHHH
ˆŽKšHH
ˆËH
ˆŽMKH
ˆŒËH
ˆMK×KØÞH
ÈH
ˆŒËšHH
ˆKH
ˆKŒ‹H
ˆH
ˆŽŽKØÞH
ÈH
ˆKšHH
ˆŒËH
ˆKŒH
ˆËH
ˆKŒKŽWWNÂˆÛÛœÝHZÙ
ËZ˜[™ÙJÖÌVÌKÖÌ—VÌK
KZš[™ÊŒ
KÜ™[YYŽˆ

HOˆŒˆ
ˆX]œÚ[Š
ˆN
_JNÂˆZÚY]
™ÜšYØ^\Îˆ˜^\ËÙ[ˆ
‹JHOˆX]˜ÛÜÊZš[™ÊŒ
VÚWJHˆŒˆÈ[ˆZ\ŸJNÂˆBˆYˆ
\ÒZ\ˆ	‰ˆÈOOH	Ø[‰È	‰ˆJÜXË˜[^Ø[È	‰ˆÜXËšXYOOIÝ™Z[	ÊJHÂˆÛÛœÝšÈHÖØÞH
ÈH
ˆKŒ‹šHH
ˆKKH
ˆŒKH
ˆŒKH
ˆŒWKØÞH
ÈH
ˆKKšHH
ˆKŒ‹H
ˆ‹H
ˆŒÌ‹H
ˆŒ×KØÞH
ÈH
ˆKŽKšHH
ˆK‹H
ˆ‹H
ˆŒÌ‹H
ˆŒ×KØÞH
ÈH
ˆ‹ŒKšHH
ˆKKH
ˆŒKH
ˆŒKH
ˆŒWWNÂˆÛÛœÝ“HZÙ
šËZ˜[™ÙJšÖÌVÌKšÖÌ×VÌKŠKZš[™ÊLŠKÜ™[YYŽˆ

HOˆŒˆ
ˆX]œÚ[Š
ˆˆ
È
ˆL
_JNÂˆZÚY]
“™ÜšYØ^\Îˆ“˜^\ËÛÛÜŽˆZ\ŸJNÂˆËÈH\[™È[ˆHZYHÙˆHZ\‚ˆZX™P[Û™ÊZ˜[™ÙJŒKK
K›X\
HOˆÌÞH
ÈH
ˆ
‹ÎHŒH
ˆH
ˆJKš
ÈH
ˆ
KŒHJWJKŒL‹[JÚÚ[‹ŽJK
NÂˆBˆYˆ
™X\™OOH	ÛÛ™ÉÈ™X\™OOH	Ù›ÜšÙY	È™X\™OOH	Ù[	ÊHÂˆÛÛœÝ[ˆH™X\™OOH	Ù[	ÈÈŒÍHˆKŒÂˆ›Üˆ
ÛÛœÝÈÙˆ™X\™OOH	Ù›ÜšÙY	ÈÈËLKWHˆÌJHÂˆÛÛœÝšÈHÖØÞHHH
ˆ[‹È
ˆH
ˆŒŒ‹š
ÈH
ˆŒ‹H
ˆ
ÈÈŒLˆˆŒŠKH
ˆŒL‹H
ˆŒL—KØÞHHH
ˆ[ˆ
ˆÈ
ˆH
ˆŒMš
ÈH
ˆÎH
ˆ
ÈÈŒŒˆˆ
KH
ˆŒ‹H
ˆŒ—KØÞH
ÈH
ˆŒKš
ÈH
ˆÌ‹H
ˆMKH
ˆŒŽH
ˆŒŽWNÂˆÛÛœÝ“HZÙ
šËZ˜[™ÙJšÖÌVÌKšÖÌ—VÌKŠKZš[™ÊLŠKÜ™[YYŽˆ

HOˆŒMH
ˆX]œÚ[Š
ˆH
È
ˆŒ
_JNÂˆZÚY]
“™ÜšYØ^\Îˆ“˜^\ËÛÛÜŽˆ™X\™ßJNÂˆBˆBˆËÈ[™ÜÈÛÜ›ˆÛˆHXYˆÛÛœÝHÜXËšXYÈH[ŠÜXËšXYÛÛ	ÈÙÙ˜™IÊNÂˆÛÛœÝÛYHH
š\ÙKËÛÛÈHßJHOˆÂˆÛÛœÝÈHZ˜[™ÙJË™œ›ÛHÏÈKŽMK‹Ž
Èš\ÙKÊK›X\
HOˆÞH
ÈH
ˆJNÂˆÛÛœÝÈHË™š[\ŠHOˆVÌHˆÞH
ÈH
ˆK
K›X\
HOˆÜVÌKVÌWKVÌ—HHH
ˆ
Ë˜˜XÚÈ
KVÌ×H
ˆËVÍH
ˆËVÍWH
ˆËVÍ—WJNÂˆËœ\Ú
ØÞH
ÈH
ˆ
‹Ž
Èš\ÙJKšHH
ˆ
Ë˜˜XÚÈ
KH
ˆŒL‹H
ˆŒL‹H
ˆŒL‹ŽMWJNÂˆÛÛœÝHZÙ
ËËZš[™ÊËœÚY\ÈŒ
KÜ™[YYŽˆËœ™[YYŸJNÂˆZÚY]
™ÜšYØ^\Îˆ˜^\ËÛÛÜŽˆÛÛJNÂˆNÂˆYˆ
OOH	Ý™Z[	ÊHÂˆËÈH™Z[ÜˆH[H˜]ÛˆÝ™\ˆHXYˆ›Ý[™HXYÜ[ˆ]H˜XÙK˜[[™ÈÛÈHÚÝ[\œÂˆÛÛœÝšÈHÖØÞHHH
ˆK‹šHH
ˆŒËH
ˆKÍKH
ˆKŒKH
ˆK‹ŽWKØÞHHH
ˆšHH
ˆŒKH
ˆKŒKH
ˆKŒL‹H
ˆKMKŽWKØÞH
ÈH
ˆŽKšH
ˆKŒ‹H
ˆKŒ‹H
ˆKL‹ŽL—KˆØÞH
ÈH
ˆKŽKšH
ˆKŒH
ˆKŒ‹H
ˆKL‹ŽL—KØÞH
ÈH
ˆ‹KšH
ˆŽKH
ˆŽL‹H
ˆKŒËŽL—KØÞH
ÈH
ˆ‹ŽNšH
ˆŒ‹H
ˆŒ‹H
ˆŒËŽMWWNÂˆÛÛœÝÈHZ˜[™ÙJšÖÌVÌKšÖÍWVÌKMŠK[™ÈHZš[™ÊÍŠNÂˆÛÛœÝ“HZÙ
šËË[™ËÜ™[YYŽˆ

HOˆŒH
ˆX]œÚ[Š
ˆLJH
ˆX]›X^

ÞH
ÈHH
HÈ
H
ˆŠJ_JNÂˆZÚY]
“™ÜšYØ^\Îˆ

HOˆÌÞH
ÈH
ˆKŒ‹šKÙ[ˆ
‹JHOˆÂˆÛÛœÝH[™ÖÚWH
ÈX]”HÈÍ‹HH

ÖÚ—H
ÈÖÚˆ
ÈWJHÈˆHÞJHÈKÈHX]˜ÛÜÊ
NÂˆYˆ
ÈˆMH	‰ˆHˆKŒH	‰ˆH‹ŒÍJH™]\›ˆ[ÈËÈH˜XÙHÝ^\ÈÜ[‚ˆYˆ
ÈˆÌˆ	‰ˆHHKŒJH™]\›ˆ[Âˆ™]\›ˆ
ˆ	HHOOH	‰ˆÈˆŒÊHÈ[JËŽJHˆÎÂˆ_JNÂˆH[ÙHYˆ
OOH	ÚÛÛZ	ÊHÂˆËÈH™[Ø\›Ý[™Y[™X[š[™È˜XÚÂˆÛÛœÝÚÈHÖØÞH
ÈH
ˆKŽKšHH
ˆŒKH
ˆKŒKH
ˆKŒH
ˆKMKŽMWKØÞH
ÈH
ˆ‹KšHH
ˆŒ‹H
ˆKŒ‹H
ˆŽNH
ˆKŒÎŽMWKØÞH
ÈH
ˆËŒËšHH
ˆKH
ˆËH
ˆŒ‹H
ˆŽŽMWKØÞH
ÈH
ˆËŽKšHH
ˆŽKH
ˆŒKH
ˆŒŒ‹H
ˆŒKŽMWWNÂˆÛÛœÝÓHZÙ
ÚËZ˜[™ÙJÚÖÌVÌKÚÖÌ×VÌK
KZš[™ÊŒ
JNÂˆZÚY]
Ó™ÜšYØ^\ÎˆÓ˜^\ËÙ[ˆ
ŠHOˆˆOOHÈ[JËŽJHˆßJNÂˆH[ÙHYˆ
OOH	Ú[Y]	ÊHÂˆÛYJŒNKŒMËËÙœ›ÛNˆKŸJNÂˆÛÛœÝšÈHÖØÞH
ÈH
ˆŽKšHH
ˆKH
ˆKŒMKH
ˆŒKH
ˆK‹ŽWKØÞH
ÈH
ˆKšHH
ˆŒ‹H
ˆKŒH
ˆŒ‹H
ˆKKŽWWNÂˆÛÛœÝ“HZÙ
šËÛšÖÌVÌKšÖÌWVÌWKZš[™ÊŒŠJNÈZÚY]
“™ÜšYØ^\Îˆ“˜^\ËÙ[ˆ
‹JHOˆX]˜ÛÜÊZš[™ÊŒŠVÚWJHˆKŒHÈ[ˆ[JËŽLŠ_JNÂˆ›Üˆ
ÛÛœÝÈÙˆËLKWJHZX™P[Û™ÊÖÜÈ
ˆH
ˆKŒÞH
ÈH
ˆKËš
ÈH
ˆŒWKÜÈ
ˆH
ˆŽNÞH
ÈH
ˆ‹š
ÈH
ˆŒWWKŒK[JËŽMJKŠNÂˆZX™P[Û™ÊZ˜[™ÙJLKŒËKŒËL
K›X\
HOˆÓX]œÚ[ŠJH
ˆH
ˆKŒ‹ÞH
ÈH
ˆ‹ŒKš
ÈX]˜ÛÜÊJH
ˆH
ˆKŒ—JKŒ[JËKŒJKJNÂˆH[ÙHYˆ
OOH	ÚXY˜[™	ÈOOH	Ù›ÛY˜[™	ÊHÂˆÛÛœÝÈHZš[™ÊÌ
K›X\
OˆÈÛÛœÝÈHZÙXÊZÝ\™JÊKÞH
ÈH
ˆ‹ŒMJKØK—HHZÙXÝ[ÛŠË
NÈ™]\›ˆØH
ˆKŒÞH
ÈH
ˆ‹ŒMKš
Èˆ
ˆKŒNÈJNÈËœ\Ú
ÖÌJNÂˆZX™P[Û™ÊËOOH	Ù›ÛY˜[™	ÈÈŒHˆŒKËŠNÂˆH[ÙHYˆ
OOH	Ý\˜˜[‰ÊHÂˆ›Üˆ
]ÈHÈÈÎÈÊÊÊHÈÛÛœÝHHÞH
ÈH
ˆ
‹ŒH
ÈÈ
ˆŒŠKÈHZš[™ÊŽ
K›X\
OˆÈÛÛœÝÈHZÙXÊZÝ\™JÊKX]›Z[ŠKÞH
ÈH
ˆ‹ŠJKØK—HHZÙXÝ[ÛŠË
KHHKŒLˆHÈ
ˆŒÈ™]\›ˆØH
ˆKH
ÈŒ
ˆX]œÚ[Š
ˆˆ
ÈÊKš
Èˆ
ˆWNÈJNÈËœ\Ú
ÖÌJNÈZX™P[Û™ÊËŒLK[JËHHÈ
ˆŒ
KÊNÈBˆÛYJŒKŽKËÙœ›ÛNˆ‹ŒßJNÂˆH[ÙHYˆ
OOH	ØØ\	ÊHÛYJŒ‹KŒLËËÙœ›ÛNˆˆÈKÈˆ‹Œ˜XÚÎˆˆÈŒMHˆJNÂˆ[ÙHYˆ
OOH	Û[Ù]\ÉÊHÈÛÛœÝZÌˆHÖØÞH
ÈH
ˆ‹ŒËšHH
ˆŒKH
ˆŽKH
ˆŽKH
ˆKŒ‹ŽMWKØÞH
ÈH
ˆËŽKšHH
ˆŒKH
ˆKŒH
ˆKŒH
ˆKŒ‹ŽMWWNÈÛÛœÝSHZÙ
ZÌ‹Z˜[™ÙJZÌ–ÌVÌKZÌ–ÌWVÌKÊKZš[™ÊŒ
JNÈZÚY]
S™ÜšYØ^\ÎˆS˜^\ËÛÛÜŽˆßJNÈBˆYˆ
ÜXËœ›ÜÏËš[˜ÛY\Ê	Ú˜\’XY	ÊJHÈÛÛœÝšÈHÖØÞH
ÈH
ˆ‹ŽšH
ˆH
ˆH
ˆKØÞH
ÈH
ˆËKšH
ˆKŒKH
ˆKŒKH
ˆKŒWKØÞH
ÈH
ˆ‹šH
ˆKŒKH
ˆKŒKH
ˆKŒWKØÞH
ÈH
ˆKŒËšH
ˆKH
ˆKH
ˆWKØÞH
ÈH
ˆKËšH
ˆKH
ˆKH
ˆWWNÈÛÛœÝ“HZÙ
šËZ˜[™ÙJšÖÌVÌKšÖÍVÌKL
KZš[™ÊMŠJNÈZÚY]
“™ÜšYØ^\Îˆ“˜^\ËÛÛÜŽˆ[Š	ÈØN˜M	Ê_JNÈBˆYˆ
ÜXËœ›ÜÏËš[˜ÛY\Ê	Ø˜\ÚÙ]XY	ÊJHÈÛÛœÝšÈHÖØÞH
ÈH
ˆ‹ŽšH
ˆKŒH
ˆKŒH
ˆKŒKØÞH
ÈH
ˆËKšH
ˆKŽKH
ˆKŽKH
ˆKŽWKØÞH
ÈH
ˆËËšH
ˆKŽMKH
ˆKŽMKH
ˆKŽMWWNÈÛÛœÝ“HZÙ
šËZ˜[™ÙJšÖÌVÌKšÖÌ—VÌK
KZš[™ÊN
JNÈZÚY]
“™ÜšYØ^\Îˆ“˜^\ËÙ[ˆ
‹JHOˆ[J[Š	ÈØŽXMŒ‰ÊK
H
ÈŠH	HˆÈŽHˆKŒJ_JNÈBˆYˆ
š™]Ù[	‰ˆˆ	‰ˆÜXËšXYOOH	Ý™Z[	ÊHZX™P[Û™Ê\Ë›™XÚËZ˜[™ÙJLKŽKKŽKM
K›X\
HOˆÓX]œÚ[ŠJH
ˆŒÍŒHHŒLˆ
ˆX]˜ÛÜÊHÈŠKKŒ
ÈX]˜ÛÜÊJH
ˆŒ×JKŒ‹[Š	ÈØÎXL	ÊKJNÂˆBˆËÈKKKKKKKKKKKKKKKH\›\È[™[™ÈKKKKKKKKKKKKKKKBˆÛÛœÝÛY]™HHœÛY]™H	ÛÛ™ÉËÝY™ˆH˜ÝY™ˆÈ[Š˜ÝY™ŠHˆ[\›TˆH
ˆÈŒˆŒŽ
H
ˆÎÂˆÛÛœÝÛY]™PÈH\›[ÜˆÈ[šXÈˆ[šXÎÂˆ›Üˆ
ÛÛœÝÚË×HÙˆÖÌLWKÌKWWJHÂˆÛÛœÝHH\›UVÚ×KÈH\›SÚ×NÂˆÛÛœÝÛÝ™\•HHÛY]™HOOH	Û›Û™IÈ	‰ˆX˜\™KX[P\›HHÝOOH	ÙXYÉÈ	‰ˆÈOOHH	‰ˆX[NÂˆËÈ\\ˆ\›NˆH[X‹[™HÛY]™HÝ™\ˆ]ˆÛÛœÝZÈHÖËKŒN‹\›Tˆ
ˆŽ‹\›Tˆ
ˆŽ‹\›Tˆ
ˆŽWKËKŒK\›Tˆ
ˆKŒ‹\›Tˆ
ˆKŒ\›Tˆ
ˆŽNKËKŒËKŒ‹\›Tˆ
ˆKŒL‹\›Tˆ
ˆKŒ\›Tˆ
ˆKŒ—KËŒKŒË\›Tˆ
ˆKŒ\›Tˆ
ˆKŒ‹\›Tˆ
ˆKŒKˆËŒNKKŒ\›Tˆ
ˆŽ\›Tˆ
ˆÎ\›Tˆ
ˆÎKËŒŽKŒ\›Tˆ
ˆŒÎ\›Tˆ
ˆŒÍ‹\›Tˆ
ˆŒÍ—KËŒËKŒ\›Tˆ
ˆŒK\›Tˆ
ˆŒK\›Tˆ
ˆŒWWNÂˆÛÛœÝSHZÙ
ZËË‹‹›Z˜[™ÙJKŒN‹ŒŠKŒL‹ŒNKŒŒŽŒ×KZš[™ÊLŠJNÂˆZÚY]
KS™ÜšYØ^\ÎˆS˜^\ËÛÛÜŽˆÛÝ™\•H	‰ˆÛY]™HOOH	ÛÛ™ÉÈÈÛY]™PÈˆÚÚ[ŸJNÂˆYˆ
ÛÝ™\•H	‰ˆÛY]™HOOH	ÛÛ™ÉÊHÂˆÛÛœÝÞHHÛY]™HOOH	Ù[›ÝÉÈÈKŒMˆˆKŒÚÈHÖÜÞKŒ‹\›Tˆ
ˆKË\›Tˆ
ˆKÍK\›Tˆ
ˆK—KËKŒË\›Tˆ
ˆKK\›Tˆ
ˆK\›Tˆ
ˆKKËŒKŒË\›Tˆ
ˆKŒÌ‹\›Tˆ
ˆKŒË\›Tˆ
ˆKŒ×KˆËŒ‹KŒ\›Tˆ
ˆKŒ\›Tˆ
ˆŽM‹\›Tˆ
ˆŽM—KËŒÍ‹KŒ\›Tˆ
ˆK\›Tˆ
ˆ‹\›Tˆ
ˆ—KËŒÎKKŒ\›Tˆ
ˆŒ‹\›Tˆ
ˆŒ‹\›Tˆ
ˆŒ—WNÂˆÛÛœÝÓHZÙ
ÚËË‹‹›Z˜[™ÙJÞKŒ
KŒNŒ‹ŒÌ‹ŒÍ‹ŒÎWKZš[™ÊM
KÜ™[YYŽˆ

HOˆŒˆ
ˆX]œÚ[Š
ˆJH
ˆZÝ\
ŒËŒ
_JNÂˆZÚY]
KÓ™ÜšYØ^\ÎˆÓ˜^\ËÙ[ˆˆOˆˆOOH	‰ˆÝY™ˆÈÝY™ˆˆÛY]™PßJNÂˆBˆYˆ
X[P\›JHÂˆÛÛœÝZÌÈHÖËKŒMKŒŒ‹\›Tˆ
ˆKŽK\›Tˆ
ˆKŽK\›Tˆ
ˆKŽWKËKŒK\›Tˆ
ˆKË\›Tˆ
ˆK‹\›Tˆ
ˆK—KËŒKKŒ\›Tˆ
ˆKK\›Tˆ
ˆK‹\›Tˆ
ˆK—KˆËŒËKŒK\›Tˆ
ˆKŒL‹\›Tˆ
ˆKŒ‹\›Tˆ
ˆKŒ—KËŒKKŒK\›Tˆ
ˆK\›Tˆ
ˆ‹\›Tˆ
ˆ—KËŒKŒK\›Tˆ
ˆŒË\›Tˆ
ˆŒË\›Tˆ
ˆŒ×WNÂˆÛÛœÝSHZÙ
ZÌËË‹‹›Z˜[™ÙJKŒMKŒKJKŒŒ‹ŒËŒÍËŒKŒKZš[™ÊM
KÜ™[YYŽˆ

HOˆŒÈ
ˆX]œÚ[Š
ˆ
ÈJH
ˆZÝ\
ŒÍKŒ
_JNÂˆZÚY]
KS™ÜšYØ^\ÎˆS˜^\ËÛÛÜŽˆX[_JNÂˆBˆËÈ›Ü™X\›BˆÛÛœÝšÈHÖËKŒM‹Œ\›Tˆ
ˆŒ‹\›Tˆ
ˆMK\›Tˆ
ˆMWKËKŒKŒË\›Tˆ
ˆŽ‹\›Tˆ
ˆÎ\›Tˆ
ˆÍ—KËKŒŒK\›Tˆ
ˆŽL‹\›Tˆ
ˆŽK\›Tˆ
ˆŽ—KËŒK\›Tˆ
ˆŽ‹\›Tˆ
ˆŽ\›Tˆ
ˆŽWNÂˆÛÛœÝÛ™ÈHÛY]™HOOH	ÛÛ™ÉÈ	‰ˆX˜\™NÂˆÛÛœÝ“HZÙ
Û™ÈÈšË›X\
HOˆÜVÌKVÌWKVÌ—KVÌ×H
ˆKŒNVÍH
ˆKŒNVÍWH
ˆKŒNJHˆšËZ˜[™ÙJKŒM‹ŒKÊKZš[™ÊLŠJNÂˆZÚY]
Ë“™ÜšYØ^\Îˆ“˜^\ËÙ[ˆˆOˆÛ™ÈÈ
ÝY™ˆ	‰ˆˆHHÈÝY™ˆˆÛY]™PÊHˆÚÚ[ŸJNÂˆËÈH[™ˆ[HÝØ\™HYÚš[™Ù\œÈ˜]ÛˆÙÙ]\ˆ[™ÛYÚHÝ\›YH[Xˆ[ˆœ›ÛˆÛÛœÝÌˆHÖËKŒL‹\È
ˆŒŒŒŒËŒËŽWKËKŒŒÎ\È
ˆŒŒËŒKŒMËŒM‹ŽWKËKŒŒK\È
ˆŒ‹ŒŒLKŒŒ‹ŒŒKŽWKËKŒNŒKŒL‹ŒŒŒ‹ŽWKËKŒM‹ŒLMKŒŒKŒNKŽWKËKŒM‹Œ‹ŒLKŒM‹ŒMKŽMWWNÂˆÛÛœÝHZÙ
Ì‹›X\
HOˆÜVÌKVÌWKVÌ—KVÌ×H
ˆÈ
ˆ
ˆÈŽHˆJKVÍH
ˆÈ
ˆ
ˆÈŽHˆJKVÍWH
ˆÈ
ˆ
ˆÈŽHˆJKVÍ—WJKZ˜[™ÙJKŒL‹KŒM‹JKZš[™ÊLŠJNÂˆZÚY]
Ë™ÜšYØ^\Îˆ˜^\ËÛÛÜŽˆÚÚ[ŸJNÂˆÛÛœÝÈHÖËKŒŒK\È
ˆŒ‹ŒËŒKŒKŒWKËKŒNK\È
ˆŒËŒ‹ŒËŒËŒ×KËKŒMK\È
ˆŒŒNŒKŒKŒWWNÂˆÛÛœÝHZÙ
ËZ˜[™ÙJKŒŒKKŒMK
KZš[™Ê
JNÈZÚY]
Ë™ÜšYØ^\Îˆ˜^\ËÛÛÜŽˆ[JÚÚ[‹ŽMÊ_JNÂˆBˆËÈKKKKKKKKKKKKKKKHYÜÈ[™™Y]KKKKKKKKKKKKKKKBˆÛÛœÝÚÙHH™›ÛÝ	ÜØ[™[	Ë›ÛÝÈH[Š™›ÛÝÛÛ	ÈÍ˜L™IÊK›ÛÝÈH[ŠÜXË˜›ÛÝÈ™›ÛÝÛÛ	ÈÍLÍŒ	ÊNÂˆ›Üˆ
ÛÛœÝÚË×HÙˆÖÌLWKÌKWWJHÂˆÛÛœÝHHYÕVÚ×KÈHYÓÚ×KˆHH]›Ý\Ù\œÎÂˆÛÛœÝˆH
ˆÈŒLˆˆŒMŠH
ˆÎÂˆÛÛœÝÌˆHÖËKŒKŒˆ
ˆˆ
ˆ‹ˆ
ˆŒ—KËKŒMËŒˆ
ˆŽˆ
ˆÎˆ
ˆŽKËKŒˆ
ˆŽMˆ
ˆŽMˆ
ˆŽNKÌÈ
ˆŒKŒ‹ˆ
ˆKŒ‹ˆ
ˆKŒL—KËŒKÈ
ˆŒ‹KŒˆ
ˆŽM‹ˆ
ˆŽKˆ
ˆKŒWWNÂˆÛÛœÝHZÙ
ˆÈÌ‹›X\
HOˆÜVÌKVÌWKVÌ—KVÌ×H
ˆKŒNVÍH
ˆKŒNVÍWH
ˆKŒNJHˆÌ‹Z˜[™ÙJKŒKŒK
KZš[™ÊLŠKÜ™[YYŽˆˆÈ

HOˆŒÈ
ˆX]œÚ[Š
ˆH
È
ˆ
Hˆ[JNÂˆYŠ\ÜXË˜[^Ø[Ê[ZÚY]
K™ÜšYØ^\Îˆ˜^\ËÛÛÜŽˆˆÈ›Ý\Ù\œÈˆÚÚ[ŸJNÂˆËÈÚ[ˆ
Û™YHÈ[šÛJKÚ]HØ[ˆ™Z[™ˆÛÛœÝÚÌˆHÖËKŒKKŒˆ
ˆŒÎˆ
ˆŒÎˆ
ˆ—KËKŒŒMKKŒˆ
ˆ‹ˆ
ˆˆ
ˆ—KËKŒMKKŒˆ
ˆM‹ˆ
ˆKˆ
ˆ×KËKŒËKŒKˆ
ˆ‹ˆ
ˆMKˆ
ˆÍ—KËKŒ‹KŒˆ
ˆŒ‹ˆ
ˆ‹ˆ
ˆŒ—KËŒ‹Œˆ
ˆŒ‹ˆ
ˆˆ
ˆ—WNÂˆÛÛœÝ›ÛÝÈHÚÙHOOH	Ø›ÛÝ	ÎÂˆÛÛœÝœÈHˆÈÚÌ‹›X\
HOˆÜVÌKVÌWKVÌ—KVÌ×H
ˆKH
ÈŒVÍH
ˆKH
ÈŒVÍWH
ˆKŒÈ
ÈŒJHˆÚÌŽÂˆÛÛœÝÓHZÙ
œËZ˜[™ÙJKŒKŒ‹JK›Ý\Ù\˜[™	‰ˆˆÈËK‹KŒKKŒL‹ŒL‹ŒK‹KŒ‹KŽK‹KËŒMËŽKŒWHˆZš[™ÊLŠKÜ™[YYŽˆˆÈ

HOˆŒ
ˆX]œÚ[Š
ˆ
È
ˆÌ
H
ˆZÝ\
KŒKKŒ‹
Hˆ[JNÂˆÛÛœÝ˜[™[™ÈH›Ý\Ù\˜[™	‰ˆŽÂˆZÚY]
ËÓ™ÜšYØ^\ÎˆÓ˜^\ËÙ[ˆ
‹JHOˆÂˆÛÛœÝHZ˜[™ÙJKŒKŒ‹JVÚ—NÂˆYŠÜXË˜[^Ø[È	‰ˆH
[OOIØ[šÛIÏËKŒMÎ›[OOIÛZY	ÏËKŒLN‹KŒÌŠJ\™]\›ˆ[ÂˆYŠ›ÛÝÈ	‰ˆKŒLÊ\™]\›ˆ›ÛÝÎÂˆYˆ
˜[™[™È	‰ˆ
HOOHŠJH™]\›ˆ[Š›Ý\Ù\˜[™
NÂˆ™]\›ˆˆÈ›Ý\Ù\œÈˆÚÚ[ŽÂˆ_JNÂˆYŠÜXË˜[^Ø[ÏË˜[šÛ\ÊSË™›ÛÝÝ\SËœ›[™ÝÈËÈ]›ÝY\ˆHÚ[‚ˆÛÛœÝžHHKŒÎKšÞˆHÖËKŒÍžH
ÈŒNŒNKŒMŒM‹ŽKËKŒŒ‹žH
ÈŒËŒŒŒ‹ŒŽŽWKËŒžH
ÈŒÍŒKŒ‹ŒËŽWKËŒÍKÈ
ˆŒ‹žH
ÈŒŒ‹ŒŽŒM‹Œ‹ŽWKËŒÍKÈ
ˆŒžH
ÈŒMŒÌ‹ŒKŒL‹ŽKËŒKÈ
ˆŒžH
ÈŒKŒŽŒ‹ŒŽKËŒLM‹È
ˆŒËžH
ÈŒŒM‹ŒŒ‹ŽWNÂˆÛÛœÝÛÜÙYHÚÙHOOH	ÜÚÙIÈÚÙHOOH	Ø›ÛÝ	ÎÂˆÛÛœÝ›ÛÝÙ^\ÈHÛÜÙYÈšÞ‹›X\
HOˆÜVÌH
È
VÌHˆŒHÈŒˆ
KVÌWKVÌ—KVÌ×H
ÈŒVÍH
ÈŒVÍWH
ÈŒ‹VÍ—WJHˆšÞŽÂˆÛÛœÝ“HZÙ
›ÛÝÙ^\ËZ˜[™ÙJKŒÍŒLM‹LŠKZš[™ÊLŠKØ^\Îˆ	Þ‰Ë™[YYŽˆÛÜÙYÈ[ˆ

HOˆˆŒMHÈŒLˆ
ˆX]œÚ[ŠX]œÚ[Š
H
ˆM
HˆJNÂˆZÚY]
Ë“™ÜšYØ^\Îˆ“˜^\ËÙ[ˆ
‹JHOˆÛÜÙYÈ
X]˜ÛÜÊZš[™ÊLŠVÚWJHKˆÈ[J›ÛÝËÊHˆ›ÛÝÈÈ›ÛÝÈˆ›ÛÝÊHˆ
X]˜ÛÜÊZš[™ÊLŠVÚWJHKÈÈ[JÚÚ[‹Ž
HˆÚÚ[Š_JNÂˆYˆ
ÚÙHOOH	ÜØ[™[	ÊHÂˆËÈHÛÛKHÝ˜\Ý™\ˆH[œÝ\[™›Ý[™HY[HÝ˜\™]ÙY[ˆHÙ\ÂˆÛÛœÝÛÈHÖËKŒÎžH
ÈŒËŒŒKŒËŒË—KËŒžH
ÈŒËŒŽŒËŒË—KËŒ‹È
ˆŒËžH
ÈŒËŒÍKŒËŒË—KËŒLÈ
ˆŒžH
ÈŒËŒÌKŒËŒË—KËŒLŒ‹È
ˆŒËžH
ÈŒËŒNŒËŒË—WNÂˆÛÛœÝÓHZÙ
ÛËZ˜[™ÙJKŒÎŒLŒ‹L
KZš[™ÊL
KØ^\Îˆ	Þ‰ßJNÈZÚY]
ËÓ™ÜšYØ^\ÎˆÓ˜^\ËÛÛÜŽˆ›ÛÝßJNÂˆÛÛœÝÝ˜\H
‹ÊHOˆÈÛÛœÝÙXÈHZÙXÊZÝ\™JšÞŠKŠKÈHZ˜[™ÙJSX]”H
ˆKX]”H
ˆK
K›X\
HOˆÈÛÛœÝÞWHHZÙXÝ[ÛŠÙXËJNÈ™]\›ˆÜÙXË˜Þ
È
ˆËÙXË˜Þˆ
ÈH
ˆÈ
ÈŒK—NÈJNÈZX™P[Û™ÊËËŒŒ‹›ÛÝËJNÈNÂˆÝ˜\
ŒËKŒLŠNÈÝ˜\
KŒKKŒJNÂˆZX™P[Û™ÊËÖÜÈ
ˆŒ‹žH
ÈŒŒMKÜÈ
ˆŒžH
ÈŒNŒ—KÜÈ
ˆŒ‹žH
ÈŒËŒWWKŒN›ÛÝË
NÂˆBˆBˆËÈKKKKKKKKKKKKKKKH\ÜÙ[X›HKKKKKKKKKKKKKKKBˆÛÛœÝÈH

HOˆ™]È‘Ü›Ý\

K›ÛÝHÊ
KØØ[HHÊ
K›ÙHHÊ
KÜœÛÈHÊ
KÚÚ\HÊ
K™XÚÈHÊ
KXYHÊ
NÂˆ›ÛÝ›˜[YHH	ÙšYÝ\™IÎÈ›ÛÝ˜Y
ØØ[JNÈØØ[KœØØ[KœÙ]ØØ[\ŠÜXËšZYÚJNÈØØ[K˜Y
›ÙJNÈ›ÙKœÜÚ][Û‹žHHLŽÈ›ÙK˜Y
ÜœÛÊNÈ›ÙK˜Y
ÚÚ\
NÂˆ™XÚËœÜÚ][Û‹œÙ]
ŒŽKKŒŠNÈÜœÛË˜Y
™XÚÊNÈXYœÜÚ][Û‹œÙ]
ŒÌKŒMŠNÈ™XÚË˜Y
XY
NÂˆÛÛœÝÓY\ÚH
Ü›Ý\JHOˆÂˆYˆ
SKœ›[™Ý
H™]\›ŽÂˆÛÛœÝÈH™]È‘Ù[ÛY]žJ
NÈËœÙ]]šX]J	ÜÜÚ][Û‰Ë™]È]šX]JKœÊJNÈËœÙ]]šX]J	Û›Ü›X[	Ë™]È]šX]JK›‹ÊJNÈËœÙ]]šX]J	ØÛÛÜ‰Ë™]È]šX]JK˜ËÊJNÈË˜ÛÛ\]P›Ý[™[™ÔÜ\™J
NÂˆÛÛœÝHH™]È“Y\Ú
ËX]
NÈK˜Ø\ÝÚYÝÈHYNÈKœ™XÙZ]™TÚYÝÈHYNÈÜ›Ý\˜Y
JNÈY\Ú\Ëœ\Ú
JNÂˆNÂˆËÈXY\ÈÙ\™HZ[Ú]HXY]›Ý]HÜšYÚ[ŽˆHÚ[ˆ]KŒŽÛÈH]›ÝÚ]È]H˜]È›Ú[ˆYŠÜXË˜[^Ø[Ê[Z[^˜\J\ËÜXÊNÈÓY\Ú
ÜœÛË\ËÜœÛÊNÈÓY\Ú
ÚÚ\\ËœÚÚ\
NÈÓY\Ú
™XÚË\Ë›™XÚÊNÈÓY\Ú
XY\ËšXY
NÂˆËÈ›ÜÈØ\œšYY[ˆH[™È[™ÛˆH›ÙK\È™Y›Ü™H
Z[ÙˆÚ[\HÚ\\ÊBˆÛÛœÝ›ÜÈHÜXËœ›ÜÈ×K›ˆH

HOˆ™]È›Š
KY›ˆH
Ü›Ý\ŠHOˆÈÛÛœÝÈH‹˜Z[

NÈYˆ
YÊH™]\›ŽÈÛÛœÝHH™]È“Y\Ú
ËX]
NÈK˜Ø\ÝÚYÝÈHYNÈKœ™XÙZ]™TÚYÝÈHYNÈÜ›Ý\˜Y
JNÈY\Ú\Ëœ\Ú
JNÈNÂˆÛÛœÝÒÚKÚK[‹›‹\ËÜË\ËÜ‹ßHHÂˆYˆ
›ÜËš[˜ÛY\Ê	ÜØ]Ú[	ÊJHÈÛÛœÝˆH›Š
NÈ‹˜Y
™]ÈÜŠ™]È\ÊÛ™]ÈÊKŒH
ˆËŒŽ‹Œ
K™]ÈÊKŒËŒ‹ŒJK™]ÈÊŒÈ
ˆËŒKŒJK™]ÈÊŒLN
ˆËŒ‹ŒÊWJKLŒ‹˜[ÙJK	ÈÍLÍŒ‰ÊNÈY›ŠÜœÛËŠNÈÛÛœÝÌˆH›Š
NÈÌ‹˜Y
›ŠŒKŒKŒ
K	ÈÍ˜MLÌ	ËÜˆËŒLÌˆ
ˆËKŒŒ×KŽˆÌKK_JNÈY›ŠÚÚ\ÌŠNÈBˆYˆ
ÜXË˜[^Ø[ÏËœÜ\ŠHY›ŠÜœÛËZÚÝ[\”ØXÚÊ›Š
KÚÜXËœÙYY
JNÂˆ[ÙHYˆ
›ÜËš[˜ÛY\Ê	ÜØXÚÉÊJHÈÛÛœÝˆH›Š
NÈ‹˜Y
ÚJŒÍKL
K	ÈØNM˜IËÜˆÌŒŒ‹KŒL×KÎˆÌKŒ‹KŒKŽ_JNÈY›ŠÜœÛËŠNÈBˆÛÛœÝ\›\ÈH×KYÜÈH×NÂˆ›Üˆ
ÛÛœÝÚË×HÙˆÖÌLWKÌKWWJHÂˆÛÛœÝÚHÊ
NÈÚœÜÚ][Û‹œÙ]
È
ˆÚŒŒ‹KŒŠNÈÜœÛË˜Y
Ú
NÂˆÛÛœÝ[HÊ
NÈ[œÜÚ][Û‹œÙ]
KŒN‹
NÈÚ˜Y
[
NÂˆÓY\Ú
Ú\›UVÚ×JNÈÓY\Ú
[\›SÚ×JNÂˆÛÛœÝˆH›Š
KHHKŒŒKHH›ÜÎÂˆYˆ
ÈOOHLJHÂˆYˆ
Kš[˜ÛY\Ê	ÜØÜ›Û	ÊJHÈ‹˜Y
ÚJŒM‹ŒM‹ŒL‹L
K	ÈÙM˜Œ	ËÜˆÌKŒŒ—KŽˆÌX]”HÈ—_JNÈ›Üˆ
ÛÛœÝHÙˆËLKWJH‹˜Y
ÚJŒ‹Œ‹ŒL‹L
K	ÈÍ˜ML˜ÉËÜˆÙH
ˆŒŒ‹KŒŒ—KŽˆÌX]”HÈ—_JNÈBˆYˆ
Kš[˜ÛY\Ê	ÜÝY™‰ÊJH‹˜Y
ÚJŒLKŒLËKŒ‹ÊK	ÈÍ™MLŒÍ‰ËÜˆÌKKŒ×_JNÂˆYˆ
Kš[˜ÛY\Ê	ÜÛIÊJH‹˜Y
ÚJŒL‹ŒMK‹ÊK	ÈÍØMYLÙIËÜXËœ[[Ý[ˆÈÜˆÌKŒLKŒ×KŽˆÌKŒ‹_HˆÜˆÌKŒÌ‹ŒWKŽˆË‹_JNÂˆYˆ
Kš[˜ÛY\Ê	Ýš]\ÉÊJH‹˜Y
ÚJŒKŒL‹ŒÍÊK	ÈÍXLÙL‰ËÜˆÌKŒ‹ŒKŽˆÌKŒK_JNÂˆYˆ
Kš[˜ÛY\Ê	Øœ›ÛÛIÊJHÈ‹˜Y
ÚJŒKŒKŒ‹ŠK	ÈÎM˜M	ËÜˆÌKŒÍŒW_JNÈ‹˜Y
™]ÈÜÊŒKŒM
K	ÈØŽLŽ	ËÜˆÌK‹ŒW_JNÈBˆYˆ
Kš[˜ÛY\Ê	Ù›\ÚÉÊJH‹˜Y
[ŠÖÌKŒ×KËŒËKŒ—KËŒÌ‹ŒWKËŒL‹Œ×KËŒL‹ŒWWKL
K	ÈÍXMØM˜IËÜˆÌKŒŒKŒ×_JNÂˆYˆ
Kš[˜ÛY\Ê	Û[\	ÊJH‹˜Y
[ŠÖÌKËŒŒ—KËŒËŒWKÌŒŽWKL
K	ÈØŒØML	ËÜˆÌKŒŒËŒ×KÎˆÌKKW_JNÂˆYˆ
Kš[˜ÛY\Ê	ØÚ\Ù[	ÊJH‹˜Y
ÚJŒŒŒL‹ŠK	ÈÍØMØMÌ‰ËÜˆÌKŒŒ‹Œ×KŽˆÌKŒ‹_JNÂˆH[ÙHÂˆYˆ
Kš[˜ÛY\Ê	ØÛÙ^	ÊJH‹˜Y
›ŠŒÍKŒMKŒŠK	ÈÍ˜LÙŒŽ	ËÜˆËŒL‹KŒNKŒWKŽˆËŒ‹ŒË_JNÂˆYˆ
ÜXË˜[^Ø[ÏË›ØY
HZ[^ØY
[›Š
KÜXË˜[^Ø[Ë›ØYY›ŠNÂˆ[ÙHYŠKš[˜ÛY\Ê	Ø˜\ÚÙ]	ÊJH‹˜Y
[ŠÖÌKËŒ‹ŒKËŒKŒ—KËŒKŒÌ—WKLŠK	ÈØŽXMŒ‰ËÜˆËKŒKKŒ‹Œ—_JNÂˆYˆ
\ÜXË˜[^Ø[ÏË›ØY	‰ˆKš[˜ÛY\Ê	Ú˜\‰ÊJH‹˜Y
[ŠÖÌKŒWKËŒKKŒKËŒ‹KËŒKŒWKËŒ‹Œ×KËŒŒWWKLŠK	ÈØN˜M	ËÜˆÌKŒ‹Œ—_JNÂˆYˆ
Kš[˜ÛY\Ê	ÜÜšYÉÊJH‹˜Y
™]ÈÜÊŒËŒŠK	ÈÍYMØLØIËÜˆÌKŒNŒWKŽˆËKŒË_JNÂˆYˆ
Kš[˜ÛY\Ê	ØÛÝ	ÊJH‹˜Y
›ŠŒKŒËŒLÊK	ÈØÎXIËÜˆËŒ‹KŒMŒWKŽˆÌŒ‹ŒW_JNÂˆYˆ
Kš[˜ÛY\Ê	Û™]	ÊJH‹˜Y
ÚJŒ‹ŠK	ÈÎXNMŒ‰ËÜˆÌKŒŒ‹Œ×KÎˆÌK‹W_JNÂˆYˆ
Kš[˜ÛY\Ê	Ü›ÜIÊJH‹˜Y
\ÊŒKŒMKM
K	ÈØNM˜IËÜˆÌKŒŒKŒ×KŽˆÓX]”HÈ‹_JNÂˆBˆY›Š[ŠNÂˆÚœ›Ý][Û‹žˆHÈ
ˆŒNÈ\›\Ëœ\Ú
ÜÚÝ[\ŽˆÚ[›ÝÎˆ[ÚYNˆßJNÂˆBˆ›Üˆ
ÛÛœÝÚË×HÙˆÖÌLWKÌKWWJHÂˆÛÛœÝHÊ
NÈœÜÚ][Û‹œÙ]
È
ˆ\
NÈ›ÙK˜Y

NÂˆÛÛœÝÛˆHÊ
NÈÛ‹œÜÚ][Û‹œÙ]
KŒK
NÈ˜Y
ÛŠNÂˆÓY\Ú
YÕVÚ×JNÈZ[^ÝÙ\“YÊYÓÚ×KÛ‹ÓY\Ú
NÂˆYÜËœ\Ú
Ú\ˆÛ™YNˆÛ‹ÚYNˆßJNÂˆBˆ™]\›ˆÜ›ÛÝ›ÙKÜœÛËÚÚ\™XÚËXY\›\ËYÜËY\Ú\ËZYÚˆŽNÜXßNÂŸB‹ËÈ[™ÙˆH[ÜB‹ËÈ™X\š[™È[™Ø[[™ÜÈ
Œ‹LL‹L
KˆYYÈH[ÜHÙˆ[ÜKšœÈ
Z™\ÜÔÜXËZ\œÛÛ”šYÊNÈ]Ú[™Ù\È›Â‹ËÈÝ\™˜XÙHÙˆZ\œËˆ›Ý\ˆ[™ÜÎ‚‹ËÈKˆÚÈ\È™\ÜÙYžH™YÚ[Û‹ˆH[™Ú[™H\ÈH[™[Ùˆ˜[YYÛÚÜÈ
]YËHX[\‹H[^\™[™H›Ø›KB‹ËÈØ\Ø[šX[ˆØÚÛ\‹HÜ™YZÈ[ÜÛÜ\‹[ˆYÞ\X[ˆšY\Ý[ˆ[Ú[Z\Ý
K[™HØ[YH\ÙY[H\È›ÙY\È›Ü‚‹ËÈÛÛYH›Ý\ˆ[™™YÝ\ˆ[ÜNˆH›Ø]X[ˆÙˆX™\ÈÝÛÙ[ˆH›Ý\Ù\œÈÙˆH[^\™[™H›Ø›KHš\Ú\›X[ˆÙ‚‹ËÈH[HYHÚ]™YXYÙˆHšY\ÝˆÜÙH[ÜH
ÚÈ[ËÙY\[ˆ[›‹HÝ\ÙHÜˆH›Ø]
H\™H›ÝÂ‹ËÈ™\ÜÙYZÙHH[›˜[YYÝÛœÙ›ÛÈÙˆZ\ˆ™YÚ[Û‹ˆH\œÛÛœÈÙˆHÝÜžKHXXÚ\œÈÛ™H\Ü]\ÈÚ][™‹ËÈH\ÝÜšXØ[šYÝ\™\ÈÙY\Z\ˆÛÚË‚‹ËÈ‹ˆØ[[™ÜÈ]ÚÝÈ[ˆH™\ÜË™XYœ›ÛHH\œÛÛ‰ÜÈ˜[YH[ˆHØ[YN‚‹ËÈHHÙ\˜[ÈÙˆ[ˆYÞ\X[ˆ[\NˆXYÚ]™YÚ]H[™[‹›ÈÛÛÛ
HšY\ÝÙˆÛÚÛ›ÜZ[ÝH™\ÛÜÈØ\Â‹ËÈ[›Ý[˜ÙY[ˆMNKÌMŒ›ÜˆÙX\š[™È\ÈZ\ˆÛ™È[™ÛÛÛ[ˆÛÝ\Ë‘ÕHHMŽÈ]\˜ÚÛˆ\Ú\È[™ÜÚ\š\È
NÂ‹ËÈHÛÛY\œÈ[™ÝX\™ÈÙˆH›ÛX[ˆÚYHÝ]Ùˆ\›[Ý\ŽˆÚ]HÛ™Ë\ÛY]™Y[šXÈÚ]\œH˜[™Ë\šÂ‹ËÈYÙÚ[™ÜË›ÛÝËHÛØZÈ
HZ[[™ÈÙˆHšX[™H\™[]\È[™\ÈY[ˆ]\˜KX›Ý]ŒÎJNÂ‹ËÈHXXÚ\œÈÙˆ[ÜÛÜNˆHX[H[™H™X\™
[ˆ\Ý[X]Hœ›ÛHHÛÛ™[[ÛˆÙˆHÜ˜Z]ÊNÂ‹ËÈHHY\Ý[ÛšÈ]^[NˆÚ]™Y[ˆHØÚ™H›Ø™H
[ˆ\Ý[X]JK‚‹ËÈËˆÚÚ[‹ˆ˜[™Ù\Ë›ÝYX\Ý\™[Y[Îˆ›ÜˆYÞ\H˜[™ÙHÙˆHZ[Y][[^HÜ˜Z]È
YÚÈ\šÈœ›ÝÛŠKY\\‚‹ËÈÛˆHXšX[ˆœ›ÛY\‹[ˆÝ\Ú[™]ZÜÝ[NÈHÝ\ˆ™YÚ[ÛœÈ\™H\Ý[X]\ËˆY[ˆ[™ÛÛY[ˆ[ZÙK‚‹ËÈˆ™X\š[™È
ZØZ]ZšYÔÜÙJKˆ[ˆØ[™[ÈÜˆ˜\™Y›ÛÝHÝ\\ÈÚÜ\ˆ[™]ZXÚÙ\ˆ[ˆ[ˆ›ÛÝÈ
[ˆ\Ý[X]B‹ËÈœ›ÛHHš[ÛYXÚ[šXÜÈÙˆ[œÚÙØ[Ú[™ÊNÈÛÛY[ˆZÙHÛX[\ˆÝ\È[™HØZ]X\šÜÈÝ[™[™È
H[˜ÚY[‹ËÈÜš]\œÈÛˆ\ÜY[ˆ]]\ËÙ[[\ÈLŒ‹MLŒÎÈÉÔÝ[]˜[‹Ø[Ú[™È[ˆ›ÛX[ˆÝ[\™KŒLJNÈH[šÈ\Â‹ËÈØ\œšYY\šYÚˆHY\›HØ\œšY\ÈHX[H[™\™HÝÚ[™ÜÎÈX[žHY[ˆÜ˜\Y[ˆH[X][Ûˆ™\ÝB‹ËÈšYÚ\›H[ˆ]È›ÛÛˆHÚ\Ý
H[™\˜\žHÜ˜Z]ÈÙˆ[^\˜K^[ˆŒL
H[™œš[™È]Ý]ÈÜXZÎÈB‹ËÈ[™ÝXYY\ÈHØYÛˆHXYÈ]™\ÝHÙZYÚ\ÈÛˆÛ™HYÈ
[ˆ\Ý[X]JK‚˜ÛÛœÝRÔÕÐÒÈHÉÜ]YÉË	ÛØ\Ú\×ÚX[\‰Ë	Ü[^\˜WÛ›Ø›IË	ÜØ\Ø[šX[—ÜØÚÛ\‰Ë	ÙÜ™YZ×Ü[ÜÛÜ\‰Ë	ÙYÞ\X[—ÜšY\Ý	Ë	Ø[Ú[Z\ÝÞ›ÜÚ[[ÜÉ×NÂ™[˜Ý[ÛˆZÝØÚÑšYÝ\™JÙ^KœÊHÂˆYˆ
[œÈœËš\ÝÜšXØ[›ÜÜÈSRÔÕÐÒËš[˜ÛY\ÊÙ^JJH™]\›ˆ˜[ÙNÂˆÛÛœÝYHÝš[™ÊœËšY	ÉÊNÂˆYˆ
YOOH	Ûœ×ÛX[šIÈYOOH	Ûœ×Ü]YÉÈYœÝ\ÕÚ]
	××ÉÊJH™]\›ˆ˜[ÙNÂˆ™]\›ˆÉÝ[ÉË	Ú[›šÙY\\‰Ë	ÚÝ\ÙZÜÝ	Ë	ÚX[\‰Ë	Ý›ÞXYÙP›Ø\™\‰Ë	Ý›ÞXYÙPØ\Z[‰×Kš[˜ÛY\ÊœËœ›ÛJNÂŸB‹ËÈHÙ^ÙˆÝXÚH\œÛÛŽˆ\ÈHØ[YHØ^\ÎÈ[ÙHžHH˜[YNÈ[ÙHžHH›ÙHHØ[YHÚÜÙH
[]HX[\‚‹ËÈ\™HY[ŽÈHX[\ˆÚÈÙY\È[ˆ[›ˆÜˆX[È\ÈHÛÛX[‹\ÈÚHØ\È˜]ÛŠK‚™[˜Ý[ÛˆZÝØÚÔÙ^
ËÙ^KœË™[X[KX[JHÂˆYˆ
[ZÝØÚÑšYÝ\™JÙ^KœÊJH™]\›ˆÎÂˆÛÛœÝ˜[YHHÝš[™ÊœË›˜[YH	ÉÊNÂˆYˆ

œË›ÛÚÈ	‰ˆœË›ÛÚËœÙ^
H
™[X[H×JKœÛÛYJHOˆ˜[YKš[˜ÛY\ÊJJH
X[H×JKœÛÛYJHOˆ˜[YKš[˜ÛY\ÊJJJH™]\›ˆÎÂˆYˆ
Ù^HOOH	ÛØ\Ú\×ÚX[\‰ÊHËœÙ^H	ÛIÎÈ[ÙHYˆ
œËœ›ÛHOOH	Ú[›šÙY\\‰ÈœËœ›ÛHOOH	ÚX[\‰ÊHËœÙ^H	Ù‰ÎÂˆ™]\›ˆÎÂŸB˜ÛÛœÝRÔÒÒSˆHÂˆYÞ\ˆÉÈØÌÎYØÉË	ÈØŽN˜ÉË	ÈØŒÎMŒÉË	ÈØLÍÌÍ‰Ë	ÈÎMIË	ÈÎXLÙIË	ÈÍØÍLŒÎ	×Kˆœ›ÛY\ŽˆÉÈÎXLÙIË	ÈÍØÍLŒÎ	Ë	ÈÍ™MLÍ	Ë	ÈÍYŒÙŒ˜ÉË	ÈÍLŒÍŒ‰×KˆÝ\ÚˆÉÈÍ™MLÍ	Ë	ÈÍYŒÙŒ˜ÉË	ÈÍLŒÍŒ‰Ë	ÈÍÌÌY‰×KˆZÜÝ[NˆÉÈÍØÍLŒÎ	Ë	ÈÍ™MLÍ	Ë	ÈÍYŒÙŒ˜ÉË	ÈÍLŒÍŒ‰×Kˆ\˜XšXNˆÉÈØŒÎMŒÉË	ÈØLÍÌÍ‰Ë	ÈÎMIË	ÈÎXLÙIË	ÈÍØÍLŒÎ	×Kˆ›ÜˆÉÈØØ˜MNIË	ÈØÌÎYØÉË	ÈØŽN˜ÉË	ÈØŒÎMŒÉË	ÈØLÍÌÍ‰Ë	ÈÎMI×KˆX\ÝˆÉÈØŽN˜ÉË	ÈØŒÎMŒÉË	ÈØLÍÌÍ‰Ë	ÈÎMIË	ÈÎXLÙI×BŸNÂ˜ÛÛœÝRÔÒÒS—Ö“Ó‘TÈHÙœ›ÛY\ŽˆÉÙ[\[[™IË	Ü[YIË	Ý×ÜÙ[Ú\ÉË	Ý×Ý[Z\ÉË	Ý×Ü›ØYÛÝÙ\—ÛXšXI×KZÜÝ[NˆÉÝ×ØZÜÝ[IË	Ý×Ü›ØYØY[\ÉË	Ý×Ü™YÙXWÜÛÝ]	×KX\ÝˆÉÝ×Ü\\Ú\\˜IË	Ý×Ý^[IË	Ý×Ø˜^š\˜IË	Ý×Ü›ØYÚ[™ZÝ\Ú	Ë	Ý×Ü›ØYÙØ[™\˜I×_NÂ˜ÛÛœÝRÔ’QÒÒS‘HÉÜØÜ›Û	Ë	ÜÝY™‰Ë	ÜÛIË	Ýš]\ÉË	Øœ›ÛÛIË	Ù›\ÚÉË	Û[\	Ë	ØÚ\Ù[	×NÂ‹ËÈY\ˆZ™\ÜÔÜXËˆ™\Ù]ˆH˜[YYÚ\˜XÝ\‹Ù\\È˜]Û‹‚™[˜Ý[ÛˆZ™X\š[™ÔÜXÊË›Û™KœËÙ^K™\Ù]
HÂˆYŠÈ	‰ˆ›Û™OËšYOOH˜[^[™šXWØØY\Ø\™][Hˆ	‰ˆœÏËšYOOH˜[^[™šXWØØY\Ø\™][WÜØZ[ÜˆŠXËœ[[Ý[]YNÂˆYˆ
XÈ™\Ù]Ë˜\›[ÜŠH™]\›ˆÎÂˆ]ÈH


ËœÙYYJHˆ™˜ŒØLY
Hˆ
HNÈÛÛœÝˆH

HOˆÈÈH
È
ˆMLH
ÈLLÎLŒŒÊHˆÈ™]\›ˆÈÈŽMMÌŽMŽÈNÂˆÛÛœÝXÚÈHHOˆVÓX]™›ÛÜŠŠ
H
ˆK›[™Ý
H	HK›[™ÝKÛˆHOˆŠ
HÂˆÛÛœÝHË™™\ÜÈ
Ë™™\ÜÈHßJKˆHËœÙ^OOH	Ù‰Ë™YÚ[ÛˆHËœ™YÚ[Ûˆ	ÙÜ™YZÉË˜[YHHÝš[™Ê
œÈ	‰ˆœË›˜[YJH	ÉÊNÂˆÛÛœÝYÈH›Û™HÈÔÝš[™Ê›Û™KšY
KÝš[™Ê›Û™Kœ\™[Ú]H	ÉÊWHˆ×K[–›Û™HH\ÝOˆYËœÛÛYJHOˆ\Ýš[˜ÛY\ÊJJNÂˆËÈÚÚ[‚ˆËœÚÚ[ˆHXÚÊ™YÚ[ÛˆOOH	ÙYÞ\	ÈÈ
[–›Û™JRÔÒÒS—Ö“Ó‘TË™œ›ÛY\ŠH	‰ˆÛŠJHÈRÔÒÒS‹™œ›ÛY\ˆˆRÔÒÒS‹™YÞ\
Hˆ™YÚ[ÛˆOOH	ÛXšXIÈÈRÔÒÒS‹šÝ\Úˆˆ™YÚ[ÛˆOOH	Ø\˜XšXIÈÈ
[–›Û™JRÔÒÒS—Ö“Ó‘TË˜ZÜÝ[JHÈRÔÒÒS‹˜ZÜÝ[HˆRÔÒÒS‹˜\˜XšXJHˆ[–›Û™JRÔÒÒS—Ö“Ó‘TË™X\Ý
HÈRÔÒÒS‹™X\ÝˆRÔÒÒS‹››Ü
NÂˆYˆ

™YÚ[ÛˆOOH	ÛXšXIÈ[–›Û™JRÔÒÒS—Ö“Ó‘TË˜ZÜÝ[JJH	‰ˆËšZ\ˆOOH	ÈÍ™MXÉÈ	‰ˆËšZ\ˆOOH	ÈÎNÙIÊHËšZ\ˆHXÚÊÉÈÌYLMŒL	Ë	ÈÌ˜LYŒM‰×JNÂˆËÈØ[[™ÜÂˆÛÛœÝZ[ˆHØÛ]šNˆ[Ü˜Žˆ[ÝY™Žˆ[[Nˆ[Ù[™Nˆ[™XÚÐ˜[™ˆ[›Ý\Ù\˜[™ˆ[NÂˆÛÛœÝ[™[ˆHÉÈÙNLY	Ë	ÈÙL™XÍ	Ë	ÈÙØ˜ÉË	ÈÙ˜Ø˜Œ	×NÂˆYˆ
Yˆ	‰ˆùam_:e :(fß:j#¹¢bËË\Ý
˜[YJH	‰ˆ
™YÚ[ÛˆOOH	ÙYÞ\	È™YÚ[ÛˆOOH	ÙÜ™YZÉÈ™YÚ[ÛˆOOH	ÜÞ\šXIÊJHÂˆØš™XÝ˜\ÜÚYÛŠËÝ[šXÎˆXÚÊ[™[ŠK[Žˆ	ÚÛ™YIË›Ý\Ù\œÎˆXÚÊÉÈÍMÎ	Ë	ÈÍXMLØIË	ÈÌØLØM	×JK›ÛÝÎˆ	ÈÌØL˜LYIËX[NˆÜÝ[Nˆ	ØØ\IËÛÛÜŽˆXÚÊÉÈÙL™XÍ	Ë	ÈÎM˜LØIË	ÈÍØMXLØIË	ÈÍ˜ŒÎÍ‰×J_KZ\”Ý[Nˆ	ÜÚÜ	Ë™X\™ˆÛŠŠHÈ	ÜÚÜ	Èˆ	Û›Û™IËXYˆ	Û›Û™IßJNÂˆØš™XÝ˜\ÜÚYÛŠZ[‹ÜÝ[Nˆ	Ý[šXÉËÛY]™Nˆ	ÛÛ™ÉË›ÛÝˆ	Ø›ÛÝ	Ë[Nˆ	ÈÍXL™IËÝY™Žˆ	ÈÍXL™IßJNÂˆBˆYˆ
Yˆ	‰ˆÙ^HOOH	ÙÜ™YZ×Ü[ÜÛÜ\‰ÊHÂˆØš™XÝ˜\ÜÚYÛŠËÝ[šXÎˆXÚÊ[™[ŠK[Žˆ	Ø[šÛIË›Ý\Ù\œÎˆ[›ÛÝÎˆ[X[NˆÜÝ[Nˆ	ÙXYÉËÛÛÜŽˆXÚÊÉÈÍ˜ÎÉË	ÈÎMØMŒ‰Ë	ÈÍXMXML‰Ë	ÈØÎÎ‰×J_KXYˆ	Û›Û™IßJNÂˆØš™XÝ˜\ÜÚYÛŠZ[‹ÜÝ[Nˆ	Ý[šXÉË›ÛÝˆ	ÜØ[™[	ßJNÈYˆ
Kùki¹å'ß:)¢ùïäŸ:"éKË\Ý
˜[YJJHË˜™X\™H	Ù[	ÎÂˆBˆYˆ
Yˆ	‰ˆù`éËË\Ý
˜[YJJHÂˆØš™XÝ˜\ÜÚYÛŠËÚZ\”Ý[Nˆ	Ø˜[	Ë™X\™ˆ	Û›Û™IËXYˆ	Û›Û™IË[šXÎˆ	ÈØNN™IË[Žˆ	Ø[šÛIË›Ý\Ù\œÎˆ[›ÛÝÎˆ[X[NˆÜÝ[Nˆ	ÙXYÉËÛÛÜŽˆ	ÈÎXML‰ß_JNÂˆØš™XÝ˜\ÜÚYÛŠZ[‹ÜÝ[Nˆ	Ý[šXÉË›ÛÝˆ	Ø˜\™IËÛY]™Nˆ	Ù[›ÝÉË™]Ù[ˆ˜[Ù_JNÂˆBˆYˆ
Yˆ	‰ˆÙ^HOOH	ÙYÞ\X[—ÜšY\Ý	È	‰ˆ
™YÚ[ÛˆOOH	ÙYÞ\	È™YÚ[ÛˆOOH	ÛXšXIÊH	‰ˆ
[˜[YHùég¹k¦:h$:* : !_9ékycî9ég¹gçß9ég¹«¯ß9càº`dß8àâ8à«KË\Ý
˜[YJJJHÂˆØš™XÝ˜\ÜÚYÛŠËÚZ\”Ý[Nˆ	Ø˜[	Ë™X\™ˆ	Û›Û™IËXYˆ	Û›Û™IË[šXÎˆ	ÈÙY™NYIË[Žˆ	Ø[šÛIË›Ý\Ù\œÎˆ[›ÛÝÎˆ[X[NˆÜÝ[Nˆ	ÜÚ]Û	ËÛÛÜŽˆ	ÈÙMÙ˜Ù	ß_JNÂˆØš™XÝ˜\ÜÚYÛŠZ[‹ÜÝ[Nˆ	Ý[šXÉË›ÛÝˆ	ÜØ[™[	ËÛY]™Nˆ	Ù[›ÝÉË™]Ù[ˆ˜[ÙK™[ˆY_JNÂˆBˆËÈHšYÚ\›H[ˆH›ÛÙˆHX[BˆÛÛœÝHËœ›ÜÈ×NÂˆËœÛ[™ÈHYˆ	‰ˆHXË›X[H	‰ˆË›X[KœÝ[HOOH	ÙXYÉÈ	‰ˆTœÛÛYJOˆRÔ’QÒÒS‘š[˜ÛY\Ê
JH	‰ˆTš[˜ÛY\Ê	Ú˜\’XY	ÊH	‰ˆTš[˜ÛY\Ê	Ø˜\ÚÙ]XY	ÊH	‰ˆÛŠ™YÚ[ÛˆOOH	ÜÞ\šXIÈÈˆˆ™YÚ[ÛˆOOH	ÙÜ™YZÉÈÈŒÍHˆŒŠNÂˆ™]\›ˆÎÂŸB‹ËÈÝ\[™[šËˆÝšYHØØ[\ÈHÝÚ[™ÈÙˆHYÜËØYH˜]HÙˆÝ\È
Z\ˆ›ÙXÝÝ^\È™X\ˆKÛÈH™Y]‹ËÈÙY\ÈHÜ›Ý[™
KX[ˆH›ÜØ\™X[ˆÙˆH[šÈ]ÜYY‚™[˜Ý[ÛˆZØZ]
šYÊHÂˆYˆ
šYË—ÛZØZ]
H™]\›ˆšYË—ÛZØZ]ÂˆÛÛœÝÈHšYËœÜXÈßKHË™™\ÜÈßKHËœ›ÜÈ×KØYHš[˜ÛY\Ê	Ú˜\’XY	ÊHš[˜ÛY\Ê	Ø˜\ÚÙ]XY	ÊNÂˆÛÛœÝÚÙH™›ÛÝÈ
™›ÛÝOOH	Ø›ÛÝ	È™›ÛÝOOH	ÜÚÙIÊHˆH\Ë˜›ÛÝÎÂˆ]ÝšYHHKX[ˆHMNÂˆYˆ
\ÚÙ
HÝšYH
HŽLÎÂˆYˆ
ËœÙ^OOH	Ù‰ÊHÝšYH
HŽÂˆYˆ
Ë›X[H	‰ˆË›[ˆOOH	ÚÛ™YIÈ	‰ˆ
Ë›X[KœÝ[HOOH	ÙXYÉÈË›X[KœÝ[HOOH	Ü[IÊJHÝšYH
HŽMNÂˆYˆ
ØY
HÈÝšYH
HŽLŽÈX[ˆHŒNÈH[ÙHYˆ
š[˜ÛY\Ê	ÜØXÚÉÊJHX[ˆHKŒNÂˆ™]\›ˆšYË—ÛZØZ]HÜÝšYKØYˆHÈÝšYKX[‹ØYˆØY	‰ˆTœÛÛYJOˆRÔ’QÒÒS‘š[˜ÛY\Ê
J_NÂŸB‹ËÈ\›\È[™Ý[˜ÙKY\ˆH[™Ú[™H\ÈÙ]HÝÚ[™Ë‚™[˜Ý[ÛˆZšYÔÜÙJšYËËË[ÊHÂˆÛÛœÝÈHšYËœÜXÈßKÈHZØZ]
šYÊKÜ˜\HË›X[H	‰ˆ
Ë›X[KœÝ[HOOH	ÙXYÉÈË›X[KœÝ[HOOH	Ü[IÊKØ^HHX]›X^
X]›Z[ŠK[È
JNÂˆ›Üˆ
ÛÛœÝHÙˆË˜\›\ÊHÂˆ]žHH^ˆHÂˆYˆ
KœÚYHOOHLH	‰ˆË›ØY
HÈKœÚÝ[\‹œ›Ý][Û‹žHKŒLŽÈKœÚÝ[\‹œ›Ý][Û‹žˆHKœÚYH
ˆ‹ŽŽÈK™[›ÝËœ›Ý][Û‹žHKŒNÈ^ˆHKœÚYH
ˆKŒÈBˆ[ÙHYˆ
KœÚYHOOHLH	‰ˆËœÛ[™È	‰ˆÜ˜\
HÈÛÛœÝÈHHHØ^NÈKœÚÝ[\‹œ›Ý][Û‹ž
ÏH
KHHKœÚÝ[\‹œ›Ý][Û‹ž
H
ˆÎÈK™[›ÝËœ›Ý][Û‹ž
ÏH
LKÌˆHK™[›ÝËœ›Ý][Û‹ž
H
ˆÎÈKœÚÝ[\‹œ›Ý][Û‹žˆHKœÚYH
ˆ
ŒÈ
ÈŒH
ˆÊH
ˆ
HHÊH
ÈKœÚYH
ˆKŒH
ˆÎÈžHHKŒ
ˆÎÈBˆ[ÙHYˆ
KœÚYHOOHH	‰ˆÜ˜\
HÈKœÚÝ[\‹œ›Ý][Û‹ž
HŒÎÈK™[›ÝËœ›Ý][Û‹žHX]›Z[ŠK™[›ÝËœ›Ý][Û‹žKJNÈBˆKœÚÝ[\‹œ›Ý][Û‹žHHžNÈK™[›ÝËœ›Ý][Û‹žˆH^ŽÂˆBˆÛÛœÝÈH
HHÊH
ˆ
HHÊKÙH

ËœÙYY
H	ˆJHÈHˆLNÂˆË˜›ÙKœ›Ý][Û‹žˆHÙ
ˆŒŽ
ˆÎÂˆ›Üˆ
ÛÛœÝÙˆË›YÜÊHYˆ
œÚYHOOHÙ
HÈš\œ›Ý][Û‹žOHŒH
ˆÎÈšÛ™YKœ›Ý][Û‹ž
ÏHŒˆ
ˆÎÈš\œ›Ý][Û‹žˆH\Ù
ˆŒÈ
ˆÎÈH[ÙHš\œ›Ý][Û‹žˆHÂŸB‹ËÈ[™ÙˆH™X\š[™Â™[˜Ý[ÛˆJKJ^ËÊ›Z\[ÜK\šYÊ‹ÚYŠ]Ú[™ÝË—×ÛZÛ[ÜJ]ž^Ü™]\›ˆZ\œÛÛ”šYÊKKÑÜ›Ý\™ZKY\Ú‘ÝÙ[ÛY]žN•]šX]Nœ›‹[Ž•KÚKÚK[‹›‹\ËÜË\ËÜ‹ßJ_XØ]Ú
ZJ^ØÛÛœÛÛKØ\›Š–Ü[ÜWH‹ZJ_KÊ›Z\[ÜK\šYËY[™
‹Û]ZK˜Z[KZKœÙ^OOH™ˆ‹Ï[ÐÓN—ÓKZK›[OOHšÛ™YHÔ“NœZOKL‹Ï[ËŒLN‹ŒLŽÏKŒÌKZK[šXËZKœÚÚ[‹ZKšZ\ŸKœÚÚ[‹OJK˜\›[Ü‹
KÏ[™]ÈZNÙË›˜[YOH™šYÝ\™HŽÛ]O[™]ÈZNÛKœÜÚ][Û‹žOXKË˜Y
JNÛ]O[™]ÈZNÛK˜Y
JNÛ][™]ÈZNÛK˜Y
ŠNÛ]V×KJKŠOOžÛ]Ï^‹˜Z[

NÚYŠZÊ\™]\›ˆ[Û][™]ÈÝ
ËJNÜ™]\›ˆ˜Ø\ÝÚYÝÏHLœ™XÙZ]™TÚYÝÏHLK˜Y

Kœ\Ú

KK[™]È›ŽÚYŠ‹˜Y
[ŠËN
KÜÎ–ÝKÍ_JK‹˜Y
\ÊŒN
ŒLË‹Œ
KK˜™[ˆÍXMŒÌˆ‹Ü–ÌŒKKŽ–ÓX]”KÌ‹KÎ–ÌKÍW_JKK˜\›[ÜŠ^Ø‹˜Y
[ŠË›X\

ÖK—JOO–ÖJŒKŒË—JKœÛXÙJKŠKN
KK˜\›[Ü‹ÜÎ–ÝKÎ_JNÙ›ÜŠ]OLÖOÖJÊÊX‹˜Y
\ÊŒLLŠŒ‹Œ
KˆÍ˜Í™MŽ‹Ü–ÌŒŠÖJ‹ŒKŽ–ÓX]”KÌ‹KÎ–ÌKÎW_J_ZKš[I‰˜‹˜Y
\ÊŒŒËMŠKKš[KÜ–ÌŒŒÎKŽ–ÓX]”KÌ‹KÎ–ÌKŽW_JNÛ]ÏZK›X[NÚYŠÊ^Û]O\Ë›X\

Þ‹×JOO–ÞŠŒKŒJËŒ×JNÚYŠËœÝ[OOOH™XYÈŸËœÝ[OOOHœ[HŠ^Ø‹˜Y
[ŠKœÛXÙJJKNX]”J‹ŒNX]”JŒKŒLŠKË˜ÛÛÜ‹ÜÎ–ÝKŽ—_JNÛ][™]È\ÊÛ™]ÈÊŒJŒKŒJK™]ÈÊŒ
Œ‹ŒMJK™]ÈÊKŒÊŒL‹ŒJK™]ÈÊKŒJŒŒÍJK™]ÈÊKŒLJŒŠWJNØ‹˜Y
™]ÈÜŠ‹L‹Œ‹‹LJKË˜ÛÛÜ‹ÜÎ–ÌKKMWKÚYN‹ŽM_J_Y[ÙHYŠËœÝ[OOOHœÚ]ÛŠX‹˜Y
[ŠKœÛXÙJŠKNX]”J‹Œ‹X]”J‹ÍŠŒŠKË˜ÛÛÜ‹ÜÎ–ÝKŽ_JK‹˜Y
[ŠÖËŒLËŒKËŒLŽŒL—KËŒLŒ‹Œ—KËŒKŒŒÌ—WKNKÍKKJKË˜ÛÛÜ‹ÜÎ–ÝKŽKÚYN‹ŽMßJNÙ[ÙHYŠËœÝ[OOOH˜Ø\HŠ^Ø‹˜Y
[ŠKœÛXÙJÊKM‹X]”J‹MKX]”J‹ŽJKË˜ÛÛÜ‹ÜÎ–ÝKŽ—_JNÙ›ÜŠ]ˆÙ–ËLKWJX‹˜Y
ÚJŒMŠKˆØŽXMH‹Ü–ÞŠ‹ŒJŒŒÌ‹ŒW_J__ZYŠKœ›ÜÏËš[˜ÛY\ÊœØ]Ú[ŠJ^Û]O[™]È\ÊÛ™]ÈÊKŒJŒKŒŠK™]ÈÊKŒ‹ŒMËŒJK™]ÈÊŒÊŒ‹ŒJK™]ÈÊŒLŠKŒ‹ŒÊWJNØ‹˜Y
™]ÈÜŠKLŒLJKˆÍLÍŒˆŠ_^
KŠNÛ]O[™]È›ŽÐK˜Y
Z
‹Í‹KŒJKÜÎ–ÝKŽ_JNÛ]O\–Ü‹›[™ÝLWVÌWKO\–Ü‹›[™ÝLWVÌNÚYŠKš[I‰K˜Y
\ÊJ‹ŽNKŒŒ
KKš[KÜ–ÌJËŒ‹KŽ–ÓX]”KÌ‹KÎ–ÝŽW_JKÉ‰ŠËœÝ[OOOH™XYÈŸËœÝ[OOOHœ[HŠJ^Û]OTËœÝ[OOOHœ[HËŒÍ‹Œ‹\Z™š[\Š
Ë×JOOšÏ‹VJK›X\

ÚËJOO–ÚÊŒKŒ
ËŒ‹JNÐK˜Y
Z
‹X]”J‹ŒÎX]”J‹ŽL‹ËŒŠKË˜ÛÛÜ‹ÜÎ–ÝKŽ—KÚYN‹ŽMŸJ_TÉ‰”ËœÝ[OOOH˜Ø\H‰‰K˜Y
Z
Z™š[\Š
ËWJOO–O‹K
K›X\

ÖK—JOO–ÖJŒKŒLŠËŒL‹—JKX]”J‹NX]”J‹Ž‹ŒŠKË˜ÛÛÜ‹ÜÎ–ÝKŽWKÚYN‹ŽM_JKKœ›ÜÏËš[˜ÛY\ÊœØ]Ú[ŠI‰K˜Y
›ŠŒKŒKŒ
KˆÍ˜MLÌ‹Ü–ËŒLJKŒ‹ŒKŽ–ÌKK_JKKœ›ÜÏËš[˜ÛY\ÊœØXÚÈŠI‰K˜Y
ÚJŒÍKL
KˆØNM˜H‹Ü–ÌŒ‹KŒL×KÎ–ÌKŒ‹KŒKŽ_JK
‹JNÛ]Ï[™]ÈZNÝËœÜÚ][Û‹œÙ]
ŒL‹
KK˜Y
ÊNÛ][™]ÈZNÔ‹œÜÚ][Û‹œÙ]
ŒŽŒ
KË˜Y
ŠNÛ][™]È›ŽÕ˜Y
ÚJŒËŒÍ‹Œ‹L
K‹Ü–ÌŒË_JK
Ë
NÛ]Ï[™]È›Ž×Ë˜Y
ÚJËNM
K‹ÜÎ–ËŽKKŒ‹ŽM×_JKË˜Y
ÚJŒMŠK‹Ü–ËKŒŒKKŒKÎ–Ë‹KWKÚYN‹ŽLŸJKË˜Y
ÚJŒMŠK‹Ü–ËŒŒKKŒKÎ–Ë‹KWKÚYN‹ŽLŸJKË˜Y
›ŠŒMŒ‹ŒŠK‹Ü–ÌKŒŒŒ—KŽ–ËKŒ‹KÚYN‹Ž_JNÙ›ÜŠ]HÙ–ËLKWJWË˜Y
ÚJŒKŠKˆÌMŒLL‹Ü–ÖJ‹ŒŒËŒKŒM—_JKË˜Y
›ŠŒ‹Œ‹Œ
KOOYÈˆÌØL˜LŒŽ™Ü–ÖJ‹ŒŒ‹ŒNKŽ–ÌJ‹KŒL—_JN×Ë˜Y
›ŠŒŒKŒŠKˆÍØMLØH‹Ü–ÌKŒÍ‹ŒM—_JNÛ]ZKšZ\”Ý[NÚYŠOOH˜˜[‰‰šKšZ\Š^ÚYŠË˜Y
ÚJÊŒKŒNLX]”J‹JKÜŽ–ËKŒÌ‹KÎ–ËŽL‹KŒ‹W_JKË˜Y
ÚJÊŒKŒ‹MX]”KX]”KX]”J‹ŒËX]”J‹ŠKÜÎ–ËŽL‹KŽN_JKOOH˜Ý\›HŠY›ÜŠ]OLÖONÖJÊÊ^Û]VKÎJ–×Ë˜Y
ÚJŒ‹‹JKÜ–ÓX]˜ÛÜÊŠJ‹ŒKŒ
ÓX]œÚ[ŠJŒ‹ŒÊJ‹ŒKX]œÚ[ŠŠJ‹Œ‹KŒ_J_SOOH›Û™È‰‰—Ë˜Y
ÊŒKŒKËL
KÜ–ÌKŒËKŒ×KÎ–ÌKŒKK×_JKOOH˜[ˆ‰‰ŠË˜Y
ÚJŒÍL
KÜ–ÌŒËKŒÌ—_JKË˜Y
ÊŒŒËË
KÜ–ÌKŒKŒKÎ–ÌKŒKK×_JJ_ZYŠK˜™X\™	‰šK˜™X\™OOH››Û™HŠ^Û]OZK˜™X\™ÛÛZK˜™X\™OOHœÚÜÓX]”J‹ŒŽ“X]”J‹ŒÌŽ×Ë˜Y
ÚJÊŒKŒËM‹X]”KÌ‹LKŒ‹‹X]”J‹Œ‹ŠKKÜÎ–ËŽL‹KŒW_JKK˜™X\™OOH›Û™È‰‰—Ë˜Y
™]ÈÜÊŒŒKL
KKÜ–ÌKŒKŒKŽ–ÓX]”JËŒK_JKË˜Y
›ŠŒŒŒLŠKKÜ–ÌKŒ‹ŒŒ—_J_KËÈ[Ù[HÙX[	ÜÈZ\™Y™X\™Z]È[™H›ÛYÛÝ˜[™ÛˆH›Ü™ZXY‚šYŠK˜™X\™OOH™›ÜšÙYŠ^Âˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆË˜Y
™]ÈÜÊŒŒËŒLËJKK˜™X\™ÛÛÜ–ÜÚYJ‹ŒŒKKŒL‹ŒL—KŽ–ÓX]”JËŒMÚYJ‹ŒW_JNÂˆBŸB›]ZKšXYOZKšXYÛÛˆÙÙ˜™HŽÂšYŠOOH™›ÛY˜[™Š^ÂˆË˜Y
ÚJÊŒKŒMKËŒÌ
KKÜ–ÌŒÎKŒ×KŽ–ËKŒL‹KÎ–ËŽMKKKŒ_JNÂˆ›ÜŠÛÛœÝ›ÛÙˆËKŒ‹ŒWJ^ÂˆË˜Y
\ÊÊ‹ŽNMKŒŒ‹K
KKÜ–ÌŒÎJÙ›ÛKŒ×KŽ–ÓX]”KÌ‹KŒL‹KÎ–ËŽMKKŒWKÚYN‹ŽŸJNÂˆBŸBOOHšÛÛZÊË˜Y
™]ÈÜÊŒËŒL‹M
KKÜ–ÌŒKKŒWKŽ–Ë‹_JKË˜Y
ÚJŒÌ‹ŒËŒËMŠKKÜ–ÌŒKKŒ—KÚYN‹ŽLŸJJNOOHš[Y]ÊË˜Y
ÚJÊŒKŒM‹M‹LX]”J‹LŠKKÜ–ÌŒ‹KŒ_JKË˜Y
›ŠŒL‹ŒL‹ŒŠKKÜ–ÌŒŒWKŽ–ËŒ‹KÚYN‹Ž_JKË˜Y
ÚJŒËŒ‹ŒML
KKÜ–ÌKŒ‹KŒ—KÎ–ÌKKŽKÚYN‹Ž_JKË˜Y
›ŠŒL‹ŒËŒJKˆÎL˜LŒ‹Ü–ÌŒKKŒ_JJNOOHšXY˜[™×Ë˜Y
\ÊÊ‹ŽM‹ŒËKŒŠKKÜ–ÌŒËKŽ–ÓX]”KÌ‹KŒKKÎ–ËŽMKW_JNOOH™Z[ÊË˜Y
ÚJÊŒKŒNNL‹X]”J‹ŠKKÜ–ÌŒKŒ—KŽ–ËKŒN_JKË˜Y
ÚJÊŒKŒKŒLËŒM‹M‹L
KKÜ–ÌKŒKKŒ×KÎ–ÌKKŽ—KÚYN‹ŽMJJNOOH›[Ù]\È×Ë˜Y
ÚJŒŒ‹ŒM‹ŒKMŠKKÜ–ÌŒKKŒ_JNOOH\˜˜[ˆÊË˜Y
\ÊÊ‹ŽKŒ‹Œ
KKÜ–ÌŒKKŒKŽ–ÓX]”KÌ‹_JKË˜Y
ÚJÊ‹ŽNMX]”J‹JKKÜ–ÌŒ‹_JJNOOH˜Ø\‰‰—Ë˜Y
ÚJÊŒKŒMX]”J‹ŒÎ
KKÜ–ÌŒ‹KŒ—_JKKœ›ÜÏËš[˜ÛY\Êš˜\’XYŠI‰ŠË˜Y
[ŠÖÌKŒ—KËŒKŒWKËŒ‹ŒKËŒKŒWKËŒŒ‹ŒL—KËŒ‹ŒLÍWWKLŠKˆØN˜M‹Ü–ÌŒK_JKË˜Y
\ÊŒÍKŒKKLŠKˆØÎH‹Ü–ÌŒËKŽ–ÓX]”KÌ‹_JJKKœ›ÜÏËš[˜ÛY\Ê˜˜\ÚÙ]XYŠI‰—Ë˜Y
[ŠÖÌKËŒ‹ŒKËŒKŒWKËŒŒ—WKLŠKˆØŽXMŒˆ‹Ü–ÌŒÍ_JK
‹ÊNÛ]ÏV×NÙ›ÜŠ]HÙ–ËLKWJ^Û][™]ÈZNÞ‹œÜÚ][Û‹œÙ]
J›ÊŒŒŒ‹KŒ
KK˜Y
ŠNÛ]Ï[™]ÈZNÚËœÜÚ][Û‹œÙ]
KŒMMK
K‹˜Y
ÊNÛ][™]È›ŽÖ˜Y
ÊŒÍŒLKËL
KKÜ–ÌKŒÌ‹_JKÉ‰Š
ËœÝ[OOOH™XYÈŸËœÝ[OOOHœ[HŠI‰–OOOL_ËœÝ[OOOHœÚ]ÛŠI‰–˜Y
ÊŒ‹ŒËËL
KË˜ÛÛÜ‹Ü–ÌKŒKÚYN‹ŽMßJKK˜\›[Ü‰‰–˜Y
ÚJŒL‹X]”J‹JKK˜\›[Ü‹Ü–ÌKŒ_JK
‹
NÛ]Ï[™]È›‹ÙOHZK˜\›[Ü‰‰ŠK›[OOH˜[šÛHŸŠNÒË˜Y
ÊŒŽŒMKËL
KÙOÝN™‹Ü–ÌKŒ‹_JKÙI‰’Ë˜Y
ÚJŒÍ‹ŒËŒËLL
KKÜ–ÌKŒLKKÚYN‹ŽM_JKË˜Y
ÚJŒKL
K‹Ü–ÌKŒLÍKŒKÎ–ËŽKŒKŽW_JNÛ]OZKœ›Üß×NÖOOOKLOÊKš[˜ÛY\ÊœØÜ›ÛŠI‰ŠË˜Y
ÚJŒM‹ŒM‹ŒL‹L
KˆÙM˜Œ‹Ü–ÌKŒLÎŒ—KŽ–ÌX]”KÌ—_JKË˜Y
ÚJŒ‹Œ‹ŒL‹L
KˆÍ˜ML˜È‹Ü–ËŒŒ‹KŒLÎŒ—KŽ–ÌX]”KÌ—_JKË˜Y
ÚJŒ‹Œ‹ŒL‹L
KˆÍ˜ML˜È‹Ü–ËKŒŒ‹KŒLÎŒ—KŽ–ÌX]”KÌ—_JJKKš[˜ÛY\ÊœÝY™ˆŠI‰’Ë˜Y
ÚJŒLKŒLËKŒ‹ÊKˆÍ™MLŒÍˆ‹Ü–ÌKŒÍ‹Œ—_JKKš[˜ÛY\ÊœÛHŠI‰’Ë˜Y
ÚJŒL‹ŒMK‹ÊKˆÍØMYLÙH‹Ü–ÌKŒŽŒKŽ–Ë‹_JKKš[˜ÛY\Êš]\ÈŠI‰’Ë˜Y
ÚJŒKŒL‹ŒÍÊKˆÍXLÙLˆ‹Ü–ÌKŒMŒ×KŽ–ÌKŒK_JKKš[˜ÛY\Ê˜œ›ÛÛHŠI‰ŠË˜Y
ÚJŒKŒKŒ‹ŠKˆÎM˜M‹Ü–ÌKŒËŒW_JKË˜Y
™]ÈÜÊŒKŒM
KˆØŽLŽ‹Ü–ÌKŒ‹ŒW_JJKKš[˜ÛY\Ê™›\ÚÈŠI‰’Ë˜Y
[ŠÖÌKŒ×KËŒËKŒ—KËŒÌ‹ŒWKËŒL‹Œ×KËŒL‹ŒWWKL
KˆÍXMØM˜H‹Ü–ÌKŒM‹Œ×_JKKš[˜ÛY\Ê›[\ŠI‰’Ë˜Y
[ŠÖÌKËŒŒ—KËŒËŒWKÌŒŽWKL
KˆØŒØML‹Ü–ÌKŒMKŒ×KÎ–ÌKKW_JKKš[˜ÛY\Ê˜Ú\Ù[ŠI‰’Ë˜Y
ÚJŒŒŒL‹ŠKˆÍØMØMÌˆ‹Ü–ÌKŒM‹Œ×KŽ–ÌKŒ‹_JJNŠKš[˜ÛY\Ê˜ÛÙ^ŠI‰’Ë˜Y
›ŠŒÍKŒMKŒŠKˆÍ˜LÙŒŽ‹Ü–ËŒL‹KŒL‹ŒKŽ–ËŒ‹ŒË_JKKš[˜ÛY\Ê˜˜\ÚÙ]ŠI‰’Ë˜Y
[ŠÖÌKËŒ‹ŒKËŒKŒ—KËŒKŒÌ—WKLŠKˆØŽXMŒˆ‹Ü–ËKŒKKŒNKŒ—_JKKš[˜ÛY\Êš˜\ˆŠI‰’Ë˜Y
[ŠÖÌKŒWKËŒKKŒKËŒ‹KËŒKŒWKËŒ‹Œ×KËŒŒWWKLŠKˆØN˜M‹Ü–ÌKŒNKŒ—_JKKš[˜ÛY\ÊœÜšYÈŠI‰’Ë˜Y
™]ÈÜÊŒËŒŠKˆÍYMØLØH‹Ü–ÌKŒLKŒWKŽ–ËKŒË_JKKš[˜ÛY\Ê˜ÛÝŠI‰’Ë˜Y
›ŠŒKŒËŒLÊKˆØÎXH‹Ü–ËŒ‹KŒËŒWKŽ–ÌŒ‹ŒW_JKKš[˜ÛY\Ê›™]ŠI‰’Ë˜Y
ÚJŒ‹ŠKˆÎXNMŒˆ‹Ü–ÌKŒMKŒ×KÎ–ÌK‹W_JKKš[˜ÛY\Êœ›ÜHŠI‰’Ë˜Y
\ÊŒKŒMKM
KˆØNM˜H‹Ü–ÌKŒMŒ×KŽ–ÓX]”KÌ‹_JJK
ËÊK‹œ›Ý][Û‹žVJ‹ŒËËœ\Ú
ÜÚÝ[\Žž‹[›ÝÎšËÚYN–_J_[]ÏV×NÙ›ÜŠ]HÙ–ËLKWJ^Û][™]ÈZNÞ‹œÜÚ][Û‹œÙ]
J‹ŒLŠKŒË
KK˜Y
ŠNÛ]Ï[™]ÈZNÚËœÜÚ][Û‹œÙ]
KŒŒ‹
K‹˜Y
ÊNÛ][™]È›ŽÖ˜Y
ÊŒŒMKËL
KK›Ý\Ù\œßÜ–ÌKŒLK_JK
‹
NÛ]Ï[™]È›ŽÒË˜Y
ÊŒÌKŒM‹ËL
KK›Ý\Ù\œß‹Ü–ÌKŒLK_JKK˜›ÛÝÉ‰’Ë˜Y
ÊŒÍ‹ŒËËL
KK˜›ÛÝËÜ–ÌKŒNK_JKË˜Y
›ŠŒ‹ŒËŒLŠKK˜›ÛÝßˆÍXMÌÌ‹Ü–ÌKŒNŒ—_JKK˜›ÛÝßË˜Y
›ŠŒŒŒL
KˆÌÙL™LŒ‹Ü–ÌKŒÌ‹Œ—_JK
ËÊKËœ\Ú
Ú\ž‹Û™YNšËÚYN–_J_[]KŽN
šKšZYÚÜ™]\›ˆËœØØ[KœÙ]ØØ[\ŠKšZYÚ
KÜ›ÛÝ™Ë›ÙN›KÜœÛÎ“KÚÚ\‹™XÚÎËXY”‹\›\Î‘ËYÜÎ•ËY\Ú\ÎœZYÚ•‹ÜXÎš__]˜\ˆ˜ÏXÛ\ÜÞØÛÛœÝXÝÜŠK^ßJ^Ý\ËœÜXÏYK\ËœšYÏQJK
K\Ëœ›ÛÝ]\ËœšYËœ›ÛÝ\Ëœ\ÙOSX]œ˜[™ÛJ
J–\ËœÜYYL\ËšXY[™Ï[‹šXY[™ÏÏÌ\Ë\™Ù]XY[™Ï]\ËšXY[™Ë\ËœÜÏ[™]ÈÊ‹ž‹ž_‹žŸ
K\Ëœ™]]\ËœÜË˜ÛÛ™J
K\Ë›ÛÚÏ[™]ÈK\Ë›ÛÚÕ\™Ù][[\ËšYTÙYYYKœÙYY	LYLËÌYLÊŒL\Ë[ÏL\Ë˜›[™L\Ëœ›ÛÝœÜÚ][Û‹˜ÛÜJ\ËœÜÊ_\Ù]ÜÚ][ÛŠKŠ^Ý\ËœÜËœÙ]
KŠ_]\]JKŠ^Û]ÏSX]š\Ý
\ËœÜËž]\Ëœ™]‹ž\ËœÜËž‹]\Ëœ™]‹žŠKYOŒÜËÙJŠ\Ë˜[š[RßJNŒÝ\ËœÜYY
ÏJ‹]\ËœÜYY
JŠKSX]™^
YJŒM
JKÏŒYKM	‰Š\Ë\™Ù]XY[™ÏSX]˜][ŒŠ\ËœÜËž]\Ëœ™]‹ž\ËœÜËž‹]\Ëœ™]‹žŠJK\Ëœ™]‹˜ÛÜJ\ËœÜÊNÛ]O^]
\ËœÜYYÌËŒ‹JNÝ\Ë˜›[™
ÏJK]\Ë˜›[™
JŠKSX]™^
YJŒL
JK\ËšXY[™ÏV›Š\ËšXY[™Ë\Ë\™Ù]XY[™ËKSX]™^
YJŒLÊJK\Ëœ›ÛÝœÜÚ][Û‹˜ÛÜJ\ËœÜÊK\Ëœ›ÛÝœ›Ý][Û‹žO]\ËšXY[™ÎÛ]Ï]\ËœšYËÏ]\Ë˜›[™Ý\Ëœ\ÙJÏYJŠ\ËœÜYY
Œ‹ŒÍJ‹Ê›ZX™X\š[™ËXØY
‹ÛZØZ]
\ÊK˜ØY
ËŒJNÛ]]\Ëœ\ÙJ“X]”KSX]œÚ[Š
KSX]˜ÛÜÊ
KÏJ\ËœÜXË›[ˆOOHšÛ™YHËN‹Î
J˜Ê‹Ê›ZX™X\š[™Ë\ÝšYJ‹ÛZØZ]
\ÊKœÝšYKOSX]œÚ[Š
Œ‹ŒJÝ\ËšYTÙYY
J‹ŒŽÛË˜›ÙKœÜÚ][Û‹žOKLŠÓX]˜XœÊŠJ‹ŒÌŠ˜ËKŒLŠ˜ÊÛJ‹ŒËË˜›ÙKœ›Ý][Û‹žOYŠ‹ŒÊ˜ËËÜœÛËœ›Ý][Û‹žKŒMŠ˜Ê‹Ê›ZX™X\š[™Ë[X[Š‹ÛZØZ]
\ÊK›X[ŠÓX]œÚ[Š
‹ÊÝ\ËšYTÙYY
J‹ŒJŠKXÊKËÜœÛËœ›Ý][Û‹žSX]œÚ[Š
‹JÝ\ËšYTÙYY
ŒÊJ‹ŒLŠŠKXÊKËÜœÛËœØØ[KœÙ]
JÛKK[J‹KJÛJKËœÚÚ\œ›Ý][Û‹žKKŒJ˜ÊÙŠ‹ŒÊ˜ËËœÚÚ\œØØ[KœÙ]
JËŒLŠ˜ËKJËŒŠ˜Ê“X]˜XœÊŠJËŒŠ˜ÊNÙ›ÜŠ]ÙˆË›YÜÊ^Û]YŠžœÚYNÞš\œ›Ý][Û‹žKXŠ™ËKŒ
˜ËšÛ™YKœ›Ý][Û‹žSX]›X^

žœÚYJJ‹ŽMJ˜ÊËŒŠ˜ÊÊKXÊJ‹ŒŸ[]O]\Ë[ÎÙ›ÜŠ]ÙˆË˜\›\Ê^Û]ÏYŠžœÚYJ‹MJ˜ÊÓX]œÚ[Š
ŒKŒÊÝ\ËšYTÙYY
ÞœÚYJJ‹ŒJŠKXÊKOKKŒÍJ˜ËKŒLŽÞœÚYOOOKLI‰“OŒ	‰ŠÏTÊŠKSJJÊKÍJÓX]œÚ[Š
ŒËŒJJ‹ŒN
J“KOPJŠKSJJÊKŽJÓX]œÚ[Š
Œ‹ŒÊJ‹ŒŠJ“JKœÚÝ[\‹œ›Ý][Û‹žTË™[›ÝËœ›Ý][Û‹žPKœÚÝ[\‹œ›Ý][Û‹ž^œÚYJŠŒÊËŒJ˜Ê_KÊ›ZX™X\š[™Ë\ÜÙJ‹Ýž^ÛZšYÔÜÙJ\ËËËJ_XØ]Ú
ZJ^ßKÊ›ZX™X\š[™Ë\ÜÙKY[™
‹Û]LLÚYŠ\Ë›ÛÚÕ\™Ù]
^Û]]\Ë›ÛÚÕ\™Ù]ž]\ËœÜËž]\Ë›ÛÚÕ\™Ù]ž‹]\ËœÜËž‹ÏSX]˜][ŒŠŠK]\ËšXY[™ÎÔÏJ
ÊÓX]”JIV
Ö
IVSX]”K^]
ËLKJJŠKXÊK^]
J\Ë›ÛÚÕ\™Ù]žKJ\ËœÜËžJËŽJJJ‹KŒKŒŠJŠKXÊ_Y[ÙHSX]œÚ[Š
‹ŒÌJÝ\ËšYTÙYY
ÊJ‹ŒJŠKXÊJŠX]œÚ[Š
‹ŒLÊÝ\ËšYTÙYY
O‹ŒÏÌNŒ
NÓOŒ	‰Š
ÏSX]œÚ[Š
ŒŠJ‹ŒJ“JK\Ë›ÛÚËž
ÏJ‹]\Ë›ÛÚËž
JŠKSX]™^
YJŠJK\Ë›ÛÚËžJÏJ]\Ë›ÛÚËžJJŠKSX]™^
YJŠJKËšXYœ›Ý][Û‹žO]\Ë›ÛÚËžËšXYœ›Ý][Û‹ž]\Ë›ÛÚËžJËŒ
˜ÎÚYŠ\ËœÜXË˜[^Ø[Ê[Z[^ÜÙJ\ËË
_\Ù]›\Ú
J^ÚYŠ\Ë—Ù›\ÚX]OOYJ^Ù›ÜŠ]Ùˆ\ËœšYË›Y\Ú\Ê]\Ù\‘]K˜˜\ÙSX]
\Ù\‘]K˜˜\ÙSX]]›X]\šX[
K›X]\šX[Y_\Ù\‘]K˜˜\ÙSX]Ý\Ë—Ù›\ÚX]Y__Y\ÜÜÙJ
^Ù›ÜŠ]HÙˆ\ËœšYË›Y\Ú\ÊYK™Ù[ÛY]žK™\ÜÜÙJ
__NÙ[˜Ý[Ûˆš
KOHLJ^Û][™]ÈÛŠÝ™\^ÛÛÜœÎˆL›ÝYÚ™\ÜÎ‹Ž‹Y][™\ÜÎŒÚYN›ÚK[Z\ÜÚ]™N™OÍŽMMÎLŽŒJNÜ™]\›ˆ›Û™Y›Ü™PÛÛ\[O[OžÛ‹[šY›Ü›\ËTš[OYOÞÝ˜[YNŒ‹ŒŸNšKTš[_Ý˜[YN‹ŒÍ_K‹[šY›Ü›\ËTš[PÛÛÜZKTš[PÛÛÜŸÝ˜[YN›™]È™JKŽ‹ŒŠ_KYI‰šKPÝ]	‰Š‹[šY›Ü›\ËPÝ]ZKPÝ]‹[šY›Ü›\ËQ›ØÝ\ÏZKQ›ØÝ\Ë‹[šY›Ü›\ËT™\ÏZKT™\ÊK‹™œ˜YÛY[ÚY\[‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚[šY›Ü›H›Ø]Tš[NÂ[šY›Ü›H™XÌÈTš[PÛÛÜŽØ
ÊYI‰šKPÝ]Ø[šY›Ü›H™XÍPÝ]Â[šY›Ü›H™XÌÈQ›ØÝ\ÎÂ[šY›Ü›H™XÌˆT™\ÎÂ˜
ÝÛŽˆˆŠJKœ™\XÙJˆÚ[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[ˆ‹Ú[˜ÛYHÛ\[™×Ü[™\×Ùœ˜YÛY[‚˜
ÊYI‰šKPÝ]Þ˜ÎˆˆŠJKœ™\XÙJˆÚ[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[‚ˆ›Ø]š[QˆHÝÊKˆHÛ[\
XœÊÝ
›Ü›X[^™J›Ü›X[
K›Ü›X[^™J•šY]ÔÜÚ][ÛŠJJK‹KŠKËŒŠNÂˆÝ[[Z\ÜÚ]™T˜YX[˜ÙH
ÏHTš[PÛÛÜˆ
ˆš[Qˆ
ˆTš[H
ˆY™\ÙPÛÛÜ‹œ™ØŽØ
_K˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆ›ZYšYÝ\™HŠÊOÈ‹YˆŽˆˆŠKY[˜Ý[Ûˆ
J^Û]O[™]È›ŽÙK˜Y
›Š‹ŒŒ‹ŒÊKˆÍØML™H‹Ü–ÌŒLK_JKK˜Y
ÚJŒMKŒMK‹L‹LJKˆÎMMÍ‹Ü–ÌŒŒ‹KŽ–ÌX]”KÌ—KÎ–ÌKKW_JNÙ›ÜŠ]ˆÙ–ËKŒMKŒMWJYK˜Y
›ŠŒÍKŒŒÌŠKˆØÎXMH‹Ü–Ü‹ŒL‹_JKK˜Y
\ÊŒML‹ŒL‹KM
KˆØÎXMH‹Ü–Ü‹ŒŒ‹KŽ–ÌX]”KÌ‹_JNÙK˜Y
›ŠŒ‹ŒËŒŠKˆÙXH‹Ü–ÌŒ‹ŒMMW_JNÛ]YK˜Z[

K[™]ÈÝ
JNÛ‹˜Ø\ÝÚYÝÏHL‹œ™XÙZ]™TÚYÝÏHLÛ]Ï[™]ÈZNÜ™]\›ˆË˜Y
ŠKßY[˜Ý[ÛˆÚ

^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÚKÚYZKšZYÚMÛ]OZK™Ù]ÛÛ^
Œ™ŠKYK˜Ü™X]T˜YX[Ü˜YY[
Ì‹Ì‹Ì‹Ì‹ÌŠNÝ˜YÛÛÜ”ÝÜ
œ™Ø˜JMKMKMKJHŠK˜YÛÛÜ”ÝÜ
ŒÍKœ™Ø˜JMKMKMKMJHŠK˜YÛÛÜ”ÝÜ
Kœ™Ø˜JMKMKMK
HŠKK™š[Ý[O]K™š[™XÝ

NÛ][™]ÈÊJNÜ™]\›ˆ‹˜ÛÛÜ”ÜXÙOQ]Ÿ]˜\ˆŒX˜]šX]H›Ø]TÚ^™NÈ]šX]H›Ø]P[NÈ]šX]H™XÌÈPÛÛÜŽÂ˜\žZ[™È›Ø][NÈ˜\žZ[™È™XÌÈÛÛÜŽÂ[šY›Ü›H›Ø]TØØ[NÂ›ÚYXZ[Š
^Âˆ[HHP[NÈÛÛÜˆHPÛÛÜŽÂˆ™XÍ]ˆH[Ù[šY]ÓX]š^
ˆ™XÍ
ÜÚ][Û‹KŠNÂˆ›Ø]H[]‹žŽÂˆÛÔÚ[Ú^™HHZ[ŠTÚ^™H
ˆTØØ[HÈX^
ŒK
KM‹ŠNÂˆ[H
HÛ[ÛÝÝ\
ŽK‹Œ‹
NÂˆÛÔÜÚ][ÛˆH›Ú™XÝ[Û“X]š^
ˆ]ŽÂŸXLX[šY›Ü›HØ[\\Œ‘SX\È˜\žZ[™È›Ø][NÈ˜\žZ[™È™XÌÈÛÛÜŽÂ›ÚYXZ[Š
^Âˆ™XÍH^\™L‘
SX\ÛÔÚ[ÛÛÜ™
NÂˆÛÑœ˜YÐÛÛÜˆH™XÍ
ÛÛÜ‹˜H
ˆ[JNÂˆYˆ
ÛÑœ˜YÐÛÛÜ‹˜HŒ
H\ØØ\™ÂŸXOXÛ\ÜÞØÛÛœÝXÝÜŠKØY]]™NHLKX\›ŸO^ßJ^Ý\Ë›X^YK\Ë˜[]™OL\ËœÜÏ[™]È›Ø]Ì\œ˜^JJŒÊK\ËœÚ^™O[™]È›Ø]Ì\œ˜^JJK\Ë˜[O[™]È›Ø]Ì\œ˜^JJK\Ë˜ÛÛ[™]È›Ø]Ì\œ˜^JJŒÊK\Ë™[[™]È›Ø]Ì\œ˜^JJŒÊK\Ë›Y™O[™]È›Ø]Ì\œ˜^JJK\Ë›X^Y™O[™]È›Ø]Ì\œ˜^JJK\Ë™Ü›ÝÏ[™]È›Ø]Ì\œ˜^JJK\Ë˜L[™]È›Ø]Ì\œ˜^JJNÛ]Ï[™]ÈÜËœÙ]]šX]JœÜÚ][Ûˆ‹™]È
\ËœÜËÊKœÙ]\ØYÙJ\ŠJKËœÙ]]šX]J˜TÚ^™H‹™]È
\ËœÚ^™KJKœÙ]\ØYÙJ\ŠJKËœÙ]]šX]J˜P[H‹™]È
\Ë˜[KJKœÙ]\ØYÙJ\ŠJKËœÙ]]šX]J˜PÛÛÜˆ‹™]È
\Ë˜ÛÛÊKœÙ]\ØYÙJ\ŠJKËœÙ]˜]Ô˜[™ÙJ
K\Ë™Ù[Ï\Ë\Ë›X][™]È
Ý[šY›Ü›\ÎžÝSX\žÝ˜[YN›ŸÚ

_KTØØ[NžÝ˜[YN_K™\^ÚY\ŽŒœ˜YÛY[ÚY\Ž•L˜[œÜ\™[ˆL\Üš]NˆLK›[™[™ÎÓ[Ž“ßJK\ËœÚ[Ï[™]ÈÜŠË\Ë›X]
K\ËœÚ[Ë™œ\Ý[PÝ[YHLK\ËœÚ[Ëœ™[™\“Ü™\M_Y[Z]
K‹Ê^ÚYŠ\Ë˜[]™O]\Ë›X^
\™]\›ŽÛ]]\Ë˜[]™JÊÎÝ\ËœÜÖÜŠŒ×OYK\ËœÜÖÜŠŒÊÌWO]\ËœÜÖÜŠŒÊÌ—O[‹\Ë™[ÜŠŒ×O\Ëž\Ë™[ÜŠŒÊÌWO\Ëž_\Ë™[ÜŠŒÊÌ—O\ËžŸ\ËœÚ^™VÜ—O\ËœÚ^™_K\Ë™Ü›ÝÖÜ—O\Ë™Ü›Ýß\Ë›Y™VÜ—OL\Ë›X^Y™VÜ—O\Ë›Y™_K\Ë˜LÜ—O\Ë˜[OÏÌNÛ]O\Ë˜ÛÛÜŸÌKKWNÝ\Ë˜ÛÛÜŠŒ×OXVÌK\Ë˜ÛÛÜŠŒÊÌWOXVÌWK\Ë˜ÛÛÜŠŒÊÌ—OXVÌ—_]\]JK
^Ý\Ë›X][šY›Ü›\ËTØØ[K˜[YO]Û]]\Ë˜[]™NÙ›ÜŠ]ÏLÜÏŽÜÊÊÊ^ÚYŠ\Ë›Y™VÜ×JÏYK\Ë›Y™VÜ×O]\Ë›X^Y™VÜ×J^Û‹KNÛ]O[ŽÝ\ËœÜË˜ÛÜUÚ][ŠÊŒËJŒËJŒÊÌÊK\Ë™[˜ÛÜUÚ][ŠÊŒËJŒËJŒÊÌÊK\Ë˜ÛÛ˜ÛÜUÚ][ŠÊŒËJŒËJŒÊÌÊK\ËœÚ^™VÜ×O]\ËœÚ^™VØWK\Ë™Ü›ÝÖÜ×O]\Ë™Ü›ÝÖØWK\Ë›Y™VÜ×O]\Ë›Y™VØWK\Ë›X^Y™VÜ×O]\Ë›X^Y™VØWK\Ë˜LÜ×O]\Ë˜LØWKËKNØÛÛ[Y_[]]\Ë›Y™VÜ×KÝ\Ë›X^Y™VÜ×NÝ\ËœÜÖÜÊŒ×JÏ]\Ë™[ÜÊŒ×J™K\ËœÜÖÜÊŒÊÌWJÏ]\Ë™[ÜÊŒÊÌWJ™K\ËœÜÖÜÊŒÊÌ—JÏ]\Ë™[ÜÊŒÊÌ—J™K\Ë™[ÜÊŒ×JLKYJ‹‹\Ë™[ÜÊŒÊÌ—JLKYJ‹‹\ËœÚ^™VÜ×JÏ]\Ë™Ü›ÝÖÜ×J™K\Ë˜[VÜ×O]\Ë˜LÜ×J“X]œÚ[ŠX]”J“X]›Z[ŠKŠŒKŒJJJŠK\Š‹ŒÊ_]\Ë˜[]™O[‹\Ë™Ù[ËœÙ]˜]Ô˜[™ÙJŠNÙ›ÜŠ]ÈÙ–ÈœÜÚ][Ûˆ‹˜TÚ^™H‹˜P[H‹˜PÛÛÜˆ—J]\Ë™Ù[Ë˜]šX]\ÖÜ×K›™YYÕ\]OHLXÛX\Š
^Ý\Ë˜[]™OL\Ë™Ù[ËœÙ]˜]Ô˜[™ÙJ
_Y\ÜÜÙJ
^Ý\Ë™Ù[Ë™\ÜÜÙJ
K\Ë›X]™\ÜÜÙJ
__KØÏXÛ\ÜÞØÛÛœÝXÝÜŠOLŒ
^Û]ZÊÍÊNÝ\Ë˜ÛÝ[YK\Ë˜˜\ÙO[™]È›Ø]Ì\œ˜^JJŒÊK\ËœÜÏ[™]È›Ø]Ì\œ˜^JJŒÊNÛ][™]È›Ø]Ì\œ˜^JJKÏ[™]È›Ø]Ì\œ˜^JJK[™]È›Ø]Ì\œ˜^JJŒÊNÙ›ÜŠ]ÏLÛÏNÛÊÊÊ]\Ë˜˜\ÙVÛÊŒ×O]

K\Ë˜˜\ÙVÛÊŒÊÌWO]

K\Ë˜˜\ÙVÛÊŒÊÌ—O]

K–Û×OKŒLŠÝ

J‹ŒŒ‹ÖÛ×OKŒÊÝ

J‹MK–ÛÊŒ×OLK–ÛÊŒÊÌWOKŽK–ÛÊŒÊÌ—OKÌŽÛ]O[™]ÈØKœÙ]]šX]JœÜÚ][Ûˆ‹™]È
\ËœÜËÊKœÙ]\ØYÙJ\ŠJKKœÙ]]šX]J˜TÚ^™H‹™]È
‹JJKKœÙ]]šX]J˜P[H‹™]È
ËJJKKœÙ]]šX]J˜PÛÛÜˆ‹™]È
‹ÊJK\Ë™Ù[ÏXK\Ë˜[P˜\ÙO\ËœÛXÙJ
K\Ë›X][™]È
Ý[šY›Ü›\ÎžÝSX\žÝ˜[YN’Ú

_KTØØ[NžÝ˜[YNŒÌ_K™\^ÚY\ŽŒœ˜YÛY[ÚY\Ž•L˜[œÜ\™[ˆL\Üš]NˆLK›[™[™Î“[ŸJK\ËœÚ[Ï[™]ÈÜŠK\Ë›X]
K\ËœÚ[Ë™œ\Ý[PÝ[YHLK\ËœÚ[Ëœ™[™\“Ü™\MŸ]\]JK‹Ë‹J^Û]Ï[‹ÏSX]›Z[ŠŠ‹K‹ŠNÙ›ÜŠ]LÙ\Ë˜ÛÝ[ÙŠÊÊ^Û]]\Ë˜˜\ÙVÙŠŒ×KO]\Ë˜˜\ÙVÙŠŒÊÌWKÏ]\Ë˜˜\ÙVÙŠŒÊÌ—KOJ

›ÊÙJ‹ŒLJÓX]œÚ[ŠJ‹ŒÊÙŠJ‹]ž
I[ÊÛÊI[Ë[ËÌŠÝžOJ
Ê›ÊÙJ‹ŒJÓX]˜ÛÜÊJ‹ŒJÙŠŒKŒÊJ‹]žŠI[ÊÛÊI[Ë[ËÌŠÝž‹]žJÊJ˜ÊÓX]œÚ[ŠJ‹
ÙŠ‹ÊJ‹ŒJÙJ‹ŒŠIXÎÝ\ËœÜÖÙŠŒ×O[K\ËœÜÖÙŠŒÊÌWO]‹\ËœÜÖÙŠŒÊÌ—OS_]\Ë™Ù[Ë˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHLÛ]]\Ë™Ù[Ë˜]šX]\Ë˜P[K˜\œ˜^NÙ›ÜŠ]LÙ\Ë˜ÛÝ[ÙŠÊÊZÙ—O]\Ë˜[P˜\ÙVÙ—JœÎÚYŠ\Ë™Ù[Ë˜]šX]\Ë˜P[K›™YYÕ\]OHLJ^Û]]\Ë™Ù[Ë˜]šX]\Ë˜PÛÛÜ‹˜\œ˜^NÙ›ÜŠ]LÙ\Ë˜ÛÝ[Ù
ÊÊY–Ù
Œ×OXVÌK–Ù
ŒÊÌWOXVÌWK–Ù
ŒÊÌ—OXVÌ—NÝ\Ë™Ù[Ë˜]šX]\Ë˜PÛÛÜ‹›™YYÕ\]OHL]\Ë›X][šY›Ü›\ËTØØ[K˜[YO\ŸY\ÜÜÙJ
^Ý\Ë™Ù[Ë™\ÜÜÙJ
K\Ë›X]™\ÜÜÙJ
__KÏXÛ\ÜÞØÛÛœÝXÝÜŠONJ^Ý\Ë˜ÛÝ[YNÛ]V×KV×KÏJËËŠOOžÝœ\Ú
‹‹›Ë‹‹˜Ë‹‹š
K‹œ\Ú
‹‹™Š_NÜÊÌŒL—KËKŒËKŒKËŒËKŒKÌJKÊÌŒ×KËKŒÍ‹KŒKÌKŒ×KÌKJKÊÌŒ×KÌKŒ×KËŒÍ‹KŒKÌWJNÛ][™]ÈÜ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È
ÊJK‹œÙ]]šX]JÚ[™È‹™]È
‹JJK‹˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]O[™]È›Ø]Ì\œ˜^JJNÙ›ÜŠ]ÏLÛÏNÛÊÊÊXVÛ×O[ÊŒKÎÜ‹œÙ]]šX]J˜T\ÙH‹™]ÈÜÊKJJK\Ë›X][™]È[ŠØÛÛÜŽŒLÚYN›ÚK›ÙÎˆLJK\Ë›X]›Û™Y›Ü™PÛÛ\[O[ÏOžÛË[šY›Ü›\ËU[YO]\ËU[YO^Ý˜[YNŒKË™\^ÚY\[Ë™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚˜]šX]H›Ø]Ú[™ÎÈ]šX]H›Ø]T\ÙNÈ[šY›Ü›H›Ø]U[YNØ
Kœ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆ˜[œÙ›Ü›YYžH
ÏHÚ[™È
ˆÚ[ŠU[YH
ˆKˆ
ÈT\ÙJH
ˆŒŒˆ
ˆXœÊ˜[œÙ›Ü›YYž
H
ˆËŽØ
_K\Ë›Y\Ú[™]È\Ê‹\Ë›X]JK\Ë›Y\Ú™œ\Ý[PÝ[YHLK\Ë™Ù[Ï\‹\Ë›O[™]ÈÝ\ËœO[™]ÈšK\Ë™O[™]ÈK\Ë[™]ÈË\ËœÏ[™]ÈÊŽKŽKŽJK\Ëœ\˜[\ÏP\œ˜^K™œ›ÛJÛ[™Ý™_K
ËÊOOŠÜŽŽJØÉM
ŒËŒLÊØÉLÊŒKŽÜ‹ŒN
ØÉMJ‹ŒËÎ˜Ê‹Ë\Ž˜ÉLÌN‹L_JJ_]\]JKŠ^Ý\ËU[YI‰Š\ËU[YK˜[YOYJK\Ëœ\˜[\Ë™›Ü‘XXÚ

ËŠOOžÛ]OYJœËœÜ
œË™\ŠÜË›ËÏ]
ÓX]˜ÛÜÊJJœËœŠÓX]œÚ[ŠJ‹ŒJÜŠJŒ‹Ï[ŠÓX]œÚ[ŠJJœËœŠ‹Ž\Ëš
ÓX]œÚ[ŠJ‹JÜŠJ‹ŽÝ\Ë™KœÙ]
X]œÚ[ŠJ‹ÊÜŠJ‹ŒMKXJœË™\ŠÊË™\ŒÓX]”NŒ
KX]œÚ[ŠJJ‹ŒŠœË™\ŠK\ËœKœÙ]œ›ÛQ][\Š\Ë™JK\Ë‹œÙ]
ËÊK\Ë›K˜ÛÛ\ÜÙJ\Ë‹\ËœK\ËœÊK\Ë›Y\ÚœÙ]X]š^]
‹\Ë›J_JK\Ë›Y\Úš[œÝ[˜ÙSX]š^›™YYÕ\]OHLY\ÜÜÙJ
^Ý\Ë™Ù[Ë™\ÜÜÙJ
K\Ë›X]™\ÜÜÙJ
__NÙ[˜Ý[Ûˆ›ÊKOKŒÍK
^Û][™]È˜JK
NÛ‹œ›Ý]V
SX]”KÌŠNÛ]Ï[™]È[ŠØÛÛÜŽšK˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆLK›[™[™Î“[‹Û™SX\YˆLKÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹MJK[™]ÈÝ
‹ÊNÜ™]\›ˆ‹œ™[™\“Ü™\N‹š\ÚX›OHLKŸY[˜Ý[ÛˆŒ
KOKJ^Û]YØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÝÚY]šZYÚMÛ]]™Ù]ÛÛ^
Œ™ŠKÏ[‹˜Ü™X]T˜YX[Ü˜YY[
Ì‹Ì‹Ì‹Ì‹ÌŠNÜË˜YÛÛÜ”ÝÜ
œ™Ø˜JMKMKMKŽJHŠKË˜YÛÛÜ”ÝÜ
Kœ™Ø˜JMKMKMKŒÍJHŠKË˜YÛÛÜ”ÝÜ
Kœ™Ø˜JMKMKMK
HŠK‹™š[Ý[O\Ë‹™š[™XÝ

NÛ][™]ÈÊ
KO[™]È[ŠJŒ‹JŒŠNØKœ›Ý]V
SX]”KÌŠNÛ]Ï[™]È[ŠØÛÛÜŽšKX\œ‹˜[œÜ\™[ˆL\Üš]NˆLK›[™[™Î“[‹Û™SX\YˆLKÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹MJKÏ[™]ÈÝ
KÊNÜ™]\›ˆËœ™[™\“Ü™\MËß]˜\ˆXÏXÛ\ÜÞØÛÛœÝXÝÜŠOM
^Ý\Ë™Ü›Ý\[™]ÈZK\ËœÜš]SX][™]È\ÊÛX\’Ú

KÛÛÜŽŒMÍMÍNM‹›[™[™Î“[‹\Üš]NˆLK˜[œÜ\™[ˆLÛ™SX\YˆL_JK\Ë˜ÛÜ™SX][™]È\ÊÛX\\ËœÜš]SX]›X\ÛÛÜŽŒMÍÌÌÌŒ›[™[™Î“[‹\Üš]NˆLK˜[œÜ\™[ˆLÛ™SX\YˆL_JK\Ë›YÚÏV×K\Ëš][\ÏV×NÙ›ÜŠ]LÝNÝ
ÊÊ^Û][™]ÈœÊMÍLÌMKKŠNÛ‹˜Ø\ÝÚYÝÏHLK\Ë›YÚËœ\Ú
ŠK\Ë™Ü›Ý\˜Y
Š__\Ù]
J^Ù›ÜŠ]Ùˆ\Ëš][\Ê]\Ë™Ü›Ý\œ™[[Ý™J™ÛÝË˜ÛÜ™JNÝ\Ëš][\ÏYK›X\

ŠOOžÛ]Ï[™]È\Ê\ËœÜš]SX]
NÜËœØØ[KœÙ]ØØ[\ŠMJKËœÜÚ][Û‹œÙ]
žžKžŠNÛ][™]È\Ê\Ë˜ÛÜ™SX]
NÜ™]\›ˆ‹œØØ[KœÙ]ØØ[\ŠŒLÊK‹œÜÚ][Û‹œÙ]
žžKžŠK\Ë™Ü›Ý\˜Y
ËŠKË‹‹ÛÝÎœËÛÜ™Nœ‹ÙYY›ŠŒ‹ŒÍß_J_]\]JKŠ^Û]Ï]\Ëš][\ËœÛXÙJ
KœÛÜ

‹JOOœ‹™ÛÝËœÜÚ][Û‹™\Ý[˜ÙUÔÜ]X\™Y
ŠKXK™ÛÝËœÜÚ][Û‹™\Ý[˜ÙUÔÜ]X\™Y
ŠJNÝ\Ë›YÚË™›Ü‘XXÚ

‹JOOžÛ]Ï\ÖØWNÚYŠ[ßKŒJ^Ü‹š[[œÚ]OLÜ™]\›Ÿ[]ÏKŽJÓX]œÚ[ŠJŒLJÛËœÙYY
J‹ŒŠÓX]œÚ[ŠJŒŒËÊÛËœÙYY
ŒÊJ‹ŒNÜ‹œÜÚ][Û‹˜ÛÜJË™ÛÝËœÜÚ][ÛŠK‹œÜÚ][Û‹žJÏKŒK‹š[[œÚ]OJËœÝÙ\Ÿ‹ŒŠJ
˜Ë‹™\Ý[˜ÙO[Ëœ˜[™Ù__JNÙ›ÜŠ]ˆÙˆ\Ëš][\Ê^Û]OKŽJÓX]œÚ[ŠJŒLÊÜ‹œÙYY
J‹Œ
ÓX]œÚ[ŠJŒŽJÜ‹œÙYY
J‹ŒNÜ‹™ÛÝË›X]\šX[›ÜXÚ]OLK‹™ÛÝËœØØ[KœÙ]ØØ[\ŠJ˜JŠŒÍJËJ
JŠ‹œØØ[_JJK‹˜ÛÜ™KœØØ[KœÙ]
ŒJ˜JŠ‹œØØ[_JKŒM
˜JŠ‹œØØ[_JKJK‹™ÛÝËš\ÚX›O\‹˜ÛÜ™Kš\ÚX›O]‹ŒŸ_Y\ÜÜÙJ
^Ý\ËœÜš]SX]›X\™\ÜÜÙJ
K\ËœÜš]SX]™\ÜÜÙJ
K\Ë˜ÛÜ™SX]™\ÜÜÙJ
__NÝ˜\ˆXÏXÛ\ÜÞØÛÛœÝXÝÜŠJ^Ý\Ë˜Ø[˜\ÏYK\Ë˜ÝYK™Ù]ÛÛ^
Œ™ŠK\Ë˜ØXÚO[™]ÈX\\Ëš]ÏV×K\ËÏL\ËšL\Ë™L_\™\Ú^™JKŠ^ÊHOO]\ËßOO]\ËšˆOO]\Ë™ŠI‰Š\ËÏYK\Ëš]\Ë™[‹\Ë˜Ø[˜\ËÚYSX]›X^
KX]œ›Ý[™
J›ŠJK\Ë˜Ø[˜\ËšZYÚSX]›X^
KX]œ›Ý[™

›ŠJJK\Ë˜ÝœÙ]˜[œÙ›Ü›J‹‹
K\Ë˜Ý˜ÛX\”™XÝ
K
K\Ëš]Ë›[™ÝL\Üš]JKŠ^Û]ÏYJÈŸŠÝ
ÈŸŠÛŠÈŸŠÝ\Ë™ŠÈŸŠÊ\[ÙˆLNˆOOH[™Yš[™Y‰‰’LN‹›[™ÏÒLN‹›[™Ê
NˆˆŠK]\Ë˜ØXÚK™Ù]
ÊNÚYŠŠ\™]\›ˆŽÛ]OLLËÏLLÏSX]›X^
‹\Ë™ŠŒKJKJJÛÊJŒ‹JJÛÊJŒŠÌLYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÙÚYSX]˜ÙZ[

˜ÊKšZYÚSX]˜ÙZ[
Š˜ÊNÛ]OY™Ù]ÛÛ^
Œ™ŠNÝKœØØ[JËÊNÛ]ÏZÌ‹OXJÛÎÝKœÚYÝÐÛÛÜHœ™Ø˜JMJH‹KœÚYÝÐ›\M‹KœÚYÝÓÙ™œÙ]OLŽÛ]O[OOH˜›ÜÜÈŸOOH›[™X\šÈŽÝK˜™YÚ[”]

KOÊK›[Ý™UÊËKXKLŠKK›[™UÊÊØJÌ‹JKK›[™UÊËJØJÌŠKK›[™UÊËXKL‹JKK˜ÛÜÙT]

JNK˜\˜ÊËKKX]”JŒŠNÛ]]K˜Ü™X]S[™X\‘Ü˜YY[
KXKJØJNÜ™]\›ˆ‹˜YÛÛÜ”ÝÜ
ˆÌÙˆŠK‹˜YÛÛÜ”ÝÜ
KˆÌŒYŒYŠKK™š[Ý[O]‹K™š[

KKœÚYÝÐÛÛÜH˜[œÜ\™[‹K›[™UÚYLK‹KœÝ›ÚÙTÝ[O]KœÝ›ÚÙJ
KK›[™UÚYKŽKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKŒN
H‹K˜™YÚ[”]

KOÊK›[Ý™UÊËKXJÌKJKK›[™UÊÊØKLKKJKK›[™UÊËJØKLKJKK›[™UÊËXJÌKKJKK˜ÛÜÙT]

JNK˜\˜ÊËKKL‹X]”JŒŠKKœÝ›ÚÙJ
KK™š[Ý[O]K˜™YÚ[”]

KK›[Ý™UÊËMJØJÊOÌN‹LJJKK›[™UÊÊÍJØJÊOÌN‹LJJKK›[™UÊËJØJÎ
KK˜ÛÜÙT]

KK™š[

KK™š[Ý[O]K^[YÛH˜Ù[\ˆ‹K^˜\Ù[[™OH›ZYH‹K™›ÛXÌ	ÙK›[™ÝŒOÌLNŒM\“›ÝÈØ[œÈ”‹’\˜YÚ[›ÈØ[œÈ‹Ø[œË\Ù\šY˜K™š[^
KËJËJK^ØÎ™Îš™‹ÞN›KØØ[N˜ßK\Ë˜ØXÚKœÙ]
ËŠKŸX˜YÙJK‹ËÜØØ[NœLKÚ[™˜OHˆ‹[ÙN›ÏL˜ÏL[NšLK]™ŸO^ßJ^Û]]\Ë˜ÝO]\ËœÜš]J‹ËJKÏ\ŠŠJÛÊ‹Œ
“X]œÚ[ŠÊ
JKO]K•Ê™ËO]K’
™ÎÛÏŒ	‰ŠœØ]™J
K™ÛØ˜[[OZ
ŠŒJËŒŠ“X]œÚ[ŠÊ
JK™š[Ý[O\Ë˜™YÚ[”]

K˜\˜ÊKJK’]K˜ÞJJ™ËMÊ™ËX]”JŒŠK™š[

Kœ™\ÝÜ™J
JKœØ]™J
K™ÛØ˜[[OZ™˜]Ò[XYÙJK˜ËK[KÌ‹SKKJKœ™\ÝÜ™J
K‰‰\Ëš]Ëœ\Ú
Þ™KNJK’]K˜ÞJJ™ËŽ“X]›X^
ŒMŠ™ÊK‹‹™ŸJ_[X™[
K‹ØXØÙ[œÏHˆÙL˜ÌØHŸO^ßJ^Û]]\Ë˜ÝÜ‹™›ÛIÍŒL‹\“›ÝÈÙ\šYˆ”‹“›ÝÈØ[œÈ”‹Ù\šY‰ÎÛ]O\‹›YX\Ý\™U^
ŠKÚY
ÌŒ‹ÏLKÏSX]›X^
KÌŠÍX]›Z[Š\ËËXKÌ‹MJJKSX]›X^
ÊÍ
NÜ‹œØ]™J
K‹œÚYÝÐÛÛÜHœ™Ø˜JJH‹‹œÚYÝÐ›\N‹™š[Ý[OHœ™Ø˜JM‹ŽJH‹SJ‹ËXKÌ‹[ËKËJK‹™š[

K‹œÚYÝÐÛÛÜH˜[œÜ\™[‹‹œÝ›ÚÙTÝ[O\Ë‹›[™UÚYLK‹œÝ›ÚÙJ
K‹™š[Ý[OHˆÙ™XÙ‹‹^[YÛH˜Ù[\ˆ‹‹^˜\Ù[[™OH›ZYH‹‹™š[^
‹Ë[ËÌŠËJK‹œ™\ÝÜ™J
_XÚ]œ›ÛŠKŠ^Û]Ï]\Ë˜ÝSX]œÚ[ŠŠŒËŒŠJŒ‹NÜËœØ]™J
KË˜[œÛ]JK
ÜŠKËœÚYÝÐÛÛÜHœ™Ø˜JJH‹ËœÚYÝÐ›\MË™š[Ý[OHˆÙ™™NXMˆ‹ËœÝ›ÚÙTÝ[OHˆÍ™XLÍ‹Ë›[™UÚYLKŒ‹Ë˜™YÚ[”]

KË›[Ý™UÊŠKË›[™UÊM‹KLÊKË›[™UÊLJKË›[™UÊ‹KLÊKË˜ÛÜÙT]

KË™š[

KËœÝ›ÚÙJ
KËœ™\ÝÜ™J
_Z]\Ý
K
^Û][[ÏLKÌÙ›ÜŠ]ˆÙˆ\Ëš]Ê^Û]OSX]š\Ý
‹žYK‹žK]
NØO‹œ‰‰˜OÉ‰ŠÏXK\Š_\™]\›ˆŸ_NÙ[˜Ý[ÛˆSJKK‹ËŠ^ÚK˜™YÚ[”]

KK›[Ý™UÊJÜ‹
KK˜\˜ÕÊJÛ‹JÛ‹
ÜËŠKK˜\˜ÕÊJÛ‹
ÜËK
ÜËŠKK˜\˜ÕÊK
ÜËKŠKK˜\˜ÕÊKJÛ‹ŠKK˜ÛÜÙT]

_]˜\ˆŒZOOšJšJŠËLŠšJKO^ÙÝÛŽŒ\“X]”KšYÚ“X]”KÌ‹Y‹SX]”KÌŸKXÏ^ÚYÚžÜÚYÝÎM‹[ÎˆL\ØXN[ˆLØ\ŒK‹\œ˜Z[ŽˆšYÚŸKYY][NžÜÚYÝÎŒŒ[ÎˆLK\ØXNŒ[ˆLKØ\ŒKŒÍK\œ˜Z[Žˆ›YY][HŸKÝÎžÜÚYÝÎŒL[ÎˆLK\ØXNŒ[ˆLKØ\ŒK\œ˜Z[Žˆ›ÝÈŸ_NÙ[˜Ý[Ûˆš

^Û]O[X]ÚYYXJŠÚ[\Ž˜ÛØ\œÙJHŠK›X]Ú\ËOSX]›Z[ŠØÜ™Y[‹ÚYØÜ™Y[‹šZYÚ
OÌ[˜]šYØ]Ü‹™]šXÙSY[[Üž_[˜]šYØ]Ü‹š\™Ø\™PÛÛ˜Ý\œ™[˜Þ_Ü™]\›ˆ_I‰MÈ›ÝÈŽš_È›YY][HŽˆšYÚŸ]˜\ˆZÜ›Ý[™[™›Ï[[Â™[˜Ý[ÛˆZÜ›Ý[™X›JKJ^ÂˆËÈ\‹][HÜ›Ý[™X›Hœ›ÛHH›Ø\™	ÜÈÝÛˆÜ›Ý[™›Þ\Îˆ[™X\ˆÛÛÝ\ˆ
ÈÛÜ›ZYÚÙˆHÜ˜XÙK‚ˆYŠY_Kš[™ÛÜŸKš\ÔÙXU›ÞXYÙ_KšYOOHœ\›Ü×ØÛÝ\Š\™]\›ˆ[Âˆ]ÏLM‹LLKUÊ’ÛÛ[™]È›Ø]Ì\œ˜^JŠ
KÜ[™]È›Ø]Ì\œ˜^JŠK™š[
NNJKX\[™]ÈZ[\œ˜^JŠKZK›[™ÝÌÌÂˆ›ÜŠ]LÝŽÝ
ÊÊ^Âˆ]]
ŒÌÂˆYŠX]œ›Ý[™
VÙŠÎWJHOOMßVÙŠÍOŽM_VÙŠÌMOŽM_VÙŠÌOŽMJXÛÛ[YNÂˆ]OZVÙŠÌWNÂˆYŠX]˜XœÊKZVÙŠÌLWJOŒYKMX]˜XœÊKZVÙŠÌŒWJOŒYKMOKŒßO‹ŒJXÛÛ[YNÂˆ]SX]›Z[ŠVÙ—KVÙŠÌLKVÙŠÌŒJKOSX]›X^
VÙ—KVÙŠÌLKVÙŠÌŒJKŒSX]›Z[ŠVÙŠÌ—KVÙŠÌL—KVÙŠÌŒ—JKŒOSX]›X^
VÙŠÌ—KVÙŠÌL—KVÙŠÌŒ—JNÂˆYŠK^ŽM_K^ŒKŒ_ŒK^ŒŽM_ŒK^ŒŒKŒJXÛÛ[YNÂˆ]SX]œ›Ý[™


ÞJKÌŠKSX]œ›Ý[™

Œ
ÞŒJKÌŠNÂˆYŠUßR
XÛÛ[YNÂˆ]Ï]Š•ÊÝÂˆYŠX\Ú×I‰žOÜÚ×KLYKM
XÛÛ[YNÂˆX\Ú×OLKÜÚ×O^KÛÛÚÊOUÚ
VÙŠÍ—JKÛÛÚÊ
ÌWOUÚ
VÙŠÍ×JKÛÛÚÊ
Ì—OUÚ
VÙŠÎJNÂˆBˆ]]Y]YOV×NÂˆ›ÜŠ]ÏLÚÏŽÚÊÊÊZYŠX\Ú×J^ÙKœÚ]RZYÚÉ‰ŠÜÚ×JÏ]Œ
KÉUËËÕß
_
KÛÛÚÊ
Ì×O]ÜÚ×K]Y]YKœ\Ú
Ê_Y[ÙHÛÛÚÊ
Ì×OKNNNÂˆYŠ\]Y]YK›[™Ý
\™]\›ˆ[ÂˆËÈ]š[™ËØ]\ˆ[™Z\ÜÚ[™È[\ÈZÙHHÛÛÝ\ˆÙˆH™X\™\ÝX\ÛÈ›Ý[™ÈÜ™^HÜˆ›YH›YYÈ[ÈHÜ›Ý[™‚ˆ]ÙY[YX\œÛXÙJ
NÂˆ›ÜŠ]OLÜO]Y]YK›[™ÝÜJÊÊ^Âˆ]Ï\]Y]YVÜWKZÉUËZËÕßÂˆ›ÜŠ]HÙ–ÞŒÚËLN‹LKËLOÚÊÌN‹LKŒÚËUÎ‹LKLOÚÊÕÎ‹LWJ[OL	‰ˆ\ÙY[–ÛWI‰ŠÙY[–ÛWOLKÛÛÛJOXÛÛÚÊKÛÛÛJ
ÌWOXÛÛÚÊ
ÌWKÛÛÛJ
Ì—OXÛÛÚÊ
Ì—K]Y]YKœ\Ú
JJNÂˆBˆ™]\›žÕËÛÛÜX\NÂŸB™[˜Ý[ÛˆZÙ]Ü›Ý[™
Ë]K›Û™J^Âˆ]Ï[[Ýž^ÙÏ[ZÜ›Ý[™X›J]K›Û™J_XØ]Ú
Ê^ÙÏ[[BˆËQÜ›Ý[™^˜[YI‰˜ËQÜ›Ý[™^˜[YK™\ÜÜÙJ
NÂˆ]^[[ÚYŠÊ^Ý^[™]ÈÜÊË˜ÛÛË•ËË’ÚKÚJNÝ^›™YYÕ\]OHLBˆËQÜ›Ý[™^˜[YO]^ËQÜ›Ý[™Z^˜[YO]^ÌNŒZÜ›Ý[™[™›ÏYÎÂŸB™[˜Ý[ÛˆZ›Ø\™]Z[
ÛÜ››Û™KX]Ë]X[]K›ØÚÙY
^ÂˆËÈX˜›\ÈÛˆØ[ØX›HX\[™ÝÈÜ˜\ÜÈ[ˆHYHÙˆØ[È[™ÛˆÜ˜\ÜÞH[\Ëˆ\™[Hš\ÝX[È›Ý[™È›ØÚÜË‚ˆ]Ï[ZÜ›Ý[™[™›ÎÂˆYŠYß]ÛÜ›]ÛÜ›™Ü›Ý\^›Û™_^›Û™K™ÜšY›Û™KšYOOIÝ×Ý[˜WÙØ[\šY\ÉÊ\™]\›ŽÂˆž^Âˆ]›™ZÊ˜Ê
›Û™KšYž›Û™HŠJÈˆÙÜ›Ý[™Y]Z[ŠJK[œÏ\]X[]OOOH›ÝÈËNœ]X[]OOOH›YY][HËÍNŒKÏYË•ËYË’X˜›\ÏV×KYÏV×KÙ[ÜÏV×KˆžOVÈ™YÞ\‹™YÞ\Ù[H‹™YÞ\Ý[\H‹˜[^[™šXH‹œ™YÙXH‹™\Ù\‹›]˜[—Kš[˜ÛY\Ê›Û™K[YJKˆ\Ð›ØÚÙYJŠOOžUßR
›ØÚÙYÈHX›ØÚÙY
›Û™KŠNˆLJNÂˆ›ÜŠ]LÞÞŠÊÊY›ÜŠ]LÞÎÞ
ÊÊ^Âˆ]Ï^Š•ÊÞÂˆYŠYË™X\Ú×_\Ð›ØÚÙY
ŠJXÛÛ[YNÂˆ]OYËÜÚ×KÚ^›Û™K™ÜšYÞ—I‰ž›Û™K™ÜšYÞ—VÞKœ\›™

OJ™[œÏÌJÊ›™

OŒÍOÌNŒ
JÊ›™

OŒLÌŽŒ
NŒÂˆ›ÜŠ]LÜœÜ
ÊÊ^Âˆ]O\›™

J–KŒŠÜ›™

J‹Œ‹ØÏKŒŽ
ÓX]œÝÊ›™

K‹
J‹Œ‹KMŠÜ›™

J‹ŒÍÂˆX˜›\Ëœ\Ú
Þž
ÓX]˜ÛÜÊJJœ‹NžK\ØÊ‹ŒL‹ŽžŠÓX]œÚ[ŠJJœ‹ÎœØËÞNœØÊŠJÜ›™

J‹ŒÍJK›Ýœ›™

J–[Š›™

KKJJ‹ŒËÎ–Ý‹Š‹ŽMKŠ‹ŽW_JNÂˆBˆ›ÜŠ]Ù—[Ù–ÖÌKKËLKKÌWKÌLWWJ^ÂˆYŠZ\Ð›ØÚÙY

ÙŠÙŠ_›™

OŠžOËŒMŽ‹ŒÊJ™[œÊXÛÛ[YNÂˆ][J›™

KKJJ‹ŽØÏKŒJÜ›™

J‹ŒNÂˆYËœ\Ú
Þž
Ù
‹
ÊØ[Œ
KNžKKŒKŽžŠÙŠ‹
ÊØ[Œ
KÎœØËÞNœØÊŠŽ
Ü›™

J‹JK›Ýœ›™

J–Î™žOÖÌKŒNKŒ‹ÎN–ÌKKW_JNÂˆBˆYŠÚOOH‘ÈŸÚOOH•Š^Âˆ]SX]œ›Ý[™

ŠÜ›™

JŒÊJ™[œÊNÂˆ›ÜŠ]LÜÜ
ÊÊ^Û]O\›™

J–KŒMJÜ›™

J‹ŒÌËØÏKŒLJÜ›™

J‹ŒNÝYËœ\Ú
Þž
ÓX]˜ÛÜÊJJœ‹NžKKŒKŽžŠÓX]œÚ[ŠJJœ‹ÎœØËÞNœØÊŠŽ
Ü›™

J‹JK›Ýœ›™

J–Î–ÌKKW_J_BˆBˆBˆ]YJÙ[ËX]\ÝØ\Ý
OOžÂˆYŠ[\Ý›[™Ý
^ÙÙ[Ë™\ÜÜÙJ
NÜ™]\›ŸBˆ]O[™]È\ÊÙ[ËX]\Ý›[™Ý
KO[™]ÈÝO[™]ÈšKO[™]ÈK[™]ÈËÏ[™]ÈËÏ[™]È™NÂˆ\Ý™›Ü‘XXÚ

ŠOOžÑKœÙ]
[œ›Ý
KKœÙ]œ›ÛQ][\ŠJKËœÙ]
œËœÞOÏÙœËœÊKœÙ]
žžKžŠKK˜ÛÛ\ÜÙJKÊKKœÙ]X]š^]
‹JKËœÙ]‘ÐŠ˜ÖÌK˜ÖÌWK˜ÖÌ—JKKœÙ]ÛÛÜ]
‹Ê_JNÂˆKš[œÝ[˜ÙSX]š^›™YYÕ\]OHLKš[œÝ[˜ÙPÛÛÜ‰‰ŠKš[œÝ[˜ÙPÛÛÜ‹›™YYÕ\]OHL
KK˜Ø\ÝÚYÝÏXØ\ÝKœ™XÙZ]™TÚYÝÏHLK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
KK›˜[YOH™Ü›Ý[™Y]Z[‹ÛÜ›™Ü›Ý\˜Y
JKÙ[ÜËœ\Ú
Ù[ÊNÂˆNÂˆY
L
˜Ê›Û™KšYžˆŠINNMÌËLJKX]ËœØØ]\‹X˜›\ËLJNÂˆY
SJ˜Ê›Û™KšYžˆŠINNMÊÌLJKX]ËœØØ]\‘ÝX›KYË]X[]OOOHšYÚŠNÂˆYŠÙ[ÜË›[™Ý
^Û]Ù]ÛÜ›™\ÜÜÙNÝÛÜ›™\ÜÜÙOJ
OOžÛÙ˜Ø[
ÛÜ›
KÙ[ÜË™›Ü‘XXÚ
OOœK™\ÜÜÙJ
J__BˆXØ]Ú
\œŠ^Ý\[ÙˆÛÛœÛÛOH‰‰˜ÛÛœÛÛKØ\›Š™Ü›Ý[™]Z[ÚÚ\Y‹\œŠ_BŸB‹ËÈ^][YHÛ›H
Œ‹LL‹LJKˆHÚÚXÙH™\ÚYH[YH\ÜÙ\È‹›[Ü›š[™È‹››ÛÛˆ‹™\ÚÈˆ[™›šYÚŽˆHÝ\ˆ[œÈÈ[™‹ËÈœ›È™]ÙY[ˆZY[[Ü›š[™È[™ZYXY\››ÛÛ‹ÛÝÚ[™È]H[™ËÛÈ]HÝ[ˆ[Ý™\È[™HÚYÝÜÈ\›ˆ]šYÚ‹ËÈ™]™\ˆ˜[Ëˆ]HZYHÙˆH^HHÛØÚÈ[œÈ\È˜\Ý\È[ˆ[YH\ÜÙ\Èˆ
H^HÙˆX›Ý]Z[]\ÊNÈÛ™B‹ËÈÝÚ[™Èœ›ÛH[Ü›š[™ÈÈY\››ÛÛˆZÙ\ÈX›Ý]MZ[]\ËˆÛÛZ[™Èœ›ÛHšYÚÜˆ\ÚËHÝ\ˆX\Ù\È[ÈH˜[™\Â‹ËÈHš^YÝ\œÈËˆHYÚÙˆHÝ\œÈ[\Ù[™\È\ÈH[™Ú[™IÜÈÝÛˆ
ŒÌ
NÈ›Ý[™È[ÙHÚ[™Ù\Ë‚˜ÛÛœÝRÑVUSQHHÛÎˆËKNˆM‹Kˆ[ˆ[NÂ™[˜Ý[ÛˆZ^RÝ\Š
HÂˆÛÛœÝHRÑVUSQKZYH
›È
ÈšJHÈ‹[\H
šHH›ÊHÈŽÂˆYˆ
S[X™\‹š\Ñš[š]J
JHHZYÂˆYˆ
Jˆ
JHHÂˆYˆ
OOH[šOOH[X]˜XœÊHš
HˆŒJHÈËÈš\œÝœ˜[YH[ˆ\È[ÙKÜˆHÝ\ˆØ\ÈÙ][Ù]Ú\™BˆYˆ
›ÈHŒˆˆšH
ÈŒŠHÈËÈÝ]ÚYHH˜[™ˆX\ÙHÈ]È™X\™\ˆYÙBˆÛÛœÝÈHˆšHÈšHˆ›ÎÂˆ
ÏH
ÈH
H
ˆ
HHX]™^
Y
ˆŠJNÂˆH[ÈšH[Âˆ™]\›ˆÂˆBˆHX]˜\Ú[ŠX]›X^
LKX]›Z[ŠK
HZY
HÈ[\
JJNÈËÈ›Ú[ˆHÝÚ[™ÈÛˆ]ÈØ^HÝØ\™ÈHY\››ÛÛ‚ˆBˆH

È
ˆ
ÈM
HÈ[\
H	H
X]”H
ˆŠNÂˆšHZY
È[\
ˆX]œÚ[Š
NÂˆ™]\›ˆšÂŸB‹ËÈ[™ÙˆH^][YB™[˜Ý[ÛˆÌ
ØØ[˜\ÎšKÝ™\›^N™KÛÚÜÎ]X[]N›H˜]]È‹[YS[ÙNœÏH˜]]ÈŸJ^Û][™]ÈXÊØØ[˜\ÎšK[X[X\ÎˆLK[NˆLKÝ[˜Ú[ˆLK\ˆLÝÙ\”™Y™\™[˜ÙNˆšYÚ\\™›Ü›X[˜ÙHŸJNÚYŠ\‹˜Ø\Xš[]Y\Ëš\ÕÙX‘ÓŠ]›ÝÈ‹™\ÜÜÙJ
K™]È\œ›ÜŠ•ÙX‘Óˆ[˜]˜Z[X›HŠNÜ‹›Ý]]ÛÛÜ”ÜXÙOQ]‹Û™SX\[™ÏTÛ‹‹œÚYÝÓX\™[˜X›YHL‹œÚYÝÓX\\ORÜË‹œÙ]ÛX\ÛÛÜŠÌŒÌŒËJNØÛÛœÝšY[Y]\[ZšY[Y]\ŠJNÛ]O[™]ÈÛ‹Ï[™]ÈZJÍKŒMŒ
KÏZœ

NØËTš[O^Ý˜[YN‹ŒÌŸKËTš[PÛÛÜ^Ý˜[YN›™]È™JKŽ‹
_NÛ]^ÝÛÜ›‰
ÊK›ÛXYÙN™L
ÊK\œ˜Z[Ž
ÊKØ]\ŽšL
ÊKØØ]\Ž•š
ÊKØØ]\‘ÝX›N•š
ËÙÝX›TÚYNˆL›ÝYÚ™\ÜÎ‹ŽJKšYÝ\™N–š
ÊK[Û[Y[’œ
Ê_K[™]È\ŠMÍÍÌŒMKÊNÙ‹˜Ø\ÝÚYÝÏHL‹œÚYÝË˜šX\ÏKLYKMK‹œÚYÝË››Ü›X[šX\ÏKŒN‹œÚYÝËœ˜Y]\ÏL‹‹œÚYÝË˜Ø[Y\˜K›™X\LK‹œÚYÝË˜Ø[Y\˜K™˜\LLŒK˜Y
‹‹\™Ù]
NÛ][™]ÈXJLMÌNLËÌÍMŒŠNØK˜Y

NÛ]O[™]È\ŠMÍŽMÌŽ
NØK˜Y
KK\™Ù]
NÛ]ÏXL

KO[™]ÈœÊL
KO[™]ÈÝ
KÊNÓK™œ\Ý[PÝ[YHLKKœ™[™\“Ü™\KLLK˜Y
JNÛ][™]ÈÛ‹[™]ÈÝ
KÊNÝ‹˜Y

NÛ][™]ÈÛŽÞÛ][™]ÈœÊLM‹
KYOV×KYOQ‹˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]™OLÛ™OYK˜ÛÝ[Û™JÊÊ^Û]JYK™Ù]J™JKÌL
ÌJKÌŽÚYKœ\Ú
ŒJËŒMŠ’‹ŒJËŒLJ’‹Œ
ËŒŠ’Š_Q‹œÙ]]šX]J˜ÛÛÜˆ‹™]È
YKÊJK˜Y
™]ÈÝ
‹™]È[ŠÝ™\^ÛÛÜœÎˆLÚYN˜Z_JJJ_[][™]È	ŠŠKÏ[[OKNNKO[[ØK™›ÙÏ[™]ÈœŠLÍŒŒMŽŒŒ
NÛ]O[™]ÈØÊ
NØK˜Y
KœÚ[ÊNÛ]Ï[™]ÈÊJNØK˜Y
Ë›Y\Ú
NÛ][™]ÈJŒ
NØK˜Y
‹œÚ[ÊNÛ][™]ÈJŒ
NØK˜Y
œÚ[ÊNÛ]Ï[™]ÈXÊJNØK˜Y
Ë™Ü›Ý\
NÛ]]›ÊLÎNŒÌ‹
K]›ÊMÍŽNM‹Œ‹ŒÍŠKO]›ÊMÍMMŒ‹ŒÎÊKÏQŒ
MÍÌÍÌŠKÏ[™]È[ŠÎÎ
NÕËœ›Ý]V
SX]”KÌŠNÛ]J

OOžÛ]YØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÑ‹ÚYQ‹šZYÚMÛ]YOQ‹™Ù]ÛÛ^
Œ™ŠKYOZYK˜Ü™X]T˜YX[Ü˜YY[
Ì‹Ì‹Ì‹Ì‹ÌŠNÙYK˜YÛÛÜ”ÝÜ
œ™Ø˜JŒŠHŠKYK˜YÛÛÜ”ÝÜ
MKœ™Ø˜JŒŽ
HŠKYK˜YÛÛÜ”ÝÜ
Kœ™Ø˜J
HŠKYK™š[Ý[OYYKYK™š[™XÝ

NÛ]™O[™]ÈÊŠNÜ™]\›ˆ™]È[ŠÛX\›™K˜[œÜ\™[ˆL\Üš]NˆLKÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹L‹Û™SX\YˆL_J_JJ
NØK˜Y
‹KÊKËš\ÚX›OHLNÛ]O[™]ÈZNØK˜Y
JNÛ][™]È\ÊÛX\—ËœÜš]SX]›X\ÛÛÜŽŒMÍLLMŽ›[™[™Î“[‹\Üš]NˆLK˜[œÜ\™[ˆLÛ™SX\YˆLK›ÙÎˆL_JKÏV×K[™]ÈZNÖK˜Y

NÛ]Ï[™]ÈXÊJKÙOYØÝ[Y[˜Ü™X]Q[[Y[
™]ˆŠNØÙK˜Û\ÜÓ˜[YOH™šY[Ù˜YH‹Kœ\™[[[Y[˜\[™Ú[
ÙJNÛ]O[[YO[[O[[O[[™O[[	OHšYÚ‹]\XËšYÚ™OLKLM‹ÝLÙ[˜Ý[Ûˆ]

^ÚYŠI‰œK™\ÜÜÙJ
KO[™]ÈÜ
‹Ùœ˜[YPY™™\•\N‘ZK][\Ø[\[™Î]›\ØX_JKK˜Y\ÜÊ™]È\
KÊJKYO[[]˜[Ê]ž^ÞYO[™]ÈÊKË‹ŠKØš™XÝ˜\ÜÚYÛŠYK˜ÛÛ™šYÝ\˜][Û‹Ø[Ô˜Y]\ÎŒKŒMK\Ý[˜ÙQ˜[Ù™Ž‹K[[œÚ]NŒ‹‹Ø[[XPÛÜœ™XÝ[ÛŽˆLK[ÔØ[\\ÎŒL‹[›Ú\ÙTØ[\\Î‹[›Ú\ÙT˜Y]\ÎŒL[”™\ÎˆL\]Ø\™U\Ø[\[™ÎˆLÛÛÜŽ›™]È™J
_JKK˜Y\ÜÊYJ_XØ]Ú
YJ^ØÛÛœÛÛKØ\›ŠSÈ\ØX›Y‹YJKYO[[X™O[™]È
Ú[[œÚ]N‹Œ‹[Z[˜[˜ÙU™\ÚÛ‹Î[Z[˜[˜ÙTÛ[ÛÝ[™Î‹ŒŒ‹Z\X\›\ŽˆL˜Y]\Î‹ÌŸJNÛ][™]È\
Û[ÙN–KPÑT×Ñ’SRPßJKYO[™]ÈÜ
ÜØ]\˜][ÛŽ‹Œ_JKYO[™]È
ØœšYÚ™\ÜÎŒÛÛ˜\Ý‹ŒßJK™O[™]ÈÜ
ÛÙ™œÙ]‹ŒË\šÛ™\ÜÎ‹LŸJNÙO]][Û™]È\
ÛÙ™œÙ]‹ŒK›Ý][ÛŽŒ›ØÝ\Ð\™XN‹™X]\Ž‹ŒËÙ\›™[Ú^™N“ÜË”ÓPSJN›[OYOÛ™]ÈÊËJN›[I‰œK˜Y\ÜÊJKK˜Y\ÜÊ™]ÈÊË™K‹YKYK™JJK]›\ØX_K˜Y\ÜÊ™]ÈÊË™]È
Ü™\Ù]š\‹’QÒJJJKÙOHˆŸY[˜Ý[ÛˆJŠ^Û]YOQOOH˜]]ÈÒš

N‘ŽÉO\XÖÚYWOÚYNˆ›YY][H‹]\XÖÉWK‹œÚYÝË›X\Ú^™KœÙ]
]œÚYÝË]œÚYÝÊK‹œÚYÝË›X\	‰Š‹œÚYÝË›X\™\ÜÜÙJ
K‹œÚYÝË›X\[[
K™OLK]

K	HˆŸ[]	Hˆ‹[[YO[[][[Ý[™]ÈX\ÚO[™]ÈX\ÙO[™]ÈX\YO^ÝŒNŒY›[›ØÝ\Î›™]ÈËX]ÎŒ]Ú‹ŒË\Ý‹Ž›™]ÈßKÏ^ÛYŒYŒÝÛÛÜX]Î›[X]Î‹KKX]Õ‹KK]Ú‹M‹]Ú‹M‹\ÝŽKK\ÝŽKK›ØÝ\Î›™]ÈÊËKJKÛÜÙNˆLÝÛÛÜŒÛÚÎ›™]ÈË\Ù\‘\ÝŒLKO^ØXÝ]™NˆLK[ÛŽ›[ŽŒ›ÝŽŒÍ›Ý•ŒÍ^YP˜\ÙN›™]ÈËÛÚÎ›™]ÈËX]ÓÙ™ŽŒ]ÚÙ™ŽŒKÙO\Ë™ONNÝž^Û]\\œÙQ›Ø]
ØØ[ÝÜ˜YÙK™Ù]][J›ZZŒÙšÝ\ˆŠJNÓ[X™\‹š\Ñš[š]JŠI‰Š™OQŠ_XØ]Úß[]YO\\™›Ü›X[˜ÙK››ÝÊ
KOLÙOHˆ‹ÙOHLHLKHLKO^ÞŒŽŒNŒ[š]ˆL_KO^ÞŒŽŒNŒ[š]ˆL_K™OLO[[ÛJŠNÙ[˜Ý[Ûˆ™J
^Ù›ÜŠ]ˆÙˆÝ˜[Y\Ê
JVœ™[[Ý™J‹œ›ÛÝ
K‹™\ÜÜÙJ
NÐÝ˜ÛX\Š
NÙ›ÜŠ]ˆÙˆÚK˜[Y\Ê
JVœ™[[Ý™JŠK‹˜]™\œÙJYOOšYK™Ù[ÛY]žI‰šYK™Ù[ÛY]žK™\ÜÜÙJ
JNØÚK˜ÛX\Š
_Y[˜Ý[ÛˆJŠ^ÜÙK˜ÛX\Š
NÛ]YOLLYOQ‹›[™ÝÌÌÙ›ÜŠ]™OLÛ™OYNÛ™JÊÊ^Û]YO[™JŒÌÚYŠ–ÐYJÍOŽJXÛÛ[YNÛ]Q–ÐYWKYOQ–ÐYJÌ—KOQ–ÐYJÚYWKÙOQ–ÐYJÚYJÌ—K™OQ–ÐYJÌŠšYWKÙOQ–ÐYJÌŠšYJÌ—KÙOJ–ÐYJÌWJÑ–ÐYJÚYJÌWJÑ–ÐYJÌŠšYJÌWJKÌÎÚYŠÙO‹ŒßÙOK_X]œ›Ý[™
–ÐYJÎWJOOOLJXÛÛ[YNÛ]ÙOSX]˜ÙZ[
X]›Z[Š‹K™JKKŒJKÝSX]™›ÛÜŠX]›X^
‹K™JJËŒJKÝSX]˜ÙZ[
X]›Z[ŠYKÙKÙJKKŒJKSX]™›ÛÜŠX]›X^
YKÙKÙJJËŒJKÝJÙKSÙJJŠ‹T™JJÊ™KRJJŠYKSÙJNÚYŠJX]˜XœÊÝ
OYKNJJY›ÜŠ]\ÝÜTÜ
ÊÊY›ÜŠ]YOPÙNÕYOYÝÕYJÊÊ^ÚYŠYOYOŒM_ŒL
XÛÛ[YNÛ]J
ÙKSÙJJŠYKT™JJÊ™KRJJŠSÙJJKÕÝJ
ÙKSYJJŠYKT™JJÊ‹T™JJŠSÙJJKÕÝÚYŠKŒ_KŒ_K[ZKŒJXÛÛ[YNÛ]™OUYJÜ
ŒMŽÜÙK™Ù]
™JOTÙ_ÙKœÙ]
™KÙJ___[]YO[[YOV×KJ‹YJOOžÚYŠYJ^Û]XYJ‹YJNÚYŠˆOO[[
\™]\›ˆŸ[]YOSX]œ›Ý[™
ŠK™OSX]œ›Ý[™
YJKYO\ÙK™Ù]
]
YKMJJÞ]
™KL
JŒMŠNÜ™]\›ˆYOOO]›ÚYËŒLÎY_NÙ[˜Ý[ÛˆJ‹YJ^ÚYŠ‹šYOOIÝ×Ý[˜WÙØ[\šY\ÉÊQ^Ë‹‹‘‹[™ÛÜŽY_NÛ]YO\\™›Ü›X[˜ÙK››ÝÊ
NÚ	‰ŠKœ™[[Ý™J™Ü›Ý\
K™\ÜÜÙJ
K[[
K™J
K˜ÛX\Š
K‹˜ÛX\Š
NËÊ›Z\™[™\‹YÜšY
‹Û]”Q‹œ™[™\‘ÜšYÞË‹‹‘‹ÜšY‘‹œ™[™\‘ÜšY™[™\‘ÜšY›[\›š]\™N–×K[™X\šÜÎ–×KœÜÎ–×K\ÝšXÝÛÜœÎ–×KÜXÚX[ÛÜœÎ–×K×ÜœÎ‘‹œ™[™\”ØØ[_K×ÜÜ˜Î‘ŸN‘ŽÛ]™O]˜Z[Ü›Ý[™
”ŠKYO[™K›[™ÝTÌ
”ŠNÚYŠ‰‰’‹›[™Ý
^Û]ÙO[™]È›Ø]Ì\œ˜^J™K›[™Ý
Ò‹›[™Ý
NÐÙKœÙ]
™JKÙKœÙ]
‹™K›[™Ý
K™OPÙ_[J™JKZÙ]Ü›Ý[™
Ë™K”ŠK”ˆOOQ‰‰ŠËQÜ›Ý[™Z^˜[YOL
KYO^
ŠKYOPL
ŠNÛ]YO[[ØYI‰ŠYO[™KœÛXÙJ
KL
‹™KYJJNÛ]O]œ›Ùš[JŠNÚ[L
Þ›Û™N‘”‹]N›™K˜\Ý\‘]N“YK›Ùš[N’KX]Îš]X[]N]\œ˜Z[ŸJK”ˆOOQ‰‰Š™Ü›Ý\œØØ[KœÙ]ØØ[\Š”‹—×ÜœÊK™Ü›Ý\œÜÚ][Û‹œÙ]

”‹—×ÜœËLJKÌ‹
”‹—×ÜœËLJKÌŠJKK˜Y
™Ü›Ý\
KZ›Ø\™]Z[
”‹]\œ˜Z[‹š\Ð›ØÚÙY
K™šY[Z[[™É‰›[Ý[šY[Z[[™Ê‹™šY[Z[[™ÊŠK
KZ[\R[œÚYJ‹
K[Ý[[\TÝÜÊ‹
K[Ý[\˜S]\˜[
‹
KÜšY[\[›Û\›ØXÚ
‹ÊK[Ý[\[›Û‘œšY^™J‹
K[Ý[][˜TÚY[™[YYŠ‹
K[Ý[[X\›˜PÛY™’[œØÜš\[ÛŠ‹ÊK[Ý[›ÛYR[œØÜš\[ÛœÊ‹ÊK[Ý[YT™[YYœÊ‹
K[Ý[Z™[YYœÊ‹
K[Ý[YTØ[˜ÝX\žTZ[
‹
K[Ý[YQ˜[ÛÛœÊ‹
K[Ý[Ú]S[Ù[Ê‹
K\[ÙˆÚ[™ÝÏH‰‰Ú[™ÝË—×ÛZXYÒYI‰š™Ü›Ý\˜]™\œÙJÙOOžÝÚ[™ÝË—×ÛZXYÒYKš[˜ÛY\ÊÙK›˜[YJI‰ŠÙKš\ÚX›OHLJ_JKYOZš[™›Ë]QŽÛ]ÙOHHQ‹š[™ÛÜ‹™OYÙI‰ˆQ‹›Ü[Z\ŽØËR[\š[Ü‹˜[YOYÙI‰ˆQ‹››ÐÝ]ÌNŒËT›ÛÛK˜[YKœÙ]
KL‹KL‹
‹™ÜšY	‰‘‹™ÜšYÌOÑ‹™ÜšYÌK›[™ÝŒMŠKK
‹™ÜšYÑ‹™ÜšY›[™ÝŒLJKK
KËS[ÛÝ]˜[YOQ‹›[Û[Y[Ú]_‹œ\›ÜÔÚ]_‹›Ü[Z\ÌNŒËUØ]\“]™[˜[YO\YKØ]\“]™[ÏËLLËUÙ]˜[YO\YKš\ÕØ]\ÌNŒËTš\K˜[YO\YK˜š[ÛYI‰œYK˜š[ÛYK™[™\ÏÌNŒYK\œ˜Z[•^	‰ŠËU\œ˜Z[•^˜[YO\YK\œ˜Z[•^ËP›Ý[™Ë˜[YK˜ÛÜJYK˜›Ý[™ÊJKYK˜š[ÛYI‰ŠËTÚ[ÝË˜[YKœÙ]‘ÐŠ‹‹œYK˜š[ÛYKœÚ[ÝÓ
KËQY\˜[YKœÙ]‘ÐŠ‹‹œYK˜š[ÛYK™Y\
KËQ›Ø[K˜[YO\YK˜š[ÛYK™›Ø[JKYKœÙXPÛÛÜœÉ‰ŠËTÚ[ÝË˜[YKœÙ]‘ÐŠ‹‹œYKœÙXPÛÛÜœËœÚ[ÝÓ
KËQY\˜[YKœÙ]‘ÐŠ‹‹œYKœÙXPÛÛÜœË™Y\
KËQ›Ø[K˜[YO\YKœÙXPÛÛÜœË™›Ø[JKËQ›ÝË˜[YK˜ÛÜJYK™›ÝÑ\ŠK›][\TØØ[\ŠYKš\ÔÙXOËŒŽ‹ŒJKËUØ]™P[\˜[YOQ‹š\ÔÙXU›ÞXYÙOËŒNœYKš\ÔÙXOËŒÍNŒØ]\‹™[“X\[[œÚ]O\YKš\ÔÙXOËŽMN‹MKØ]\‹œ›ÝYÚ™\ÜÏ\YKš\ÔÙXOËŒN‹ŒKYKš\ÔÙX_
ËQ›Ø[K˜[YJKJNÛ]ÙOV×NÚYŠÙJY›ÜŠ]ÙHÙˆ‹™\›š]\™_×JPÙK\OOOH›[\‰‰“ÙKœ\Ú
ÞÙKž
ËŒLÍKN‹ÍŽÙKžKÝÙ\ŽŒËŒ‹˜[™ÙNK_JNÚYŠÙKœ\Ú
‹‹˜Œ
ŠJKYÙJY›ÜŠ]ÙHÙˆ‹›YÚß×JSÙKœ\Ú
ÞÙKžN‹ŽMKŽÙKžKÝÙ\ŽŒËK˜[™ÙN“X]›X^
Ë
ÙKœŸL
KÎ
ŒÊ_JN×ËœÙ]
ÙKœÛXÙJLŠJKÙOJ™[Z]\œÏÝ™[Z]\œÊŠN–×J_×NÙ›ÜŠ]ÙHÙˆÊXKœ™[[Ý™JÙJNÚË›[™ÝLÙ›ÜŠ]ÙHÙˆYK˜™XXÛÛœß×J^Û]Ý[™]È\ÊŠNÙÝœÜÚ][Û‹œÙ]
ÙVÌKÙVÌWKÙVÌ—JKÝœØØ[KœÙ]ØØ[\ŠJKK˜Y
Ý
KËœ\Ú
Ý
_[]ÙOJYK›[Û[Y[ß×JK™š[™
ÙOOÙK›XZ[ŠNÐËœÝÛÛÜX]ÏTÙOÓX]˜][ŒŠÙKžMËKJÙKž‹MJJN›[
Ë›YŒËœ]ÚŒŠI‰ŠËœ]ÚKM‹Ë™\ÝNKJKË›YPË›YLË›[Û’[™^KLNÛ]ÝJ‹›[Û[Y[Ú]_‹œ\›ÜÔÚ]_‹šYOOH™Ú^˜WÜÜ[žŸ‹šYOOH×ØØ\YÙWØÛÝÛˆŸ‹šYOOH×ØØ\YÙWÝ\›XYHŸ‹šYOOHœ[^\˜HŸ‹šYOOHœÚ]ØWÛØ\Ú\ÈŸ‹šYOOH˜[^[™šXHŸ‹šYOOH›]˜[ØØY\Ø\™XHŸ‹šYOOH™\ÝšXÝØ[^[™šXWÚ\˜›Ý\ˆŠI‰ˆQ‹š[™ÛÜŽØÝÊËœ]ÚQ‹˜Ø[T]ÚŒËË™\ÝQ‹˜Ø[Q\ÝLJN‘‹›Ü[Z\ÊËœ]ÚQ‹›Ü[”]ÚÏËKË™\ÝQ‹›Ü[‘\ÝÏÌL
N‘‹šYOOH™\˜WÜÞ[˜YÛÙÝYWÚ[ÊËœ]ÚKŒ‹Ë™\ÝLLK
N‘‹˜\˜ÚÙOOHš[ÊËœ]ÚQ‹˜Ø[T]ÚÌ‹Ë™\ÝQ‹˜Ø[Q\ÝL
NË˜]]ÔÚ]I‰ŠËœ]ÚKM‹Ë™\ÝNKJKË˜]]ÔÚ]OXÝ\[Ùˆ‹˜Ø[VX]ÏOH›[X™\ˆ‰‰ŠËžX]ÕQ‹˜Ø[VX]ÊK‹šYOOHœ[^\˜H‰‰ŠËœ]ÚKËžX]ÕLKËË™\ÝLŒŒŠKK˜XÝ]™OHLKK˜LK›[Û[[K™›Ý]K™›Ý•LÍÞÛ]ÙOT™OÖ×NœYK›[Û”š[\ß×NØËS[Û“‹˜[YOPÙK›[™ÝÙK™›Ü‘XXÚ

Ý
OOžØËS[ÛK˜[YVÔKœÙ]
Ý˜ÞÝ˜Þ‹Ý˜^Ý˜^ŠKËS[Û‹˜[YVÔKœÙ]
ÝžLÝš
Ý˜^\Ý
KÜÝš
Ý˜^‹\ÝŠKÜÝš
_JNÛ]ÝSX]›X^
MŒ
YK\œ˜Z[”Ÿ
JŒKŒÊNÛË™˜\ˆOOYÝ	‰ŠË™˜\YÝË\]T›Ú™XÝ[Û“X]š^

J_ZÙOHLOQ‹š[™ÛÜÌN‘‹š\Ñ\ÝšXÝÌKÎŒ‹‹šYOOQ™I‰ŠËœÝÛÛÜ[X]ÚYYXJŠ™Y™\œË\™YXÙY[[Ý[ÛŽœ™YXÙJHŠK›X]Ú\ÏÌŒKÙK˜Û\ÜÓ\Ýœ™[[Ý™J›Ý]ŠKÙK›Ù™œÙ]ÚYÙK˜Û\ÜÓ\Ý˜Y
›Ý]ŠJK™OQ‹šYKš[š]HLKKš[š]HLK	ZYK›ÛZ[	‰›ÛZ[
Û\Îœ\™›Ü›X[˜ÙK››ÝÊ
KYYK›Û™N‘‹šYJ_[]ÙOV×K™OHˆ‹OL‹™OQO–È™YÞ\‹™YÞ\Ù[H‹™YÞ\Ý[\H‹˜[^[™šXH‹œ™YÙXH—Kš[˜ÛY\Ê‹[YJOÈ™YÞ\Ž‘‹[YOOOH™\Ù\Ÿ‹[YOOOH›]˜[ÈœÞ\šXHŽˆ›Y\ÛÈŽÙ[˜Ý[Ûˆ
‹YKYK™KYJ^Û]PÝ™Ù]
ŠNÚYŠ‰‰’‹šÙ^HOOZYI‰Šœ™[[Ý™J‹œ›ÛÝ
K‹™\ÜÜÙJ
KÝ™[]JŠK[[
KRŠ^Û]YOT
YKYK]Ó™J]
Nˆ›Y\ÛÈŠNËÊ›Z\[ÜK\ÜXÊ‹Ýž^ÓYO[Z™\ÜÔÜXÊYK]YKHX“VÚYWI‰ˆJYI‰™YKÝÛœÙ›ÛÊI‰ˆJYOOOH›Ø\Ú\×ÚX[\ˆ‰‰™YI‰™YKœ›ÛOOOH[ÈŠI‰ˆKÊ›ZX™X\š[™Ë\™\Ù]
‹ÛZÝØÚÑšYÝ\™JYKYJJ_XØ]Ú
ZJ^ØÛÛœÛÛKØ\›Š–Ü[ÜWH‹ZJ_KÊ›Z\[ÜK\ÜXËY[™
‹ËÊ›ZX™X\š[™Ë\ÜXÊ‹Ýž^ÓYO[Z™X\š[™ÔÜXÊYK]YKYKHX“VÚYWI‰ˆJYI‰™YKÝÛœÙ›ÛÊI‰ˆJYOOOH›Ø\Ú\×ÚX[\ˆ‰‰™YI‰™YKœ›ÛOOOH[ÈŠI‰ˆ[ZÝØÚÑšYÝ\™JYKYJJ_XØ]Ú
ZJ^ØÛÛœÛÛKØ\›Š–Ø™X\š[™×H‹ZJ_KÊ›ZX™X\š[™Ë\ÜXËY[™
‹ÚYŠ]ËšYOOH˜[^[™šXWÜÛ\È‰‰\[ÙˆOOHœÝš[™È‰‰‘‹œÝ\ÕÚ]
˜Ü›ÝÙˆŠJ[Z[^Y\ÝšX[ŠYKYJNÒ[™]È˜ÊYK™šYÝ\™KÞ›™KŽYKN’
™KYJKXY[™Î™YOÊYKœÙYY	MËLÊJ‹ŒLŽŒJK‹šÙ^OZYK‹˜˜\ÙRXY[™ÏR‹šXY[™ÎÛ]O[™]ÈÝ
ËŠNÒKœÜÚ][Û‹žOKŒMKœ™[™\“Ü™\LË‹œ›ÛÝ˜Y
JK˜Y
‹œ›ÛÝ
KÝœÙ]
‹Š_\™]\›ˆ‹œ›ÛÝœØØ[KœÙ]ØØ[\Š]Ë™šY[šYÝ\™TØØ[_JK‹œÙY[HLŸY[˜Ý[Ûˆ
‹YKYK™KYJ^Û]ZYKQ‹žYOYYKQ‹ž‹OSX]š\Ý
‹YJNÚYŠQ‹š[š]OŒ‹Š\™]\›ˆ‹žZYK‹žYYK‹š[š]HLLNÚYŠOYKM
\™]\›ˆLNÛ]ÙOSX]›Z[ŠKYJ›™JŠOŒKŒÌKŽŒJJNÜ™]\›ˆ‹ž
ÏR‹ÒJ™ÙK‹žŠÏSYKÒJ™ÙKLY[˜Ý[ÛˆÙJ‹YKYK™KYKŠ^Û]YOZYK[Ú[™ÒY	‰ˆ]K˜XÝ]™OÚYK›œÜË™š[™
OO’KšYOOZYK[Ú[™ÒY
N›[ÚYŠYI‰›YKšYOOSYKšY
^Û]OSYKžTKžÙOSYKž‹TKž‹™OSX]š\Ý
KÙJNÔ™OŒI‰ŠOLÙOLK™OLJKKÏT™KÙKÏT™NÛ]ÙO[[ÙONNÙ›ÜŠ]ÝÙ–ÌKLWJ^Û]\Ý
™ÙKKMJ’KÝK\Ý
’KKMJ™ÙKSX]˜][ŒŠTÝ
KYOSX]˜XœÊX]˜][ŒŠX]œÚ[ŠPËžX]ÊKX]˜ÛÜÊPËžX]ÊJJNÕYOÙI‰ŠÙOUYKÙO\
_[]ÝJKž
ÓYKž
KÌ‹ÙOJKžŠÓYKžŠKÌŽÛYK™›ØÝ\ËœÙ]
Ý
KžJÒ
YKžYKžŠJKÌŠËŒKÙJNÛ]ÝYYK˜\˜ÚÙOOHš[Ÿ™NÛYKžX]ÏSÙKYKœ]ÚYÝÓX]›X^
ÍX]›Z[ŠËœ]ÚŽMJJN‹ŒËYK™\ÝJ
ÝÍËKŠJÓX]›X^
™KLKŒŠJ‹ÊJŠYKÒŽÌKŒÎŒJKYKšYSYKšYÚYŠYKšYOOH˜[^[™šXWØØY\Ø\™][H‰‰“YKšYOOH˜[^[™šXWØØY\Ø\™][WÜØZ[ÜˆŠ[Z[[Ý[‘œ˜[YJYKKÙK™KYKÒŠ_SY_
YKšY[[
KYK
ÏJ
YOÌNŒ
K[YK
JŠKSX]™^
QŠŒË
JKSYI‰›YKŒ‰‰ŠYKL
KYK™O[YK
›YK
ŠËLŠ›YK
_Y[˜Ý[Ûˆ]
‹YKYK™J^Û]YOLKSX]™^
QŠËJNÐËžX]ÏV›ŠËžX]ËËžX]ÕKSX]™^
QŠŽJJKËœ]Ú
ÏJËœ]ÚPËœ]Ú
JYNÛ]YYKÛ™KYKOPËœ]ÚÙOZYNÚYŠË˜ÛÜÙJSYOPË™\Ý
ŠŽÌKŒNŒJNÙ[Ù^Û]SX][Š‹™YÕÔ˜Y
Ë™›Ý‹ÌŠJNÓYOR]	‰’]YTØØ[OÞ]
X]›X^

]™ÜšYÌK›[™ÝÌŠË
KÜÓX]›X^
‹JK
]™ÜšY›[™ÝÌŠËÊKÜ
JŒKŒ‹M‹]˜Ø[SX^ŒŒ
Nž]
X]›X^
ÜÓX]›X^
‹JK‹Œ‹Ü
JŒKŒ‹M‹Œ
KOSX]›X^
Ëœ]ÚŽLŠKÙOR]	‰’]YTØØ[OÛ™]ÈÊ
]™ÜšYÌK›[™ÝLJKÌ‹
]™ÜšY›[™ÝLJKÌŠN›™]ÈÊËKJ_ZYŠË˜ÛÜÙI‰Š]ËšYOOIÚÙ[\Éß]ËšYOOIÙ\ÝšXÝÚÙ[\×ØÛÝ\ÉÊJ^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJ
]šYOOIÚÙ[\ÉÏÌLËJKYÙKž
J‹ŒMNÙÙKžŠÏJ
]šYOOIÚÙ[\ÉÏÍKNŒŠKYÙKžŠJ‹ŒMNÙÙKžJÏKŒMNÓYJLKŒNßY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÜ[^\˜IÊ^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJË‹YÙKž
J‹ŒÍÙÙKžŠÏJË‹YÙKžŠJ‹ŒŒÙÙKžJÏLKŽßY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÙ\˜IÊ^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏYÙKžŒLÌKŒŽ‹NÙÙKžJÏKŒŒÓYJLKŒßY[ÙHYŠË˜ÛÜÙI‰–ÉØÝ\Ú\Û‰Ë	Ý×ÜÙ[]XÚXIË	ÝŒL×ØÝ\×Üš]™\‰Ë	Ù\ÝšXÝØÝ\Ú\Û—ØÜ˜YÉ×Kš[˜ÛY\Ê]ËšY
J^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJ
]šYOOIÝŒL×ØÝ\×Üš]™\‰ÏÌL‹ŒÎ’]šYOOIÝ×ÜÙ[]XÚXIÏÍKŽËJKYÙKž
J‹ŒLŽÙÙKžJÏKŒMÓYJLKŒŒßY[ÙHYŠË˜ÛÜÙI‰Š]ËšYOOIØ[^[™šXIß]ËšYOOIÙ\ÝšXÝØ[^[™šXWÚ\˜›Ý\‰ÊJ^ÂˆÛÛœÝ[›[™R]šYOOIØ[^[™šXIÏÓX]›X^
X]›Z[ŠK
ÙKž‹M
J‹ŽM
JNŒÂˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJKLYÙKž
J‹ŒÌŠŠKZ[›[™
NÙÙKž‹OKŽN
ŠKZ[›[™
JËŒMJš[›[™ÙÙKžJÏLKŒJŠKZ[›[™
JËJš[›[™ÓYJLKKŒÊš[›[™ÂŸY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÝ×ØØ\YÙWØÛÝÛ‰Ê^ÂˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJYÙKž
J‹ÎÙÙKžŠÏJKŒKYÙKžŠJ‹ÎÙÙKžJÏKŒMŽÂŸY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÝ×ØØ\YÙWÝ\›XYIÊ^ÂˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJŒLYÙKž
J‹ŒÙÙKžŠÏJYÙKžŠJ‹ŒNÙÙKžJÏKÎÂŸY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÙÚ^˜WÜÜ[ž	Ê^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJËŒ‹YÙKž
J‹ŽÎÙÙKžŠÏJŒŒ‹YÙKžŠJ‹ÍÎÙÙKžJÏKŒÎNßY[ÙHYŠË˜ÛÜÙI‰’]ËœÝ\™^YYÛÝ\
^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJËKYÙKž
J‹ŒÙÙKž‹OL‹Ž
“X]›X^
X]›Z[ŠK
ÙKž‹LÊKÍŠJNÙÙKžJÏKLŽßY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÝ×Ý[˜WÙØ[\šY\ÉÊ^ÙÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJËŒËYÙKž
J‹ŒLŽÙÙKžŠÏJ‹ÌYÙKžŠJ‹LÎÙÙKžJÏKŒLŽßY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÝ×Ø][œ×ØÙ[IÊ^ÂˆËÈÙ[™HHÝ]YH[™š\Ú]ÜˆÙÙ]\‹]™[ˆœ›ÛHHX\Ý\›ˆ™\ÚÛ‚ˆËÈ\ÙHH™]È™XÝÜˆÛÈH^Y\‰ÜÈÛÜ›ÜÚ][ÛˆÝ^\È[ÝXÚY‚ˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJËYÙKž
J‹ŒNÙÙKžŠÏJYÙKžŠJ‹ÙÙKžJÏLKŒÂŸY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÛ]˜[ØØY\Ø\™XIÊ^ÂˆÛÛœÝžT[XÙOYÙKžÉ‰™ÙKžÂˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJ
žT[XÙOËKMNŒ‹JKYÙKž
JŠžT[XÙOËN‹ÊNÂˆÙKžŠÏJ
žT[XÙOÎKŒÎKŒŠKYÙKžŠJ‹ŒŒÎÙÙKžJÏKŒLNÓYJLKÎÂŸY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÝ×Ü›ÛYIÉ‰™ÙKžKJ^ÂˆÛÛœÝ™X\SX]›X^
X]›Z[ŠK
ÙKžNKJKÍ
JNÂˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJNŒËYÙKž
J‹Š›™X\ŽÙÙKžŠÏJŒKYÙKžŠJ‹ŒŒŠ›™X\ŽÙÙKžJÏKŒÎJ›™X\ŽÓYJÏLKJ›™X\ŽÂŸY[ÙHYŠË˜ÛÜÙI‰’]ËšYOOIÝ×Ø][œÉÊ^ÂˆÙOYÙK˜ÛÛ™J
NÙÙKž
ÏJŒKYÙKž
J‹ŒÙÙKžŠÏJËŒMKYÙKžŠJ‹ÎÙÙKžJÏKÌÓYJÏL‹ŒNÂŸBË™\Ý
ÏJYKPË™\Ý
JYKË™›ØÝ\Ë›\œ
ÙKKSX]™^
QŠŠË˜ÛÜÙOÎ
JJNÛ]™OPËžX]ÊÊË˜ÛÜÙI‰’]ËšYOOIØ[^[™šXIÏËŒÍÊ“X]›X^
X]›Z[ŠK
Ë™›ØÝ\Ëž‹M
J‹ŽM
JNŒ
KÙOPË˜ÛÜÙOÐËœ]Ú’KÙOPË™\ÝÝLÚYŠË›Y
ÏJË›YPË›Y
JŠKSX]™^
QŠŒÊJKËœÝÛÛÜŒ
^Û]PËœÝÛÛÜ
ËœÝÛÛÜ
ŠËLŠËœÝÛÛÜ
KYOR]	‰’]š[™ÛÜÓÙJËŒNËœÝÛÛÜX]ÈOO[[ËŒN‹ŒMŽÔÙJLJÊ]	‰’]š[™ÛÜËŒÍN‹ŽJJœÙOSÙJÊYKSÙJJœËœÝÛÛÜX]ÈOO[[Ê™OV›Š™KËœÝÛÛÜX]ËX]›Z[ŠK
ŒKŒJJKÝL‹ŒŠœ
N”™JÏJ]	‰’]š[™ÛÜËŒÎ‹ŽJJœËœÝÛÛÜSX]›X^
ËœÝÛÛÜQ‹ÔJ_[]ÙOPË™›ØÝ\ÎÚYŠYK™O‹ŒJ^Û][YK™NÔ™OV›Š™KYKžX]Ë
KÙJÏJYKœ]ÚSÙJJœÙJÏJYK™\ÝTÙJJœÙO[YK‘‹˜ÛÜJË™›ØÝ\ÊK›\œ
YK™›ØÝ\Ë
_[]ÝSX]˜ÛÜÊÙJKÝSX]œÚ[ŠÙJNÚYŠËœÜÚ][Û‹œÙ]
ÙKžSX]œÚ[Š™JJ™Ý
”ÙKÙKžJÜÝ
”ÙKÙKžŠÓX]˜ÛÜÊ™JJ™Ý
”ÙJKYK›[™Ý	‰‘ØÊYKËœÜÚ][Û‹žËœÜÚ][Û‹žKËœÜÚ][Û‹žŠJ^Û]PÙKžYOPÙKžKPÙKž‹SX]˜ÛÜÊÙJK™OSX]œÚ[ŠÙJKHLNÙ›ÜŠ]™OLNÝ™OL	‰ˆYÝ™JÊÊ^Û]]SX]˜ÙZ[
™KÌŠJ‹ŒLÊŠ™ILÌN‹LJK]T™JÚ]ZO\SX]œÚ[Š]
Jš
”ÙKšOUYJÒ™J”ÙJØÝ
ŒZO[
ÓX]˜ÛÜÊ]
Jš
”ÙNÑØÊYKZKšKZJ_
ËœÜÚ][Û‹œÙ]
ZKšKZJKHLËžX]ÏV›ŠËžX]Ë]Œ
J_ZYŠY
^Û]™O[ËœÜÚ][Û‹ž\][ËœÜÚ][Û‹žKUYKK‹][ËœÜÚ][Û‹ž‹[ZOLšOLNÙ›ÜŠ]LÜMÜŠÊÊ^Û]JZJÚšJKÌŽÑØÊYK
Ý™J›YJËŠÚ]
›
Ü]
›
OÚšO[ZO[[]ZOSX]›X^
ŒÍKZJ‹ŽMŠNÛËœÜÚ][Û‹œÙ]

Ý™J’ZKYJËŠÚ]
’ZK
Ü]
’ZJ__ZYŠ‹š\ÚX›OHLK›‹\]J‹JKÛ‹š[[œÚ]OLYI‰œYKšZYÚ]
^Û]\YKšZYÚ]
ËœÜÚ][Û‹žËœÜÚ][Û‹žŠNÛËœÜÚ][Û‹žO
Ë‰‰ŠËœÜÚ][Û‹žO\
ËŠ_PË›ÛÚË˜ÛÜJÙJK]ËšYOOH™YWØ˜\œ]YWÜØ[˜ÝX\žH‰‰ŠË›ÛÚËžJÏKJKË›ÛÚËžJÏJË˜ÛÜÙ_YK™O‹OËNŒ
JÓX]›X^
Ë›YÝ
JŠK[YK™JKK˜ŠÏJ
K˜XÝ]™OÌNŒ
K]K˜ŠJŠKSX]™^
QŠŒËŒŠJK]K˜XÝ]™I‰K˜ŒÉ‰ŠK˜L
KK™›ÝŠÏJK™›Ý•]K™›ÝŠJŠKSX]™^
QŠ
JNÛ]LÍÚYŠK˜Œ	‰K›[ÛŠ^Û]]K›[Û‹YO]K™^YP˜\ÙKSX]›X^
KX]š\Ý
žUYKžž‹UYKžŠJKSX]˜][ŒŠžUYKžž‹UYKžŠJÝKžX]ÓÙ™‹™OSX]˜][ŒŠžJÜšZYÚ
‹UYKžK
JÝKœ]ÚÙ™ŽÝK›ÛÚËœÙ]
YKž
ÓX]œÚ[Š
J“X]˜ÛÜÊ™JJ›YKžJÓX]œÚ[Š™JJ›YKžŠÓX]˜ÛÜÊ
J“X]˜ÛÜÊ™JJ›
NÛ]]K˜ŠK˜ŠŠËLŠK˜ŠNÛËœÜÚ][Û‹›\œ
YK
KË›ÛÚË›\œ
K›ÛÚË
KLÍ
ÊK™›Ý‹LÍ
J™ZYŠ]ËœÚ\TÙXÝ[Û‰‰Ë˜ÛÜÙI‰“X]˜XœÊX]˜][ŒŠX]œÚ[ŠËžX]ÊKX]˜ÛÜÊËžX]ÊJJOŒL‰‰›YK™OŒI‰K˜ŒJ^ÂˆËÈÙY\H›Ü›X[Ø[Ú[™ÈšY]È[œÚYHHÚ[™[™ÈÛYˆH^Y\ˆØ[‚ˆËÈÝ[›Ý]H[ÈH™YÝ[\ˆÜ˜š]ÜˆÝÚ]ÚÈHÝ™\šXYšY]Ë‚ˆÛÛœÝ[™OR]œÚ\TÙXÝ[Û‹˜Ù[™NÂˆÛÛœÝÙ[™P]^OžØÛÛœÝSX]›X^
X]›Z[ŠLŠJKOSX]™›ÛÜŠ
NÜ™]\›ˆ[™VÚWJÊ
[™VÚJÌWOÏÛ[™VÚWJK[[™VÚWJJŠZJNßNÂˆÛÛœÝ›ÛÛOSX]›X^
ŽX]›Z[ŠKLË™\ÝÒ]˜Ø[Q\Ý
JNÂˆÛÛœÝ™X\TKžŠÊKŒÍJÓX]›X^
TKžŠJ‹ŒŒ
Jž›ÛÛKZXYTKž‹L‹ÂˆËœÜÚ][Û‹œÙ]
Ù[™P]
™X\ŠJÊKžXÙ[™P]
KžŠJJ‹ŒÌKžJÌKL™X\ŠNÂˆË›ÛÚËœÙ]
Ù[™P]
ZXY
JÊKžXÙ[™P]
KžŠJJ‹ŒLKžJÌKŽ
ÓX]›X^
KKTKžŠJ‹ZXY
NÂˆMŒÊ“X]œÜ\
›ÛÛJNÂŸB›]Ý]K˜‹ËN’]	‰’]YTØØ[I‰’]›Ü[Z\ÓX]›X^
ŒË™\Ý
‹ŒLŠN‹ŒÊË™›ÝˆOOTË›™X\ˆOOUÝ
I‰ŠË™›ÝTË›™X\UÝË\]T›Ú™XÝ[Û“X]š^

JKË›ÛÚÐ]
Ë›ÛÚÊ_Y[˜Ý[Ûˆ
Š^Û]YOTKžYOTKž‹™OR
YKYJKYOQ‹žZYKQ‹ž‹YYKYOSX]›X^
KX]š\Ý
YKŠJKOPYKÓYKÙOR‹ÓYK™OSX]›X^

‹šZYÚ
‹ÊÌŠKÓX][Š‹™YÕÔ˜Y
MJJK‹œŠŒKŒÍKÓX][Š‹™YÕÔ˜Y
MJJKÓX]›X^
‹X]›Z[ŠKŽË˜\ÜXÝKŠJJKÙOSX]›X^
ŽK™KSYJNÒ]	‰’]›[™X^	‰ŠÙOSX]›Z[ŠÙKX]›X^
ŽK]›[™X^SYJJJNÛ]ÙOZYKRJ“ÙKÝYYKYÙJ“ÙNÒ]	‰’]›[™^YI‰ŠÙOR]›[™^YVÌKÝR]›[™^YVÌWJNÛ]ÙOQ‹žJÑ‹šZYÚ
‹ŒËÝ\YI‰œYKšZYÚ]Ý[™JÌËŒŽÚYŠÝ
Y›ÜŠ]LNÛŒÛ
ÊÊ^Û][ÍŒÚYŠ‹ŽM
Xœ™XZÎÛ]™OTÙJÊ‹žTÙJJšXÝ
Ê‹ž‹XÝ
Jš™OJÝ
™K
JËŽPÙJš
KÊKZ
NÝ™OœÝ	‰ŠÝ]™J_\Ý^]
Ý™JÌËŒ‹™JÍÌ
K]	‰’]›[™^YI‰’]›[™^YVÌ—I‰ŠÝSX]›X^
Ý™JÒ]›[™^YVÌ—JJK]	‰’]›[™^YI‰’]›[™^YVÌ×I‰ŠÝSX]›Z[ŠÝ™JÒ]›[™^YVÌ×JJKK™^YP˜\ÙKœÙ]
ÙKÝÝ
NÛ]SX]š\Ý
‹žTÙK‹ž‹XÝ
KÝ[Ë˜\ÜXÝK‹LŠ“X]˜][Š
‹šZYÚ
‹ÊÌŠKÔ
KYOLŠ“X]˜][ŠX][ŠX]˜][Š‹œŠŒKŒËÔ
JKÕÝ
NÝK™›Ý•^]
‹œ˜YÑYÊX]›X^
YJJJŒKŒL‹‹Œ‹]	‰’]›[™›Ý“X^Í
KK˜XÝ]™_
K™›ÝLÍ
KK˜XÝ]™OHLK›[ÛQ‹KžX]ÓÙ™LKœ]ÚÙ™L[]O[™]ÈË][™]ÈËO[™]È™K[[™]È™JÌŒÌŒÊNÙ[˜Ý[ÛˆØJ‹YJ^Û]YOR]	‰’]š[™ÛÜ‰‰ˆR]›Ü[Z\ŽÒÙOOOH˜]]ÈÞ™OJ™JÑŠŠÌM
JIL‹Ê›ZY^[YÚ
‹ÒÙOOOH™^HÞ™O[Z^RÝ\Š™KŠN‹Ê›ZY^[YÚY[™
‹Þ™JÏJÛ[Ü›š[™ÎŽ›ÛÛŽŒL‹‹]™[š[™ÎŒMËËšYÚŒŒ‹ŒßVÒÙWK^™JJŠKSX]™^
QŠŒŠJNÛ]™O[Œ
™JNÜÌ
™KJKŒ
™K]
NÛ]YO\YOË˜š[ÛYOÜYK˜š[ÛYK˜ÛÝY‹ŒNÚYŠÌ
Ë™K]KYJKË[šY›Ü›\ËS[ÛÛ‘\‹˜[YKœÙ]
K‹Œ‹KŠK››Ü›X[^™J
KËSšYÚ˜[YOYYOÌ›™K›šYÚYJY‹˜ÛÛÜ‹œÙ]‘ÐŠKŽ‹ŠK‹š[[œÚ]OLKŒÍKKœÙ]
ŒÍKŒ‹ŽMJK››Ü›X[^™J
K˜ÛÛÜ‹œÙ]‘ÐŠ‹ŒÍ‹ŒÊK™Ü›Ý[™ÛÛÜ‹œÙ]‘ÐŠŒL‹ŒKŒŠKš[[œÚ]OKMKK™›ÙÏ[[K˜˜XÚÙÜ›Ý[™U[‹Kš\ÚX›OHLKË\]JKKËœÜÚ][ÛŠNÙ[Ù^Û]™O\YOË˜š[ÛYOËš^™OÏÌNÙ‹˜ÛÛÜ‹œÙ]‘ÐŠ‹‹›™KœÝ[ŠK‹š[[œÚ]O[™KœÝ[’[[œÚ]J‹Ž˜ÛÛÜ‹œÙ]‘ÐŠ‹‹›™Kš[ZTÚÞJK™Ü›Ý[™ÛÛÜ‹œÙ]‘ÐŠ‹‹›™Kš[ZQÜ›Ý[™
Kš[[œÚ]O[™Kš[ZR[[œÚ]J‹Ì‹KœÙ]‘ÐŠ‹‹›™KšÜš^›ÛŠKK™›Ùß
K™›ÙÏ[™]ÈœŠKŒŒ
JKK™›ÙË˜ÛÛÜ‹˜ÛÜJJKÊ›ZY›ÙË\ØØ[J‹ØK™›ÙË›™X\JË˜ÛÜÙOÌ‹Ò™NÒ™JJŠ]	‰’]YTØØ[I‰’]›Ü[Z\ÓX]›X^
KË™\ÝÌL
JŠ]™›ÙÔØØ[_JNŒJKK™›ÙË™˜\JË˜ÛÜÙOÌMÍNŒŒÌ
KÓX]œÜ\
™JJŠ]	‰’]YTØØ[I‰’]›Ü[Z\ÓX]›X^
KË™\ÝÌL
JŠ]™›ÙÔØØ[_JNŒJKK˜˜XÚÙÜ›Ý[™[[Kš\ÚX›OHL]	‰’]YTØØ[I‰’]›Ü[Z\‰‰“KœÜÚ][Û‹˜ÛÜJËœÜÚ][ÛŠKË\]JK]	‰’]˜[Ø^\Ó]ÌNÝ
ŒMKË™K›šYÚ
KËœÜÚ][ÛŠ_ZYŠYYI‰œYOË›[Û[Y[ÏË›[™Ý
^Û]™O\YOË˜š[ÛYOËš^™OÏÌK\YK\œ˜Z[”Ÿ™OLJÌKŽ
K˜ŽØK™›ÙË›™X\MŒÒ™J™KK™›ÙË™˜\SX]›Z[Š
‹ŽKML
KÓX]œÜ\
™JJ™_XËTÝ[‘\‹˜[YK˜ÛÜJJNÛ]]K˜‹I‰K›[Û‰‰ˆYYKYORÞ]
K›[Û‹œŠŒKÊÌLÌŽ
NË˜ÛÜÙOÌMNŒOY‹œÚYÝË˜Ø[Y\˜KÙORÓYJŠÌŒŒLŒÊKœšYÚOOSY_K™˜\ˆOOYÙJI‰ŠK›YKSYKKœšYÚSYKKÜSYKK˜›ÝÛOKSYKK™˜\YÙKK\]T›Ú™XÝ[Û“X]š^

JK‹œÚYÝË››Ü›X[šX\ÏRÓX]›Z[ŠŒÍKŒN
“YKÌMJN‹ŒN‰‰ŠYO[™]ÈÊK›[Û‹žK›[Û‹žJÝK›[Û‹šZYÚ
‹ŒËK›[Û‹žŠJNÛ]™OLŠ“YKÝ]œÚYÝËÙOVK˜ÛÛ™J
KÙOSX]˜XœÊÙKžJO‹ŽNOÛ™]ÈÊK
N›™]ÈÊK
KÝ[™]ÈÊ
K˜Ü›ÜÜÕ™XÝÜœÊÙKÙJK››Ü›X[^™J
KÙO[™]ÈÊ
K˜Ü›ÜÜÕ™XÝÜœÊÙKÝ
KÝZYKžÝZYKž‹ZYKžKÝSX]œ›Ý[™

Ý
˜Ýž
Ô
˜ÝžJÜÝ
˜ÝžŠKÔ™JJ”™KSX]œ›Ý[™

Ý
ÙKž
Ô
ÙKžJÜÝ
ÙKžŠKÔ™JJ”™KYOYÝ
“ÙKž
Ô
“ÙKžJÜÝ
“ÙKž‹[™]ÈÊ
K˜YØØ[Y™XÝÜŠÝÝ
K˜YØØ[Y™XÝÜŠÙK
K˜YØØ[Y™XÝÜŠÙKYJNÙ‹\™Ù]œÜÚ][Û‹˜ÛÜJ
K‹œÜÚ][Û‹˜ÛÜJ
K˜YØØ[Y™XÝÜŠÙKÓYJŒÊÎMJK‹\™Ù]\]SX]š^ÛÜ›

NÛ]YYOÈš[ˆŽ“X]œ›Ý[™
™J
KÍÚYŠÙ_OOP_HOOYYJ^Û]™OX‹™œ›ÛTØÙ[™JYOÞ‹ŒKŒ
NÔÉ‰”Ë™\ÜÜÙJ
KÏR™KK™[š\›Û›Y[R™K^\™KOZOYYKÙOHL_\™]\›ˆK™[š\›Û›Y[[[œÚ]OYYOËMN›™K™[Š‹Ë™_[][™]È˜KÏ[™]ÈKXO[™]È[Š™]ÈÊK
K
KÜ[™]ÈÎÙ[˜Ý[ÛˆXÚÑšY[Z[[™ÊÛY[ÛY[JHÂˆÛÛœÝ^Xš]H	‰ˆ™šY[Z[[™ÎÂˆYˆ
Y^Xš]Y^Xš]œ[™[š\ÚX›HšJH™]\›ˆ[ÂˆÛÛœÝ™XÝHK™Ù]›Ý[™[™ÐÛY[™XÝ

NÂˆYˆ
\™XÝÚY\™XÝšZYÚ
H™]\›ˆ[ÂˆÛÛœÝHÛY[H™XÝ›YHHÛY[HH™XÝÜÂˆYˆ
Ëš]\Ý
JJH™]\›ˆ[ÂˆËœÙ]
È™XÝÚY
ˆˆHKHHHÈ™XÝšZYÚ
ˆŠNÂˆ‹œÙ]œ›ÛPØ[Y\˜JËÊNÂˆÛÛœÝ˜XÙHH‹š[\œÙXÝØš™XÝÊ^Xš]™˜XÙ\Ë˜[ÙJVÌNÂˆYˆ
Y˜XÙJH™]\›ˆ[ÂˆËÈ˜^XØ\ÝH[ØÙ[™HÛ›HÛˆH\ÛˆHXÝ\™K[™Û›H\È]ÈÝ\™˜XÙK‚ˆÛÛœÝ™]š[Ý\Ñ˜\ˆH‹™˜\ŽÂˆ‹™˜\ˆH˜XÙK™\Ý[˜ÙHHŒŽÂˆžHÂˆÛÛœÝ›ØÚÙ\œÈH×NÂˆÛÛœÝÛÛXÝHÚ[OˆÂˆYˆ
Ú[š\ÓY\Ú	‰ˆÚ[›X]\šX[	‰ˆÚ[›X]\šX[™\Üš]HOOH˜[ÙJH›ØÚÙ\œËœ\Ú
Ú[
NÂˆNÂˆ™Ü›Ý\˜]™\œÙUš\ÚX›JÛÛXÝ
NÂˆ˜]™\œÙUš\ÚX›JÛÛXÝ
NÂˆ™]\›ˆ‹š[\œÙXÝØš™XÝÊ›ØÚÙ\œË˜[ÙJK›[™ÝÈ[ˆ^Xš]šÙ^NÂˆHš[˜[HÂˆ‹™˜\ˆH™]š[Ý\Ñ˜\ŽÂˆBŸB‚™[˜Ý[Ûˆ›Š‹YJ^Û]YOYK™Ù]›Ý[™[™ÐÛY[™XÝ

K™OQ‹YYK›YYOZYKYYKÜRËš]\Ý
™KYJNÚYŠŠ\™]\›žÞ’‹N’‹ŸNÛ]YO[[OLYNNÙ›ÜŠ]ÙÙK™W[ÙˆÝ
^ÚYŠT™K›œÕ[JXÛÛ[YNÛ]ÙOYÜÊ™KœÜËž™KœÜËžJËŒK™KœÜËžŠKÙOYÜÊ™KœÜËž™KœÜËžJËŽMK™KœÜËžŠNÚYŠSÙ_TÙJXÛÛ[YNÛ]ÝSX]›X^
MX]˜XœÊÙVÌWKTÙVÌWJJ‹ŒÌŠKÙOSÙVÌKÝSX]›Z[ŠÙVÌWKÙVÌWJKÝSX]›X^
ÙVÌWKÙVÌWJNÚYŠ™OÙKXÝ	‰›™OÙJØÝ	‰YO™ÝM‰‰YOÝ
ÍŠ^Û]SX]˜XœÊ™KPÙJNÔI‰ŠOTYOT™J__\™]\›ˆYOÞÞ“YK›œÕ[KžN“YK›œÕ[KžŸNŠËœÙ]
™KÙYKÚY
Œ‹LKJYKÙYKšZYÚ
JŒŠÌJK‹œÙ]œ›ÛPØ[Y\˜JËÊKXK˜ÛÛœÝ[KJ]	‰’]š\ÔÙXU›ÞXYÙOËŒMÎ˜YOÔKžN‹ŒLÊK‹œ˜^Kš[\œÙXÝ[™JXKÜŠOÞÞ“X]œ›Ý[™
Ü‹ž
KN“X]œ›Ý[™
Ü‹žŠ_N›[
_[]›[™]ÈÎÙ[˜Ý[ÛˆÜÊ‹YKYJ^Ü™]\›ˆ›‹œÙ]
‹YKYJK]	‰’]š\ÔÙXU›ÞXYÙI‰™›‹˜\SX]š^
K›X]š^ÛÜ›
K›‹œ›Ú™XÝ
ÊK›‹žŒ_›‹žLOÛ[–Ê›‹ž
‹JËJJ’ËË
Y›‹žJ‹JËJJ’Ëš_[]šO[™]ÈX\ÚO[[›LÙK˜Y]™[\Ý[™\ŠœÚ[\™ÝÛˆ‹OžÚYŠšKœÙ]
‹œÚ[\’YÞ‘‹˜ÛY[N‘‹˜ÛY[_JKšKœÚ^™OOOLI‰ŠÚO^Þ‘‹˜ÛY[N‘‹˜ÛY[KÞ‘‹˜ÛY[ÞN‘‹˜ÛY[KXÝ]™NˆLK]ÛŽ‘‹˜]ÛŸJKšKœÚ^™OOOLŠ^Û]ÚYKYWOVË‹‹’šK˜[Y\Ê
WNÓ›SX]š\Ý
YKžYYKžYKžKYYKžJKÚO[[_JKK˜Y]™[\Ý[™\ŠœÚ[\›[Ý™H‹OžÛ]YORšK™Ù]
‹œÚ[\’Y
NÚYŠYI‰ŠYKžQ‹˜ÛY[YKžOQ‹˜ÛY[JKšKœÚ^™OOOLŠ^Û]ÙYK™WOVË‹‹’šK˜[Y\Ê
WKYOSX]š\Ý
YKž[™KžYKžK[™KžJNÓ›Œ	‰K˜XÝ]™OÝK™›Ý•^]
K™›Ý•
“›‹ÐYKKK
N“›Œ	‰ŠË™\Ý^]
Ë™\Ý
“›‹ÐYKŒ‹Œ
KË˜ÛÜÙOHL
K›PYNÜ™]\›ŸZYŠÚJ^Û]YOQ‹˜ÛY[\ÚKœÞ™OQ‹˜ÛY[K\ÚKœÞNÚYŠ\ÚK˜XÝ]™I‰“X]š\Ý
YK™JOŒL	‰ŠÚK˜XÝ]™OHL
KÚK˜XÝ]™I‰K˜XÝ]™J^Û]YO]K™›Ý‹ÌÍÝKžX]ÓÙ™^]
KžX]ÓÙ™‹J‹˜ÛY[\ÚKž
J‹ŒJYKKŽKŽJKKœ]ÚÙ™^]
Kœ]ÚÙ™ŠÊ‹˜ÛY[K\ÚKžJJ‹ŒÍJYKKŒÍKJ_Y[ÙHÚK˜XÝ]™I‰ŠËžX]ÕOJ‹˜ÛY[\ÚKž
J‹ŒŽËœ]Ú^]
Ëœ]Ú
Ê‹˜ÛY[K\ÚKžJJ‹ŒKŒKŒÊK‹˜ÛY[K\ÚKžOŒÐË›YSX]›X^
Ë›YJ‹˜ÛY[K\ÚKžJJ‹ŒŠNËœ]ÚŒL‰‰ŠË›YSX]›Z[ŠËË›YJ‹˜ÛY[K\ÚKžJJ‹ŒLŠJKË˜ÛÜÙ_
Ë˜ÛÜÙOHL
JNÜÚKžQ‹˜ÛY[ÚKžOQ‹˜ÛY[_ZYŠRšKœÚ^™_‹œÚ[\•\OOOH›[Ý\ÙHŠ^Û]YOQ›Š‹˜ÛY[‹˜ÛY[JNÝ›Û’Ý™\‰‰›Û’Ý™\ŠYJ__JNÛ]OQOžÒšK™[]J‹œÚ[\’Y
KšKœÚ^™O‰‰Š›L
KšKœÚ^™_
ÚO[[
_NÙK˜Y]™[\Ý[™\ŠœÚ[\\‹JKK˜Y]™[\Ý[™\ŠœÚ[\˜Ø[˜Ù[‹JKK˜Y]™[\Ý[™\ŠœÚ[\›X]™H‹

OOžÝ›Û’Ý™\‰‰›Û’Ý™\Š[
_JKK˜Y]™[\Ý[™\ŠÚY[‹OžÚYŠ‹œ™]™[Y˜][

KK˜XÝ]™J^ÝK™›Ý•^]
K™›Ý•
“X]™^
‹™[VJ‹ŒLŠKKK
NÜ™]\›ŸPË˜ÛÜÙ_
Ë˜ÛÜÙOHLË™\ÝLMŠKË™\Ý^]
Ë™\Ý
“X]™^
‹™[VJ‹ŒLJKŒ‹Œ
K›ÛØ[Y\˜PÚ[™ÙI‰›ÛØ[Y\˜PÚ[™ÙJ
_KÜ\ÜÚ]™NˆL_JKK˜Y]™[\Ý[™\Š˜ÛÛ^Y[H‹O‘‹œ™]™[Y˜][

JKK˜Y]™[\Ý[™\ŠÙX™ÛÛÛ^ÜÝ‹OžÑ‹œ™]™[Y˜][

KHLJKK˜Y]™[\Ý[™\ŠÙX™ÛÛÛ^™\ÝÜ™Y‹

OOžÓHLK	Hˆ‹ÙOHL]

_JNÛ]œÏ[™]ÈÎÙ[˜Ý[Ûˆ˜Ê
^ÚYŠŠ\™]\›ˆLNÛ]\\™›Ü›X[˜ÙK››ÝÊ
KYOSX]›Z[ŠŒK
‹]YJKÌYLÊNÝYOQŽÛ]YOZYNÑJÏYYKËU[YK˜[YOQNÛ]™OZK˜ÛY[ÚYYOZK˜ÛY[ZYÚÚYŠ[™_PYJ\™]\›ˆLÝ]
‹ŽM
ÚYJŒYLÊ‹Œ‹Ý
ÏZYKÝŒ‹I‰ŠÝLŒ‰‰–™O‹Ö™OSX]›X^
‹™KKŒJNMI‰–™OI‰Š™OSX]›Z[ŠK™JËŒJJJNÛ]SX]›Z[Š]šXÙT^[˜][ßK]™Ø\
J–™KYO[™JÈžŠÐYJÈŠÒ‹Ñš^Y
ŠNÚYŠYHOOUÙI‰Š‹œÙ]^[˜][ÊŠK‹œÙ]Ú^™J™KYKLJKKœÙ]Ú^™J™KYKLJKË˜\ÜXÝ[™KÐYKÙOSYKËT™\Ë˜[YKœÙ]
™J’‹YJ’ŠJKšJ\™]\›ˆËœ™\Ú^™JËßKËšKJKŠYK™KYJNÛ]OJ™OÌËŒN‹ŒŠJÛYK™JŠ™OÌÐYO›™OËŒŽ‹ŒMŽ‹ŒMJNÛËœÙ]šY]ÓÙ™œÙ]
™KYKYJ’K™KYJKË\]T›Ú™XÝ[Û“X]š^

NÛ]ÙO]™œ˜[YJ
K™OYÙKž›Û™NÙÙKž›Û™RÙ^HOOI	‰šJ™KÙKž›Û™RÙ^JNÛ]ÙOJHT™Kš[™ÛÜŸ™KšYOOIÝ×Ý[˜WÙØ[\šY\ÉÊI‰ˆT™K›Ü[Z\‰‰ˆJ™KœÝ\™^YYÛÝ\	‰™ÙKœ^Y\‹žJ™KœÝ\™^YYÛÝ\OOIÚÚÛœÝIÏÍN”™KœÝ\™^YYÛÝ\OOIÚXIÏÍÎŽ
JKÙOLYLËÊÙKœÝ\\ßML
JŒKŒÝT
KÙKœ^Y\‹žÙKœ^Y\‹ž‹YKÙJNØÝ	‰Ë›YŒ	‰ŠË›YLËœ]ÚSX]›X^
Ëœ]Ú
KË™\ÝSX]›X^
Ë™\Ý
JKÝ	‰K˜XÝ]™I‰ŠK˜XÝ]™OHLKË›[Û’[™^KLJNÛ]ÙOR
KžKžŠNÔKžJÏJÙKTKžJJŠKš[š]ÌKSX]™^
YYJŒN
NŒJKœÙ]š\ÝX[	‰œÙ]š\ÝX[
KžKž‹KžKžŠNÙ›ÜŠ]™HÙˆÝ˜[Y\Ê
J]™KœÙY[HLNÛ]Ý]
—×Ü^Y\ˆ‹ÙKœ^Y\‹šÙ^_˜YH‹[KžKžŠNÚYŠÝœÙ]ÜÚ][ÛŠKžKžKKžŠKÝ
Ý\™Ù]XY[™ÏTVÙÙKœ^Y\‹™\—OÏÙÝ\™Ù]XY[™ÊKÝ›ÛÚÕ\™Ù][[ÙK™›ÛÝÙ\Š^Ô
KÙK™›ÛÝÙ\‹žÙK™›ÛÝÙ\‹ž‹YKÙJ‹ŽN
NÛ]™OR
KžKžŠNÞKžJÏJ™K^KžJJŠKSX]™^
YYJŒN
JNÛ]]]
—×Ù›ÛÝÙ\ˆ‹ÙK™›ÛÝÙ\‹šÙ^KÚYˆ—×Ù›ÛÝÙ\—ÈŠÙÙK™›ÛÝÙ\‹šÙ^_KKžKžŠNÚYŠ]œÙ]ÜÚ][ÛŠKžKžKKžŠKX]š\Ý
KžYÙK™›ÛÝÙ\‹žKž‹YÙK™›ÛÝÙ\‹žŠOŒŠ^Û]]SX]˜][ŒŠKž^KžKž‹^KžŠNÓX]š\Ý
Kž^KžKž‹^KžŠO‹ŒÉ‰Š]\™Ù]XY[™ÏV›Š]\™Ù]XY[™Ë]ŒJJ_Z]›ÛÚÕ\™Ù]^Þ”KžN”KžJËŽKŽ”KžŸ_Y›ÜŠ]™HÙˆÙK›œÜÊ^Û]]]
›œÎˆŠÝ™KšY™KšÙ^_›Ø\Ú\×ÚX[\ˆ‹™K›œß™K™Kž™KžŠNÚ]›œÕ[O^Þ™KžŽ™KžŸK]œÙ]ÜÚ][ÛŠ™Kž
™Kž™KžŠK™KžŠNÛ]]TKž]™KžZOTKž‹]™Kž‹šOSX]š\Ý
]ZJNÚšOKÚ]\™Ù]XY[™ÏSX]˜][ŒŠ]ZJNššOOÚ]\™Ù]XY[™ÏV›Š]\™Ù]XY[™ËX]˜][ŒŠ]ZJKŒŠNš]\™Ù]XY[™ÏV›Š]\™Ù]XY[™Ë]˜˜\ÙRXY[™ËŒŠK]›ÛÚÕ\™Ù]ZšOKOÞÞ”KžN”KžJËŽKŽ”KžŸN›[][ÊÏJ
ÙK[Ú[™ÒYOO]™KšYÌNŒ
KZ][ÊJŠKSX]™^
YYJJJ_KÊ›ZXÜ›ÝÙ
‹Ô™K—×ÛZ]TNÚYŠ™K˜Ü›ÝÙ	‰”™K˜Ü›ÝÙ›[™Ý
^Û]ÜT™K˜Ü›ÝÙT™K˜Ü›ÝÙŸÌØ\SX]œ›Ý[™

™K˜Ü›ÝÙX^
JŠ	OOOH›ÝÈËN‰OOOHšYÚÌKŒÎŒJJKØ[™V×NÙ›ÜŠ]OLÚOÜ‹›[™ÝÚJÊÊ^Û]XÜ–ÚWKSX]›X^
X]˜XœÊ˜ÞTKž
KX]˜XœÊ˜Þ‹TKžŠJJŠÝš\Ê˜Ü›ÝÙˆŠÜšY
OËŽŒJNÙT‰‰˜Ø[™œ\Ú
ÙJ_XØ[™œÛÜ

KŠOO˜VÌKX–ÌJNÙ›ÜŠ]LÚØ[™›[™Ý	‰šØ\ÚŠÊÊ^Û]XØ[™Ú—VÌWK\ž\žŒÚYŠ›[Œ
^Û]OJJœ‹Ü›[ŠÜœ
ILŽÝO]OOÝNŒ‹]NÞ\ž
ÊžK\ž
JNÞ\žŒ
ÊžŒK\žŒ
J_[]]]
˜Ü›ÝÙˆŠÜšYšÙ^KŠNÚ]˜[š[RÏ\šßNÚ]œÙ]ÜÚ][ÛŠ
ŠKŠNÜ›[Œ
]\™Ù]XY[™Ï\š
NÚ]›ÛÚÕ\™Ù][[_Y›ÜŠ]Ý™K][ÙˆÝ
Z]œÙY[Ÿ
œ™[[Ý™J]œ›ÛÝ
K]™\ÜÜÙJ
KÝ™[]J™JJNÛ]Ý[™]ÈÙ]Ù›ÜŠ]™HÙˆÙK˜Ú\ÝÊ^Û]]XÚK™Ù]
™KšY
NÚ]
]S
™šYÝ\™JK]œÜÚ][Û‹œÙ]
™Kž
™Kž™KžŠK™KžŠK]œ›Ý][Û‹žOKŒË˜Y
]
KÚKœÙ]
™KšY]
JKÝ˜Y
™KšY
_Y›ÜŠ]Ý™K][ÙˆÚJ\Ýš\Ê™J_
œ™[[Ý™J]
K]˜]™\œÙJ]Oœ]™Ù[ÛY]žI‰œ]™Ù[ÛY]žK™\ÜÜÙJ
JKÚK™[]J™JJNØÛÛœÝ[[Ý[T™KšYOOH˜[^[™šXWØØY\Ø\™][H‰‰Ý™Ù]
›œÎ˜[^[™šXWØØY\Ø\™][WÜØZ[ÜˆŠK]]X^O\[[Ý[‰‰ˆ]K˜XÝ]™I‰™ÙK[Ú[™ÒYOOH˜[^[™šXWØØY\Ø\™][WÜØZ[ÜˆŽÚYŠ]]X^J[Z[[Ý[‘˜XÙJÝ[[Ý[ŠNÙ›ÜŠ]™HÙˆÝ˜[Y\Ê
J]™K\]JYKKËœÜÚ][ÛŠNÚYŠ[[Ý[Š[Z[[Ý[”ÜÙJ[[Ý[‹]]X^OÙÝ›[JNÚYŠÝ	‰ˆSÙI‰Š™JÏYYK™O‹ŒM
J^Ù™OLÛ]™O\YOË˜š[ÛYOÜYK˜š[ÛYKœØ[™–Ë‹KNÔ‹™[Z]
Kž
ÊX]œ˜[™ÛJ
KKJJ‹ŒKKžJËŒKžŠÊX]œ˜[™ÛJ
KKJJ‹ŒKÝžŠX]œ˜[™ÛJ
KKJJ‹ŒËžN‹ŒKžŽŠX]œ˜[™ÛJ
KKJJ‹ŒËÚ^™N‹ŒL‹Ü›ÝÎ‹KY™N‹ÍK[N‹ŒËÛÛÜŽ™K›X\
]Oš]
ŒKŒŠ_J_Y›ÜŠ]™HÙˆÙJSX]œ˜[™ÛJ
OYJI‰•™[Z]
™Kž
ÊX]œ˜[™ÛJ
KKJJ‹Œ™KžOÏËMK™KžŠÊX]œ˜[™ÛJ
KKJJ‹ŒÝž‹ŒŠÓX]œ˜[™ÛJ
J‹ŒKžN‹ŒÍJÓX]œ˜[™ÛJ
J‹ŒMKžŽŠX]œ˜[™ÛJ
KKJJ‹ŒKÚ^™N‹ŒM‹Ü›ÝÎ‹KY™NŒË‹[N‹Œ‹ÛÛÜŽ–ËŒ‹‹N_JN×ÙJYKÙK™KÙK™KYJKœËœÙ]
KžKžKKžŠK]
YKœË™KYJK™Kš\ÔÙXU›ÞXYÙOÊKœ›Ý][Û‹žSX]œÚ[ŠJ‹MJJ‹ŒNKœ›Ý][Û‹žSX]œÚ[ŠJ‹JÌJJ‹ŒL‹KœÜÚ][Û‹žOSX]œÚ[ŠJ‹ÊJ‹ŒÊNŠKœ›Ý][Û‹œÙ]

KKœÜÚ][Û‹žOL
KK\]SX]š^ÛÜ›
L
KË\]SX]š^ÛÜ›

NÛ]XØJYKË™›ØÝ\ÊNÙ›ÜŠ]™HÙˆÊ^Û]]KŽJÓX]œÚ[ŠJÊJ‹ŒŠÓX]œÚ[ŠJŒLËŒÊJ‹ŒÝ™KœØØ[KœÙ]ØØ[\Š
‹
ÍŒŠ”›šYÚ
Jš]
K™K›X]\šX[›ÜXÚ]OKJËMJ”›šYÚ[]Ý[™]ÈÊKžKžJËKKžŠNÔ™Kš\ÔÙXU›ÞXYÙI‰•Ý˜\SX]š^
K›X]š^ÛÜ›
NÛ]UÝ˜ÛÛ™J
K˜\SX]š^
Ë›X]š^ÛÜ›[™\œÙJKYOUÝ˜ÛÛ™J
Kœ›Ú™XÝ
ÊKK\ž‹KŽNÊ
“X][Š‹™YÕÔ˜Y
Ë™›Ý‹ÌŠJJNØËQ›ØÝ\Ë˜[YKœÙ]
YKžYKžK
KËPÝ]˜[YKœÙ]
™K˜Ý]Þ]

”™K˜Ý]‹Œ
N”™KYTØØ[OÓX]›X^
]

ŒKŒ‹ŒKÎ
JNž]

‹Œ‹ŒKJKMKKžJËŒ‹ÙI‰ˆT™K˜\˜ÚÙ™K››ÐÝ]Ë›YŒK˜‹ŒOÌŒJNÞÛ]™O]K˜‹ŒK]PÝ™Ù]
—×Ü^Y\ˆŠNÚ]	‰Š]œ›ÛÝš\ÚX›OH]™JNÙ›ÜŠ]Ü]ZW[ÙˆÝ
\]œÝ\ÕÚ]
—×Ù›ÛÝÙ\ˆŠI‰ŠZKœ›ÛÝš\ÚX›OH]™J_ZYŠËS™X\”Ë˜[YKœÙ]

‹ŒÍ
‹ŒŠKËS™X\‹˜[YKœÙ]
Ž‹ŒŠK™Kš[™ÛÜŠ^Û]™O[ËœÜÚ][Û‹žMËK][ËœÜÚ][Û‹ž‹MK]SX]š\Ý
™K]
_NØËPØ[V‹˜[YKœÙ]
™KÜ]]Ü]
_XËQÜ›Ý[™K˜[YOLËUÚ[™˜[YOT™Kš\ÔÙXU›ÞXYÙOÌKŽŒNÛ]™OSÙOËŽŠKT›šYÚ
J‹ŽNÞKœÚ[Ëš\ÚX›O]]OO\XË›ÝÎÛ]PYJœ‹™Ù]^[˜][Ê
KÊŠ“X][Š‹™YÕÔ˜Y
Ë™›Ý‹ÌŠJJNÚYŠK\]JKÞË™›ØÝ\ËžNË™›ØÝ\ËžKKŒ‹ŽË™›ØÝ\ËžŸKÙOÍŽŒM™JŠÙOËMN‹ÍJKÙOÖÌKŽ‹MWN”œÝ[‹›X\
™OO“X]›Z[ŠK™J‹ŽJËŒJJJKË›Y\Úš\ÚX›OHSÙI‰”›šYÚKË›Y\Úš\ÚX›I‰Ë\]JKËKJK‹\]JYK
K\]JYK
Kš\ÚX›OHLK‹š\ÚX›OHLKKš\ÚX›OHLKËš\ÚX›OHLKÙKšÝ™\‰‰ˆYÙKœ]\ÙY	‰Šš\ÚX›OHLœÜÚ][Û‹œÙ]
ÙKšÝ™\‹ž
ÙKšÝ™\‹žÙKšÝ™\‹žŠJËŒ‹ÙKšÝ™\‹žŠK›X]\šX[˜ÛÛÜ‹œÙ]
ÙKšÝ™\‹šÚ[™OOHØ[ÈÌLÎN™ÙKšÝ™\‹šÚ[™OOH˜›ØÚÙYÍÎŽLÍÎŒMÍMMŒŠK›X]\šX[›ÜXÚ]OKMJËŒŠ“X]œÚ[ŠJJJKÙKØ[Õ\™Ù]
^Ð‹š\ÚX›OHLËš\ÚX›OHLÛ]™OR
ÙKØ[Õ\™Ù]žÙKØ[Õ\™Ù]žŠJËŒNÐ‹œÜÚ][Û‹œÙ]
ÙKØ[Õ\™Ù]ž™KÙKØ[Õ\™Ù]žŠKËœÜÚ][Û‹œÙ]
ÙKØ[Õ\™Ù]ž™KÙKØ[Õ\™Ù]žŠNÛ]]LJËŒLŠ“X]œÚ[ŠJŠNÐ‹œØØ[KœÙ]ØØ[\Š]
_ZYŠÙK™œ›Û	‰ŠKš\ÚX›OHLKœÜÚ][Û‹œÙ]
ÙK™œ›Ûž
ÙK™œ›ÛžÙK™œ›ÛžŠJËŒŒ‹ÙK™œ›ÛžŠKK›X]\šX[›ÜXÚ]OKJËŒÊ“X]œÚ[ŠJ
JK™Kš\ÔÙXU›ÞXYÙJY›ÜŠ]™HÙ–Ó‹K×J]™Kš\ÚX›I‰™KœÜÚ][Û‹˜\SX]š^
K›X]š^ÛÜ›
NÚYŠI‰ŠK™[˜X›YPË˜ÛÜÙI‰ËœÝÛÛÜŒI‰K˜ŒI‰ˆJ]	‰’]šYOOR]˜Ú]S›ÙRY	‰ˆR]š[™ÛÜŠI‰’]ËšYOOIÝ×Ý[˜WÙØ[\šY\ÉÉ‰’]ËšYOOIÝ×Ý[˜WÙ[ÙÙX™[	É‰’]ËšYOOIÜ[^\˜IÉ‰’]ËšYOOIÝ×Ü›ÛYIÉ‰’]ËšYOOIÝ×Ø][œÉÉ‰’]ËšYOOIÝ×Ø][œ×ØÙ[IÊKKœ™[™\ŠYJKšY[Y]\Ë™œ˜[YJ
KËœ™\Ú^™J™KYKX]›Z[Š‹]šXÙT^[˜][ßJJKK˜‹ŒŠ\™]\›ˆLÙ›ÜŠ]™HÙˆÙK›X\šÙ\œÊ^Û]]]™KžJŠ]Ë™šY[šYÝ\™TØØ[_JJÊYOØYJ™Kž™KžŠOÏÌŒ
NÚYŠ™K›œÒY
^Û]ZOPÝ™Ù]
›œÎˆŠÝ™K›œÒY
NÚ]RZOÒZKœÜËžJÊZKœšYËšZYÚ
’ZKœÜXËšZYÚ
ËŒÊJŠ]Ë™šY[šYÝ\™TØØ[_JNŒKŒ_[]]YÜÊ™Kž]™KžŠNÚYŠ\]
XÛÛ[YNÛ]ZO[ËœÜÚ][Û‹™\Ý[˜ÙUÊ›‹œÙ]
™Kž]™KžŠJKšO^]
KÝZKŒ‹KŒJNÒË˜˜YÙJ]ÌK]ÌWK™KœÞ[X›Û™K˜ÛÛÜ‹ÜØØ[NššKÚ[™™KšÚ[™[ÙN™Kœ[ÙOÌNŒ‘K[N™K™Û™OËÎŒK]žÝ™KžŽ™KžŸ_J_ZYŠYÙKœ]\ÙY
^Û]™OYÜÊKžKžJÙÝœšYËšZYÚ
™ÝœÜXËšZYÚ
ËŒ‹KžŠNÝ™I‰’Ë˜Ú]œ›ÛŠ™VÌK™VÌWKJ_ZYŠÙKšÝ™\‰‰™ÙKšÝ™\‹›X™[
^Û]™OYÜÊÙKšÝ™\‹žÙKšÝ™\‹›X™[OÏÌKKÙKšÝ™\‹žŠNÝ™I‰’Ë›X™[
™VÌK™VÌWKM‹ÙKšÝ™\‹›X™[
_ZYŠÙOOOH˜]]È‰‰“X]™›ÛÜŠJILLOOL
]ž^ÛØØ[ÝÜ˜YÙKœÙ]][J›ZZŒÙšÝ\ˆ‹™KÑš^Y
ŠJ_XØ]Úß\™]\›ˆL[]šO[[›[™]ÈJŒØY]]™NˆLJNØK˜Y
›‹œÚ[ÊNÛ]]›ÊMÍŽMŽM‹ŒKŒÌÊNØK˜Y
ŠNÛ][ÏVš
ËL
KÛ[™]ÈœÊMÍÌLŒKKJNÓÛ‹\Ù\‘]KKNKK˜Y
ÛŠNÙ[˜Ý[Ûˆ[ÊŠ^Ð™J
K›‹˜ÛX\Š
KÜšO^Ë‹‹‘‹Ý\‘Kž–×K\™[˜N›[ÚZÙNŒ›\ÚžØ[NŒ[™[^NŒK™XÎžØ[NŒ[™[^NŒ_NŠšO[[Kš[š]HLKKš[š]HLKËœÝÛÛÜLÙOHˆŠ_Y[˜Ý[Ûˆ
‹YJ^ÜšI‰œšK™žœ\Ú
ÚÚ[™‘‹‘K\ÔÝ\\ŽˆHZYK]ˆL_J_Y[˜Ý[ÛˆŠ‹YKYJ^Û]™OJYK
OOš\Ð›ØÚÙYÝš\Ð›ØÚÙY
‹YK
NˆLKYOJ‹›œÜß×JK™š[™
YOO•YKšYOOZYJKMËYOMNÚYŠYJRPYKžYOPYKžNÙ[Ù^Û]YO[[LYNNÙ›ÜŠ]LNÚLÚ
ÊÊY›ÜŠ]™OLNÒ™OMNÒ™JÊÊZYŠ[™J™K
J^Û]SX]š\Ý
™KMËKMJNÙ	‰ŠYYOVÒ™KJ_UYI‰ŠÒ‹YWOUYJ_[]OYYOÖÙYKžR‹YKž‹SYWN–ÌWKÙOVÖÌWKÌKKËLKKÌLWWKœÛÜ

YK
OO›ÌJ’VÌJÛÌWJ’VÌWKJYVÌJ’VÌJÕYVÌWJ’VÌWJJK™O[[Ù›ÜŠ]ÕYK[ÙˆÙJ^Û]RŠÕYK™OSYJÛRŠÌŠ•YK™OSYJÌŠ›]J]ZJOOœ]L	‰œ]M‰‰ZOL	‰ZOLI‰Š[™J]ZJ_YI‰œ]OOYYKž	‰ZOOOYYKžŠNÚYŠ]
™JI‰š]
™JJ^Ô™OVÕYKNØœ™XZß_T™_
™OYÙVÌJNÛ]ÙOLKÍKÙORŠÔ™VÌJ“ÙKÝSYJÔ™VÌWJ“ÙKÙOKT™VÌKÝKT™VÌWKÝJYK
OOžÛ]LÙ›ÜŠ]™OLNÒ™OLÎÒ™JÊÊY›ÜŠ]Ù–ËŒKÍWJ^Û]™OSX]œ›Ý[™
ÙJÐÙJ“ÙJ™
ÕYJ’™JK]SX]œ›Ý[™
Ý
ÙÝ
“ÙJ™
Û
’™JNÝ™OL	‰™OM‰‰š]L	‰š]LI‰ˆ[™J™K]
I‰š
Êß\™]\›ˆKKYÝÝPÙKJYK
OOžÛ]LÙ›ÜŠ]™HÙ–ÌK‹‹ËŒ—J^Û]SX]œ›Ý[™

ŠÔÙJKÌŠÕYJ’™JK™OSX]œ›Ý[™

YJØÝ
KÌŠÛ
’™JNÊŒM_™O™OŒL[™J™JJI‰Š
ÏLŠ_\™]\›ˆNÜ™]\›ˆÝ
ÝPÙJJÜ
ÝPÙJOœÝ
Ý
JÜ
Ý
I‰ŠYÝÝKPÙJKÙ^’‹^Ž“YK^”ÙK^Ž˜ÝžÙKžŽ™Ý”Ž•Ý[Ž“ÙK^ŠŠÔÙJKÌ‹^ŽŠYJØÝ
KÌ‹Þ”ÙKPÙJ‹ŽKT
‹KÞŽ˜ÝYÝ
‹ŽKUÝ
‹__[]™O[™]ÈÎÙ[˜Ý[ÛˆŠ‹YKYJ^Û]™O]˜˜]Qœ˜[YI‰˜˜]Qœ˜[YJ
NÚYŠ[™J\™]\›ˆLNÛË˜ÛX\•šY]ÓÙ™œÙ]

KË\]T›Ú™XÝ[Û“X]š^

K™Kž›Û™RÙ^HOOI	‰ŠJ™Kž›Û™K™Kž›Û™RÙ^JKËœÝÛÛÜLÙK˜Û\ÜÓ\Ýœ™[[Ý™J›Ý]ŠJNÛ]YO[™Kž›Û™NÜšK˜\™[˜_
šK˜\™[˜OVŠYK™K™[™[^SœÒY™Kœ^Y\•[JJNÛ]\šK˜\™[˜KYOQNÙ›ÜŠ]ÙˆÝ˜[Y\Ê
J[œÙY[HLNÛ]O]
˜˜]˜[H‹™K˜[RÙ^_˜YH‹[‹˜^‹˜^ŠKÙO]
˜˜]™[™[^H‹™K™[™[^RÙ^_™Ü™YZ×Ü[ÜÛÜ\ˆ‹™K™[™[^SœßÚYˆ˜˜]Y[™[^KHŠÊ™K™[™[^RÙ^_ˆŠK˜[YN›™K™[™[^S˜[Y_ˆŸK‹™^‹™^ŠK™O[™K˜ÛÛ\[š[Û’Ù^OÝ
˜˜]˜ÛÛ\‹™K˜ÛÛ\[š[Û’Ù^KÚYˆ—×Ù›ÛÝÙ\—ÈŠÛ™K˜ÛÛ\[š[Û’Ù^_K‹˜Þ‹˜ÞŠN›[Ù›ÜŠ]ÙˆYK›œÜß×J^ÚYŠœ›ÛOOOH˜Ú\ÝŸšYOO[™K™[™[^SœÒYX]š\Ý
žR‹›^žKR‹›^ŠOKX]š\Ý
žR‹˜^žKR‹˜^ŠO_X]š\Ý
žR‹˜ÞžKR‹˜ÞŠOŽ
XÛÛ[YNÞÛ][žR‹›^˜O[žKR‹›^‹›UŠ’‹œ
Ù˜J’‹œ‹ÛÏSX]˜XœÊŠ’‹ž
Ù˜J’‹žŠNÚYŠ›‹	‰”ÛÏ‹ŠXÛÛ[Y_[]O]
›œÎˆŠÛšYœÜš]_›Ø\Ú\×ÚX[\ˆ‹žžJNÔKœÙ]ÜÚ][ÛŠž
žžJKžJKK\™Ù]XY[™ÏSX]˜][ŒŠ‹›^[ž‹›^‹[žJKK›ÛÚÕ\™Ù]^Þ’‹›^N‹ŽKŽ’‹›^ŸKK[ÏLY›ÜŠ]ÛW[ÙˆÝ
TKœÙY[Ÿ
œ™[[Ý™JKœ›ÛÝ
KK™\ÜÜÙJ
KÝ™[]J
JNÛ]ÙOLÙOLÙ›ÜŠ]ÙˆšK™ž
^Û]OSYK[[šÚ[™OOH˜[P]XÚÈ‹˜OUÒN™ÙK›UÙÙN’KÛÏSX]œÚ[Š]
KËMKJJ“X]”JNÕÓÙOSX]›X^
ÙKÛÊN”ÙOSX]›X^
ÙKÛÊNÛ]ŒK‹›Ï^]

KKŒ
KÞŒJNÚYŠO‹Œ	‰˜›ÏJ^Û]OSŒ
›ÊK[Ï^œÊ˜KœÜËž›‹œÜËžJKÛÏ^œÊ˜KœÜËž‹›‹œÜËž‹JKØÏKŒŠÓX]œÚ[Š›Ê“X]”JJ‹ŒÌ‹O[š\ÔÝ\\ÎNŽÙ›ÜŠ]šLÚšJŒŽÚš
ÊÊR›‹™[Z]
[ÊÊX]œ˜[™ÛJ
KKJJ‹ŒKØÊÊX]œ˜[™ÛJ
KKJJ‹ŒKÛÊÊX]œ˜[™ÛJ
KKJJ‹ŒKÝžŠX]œ˜[™ÛJ
KKJJ‹ŒÍKžNŠX]œ˜[™ÛJ
KKŒÊJ‹ŒÍKžŽŠX]œ˜[™ÛJ
KKJJ‹ŒÍKÚ^™N‹ŒŠÓX]œ˜[™ÛJ
J‹ŒÜ›ÝÎ‹KŒ‹Y™N‹
ÓX]œ˜[™ÛJ
J‹[NŒKÛÛÜŽ•Ûš\ÔÝ\\ÖËŽMKËŒ×N–ËŽKMKŒ—N–ËŽKŒŒ‹ŒM_J_Y[ÙHYŠ›ÏLI‰ˆ[š]
^Ûš]HLšKœÚZÙO[š\ÔÝ\\ËN‹ŒÌŽÛ]OUÈ™[™[^HŽˆ˜[HŽÜšK™›\ÚÙWOSYJËŒŒ‹šKœ™XÖÙWOSYNÙ›ÜŠ][ÏLÐ[Ï
š\ÔÝ\\ÍÌ
NÐ[ÊÊÊ^Û]ÛÏSX]œ˜[™ÛJ
J–ØÏJX]œ˜[™ÛJ
KKŒÊJŒKOKŽ
ÓX]œ˜[™ÛJ
JŒKŽÒ›‹™[Z]
›‹œÜËžŽ›‹œÜËž‹Ýž“X]˜ÛÜÊÛÊJœKžN’ØÊœKžŽ“X]œÚ[ŠÛÊJœKÚ^™N‹ŒJÓX]œ˜[™ÛJ
J‹ŒËÜ›ÝÎ‹KŒ‹Y™N‹
ÓX]œ˜[™ÛJ
J‹K[NŒKÛÛÜŽ•ÖËŽKŒ‹Œ—N–ËŽKŒ‹ŒM—_J_Y‹\Ù\‘]O^Ý“YKž›‹œÜËžŽž›‹œÜËž‹ÛÛ•ÌMÍŽMŽMŽŒMÍÌLŒKÛ‹œÜÚ][Û‹œÙ]
›‹œÜËžŽK›‹œÜËžŠKÛ‹˜ÛÛÜ‹œÙ]
ÌMÍÌLŒŒMÍÌŠKÛ‹\Ù\‘]KSY__\šK™ž\šK™ž™š[\ŠO“YK[‹JNÛ]Ý[OžÛ]OSYK\šKœ™XÖÛNÜ™]\›ˆOL	‰”OÓX]œÚ[ŠKËŠ“X]”JNŒKÙOXÝ
˜[HŠKÝXÝ
™[™[^HŠKÝSŒ
]

YK\šKœÝ\
KÌKJJKJK\Ý
J‹ŽNÒKœÙ]ÜÚ][ÛŠ‹˜^R‹ž
”
Ò‹ž
ŠÙJ‹ŒËPÙJ‹ŒŠK
‹˜^‹˜^ŠK‹˜^‹R‹žŠ”
Ò‹žŠŠÙJ‹ŒËPÙJ‹ŒŠJKÙKœÙ]ÜÚ][ÛŠ‹™^
Ò‹ž
”R‹ž
ŠÙJ‹ŒËYÝ
‹ŒŠK
‹™^‹™^ŠK‹™^ŠÒ‹žŠ”R‹žŠŠÙJ‹ŒËYÝ
‹ŒŠJKK\™Ù]XY[™ÏSX]˜][ŒŠ‹ž‹žŠKÙK\™Ù]XY[™ÏSX]˜][ŒŠR‹žR‹žŠKK›ÛÚÕ\™Ù]^Þ™ÙKœÜËžN™ÙKœÜËžJËŽ‹Ž™ÙKœÜËžŸKÙK›ÛÚÕ\™Ù]^Þ’KœÜËžN’KœÜËžJËŽ‹Ž’KœÜËžŸNÛ]Ý[™K˜[œÝÙ\™Y	‰ˆ[™K™š[š\ÚYÌNŒH[™K˜[œÝÙ\™Y	‰ˆ[™K™š[š\ÚYËÎŒÒK[ÊÏJÝRK[ÊJŠKSX]™^
QŠ
JKÙK[ÊÏJYÙK[ÊJŠKSX]™^
QŠ
JKKœÙ]›\Ú
YOšK™›\Ú˜[OÞ[Î›[
KÙKœÙ]›\Ú
YOšK™›\Ú™[™[^OÞ[Î›[
K™I‰Š™KœÙ]ÜÚ][ÛŠ‹˜Þ
‹˜Þ‹˜ÞŠK‹˜ÞŠK™K\™Ù]XY[™ÏSX]˜][ŒŠ‹™^R‹˜Þ‹™^‹R‹˜ÞŠK™K›ÛÚÕ\™Ù]^Þ™ÙKœÜËžN™ÙKœÜËžJËŽ‹Ž™ÙKœÜËžŸJNÙ›ÜŠ]ÙˆÝ˜[Y\Ê
J[\]J‹KËœÜÚ][ÛŠNÛ]YOZYKÙYKSX][Š‹™YÕÔ˜Y
Ë™›Ý‹ÌŠJK^]
X]›X^
‹ŒÍK‹›[ŠŒKÍKÊŠ›
•YJKKŒKÊŠ›
JK‹Œ‹
JŠJÊK\Ý
J‹ÊK™OSX]œÚ[ŠYJ‹ŒŒJJ‹ŒMŠÊÙKTÙJJ‹Œ‹JKœÜËž
ÙÙKœÜËž
KÌ‹™OJKœÜËžŠÙÙKœÜËžŠKÌ‹]Y
Ò‹œ
š
“X]˜ÛÜÊ™JJÒ‹ž
š
“X]œÚ[Š™JK]]™JÒ‹œŠš
“X]˜ÛÜÊ™JJÒ‹žŠš
“X]œÚ[Š™JNÜšKœÚZÙJSX]™^
QŠÊNÛ]ZO\šKœÚZÙNÛËœÜÚ][Û‹œÙ]
]
ÊX]œ˜[™ÛJ
KKJJZJ‹Œ‹KŒŠÚ
‹ŒLÊÊK\Ý
J‹Ž
ÊX]œ˜[™ÛJ
KKJJZJ‹ŒK]
ÊX]œ˜[™ÛJ
KKJJZJ‹ŒŠKË›ÛÚÐ]

ÊK\Ý
J‹ŒK™JKË\]SX]š^ÛÜ›

KKœ›Ý][Û‹œÙ]

KKœÜÚ][Û‹žOLK\]SX]š^ÛÜ›
L
KË™›ØÝ\ËœÙ]
™JNÛ]šOXØJ‹Ë™›ØÝ\ÊNØËPÝ]˜[YKÏLËS™X\”Ë˜[YKœÙ]
ŒËŽ
KËS™X\‹˜[YKœÙ]
ŒKŒÊNÛ]ZOYYJœ‹™Ù]^[˜][Ê
KÊŠ›
NÞK\]JKÞ™NŒŽ™_KË
KZšK›šYÚ
J‹ËZKšKœÝ[‹›X\
O“X]›Z[ŠK
‹ŽJËŒJJJKË›Y\Úš\ÚX›OHLKš\ÚX›OP‹š\ÚX›ORKš\ÚX›OQËš\ÚX›OHLK›‹\]J‹ZJK‹\]J‹ZJK\]J‹ZJNÛ]Y‹\Ù\‘]NÚYŠ‰‰œ‹OO]›ÚY	‰“YK\‹MJ^Û]JYK\‹
KËMNÙ‹š\ÚX›OHL‹œÜÚ][Û‹œÙ]
‹ž
‹ž‹žŠJËŒË‹žŠK‹œØØ[KœÙ]ØØ[\ŠJÛ
ŒËŒŠK‹›X]\šX[›ÜXÚ]OJK[
J‹ŽK‹›X]\šX[˜ÛÛÜ‹œÙ]
‹˜ÛÛ
_Y[ÙH‹š\ÚX›OHLNÞÛ]SYKSÛ‹\Ù\‘]KÓÛ‹š[[œÚ]O[OÊK[ËJJŽNŒ\™]\›ˆI‰ŠK™[˜X›YHLJKKœ™[™\ŠŠKLY[˜Ý[Ûˆ	
Š^ÚYŠOOH›[œË[Y‰‰ŠËžX]ÕOSX]”KÌ‹Ë˜ÛÜÙOPË˜ÛÜÙ_L
KOOH›[œË\šYÚ‰‰ŠËžX]Õ
ÏSX]”KÌŠKOOH›[œË^›ÛÛH‰‰ŠË˜ÛÜÙOHPË˜ÛÜÙKË˜ÛÜÙI‰ŠË™\ÝLL
JKOOHž›ÛÛKZ[ˆ‰‰ŠË˜ÛÜÙOHLË™\Ý^]
Ë™\Ý
‹ŽŒ‹Œ
JKOOHž›ÛÛK[Ý]‰‰ŠË˜ÛÜÙI‰Ë™\ÝLNKOÐË˜ÛÜÙOHLNË™\Ý^]
Ë™\Ý
ŒKŒKŒ‹Œ
JKOOH›[™X\šË]šY]ÈŠ^Û]YO\YI‰œYK›[Û[Y[ß×NÚYŠYK›[™Ý
^Û]YOZYKœÛXÙJ
KœÛÜ

YKŠOOŠ‹›XZ[ÌNŒ
KJYK›XZ[ÌNŒ
JNÐË›[Û’[™^J
Ë›[Û’[™^ÏËLJJÌJIYYK›[™ÝÛ]™OYYVÐË›[Û’[™^NÜ™]\›ˆË˜ÛÜÙOHLËžX]ÕSX]˜][ŒŠ™KžTKžJ™Kž‹TKžŠJK
™JK™K›˜[Y_\™]\›ˆ[ZYŠOOH›[™X\šËY^]Š\™]\›ˆK˜XÝ]™OHLKË›[Û’[™^KLK[ÚYŠOOHž›ÛÛKZ[ˆ‰‰K˜XÝ]™J\™]\›ˆK™›Ý•^]
K™›Ý•
‹ËKK
K[ÚYŠOOHž›ÛÛK[Ý]‰‰K˜XÝ]™J\™]\›ˆK™›Ý•LÌÝK˜XÝ]™OHLNK™›Ý•^]
K™›Ý•
ŒKKK
K[ÑˆOOH›[™X\šË]šY]È‰‰ŠË›YLË›[Û’[™^KLKK˜XÝ]™OHLJKOOHœ™\Ù]]šY]È‰‰ŠËžX]ÕSX]œ›Ý[™
ËžX]ÕÊX]”KÌŠJJŠX]”KÌŠKKKËœ]ÚKM‹Ë™\ÝNKKË˜ÛÜÙOHL
_Y[˜Ý[ÛˆÙJŠ^Û]YOVÈ\‹œšYÚ‹™ÝÛˆ‹›Y—KYOSX]œ›Ý[™

ËžX]Õ
ËŒŽ
KÊX]”KÌŠJNÜ™]\›ˆYVÊYKš[™^ÙŠŠJÊYIM
Í
IM
IM_Y[˜Ý[Ûˆ]

^ÑHL™J
K	‰Š™\ÜÜÙJ
KKœ™[[Ý™J™Ü›Ý\
JKI‰œK™\ÜÜÙJ
KÉ‰”Ë™\ÜÜÙJ
K‹™\ÜÜÙJ
KK™\ÜÜÙJ
KË™\ÜÜÙJ
K‹™\ÜÜÙJ
K™\ÜÜÙJ
KË™\ÜÜÙJ
KØš™XÝ˜[Y\Ê
K™›Ü‘XXÚ
O‘‹™\ÜÜÙJ
JKšY[Y]\Ë™\ÜÜÙJ
K‹™\ÜÜÙJ
KÙKœ™[[Ý™J
_\™]\›žÜ™[™\Ž–˜ËÛÛ›Û‰\™XÝ[ÛŽ‘ÙK\ÜÜÙN™]XÚÎ‘›‹XÚÑšY[Z[[™ËÙ]]X[]N‘O›JŠKÙ]]X[]NŠ
OO‰KÙ][YS[ÙN‘OžÒÙOQŸKÙ][YS[ÙNŠ
OO’ÙKÙ]Ý\ŽŠ
OOž™K\ÐÛÜÙNŠ
OOË˜ÛÜÙK[Û[Y[ÎŠ
OOŠYI‰œYK›[Û[Y[ß×JK›X\
O‘‹›˜[YJKÜ˜š]Š‹YJOOžÐËžX]ÕOQŠ‹Œ‹Ëœ]Ú^]
Ëœ]Ú
ÚYJ‹ŒÍKŒKŒÊKË˜ÛÜÙ_
Ë˜ÛÜÙOHL
_KÙ]˜]N“[Ë˜]Qž”[˜]NŠ
OOˆH\šKX]ÎŠ
OOËžX]Ë›Ø™NŠ‹YJOOŠÚœYI‰œYKšZYÚ]ÜYKšZYÚ]
‹YJN›[Î’
‹YJK[ÛœÎŠYI‰œYK›[Û[Y[ß×JK›X\
YOO–ÙYK›˜[YK
ÙYKžÑš^Y
JK
ÙYKž‹Ñš^Y
JK
ÙYKžKÑš^Y
ŠK
ÙYKšZYÚÑš^Y
JWJKœÛXÙJ
_JK[™›ÎŠ
OOŠÜZ[[™ÎšË™šY[Z[[™ÏËœ[™[š\ÚX›OÚ™šY[Z[[™ËšÙ^N›[]X[]N‰K[”ØØ[N–™Kœ˜[YP]™Î[™žØXÝ]™NK˜XÝ]™KŽŠÝK˜‹Ñš^Y
ŠK›ÝŽŠÝK™›Ý‹Ñš^Y
JK›Ý•ŠÝK™›Ý•Ñš^Y
JK[ÛŽK›[Û‰‰K›[Û‹›˜[YK^YNK™^YP˜\ÙKÐ\œ˜^J
K›X\
OŠÑ‹Ñš^Y
JJ_K[ÎžÙNŠÛYK™KÑš^Y
ŠKY›YKšYX]ÎŠÛYKžX]ËÑš^Y
ŠK›ØÝ\Î›YK™›ØÝ\ËÐ\œ˜^J
K›X\
OŠÑ‹Ñš^Y
ŠJ_K^Y\Ž–ÔKžKžKKž—K›X\
OŠÑ‹Ñš^Y
ŠJKØ[NžÙ\ÝŠÐË™\ÝÑš^Y
ŠK\ÝË™\ÝÛÜÙNË˜ÛÜÙKX]ÎŠÐËžX]ËÑš^Y
ŠK]ÚŠÐËœ]ÚÑš^Y
ŠKÝÛÛÜËœÝÛÛÜKØ[TÜÎ›ËœÜÚ][Û‹Ð\œ˜^J
K›X\
OŠÑ‹Ñš^Y
ŠJKšX[™Û\Îœ‹š[™›Ëœ™[™\‹šX[™Û\ËØ[Îœ‹š[™›Ëœ™[™\‹˜Ø[ËÝ\Žž™_JK™[™\™\ŽœŸ_KËÈXXÚÜÚ][Ûˆ\Ù\ÈH^\Ý[™ÈÝ™Y]YÙK]X^KÜˆ˜Z\ÙYX\ÛÛœžH[ˆHÚ]H[Ù[‚‹ËÈ‹Ý\™˜XÙHZYÚX]È
˜YX[œÊK[™HÚYÙˆH[XYÙH[ˆX\[\Ë‚˜ÛÛœÝšY[^Xš]Ú]\ÈHÂˆ[^\˜NˆÍMKŒËŒŒ‹ŒL—KˆÙ[\ÎˆÎMK‹ŒL‹KŒKKŽ×Kˆ^[ÜÚÜ›[ÜÎˆÍKËŽKŒKKŒÎŽ—Kˆ[\[[™NˆÎLËŒ‹KŒ‹KŽ—Kˆ×Ý\™NˆÌ‹Œ‹KŒL‹ŒŒË‹ŒWKˆ×Ø™\ž]\ÎˆÍËŽLKËŒŒ‹ŒLKˆ×Ú\›[ÜÛ\ÎˆÌLKLŒËŒŒKŽ×Kˆ×Û\\ÎˆÌLKLŒËŒŒKŽ×KˆËÈH[^[™šXH]HØ[ˆ™HšY]ÙY[ˆH™XY\ˆ™\ÚYHHÝYHÙˆH\˜›Ý\‹‚ˆÚ\šÝZÎˆÎŒÍKËŒ‹Œ‹KŽKˆ\˜NˆÌLKËŒ‹KŒKŽKˆ[›ÜÛ\ÎˆÎMK‹ŒKŒKKŽ—Kˆ˜\›[Ý]\ÎˆÎL‹‹ŒËKŒKKŽKˆZ[NˆÍKMKËŒÌ‹ŒKŽ×Kˆ×Ø\›Ù\ÚX\ÎˆÍKNŒMKŒKŽM—Kˆ×ÚY\˜\Û\ÎˆÍ‹ËŒŒËŒ‹‹Œ—Kˆ×Ù\\Ý\ÎˆÍKMËKKÍWKˆ×Øž^˜[[ÛŽˆÎ‹KŒMKŒKŽM—Kˆ×ÛY\›ÙNˆÍKLËËKKËKÍWKˆ×ÜÚX˜[NˆÍKMK‹M‹K‹KÍ—Kˆ×ØØ\YÙNˆÍKŒL‹ŒMKŒ‹KŽNBŸNÂ‚‹ËÈ]Ú]HÝÙÜ˜\ÈÛˆH^\Ý[™ÈØ[[™ÚYšX[™Û\ËˆÙY\[™ÈHÜšYÚ[˜[‹ËÈÛÜ›ÚY\ˆ™\Ù\™\ÈHØ[YHÝ]]Ø^KÜ˜ÚYÚ[™Ø[Y\˜H›Ý][ÛœÈ\ÈHÝÛ™K‚™[˜Ý[Ûˆ[Ý[\˜S]\˜[
›Û™KÜ›Ý[™
^ÂˆYŠ›Û™KšYOOIÙ\˜WÜÞ[˜YÛÙÝYWÚ[	Ê\™]\›ŽÂˆÛÛœÝÛÝ\˜ÙO]Ú[™ÝË•STWÔÕ×ÔÕT‘PÑTÏË–Þ›Û™KšYOË™^Ù\ÏË–ÌNÂˆYŠ\ÛÝ\˜ÙJ\™]\›ŽÂˆÛÛœÝ[XYÙO[™]È[XYÙJ
KÙ[ÛY]žO[™]È[ŠKŒKKŒ
NÂˆÛÛœÝ^\™O[™]ÈšJ[XYÙJNÝ^\™K˜ÛÛÜ”ÜXÙOQ]Ý^\™K˜[š\ÛÝ›ÜOMÂˆÛÛœÝX]\šX[[™]ÈÛŠÛX\^\™K›ÝYÚ™\ÜÎ‹ŽM‹[Z\ÜÚ]™NŒ™™™™™‹[Z\ÜÚ]™SX\^\™K[Z\ÜÚ]™R[[œÚ]N‹ŒŒ_JNÂˆÛÛœÝY\Ú[™]ÈÝ
Ù[ÛY]žKX]\šX[
NÛY\Ú›˜[YOIÙ\˜KY^Ù\Ë]Ù\Ý]Ø[	ÎÛY\Úš\ÚX›OY˜[ÙNÂˆY\Úœ›Ý][Û‹žOSX]”KÌŽÛY\ÚœÜÚ][Û‹œÙ]
NL‹Œ‹KŽJNÙÜ›Ý[™™Ü›Ý\˜Y
Y\Ú
NÂˆ]\ÜÜÙYY˜[ÙNÂˆ[XYÙK›Û›ØYJ
OOžÚYŠY\ÜÜÙY
^Ý^\™K›™YYÕ\]O]YNÛY\Úš\ÚX›O]YNß_NÂˆ[XYÙKœÜ˜Ï\ÛÝ\˜ÙNÂˆÛÛœÝ™]š[Ý\Ñ\ÜÜÙOYÜ›Ý[™™\ÜÜÙNÂˆÜ›Ý[™™\ÜÜÙOJ
OOžÙ\ÜÜÙY]YNÚ[XYÙK›Û›ØY[[ÙÙ[ÛY]žK™\ÜÜÙJ
NÛX]\šX[™\ÜÜÙJ
NÝ^\™K™\ÜÜÙJ
NÜ™]š[Ý\Ñ\ÜÜÙJ
NßNÂŸB‚™[˜Ý[Ûˆ[Ý[[\TÝÜÊ›Û™KÜ›Ý[™
HÂˆÛÛœÝÚ]HHZ[\š[Ü”Ý\™˜XÙ\Ê›Û™JNÂˆYˆ
\Ú]H^›Û™Kš[™ÛÜˆ›Û™Kš[\š[Ü’Ú[™OOH	Ý[\IÊH™]\›ŽÂˆYˆ
›Û™KšYOOIÙ[™\˜WÚ[	É‰ˆ^›Û™KYTØØ[JH[Ý[[™\˜TÚÞJÜ›Ý[™Ú]K˜ÙZ[[™ÏË–ÌK
›Û™K˜ÛÛ[[’ŒŠJËŒÌ
NÂˆÛÛœÝ\˜Ú]XÝ\™HHÜ›Ý[™™Ü›Ý\™Ù]Øš™XÝžS˜[YJ	Ø\˜Ú]XÝ\™IÊNÂˆYˆ
X\˜Ú]XÝ\™JH™]\›ŽÂˆÛÛœÝ™\ÛÝ\˜Ù\ÈH×KX]\šX[ÈHØ\˜Ú]XÝ\™K›X]\šX[NÂˆ]\ÜÜÙYH˜[ÙNÂˆÛÛœÝ™]š[Ý\Ñ\ÜÜÙHHÜ›Ý[™™\ÜÜÙNÂˆÜ›Ý[™™\ÜÜÙHH

HOˆÂˆ\ÜÜÙYHYNÂˆ™\ÛÝ\˜Ù\Ë™›Ü‘XXÚ
™\ÛÝ\˜ÙHOˆ™\ÛÝ\˜ÙK™\ÜÜÙJ
JNÂˆ™]š[Ý\Ñ\ÜÜÙJ
NÂˆNÂˆÛÛœÝÛÝ\˜Ù\ÈHË‹‹›™]ÈÙ]
Ë‹‹ŠÚ]KØ[×JK‹‹ŠÚ]K˜ÛÛ[[ˆ×JWJWNÂˆÛÛœÝØYHÜ˜ÈOˆ™]È›ÛZ\ÙJ™\ÛÛ™HOˆÂˆÛÛœÝ[XYÙHH™]È[XYÙJ
NÂˆ[XYÙK›Û›ØYH

HOˆ™\ÛÛ™J[XYÙJNÂˆ[XYÙK›Û™\œ›ÜˆH

HOˆ™\ÛÛ™J[
NÂˆ[XYÙKœÜ˜ÈHÜ˜ÎÂˆJNÂˆ›ÛZ\ÙK˜[
ÛÝ\˜Ù\Ë›X\
ØY
JK[Š[XYÙ\ÈOˆÂˆYˆ
\ÜÜÙY
H™]\›ŽÂˆÛÛœÝ[šY\ÈH™]ÈX\

NÂˆÛÝ\˜Ù\Ë™›Ü‘XXÚ

Ü˜Ë[™^
HOˆÂˆÛÛœÝ[XYÙHH[XYÙ\ÖÚ[™^NÂˆYˆ
Z[XYÙOË›˜]\˜[ÚYZ[XYÙK›˜]\˜[ZYÚ
H™]\›ŽÂˆÛÛœÝ^\™HH™]ÈšJ[XYÙJNÂˆ^\™K˜ÛÛÜ”ÜXÙHH]Âˆ^\™K˜[š\ÛÝ›ÜHHÂˆ^\™K›™YYÕ\]HHYNÂˆÛÛœÝ˜\ÙHHX]\šX[ÖÌKÝÈH˜\ÙK˜ÛÛ™J
NÂˆÝË›˜[YHH	Ý[\K\Ú]K\ÝÙÜ˜\	ÎÂˆÝË›Û™Y›Ü™PÛÛ\[HHÚY\ˆOˆÂˆ˜\ÙK›Û™Y›Ü™PÛÛ\[JÚY\ŠNÂˆÚY\‹[šY›Ü›\Ë[\TÝÈHÝ˜[YNˆ^\™_NÂˆÚY\‹™\^ÚY\ˆHÚY\‹™\^ÚY\‹œ™\XÙJ	ÈÚ[˜ÛYHÛÛ[[Û‰Ëˆ	ÈÚ[˜ÛYHÛÛ[[Û—˜]šX]H™XÌÈ[\UUŽ×˜\žZ[™È™XÌÈ•[\UUŽÉÊBˆœ™\XÙJ	ÈÚ[˜ÛYH™YÚ[—Ý™\^‰Ë	ÈÚ[˜ÛYH™YÚ[—Ý™\^—•[\UUˆH[\UUŽÉÊNÂˆÚY\‹™œ˜YÛY[ÚY\ˆHÚY\‹™œ˜YÛY[ÚY\‹œ™\XÙJ	ÈÚ[˜ÛYHÛÛ[[Û‰Ëˆ	ÈÚ[˜ÛYHÛÛ[[Û—[šY›Ü›HØ[\\Œ‘[\TÝÎ×˜\žZ[™È™XÌÈ•[\UUŽÉÊBˆœ™\XÙJ	ÈÚ[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[‰Ëˆ™XÌˆÝÕUˆH•[\UU‹žˆˆHÈœ˜XÝ
•[\UU‹žJHˆ•[\UU‹žNÂˆ™XÌˆ›Ü™\ˆHZ[ŠÝÕU‹KˆHÝÕUŠNÂˆ›Ø]ÛÝ™\˜YÙHHÛ[ÛÝÝ\
‹ŒZ[Š›Ü™\‹ž›Ü™\‹žJJNÂˆ™XÌÈ™[YYˆH^\™QÜ˜Y
[\TÝËÛ[\
ÝÕU‹‹KŠK™
•[\UU‹žJK™J•[\UU‹žJJKœ™ØŽÂˆY™\ÙPÛÛÜ‹œ™ØˆHZ^
Y™\ÙPÛÛÜ‹œ™Ø‹™[YY‹ÛÝ™\˜YÙJNÂˆÝ[[Z\ÜÚ]™T˜YX[˜ÙH
ÏH™[YYˆ
ˆ
ŒMH
ˆÛÝ™\˜YÙJNÂˆÚ[˜ÛYH›ÝYÚ™\ÜÛX\Ùœ˜YÛY[˜
NÂˆNÂˆÝË˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^HH

HOˆ˜\ÙK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^J
H
È	Ë][\K\ÝÉÎÂˆ™\ÛÝ\˜Ù\Ëœ\Ú
^\™KÝÊNÂˆ[šY\ËœÙ]
Ü˜ËÜÛÝˆX]\šX[Ë›[™Ý\ÜXÝˆ[XYÙK›˜]\˜[ÚYÈ[XYÙK›˜]\˜[ZYÚJNÂˆX]\šX[Ëœ\Ú
ÝÊNÂˆJNÂˆYˆ
Y[šY\ËœÚ^™JH™]\›ŽÂˆÛÛœÝØ[ÈH
Ú]KØ[×JK›X\
Ü˜ÈOˆ[šY\Ë™Ù]
Ü˜ÊJK™š[\Š›ÛÛX[ŠNÂˆÛÛœÝÛÛ[[œÈH
Ú]K˜ÛÛ[[ˆ×JK›X\
Ü˜ÈOˆ[šY\Ë™Ù]
Ü˜ÊJK™š[\Š›ÛÛX[ŠNÂˆX\[\Q˜XÙ\Ê›Û™K\˜Ú]XÝ\™KX]\šX[ËØ[ËÛÛ[[œÊNÂˆJNÂŸB‚™[˜Ý[ÛˆX\[\Q˜XÙ\Ê›Û™KY\ÚX]\šX[ËØ[ËÛÛ[[œÊHÂˆÛÛœÝÙ[ÛY]žHHY\Ú™Ù[ÛY]žKÜÈHÙ[ÛY]žK™Ù]]šX]J	ÜÜÚ][Û‰ÊK›Ü›X[HÙ[ÛY]žK™Ù]]šX]J	Û›Ü›X[	ÊNÂˆÛÛœÝ]ˆH™]È›Ø]Ì\œ˜^JÜË˜ÛÝ[
ˆÊKÜ›Ý\ÈHX]\šX[Ë›X\


HOˆ×JNÂˆÛÛœÝ[HH
ŠHOˆ›Û™K™ÜšYÞ—OË–ÞH	ÉÎÂˆÛÛœÝ\ÕØ[H
ŠHOˆÉÈÉË	ÕÉ×Kš[˜ÛY\Ê[JŠJNÂˆÛÛœÝ\Ô›ÛÛHH
ŠHOˆH][JŠH	‰ˆ[JŠHOOH	È	È	‰ˆZ\ÕØ[
ŠNÂˆÛÛœÝ]™[H
ŠHOˆ›Û™KœÚ]RZYÚÏË–Þ—OË–ÞHÂˆÛÛœÝ[H›Û™K˜\˜ÚÙOOH	Ú[	ÎÂˆÛÛœÝÚYÈH™]ÈX\

NÂˆYˆ
ÛÛ[[œË›[™Ý
HÂˆ›Üˆ
ÛÛœÝˆÙˆ›Û™K™\›š]\™H×JHYˆ
‹\HOOH	ØÛÛ[[‰ÊHÂˆÚYËœÙ]
‹ž
ÉË	ÊÙ‹žKØ˜\ÙN‹ŒLMKZYÚŒKŒŒ‹˜Y]\Î‹ŒN_JNÂˆBˆYˆ
[
H›Û™K™ÜšY™›Ü‘XXÚ

›ÝËŠHOˆË‹‹œ›Ý×K™›Ü‘XXÚ

Ú
HOˆÂˆYŠÚOOIÓÉÉ‰ž›Û™KœÝ\™^YYÛÝ\OOIÚÚÛœÝIÊ^ÂˆÛÛœÝÙ[˜[^I‰ŠOOMŸOONJK^OÊÙ[˜[ÌËŒÍNŒ‹ŒŠNŒ‹ŒÌŽÂˆÚYËœÙ]

ÉË	ÊÞ‹Ø˜\ÙN‹ŒNZYÚšKŽ˜Y]\Î˜Ù[˜[ËŒÌÎ‹ŒM_JNÂˆ™]\›ŽÂˆBˆYˆ
ÚOOH	ÓÉÈ	‰ˆ›Û™KšYOOH	ÚØ\›˜Z×Ú\ÜÝ[IÊHÂˆÚYËœÙ]

ÉË	ÊÞ‹Ø˜\ÙN›]™[
ŠJËŒŒ‹ZYÚšØ\›˜ZÐÛÛ[[”›Ùš[J›Û™K˜ÛÛ[[’ËŠKœÜš[™ËKŒŒ‹˜Y]\Î‹ŒÌßJNÂˆ™]\›ŽÂˆBˆYˆ
ÚOOH	ÓÉÈ	‰ˆ
›Û™KšYOOH	ÙYWÚ[›™\—Ú[	È›Û™KšYOOH	Û^Ü—ØÛÛÛ›˜YIÊJHÈÚYËœÙ]

ÉË	ÊÞ‹Ø˜\ÙN›]™[
ŠJËŒMZYÚŠ›Û™K˜ÛÛ[[’ËŠKKŽK˜Y]\Î‹ŒÌJNÈ™]\›ŽÈBˆYˆ
ÚOOH	ÓÉÊHÚYËœÙ]

ÉË	ÊÞ‹Ø˜\ÙN›]™[
ŠJËŒŒ‹ZYÚŠ›Û™K˜ÛÛ[[’ËŠKKŒŒ‹J›Û™KšYOOIÙ[™\˜WÚ[	ÏÌKŒ‹JK˜Y]\Î‹ŒÌßJNÂˆJJNÂˆBˆÛÛœÝØ[[™[ÈH™]ÈX\

NÂˆ[˜Ý[ÛˆØ[]
‹žžŠHÂˆÛÛœÝÙ^HHÞ‹žž—Kš›Ú[Š	Ë	ÊNÂˆYˆ
Ø[[™[Ëš\ÊÙ^JJH™]\›ˆØ[[™[Ë™Ù]
Ù^JNÂˆÛÛœÝ[ž‹K[ž˜XÙOJÞÞŠOOš\ÕØ[
ÞÞŠI‰š\Ô›ÛÛJÞ
ÛžÞŠÛžŠNÂˆ]š\œÝL\ÝLÂˆÚ[H
˜XÙJ
Êš\œÝLJJŠÊš\œÝLJJŠJHš\œÝKNÂˆÚ[H
˜XÙJ
Ê\Ý
ÌJJŠÊ\Ý
ÌJJŠJH\Ý
ÊÎÂˆÛÛœÝ[™Ý[\ÝYš\œÝ
ÌKÝ\J
Ùš\œÝ

J
ÊŠÙš\œÝ
ŠJ‹KNÂˆÛÛœÝZYÚZ[È
›Û™KØ[›Û™K˜\˜ÚÝ™\œšY\ÏËØ[ËŠKKŒÍHˆKŽÂˆÛÛœÝ[™[ÛÝ[SX]›Z[Š[™ÝX]›X^
KX]œ›Ý[™
[™ÝÊZYÚ
Ø[ÖÌK˜\ÜXÝ
JJJNÂˆ›ÜŠ]Ù™œÙ]Yš\œÝÛÙ™œÙ][\ÝÛÙ™œÙ]
ÊÊ^ÂˆÛÛœÝ^
ÛÙ™œÙ]
^ŠÛÙ™œÙ]
ŽÂˆÛÛœÝÙYÛY[SX]›Z[Š[™[ÛÝ[LKX]™›ÛÜŠ
Ù™œÙ]Yš\œÝ
ËJJœ[™[ÛÝ[Û[™Ý
JNÂˆËÈÛ˜\[™[›Ý[™\šY\ÈÈ[HYÙ\ÈÛÈY˜XÙ[šX[™Û\ÈÚ\™HHÛÛ[[Ý\È[XYÙK‚ˆÛÛœÝOSX]˜ÙZ[
ÙYÛY[
›[™ÝÜ[™[ÛÝ[KJKSX]˜ÙZ[

ÙYÛY[
ÌJJ›[™ÝÜ[™[ÛÝ[KJNÂˆÛÛœÝXÏ]Ø[ÖÊX]˜XœÊ

Ùš\œÝ

JŒÊÊŠÙš\œÝ
ŠJJJÜÙYÛY[
I]Ø[Ë›[™ÝNÂˆÛÛœÝSX]›Z[ŠZYÚ
‹ŽLË
‹XJJ‹ŽMËÜXË˜\ÜXÝ
KÏZ
œXË˜\ÜXÝÂˆØ[[™[ËœÙ]
Ü‹žž—Kš›Ú[Š	Ë	ÊKÜXËËZYœÝ\
ÊJØŠKÌ‹N›]™[
ŠJÚZYÚ
‹L_JNÂˆBˆ™]\›ˆØ[[™[Ë™Ù]
Ù^JNÂˆBˆ›Üˆ
]OLÚOÜË˜ÛÝ[ÚJÏLÊHÂˆ]ÛÝLÂˆÛÛœÝÞJÜË™Ù]
JJÜÜË™Ù]
JÌJJÜÜË™Ù]
JÌŠJKÌÎÂˆÛÛœÝÞJÜË™Ù]ŠJJÜÜË™Ù]ŠJÌJJÜÜË™Ù]ŠJÌŠJKÌÎÂˆÛÛœÝ\ÏVÜÜË™Ù]JJKÜË™Ù]JJÌJKÜË™Ù]JJÌŠWNÂˆÛÛœÝSX]œ›Ý[™
Þ
KSX]œ›Ý[™
ÞŠKÚY\ÚYË™Ù]

ÉË	ÊÞŠNÂˆÛÛœÝž[›Ü›X[™Ù]
JKžO[›Ü›X[™Ù]JJKž[›Ü›X[™Ù]ŠJNÂˆYˆ
ÚY	‰ˆX]˜XœÊžJOŒL	‰ˆX]›Z[Š‹‹ž\ÊO\ÚY˜˜\ÙKKŒLˆ	‰‚ˆX]›X^
‹‹ž\ÊO\ÚY˜˜\ÙJÜÚYšZYÚ
ËŒLˆ	‰ˆX]›X^
‹‹ž\ÊKSX]›Z[Š‹‹ž\ÊOœÚYšZYÚ
‹Ž
HÂˆÛÛœÝXÏXÛÛ[[œÖÊ
ÞŠIXÛÛ[[œË›[™ÝNÂˆËÈ™\X]ÛÛ\]HÝÙÜ˜\XÈ™YÚ\Ý\œÈ\›Ý[™HÚYˆH™\XØ[ÜXÚ[™ÂˆËÈ›ÛÝÜÈ]Ø[YH\ÚXØ[ØØ[KÙY\[™ÈÚYÛœÈ\šYÚ[™Z\ˆ\ÜXÝ[XÝ‚ˆÛÛœÝ\›LŠ“X]”K˜XÚ[™Ï^ËOËŒŽ‹KŒ‹Ú\˜Ý[Y™\™[˜ÙO]\›ŠœÚYœ˜Y]\ÎÂˆÛÛœÝ[™[ÏSX]›X^
‹X]˜ÙZ[
Ú\˜Ý[Y™\™[˜ÙKÊÚYšZYÚ
œXË˜\ÜXÝ
JJNÂˆÛÛœÝXÚ\˜Ý[Y™\™[˜ÙKÊ[™[ÊœXË˜\ÜXÝ
NÂˆÛÛœÝÙ[\[™ÛOSX]˜][ŒŠÞ^Þ‹^ŠKY˜XÚ[™ÎÂˆÛÛœÝ[™ÛOXÙ[\[™ÛK]\›Š“X]œ›Ý[™
Ù[\[™ÛKÝ\›ŠNÂˆ›ÜŠ]LÚÎÚŠÊÊ^ÂˆÛÛœÝOSX]˜][ŒŠÜË™Ù]
JÚŠK^ÜË™Ù]ŠJÚŠK^ŠKY˜XÚ[™ÎÂˆ]–ÌÊŠJÚŠWOKJÊK]\›Š“X]œ›Ý[™

KX[™ÛJKÝ\›ŠJJœ[™[ËÝ\›ŽÂˆ]–ÌÊŠJÚŠJÌWOKJÊ\ÖÚ—K\ÚY˜˜\ÙK\ÚYšZYÚ
‹JKÚÂˆ]–ÌÊŠJÚŠJÌ—OLNÂˆBˆÛÝ\XËœÛÝÂˆH[ÙHYŠØ[Ë›[™Ý	‰ˆX]˜XœÊžJOŒH	‰ˆX]›X^
X]˜XœÊž
KX]˜XœÊžŠJO‹ŽNNJHÂˆÛÛœÝSX]œ›Ý[™
ž
KSX]œ›Ý[™
žŠNÂˆÛÛœÝÞSX]œ›Ý[™
ÞY
‹ŒJKÞSX]œ›Ý[™
Þ‹YŠ‹ŒJNÂˆËÈ^ÛYHÛÜ›šXÙ\Ëœ™Y\Ý[™[™ÈØš™XÝËÛÜØ^\È[™˜XÙ\È[œÚYHX\ÛÛœžK‚ˆYŠ\ÕØ[
ÞÞŠI‰š\Ô›ÛÛJÞ
ÙÞŠÙŠI‰“X]˜XœÊ
Þ]Þ
J™
ÊÞ‹]ÞŠJ™‹KJOŒŠ^ÂˆÛÛœÝ[™[]Ø[]
ÞÞ‹ŠNÂˆ›ÜŠ]LÚÎÚŠÊÊ^Âˆ]–ÌÊŠJÚŠWOKJÊÜË™Ù]
JÚŠJ™‹\ÜË™Ù]ŠJÚŠJ™\[™[›ZY
KÜ[™[ÎÂˆ]–ÌÊŠJÚŠJÌWOKJÊ\ÖÚ—K\[™[žJKÜ[™[šÂˆBˆÛÝ\[™[œXËœÛÝÂˆBˆBˆÜ›Ý\ÖÜÛÝKœ\Ú
KJÌKJÌŠNÂˆBˆYˆ
YÜ›Ý\ËœÛXÙJJKœÛÛYJÜ›Ý\O™Ü›Ý\›[™Ý
JH™]\›ŽÂˆÛÛœÝ[™XÙ\ÏV×NÂˆÙ[ÛY]žK˜ÛX\‘Ü›Ý\Ê
NÂˆÜ›Ý\Ë™›Ü‘XXÚ

Ü›Ý\ÛÝ
OOžÂˆYˆ
YÜ›Ý\›[™Ý
H™]\›ŽÂˆÙ[ÛY]žK˜YÜ›Ý\
[™XÙ\Ë›[™ÝÜ›Ý\›[™ÝÛÝ
NÂˆ›ÜŠÛÛœÝ™\^ÙˆÜ›Ý\
Z[™XÙ\Ëœ\Ú
™\^
NÂˆJNÂˆÙ[ÛY]žKœÙ]]šX]J	Ý[\UU‰Ë™]È
]‹ÊJNÂˆÙ[ÛY]žKœÙ][™^
[™XÙ\ÊNÂˆY\Ú›X]\šX[[X]\šX[ÎÂŸB‚‹ËÈÜšYÚ[˜[Y\Ú\È[Ù[Yœ›ÛHYHÝÙÜ˜\ËˆØØ[
Öˆ˜XÙ\ÈH›ØÙ\ÜÚ[Û˜[\›ØXÚ‚™[˜Ý[ÛˆZ[YQ˜[ÛÛŠÜ›ÝÛ™Y
HÂˆÛÛœÝÜÚ][ÛœÈH×KÛÛÜœÈH×K[™XÙ\ÈH×NÂˆÛÛœÝÜ˜[š]HHËŒMLËŒMŒMŽKÙX]\™YHËŒN‹ŒNLKŒNLWNÂˆÛÛœÝ™XÙ\ÜÙYHËŒMŒNKŒLKY\Ý[HËŒÍMKŒŽŒŒMWNÂˆÛÛœÝ™\^H
ÛÛÜŠHOˆÂˆÛÛœÝ[™^HÜÚ][ÛœË›[™ÝÈÎÂˆÜÚ][ÛœËœ\Ú
‹‹œ
NÂˆÛÛÜœËœ\Ú
‹‹˜ÛÛÜŠNÂˆ™]\›ˆ[™^ÂˆNÂˆ[˜Ý[Ûˆ˜[™
ÝÙ\‹\\ŠHÂˆ›Üˆ
]OLÈOÝÙ\‹›[™ÝÈJÊÊHÂˆÛÛœÝ™^JJÌJI[ÝÙ\‹›[™ÝÂˆ[™XÙ\Ëœ\Ú
ÝÙ\–ÚWK\\–ÚWKÝÙ\–Û™^KÝÙ\–Û™^K\\–ÚWK\\–Û™^JNÂˆBˆBˆËÈHœ›Û[™˜XÚÈÛÛÝ\œÈ]™H[™\[™[›Ùš[\Ëˆ\ÈÙY\ÈHœ™X\Ý\šYÚˆËÈÚ[HH][˜Ú[™›ÛYÚ[™ÜÈÝÙY\˜XÚÈÝØ\™HZ[ZÙHHÝÛ™HÜšYÚ[˜[‚ˆ[˜Ý[ÛˆÙ
›ÝÜËÛÛÜ‹Ù™œÙ]LÛÝ[LÌŠHÂˆ]™]š[Ý\ÎÂˆ›Üˆ
ÛÛœÝÞK[•ÚY˜XÚËœ›ÛHÙˆ›ÝÜÊHÂˆÛÛœÝš[™ÏV×NÂˆ›Üˆ
]OLÈOÛÝ[ÈJÊÊHÂˆÛÛœÝOLŠ“X]”JšKØÛÝ[Âˆš[™Ëœ\Ú
™\^
ÛÙ™œÙ]
Ú[•ÚY
“X]˜ÛÜÊJKK
œ›Û
Ø˜XÚÊKÌŠÊœ›ÛX˜XÚÊJ“X]œÚ[ŠJKÌ—KÛÛÜŠJNÂˆBˆYŠ™]š[Ý\ÊH˜[™
™]š[Ý\Ëš[™ÊNÂˆ[ÙH›ÜŠ]OLNÚOÛÝ[LNÚJÊÊH[™XÙ\Ëœ\Ú
š[™ÖÌKš[™ÖÚWKš[™ÖÚJÌWJNÂˆ™]š[Ý\Ï\š[™ÎÂˆBˆ›ÜŠ]OLNÚOÛÝ[LNÚJÊÊH[™XÙ\Ëœ\Ú
™]š[Ý\ÖÌK™]š[Ý\ÖÚJÌWK™]š[Ý\ÖÚWJNÂˆBˆ[˜Ý[Ûˆ[
Ë˜Ë›ÝÛKÜÛÛÜŠHÂˆÛÛœÝÚ[Y™\KŒ™]™[SX]›Z[ŠŒŒ‹
ÜX›ÝÛJKÍ
NÂˆÛÛœÝÛÜ›™\œÏJÝË
OO–ÂˆÝÝËY
ØÚ[Y™\—KÝÝËXÚ[Y™\—KÝÝËXÚ[Y™\‹KË]ÝÊØÚ[Y™\‹KˆË]ÝËXÚ[Y™\—KË]ÝËY
ØÚ[Y™\—KË]ÝÊØÚ[Y™\‹YKÝÝËXÚ[Y™\‹YBˆNÂˆÛÛœÝ]™[ÏVÖØ›ÝÛKŒL—KØ›ÝÛJØ™]™[KÝÜX™]™[KÝÜŒMWNÂˆÛÛœÝš[™ÜÏ[]™[Ë›X\

ÞKÝ]JOO˜ÛÜ›™\œÊËÌ‹XÝ]Ì‹XÝ]
K›X\

Þ—JOO–ÞK˜ÊÞ—JJNÂˆ›ÜŠ]LÚš[™ÜË›[™ÝLNÚŠÊÊH›ÜŠ]OLÚOÚJÊÊ^ÂˆÛÛœÝÏJJÌJINÂˆÛÛœÝ˜XÙOVÜš[™ÜÖÚ—VÚWKš[™ÜÖÚŠÌWVÚWKš[™ÜÖÚ—VÚ×Kš[™ÜÖÚŠÌWVÚ×WK›X\
O™\^
‹ÛÛÜŠJNÂˆ[™XÙ\Ëœ\Ú
˜XÙVÌK˜XÙVÌWK˜XÙVÌ—K˜XÙVÌ—K˜XÙVÌWK˜XÙVÌ×JNÂˆBˆÛÛœÝY\š[™ÜÖÌ×K›X\
O™\^
ÛÛÜŠJNÂˆ›ÜŠ]OLNÚOÎÚJÊÊZ[™XÙ\Ëœ\Ú
YÌKYÚJÌWKYÚWJNÂˆBˆËÈÛX[[\œÙXÝ[™È[XÝ[\ˆ›Û[Y\È›Ü›HHYÈ[™H[˜Ú\ÙY˜XÚX[X\šÚ[™ÜË‚ˆËÈH^\È\™HÚYK\[™Ý]Ø\™]HÛÜ[™ÈÚYZËÛˆZ]\ˆÚYHÙˆHÝ]YK‚ˆ[˜Ý[Ûˆ]Z[
Ù[\‹[™Ù[\Ý]Ø\™ÛÛÜ‹\›Ý[™LMŠHÂˆ]™]š[Ý\ÎÂˆÛÛœÝÜšY[][™Ù[ÌJŠ\ÌWJ›Ý]Ø\™Ì—K]\Ì—J›Ý]Ø\™ÌWJJÝ[™Ù[Ì—JŠ\ÌJ›Ý]Ø\™ÌWK]\ÌWJ›Ý]Ø\™ÌJNÂˆ›ÜŠ]LÚNÚŠÊÊ^ÂˆÛÛœÝ]KSX]”KÌŠÚŠ“X]”KÎš[™ÏV×NÂˆ›ÜŠ]OLÚO\›Ý[™ÚJÊÊ^ÂˆÛÛœÝOJÜšY[LÌN‹LJJŒŠ“X]”JšKØ\›Ý[™ÂˆÛÛœÝOSX]˜ÛÜÊ]
J“X]˜ÛÜÊJKSX]œÚ[Š]
KÏSX]˜ÛÜÊ]
J“X]œÚ[ŠJNÂˆš[™Ëœ\Ú
™\^
Ù[\‹›X\

ËÊOO˜ÊÝ[™Ù[Ú×JJÝ\Ú×JŠÛÝ]Ø\™Ú×JÊKÛÛÜŠJNÂˆBˆYŠ™]š[Ý\ÊX˜[™
™]š[Ý\Ëš[™ÊNÂˆ™]š[Ý\Ï\š[™ÎÂˆBˆBˆÛÛœÝÝ˜[JK‹žžKž‹ÛÛÜŠOO™]Z[
ÞK—KÜžKÌžKKÌž—KÛÛÜŠNÂˆ[
ŽM‹KŽLKKŒŒËY\Ý[
NÂˆ[
ÍËKËKŒŒËŒÎÙX]\™Y
NÂˆËÈÛ[HÝÛ™HÝ\Ü™[™X]HÛ™È™X\Ø\™Z[[™H™Y]Ø\™YYØZ[œÝH˜\ÙK‚ˆÙ
ÖËŒÎŒŒÍKLKŒËŒKËL‹ŒŒÍ‹KŽMËŒLKËÌ‹ŒŒŽKKÍŒL×KËŽM‹ŒŒKKŒMWKÜ˜[š]JNÂˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆÙ
ÖËŒÎŒLM‹KŒËWKËKŒLKŒË—KËŒLKŒL‹ŒÎWKˆËMËŒÍËKŒŒŽKËŽŒKKŒKŒŽ—KÌKŒKŒKŒŒÌKˆÌKŒL‹ŒKŒM‹ŒÌM—KÌKŒŒKŒKŒLMËŒÌ—KÌKŒÌŒNKKŒL‹ŒÌ—KÌKŒÍ‹ŒÌËKŒŒŒWWKÜ˜[š]KÚYJ‹ŒLN
NÂˆ›ÜŠÛÛœÝÙHÙˆËLKWJBˆÝ˜[
ÚYJ‹ŒLN
ÝÙJ‹ŒMKL‹ŒÍ‹SX]˜XœÊÙJJ‹ŒKŒÎŒKŒM‹ÙX]\™Y
NÂˆBˆÛÛœÝ›ÙT›ÝÜÏVÖËMKŒL‹K‹ŒMKËŒNKŒŒ—KËÎKŒŒËK‹ŒŽWKËŽNŒŒËKŒÌÌ—KˆÌKŒMËŒÌKÍŒÎM×KÌKŒÌËŒÌÌËK‹×KÌKËŒÍLKKŒÍŽKLL×KˆÌKMËŒÌÎKKŒÍ‹LÍ—KÌK‹ŒÌKKŒŒL—KÌKÍ‹ŒŽKKŒL‹L—KˆÌKŽËŒŒÍËKŒNMKÌKŽMÍKŒŒŽŒKLM—KÌ‹ŒMKŒŒŒËŒKLÍ×KˆÌ‹ŒLËŒŒNŒÍLŽWKÌ‹ŒM‹ŒŒ‹ŒLËLKÌ‹ŒMËŒMŽKŒLŒKWKÌ‹ŒMÍËŒLMKŒN×WNÂˆÙ
›ÙT›ÝÜËÜ˜[š]JNÂˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆËÈÙ\\˜]HÚ[ÝÈ›ÛYÚ[™Èœ›ÛHH›[šËˆHÝÙÜ˜\Y™X]\œÈ\™HÛ[ÛÝˆËÈÚ]HÛ™È›YÚY™X]\ˆ›Ü™\ˆ[™›È[™[Y]\›ˆÙˆÝ™\›\[™ÈØØ[\Ë‚ˆÛÛœÝÝYÙ\ÏVÂˆËŒNLKŒÍKKŽMKŒMKËLËŒ‹LKŒL‹KŽÌËŒMÎWKËKŒÌ‹KŽÎKKŒŽKŒŒM—KˆËŽ‹ŒÍËKÍ‹K‹ŒWKÌKŒ‹ŒÍKŒKKŒNLËŒÌ×KÌKŒŒÎKËŒŒ‹ŒÌKˆÌKËŒÌËKŒÍŒLKŒÌL—KÌKNŒŽKŒŒMŒMLŒŽKÌKÌŒMKŒLŒMŒWKˆÌKÍM‹Œ‹KŒL‹ŒLŒŒ×KÌKÍŽŒKŒ‹ŒM‹ŒŒŒ×BˆNÂˆ]™]š[Ý\ÎÂˆ›ÜŠÛÛœÝÞKž˜XÚËœ›ÛÙ[\—HÙˆÝYÙ\Ê^ÂˆÛÛœÝš[™ÏV×NÂˆ›ÜŠ]OLÚOÚJÊÊ^ÂˆÛÛœÝOLŠ“X]”JšKÌÂˆš[™Ëœ\Ú
™\^
ÜÚYJ˜Ù[\ŠÜž
“X]˜ÛÜÊJKK
˜XÚÊÙœ›Û
KÌŠÊœ›ÛX˜XÚÊJ“X]œÚ[ŠJKÌ—KÙX]\™Y
JNÂˆBˆYŠ™]š[Ý\ÊH˜[™
™]š[Ý\Ëš[™ÊNÂˆ™]š[Ý\Ï\š[™ÎÂˆBˆBˆÙ
ÖËÍŒLÍKLKŒŽKŽWKËËŒMKLKŒÍKÎKËMŒNMLKŒKKM×KˆËŽŒŒKŽËKŒÍ×KËŽKŒŒLKKKŒŽKÌKŒŒNKKKKŒWKÜ˜[š]JNÂˆËÈ›ÝX[™X›\È[ˆ›ÜØ\™œ›ÛHHÚYZËˆH\\ˆÛ™HÝ\›ÈÝÛˆÝ™\ˆHÝÙ\ˆ\‚ˆ[˜Ý[Ûˆš[
›ÝÜËÛÛÜŠHÂˆ]™]š[Ý\ÎÂˆ›ÜŠÛÛœÝÞ‹žÝÙ\‹\\—HÙˆ›ÝÜÊ^ÂˆÛÛœÝš[™ÏV×NÂˆ›ÜŠ]OLÚOÌŽÚJÊÊ^ÂˆÛÛœÝOLŠ“X]”JšKÌÌŽÂˆš[™Ëœ\Ú
™\^
Üž
“X]˜ÛÜÊJK
\\ŠÛÝÙ\ŠKÌ‹J\\‹[ÝÙ\ŠJ“X]œÚ[ŠJKÌ‹—KÛÛÜŠJNÂˆBˆYŠ™]š[Ý\ÊX˜[™
™]š[Ý\Ëš[™ÊNÂˆ™]š[Ý\Ï\š[™ÎÂˆBˆBˆš[
ÖËÎŒKŽNK‹ŒŒ×KËL‹ŒMKKŽNK‹ŒWKËMLKŒKKŽN‹‹Œ×KˆËNMKŒŒKKŽNN‹Œ—KËŒËŒÍ‹Œ‹‹ŒŽKËKŒ‹ŒLË‹ŒŽWKÜ˜[š]JNÂˆš[
ÖË‹ŒK‹Œ‹‹ŒKËÍKŒL‹ŒË‹ŒLKËLŒ‹ŒLM‹ŒMK‹ŒLL×KˆËMKŒL‹‹ŒŒË‹ŒLMWKËŒ‹ŒK‹Œ‹ŒLWKËKŒŽK‹ŒŒ‹‹ŒWKˆËKŒL‹‹ŒL‹‹Œ—KËŽKŒÍËKŽNL‹‹Œ—KËŽŒ‹KŽMÌË‹ŒŒWKˆËŽKŒMKŽMMËKŽNLKËÌŒËKŽMLKKŽMŒ×WKÙX]\™Y
NÂˆËÈH˜\žZ[™Ë]ÚY[™HY\È\™XÝHÛˆHØ\™YÝ\™˜XÙKˆ]ÈÙXÝ[Ûˆ\ÈÚ[ÝÂˆËÈ[Û™ÈHÝ\™˜XÙH›Ü›X[Ú]\\™Y[™ÈZÙHHÝ][™ÈÛÛY[™ÈÝ]ÙˆÝÛ™K‚ˆ[˜Ý[ÛˆÝ›ÚÙJÚ[ËÛÛÜŠHÂˆ]™]š[Ý\ÎÂˆ›ÜŠ]LÛÚ[Ë›[™ÝÛŠÊÊ^ÂˆÛÛœÝÜ›Ü›X[˜Y]\Ë\O\Ú[ÖÛ—K™Y›Ü™O\Ú[ÖÓX]›X^
‹LK
WKœY\\Ú[ÖÓX]›Z[ŠŠÌKÚ[Ë›[™ÝLJWKœÂˆÛÛœÝ\XY\‹›X\

‹ÊOO‹X™Y›Ü™VÚ×JNÂˆÛÛœÝÜ›ÜÜÏVÙ\–ÌWJ››Ü›X[Ì—KY\–Ì—J››Ü›X[ÌWK\–Ì—J››Ü›X[ÌKY\–ÌJ››Ü›X[Ì—K\–ÌJ››Ü›X[ÌWKY\–ÌWJ››Ü›X[ÌWNÂˆÛÛœÝ[™ÝSX]š\Ý
‹‹˜Ü›ÜÜÊ_Kš[™ÏV×NÂˆ›ÜŠ]LÚLÚŠÊÊ^ÂˆÛÛœÝOLŠ“X]”Jš‹ÌLÂˆš[™Ëœ\Ú
™\^
›X\

‹ÊOOŠÜ˜Y]\Ê“X]˜ÛÜÊJJ˜Ü›ÜÜÖÚ×KÛ[™Ý
Ù\
“X]œÚ[ŠJJ››Ü›X[Ú×JKÛÛÜŠJNÂˆBˆYŠ™]š[Ý\ÊX˜[™
™]š[Ý\Ëš[™ÊNÂˆ™]š[Ý\Ï\š[™ÎÂˆBˆBˆ[˜Ý[ÛˆÚYZÊÚYK[™ÛKKYL
HÂˆÛÛœÝ™^X›ÙT›ÝÜË™š[™[™^
›ÝÏOœ›ÝÖÌO^JKÏX›ÙT›ÝÜÖÛ™^LWKOX›ÙT›ÝÜÖÛ™^NÂˆÛÛœÝJK[ÖÌJKÊVÌK[ÖÌJNÂˆÛÛœÝËž˜XÚËœ›ÛO[Ë›X\

‹ÊOOŠŠK]
JÚVÚ×J
NÂˆÛÛœÝ\ÚYJ“X]˜ÛÜÊ[™ÛJKSX]œÚ[Š[™ÛJKžJœ›ÛX˜XÚÊKÌŽÂˆÛÛœÝXYÏSX]š\Ý
Üž‹ÜžŠK›Ü›X[VÙÜžÛXYË‹Üž‹ÛXY×NÂˆ™]\›ˆÜ–Üž
™
Û›Ü›X[ÌJ›YK
œ›Û
Ø˜XÚÊKÌŠÜžŠ™ŠÛ›Ü›X[Ì—J›YK›Ü›X[NÂˆBˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆÛÛœÝ[™OJ]ÛÛÜ‹\
OOœÝ›ÚÙJ]›X\

ØKK˜Y]\×JOOŠË‹‹˜ÚYZÊÚYKKKŒJK˜Y]\Ë\JJKÛÛÜŠNÂˆÛÛœÝÜ›Ü›X[OXÚYZÊÚYKÎK‹ŒKŒJNÂˆÛÛœÝ[™Ù[VÜÚYJ››Ü›X[Ì—KSX]˜XœÊ›Ü›X[ÌJWNÂˆÛÛœÝØØ[YJ‹ÊOO‹›X\
Ož
šÊNÂˆÛÛœÝ]JÙ™œÙ][Û™ËJOO–ÜÌJÛ›Ü›X[ÌJ›Ù™œÙ]
Ý[™Ù[ÌJ˜[Û™ËKÌ—JÛ›Ü›X[Ì—J›Ù™œÙ]
Ý[™Ù[Ì—J˜[Û™×NÂˆ]Z[
]
‹ŒJKØØ[Y
[™Ù[ŒÌJKÌŒÎKKØØ[Y
›Ü›X[ŒMJK™XÙ\ÜÙY
NÂˆ]Z[
]
ŒK‹ŒJKØØ[Y
[™Ù[ŒLÊKÌŒÍKØØ[Y
›Ü›X[ŒŒŠKÙX]\™Y
NÂˆ]Z[
]
ŒKKŒË‹ŒJKØØ[Y
[™Ù[ŒÍ
KÌŒËKØØ[Y
›Ü›X[ŒLÊKÜ˜[š]JNÂˆ[™JÖÌKË‹Œ‹Œ—KÌKŒŒ‹‹ŒNKŒNWKÌKŒ‹ŒLKŒWKËÎK‹ŒLMŒ—KˆËM‹‹ŒLMKŒŒ—KËŒÌ‹‹ŒLŒM—KËŒL‹‹ŒËŒ×WKÙX]\™YŒMJNÂˆ[™JÖÌKŒNK‹ŒMËŒ—KÌKŒK‹ŒŒ×KËŽK‹ŒLËŒ×KËŽKŽNËŒWKˆËÌ‹KŽMŒKËKŽLÌŒWKËKŽLÌKŒWWK™XÙ\ÜÙYŒ
NÂˆ[™JÖËË‹ŒËŒ—KËMK‹ŒNŒWKËŒÍ‹‹ŒMŒWKËŒKŽNNKŒ×KËŒNKŽNËŒWWKÜ˜[š]KŒ
NÂˆÝ›ÚÙJÖËŒLK‹ŒKŒWKËŒLË‹ŒMKLŽŒ—KËŒLË‹ŒŒ‹MŒ‹Œ—KˆËŒÍK‹ŒŒ‹Œ—KËŒLK‹ŒŒËŒÌËŒWKËŒÌ‹ŒMNKŒ—WK›X\

ÞK‹˜Y]\×JOOŠÂˆ–ÜÚYJžK—K›Ü›X[–ÜÚYKK˜Y]\Ë\‹ŒJJK™XÙ\ÜÙY
NÂˆÝ˜[
ÚYJ‹ŒL‹ŒÍ‹MÍËŒŒKŒM‹™XÙ\ÜÙY
NÂˆBˆ]Ý]\Ü›ÝÛ‹[›™\Ü›ÝÛŽÂˆYŠÜ›ÝÛ™Y
^ÂˆÝ]\Ü›ÝÛˆHÛÛÜœË›[™ÝÈÎÂˆËÈÝÈš[K›\š[™ÈÝ]\ˆÚX]Ú]HYÚ\ˆ™X\ˆYÙH[™H›Ý[™Y[›™\ˆÜ›ÝÛ‹‚ˆÙ
ÖÌ‹ŒMLKŒNMKŒMËLKÌ‹ŒMKŒŒMKŒÎKLŒ—KÌ‹ŒNËŒŒMËŒÎKLŒ—KˆÌ‹ŒNMŒŒ‹Œ‹LMWKÙX]\™Y
NÂˆ]™]š[Ý\ÎÂˆ›ÜŠÛÛœÝØ˜\ÙKÚY˜XÚËœ›ÛÛÜWHÙˆÖÌ‹ŒNL‹ŒŒŒLMKÌ‹ŒMKŒŒKŒ‹LM‹KˆÌ‹MKŒËŒ‹M‹ŒNKÌ‹ŒMËŒÍ‹MKŒKÌ‹KŒKŒËLÍËŒKˆÌ‹KŒŒ‹ŒKŒWWJ^ÂˆÛÛœÝš[™ÏV×NÂˆ›ÜŠ]OLÚOÍŽÚJÊÊ^ÂˆÛÛœÝOZJŒŠ“X]”KÌÍ‹Ú[™OSX]œÚ[ŠJNÂˆš[™Ëœ\Ú
™\^
ÝÚY
“X]˜ÛÜÊJK˜\ÙK\Ú[™JœÛÜK
˜XÚÊÙœ›Û
KÌŠÊœ›ÛX˜XÚÊJœÚ[™KÌ—KÙX]\™Y
JNÂˆBˆYŠ™]š[Ý\ÊX˜[™
™]š[Ý\Ëš[™ÊNÂˆ™]š[Ý\Ï\š[™ÎÂˆBˆËÈ[\œÛ]HHÛ[ÛÝH›Ý[™YÜ›ÝÛˆ\[™\[™[HÙˆ]È›\š[™ÈÝ]\ˆš[K‚ˆÛÛœÝÜVÖÌ‹NMKŒŒNŒKLKÌ‹ËŒŒMKŒÎL—KÌ‹Ì‹ŒŒLŒÌËL—KˆÌ‹ÍËŒNNKŒËŒWKÌ‹ŽKŒNŒŒËÍ×KÌ‹ŽKŒMŒËŒÎM—KˆÌ‹ŽŒMËŒÍŒÍŒWKÌ‹ŽLŒLMËŒŒÌNWKÌ‹ŽLŒLKŒLKŒŽ—KˆÌ‹ŽLÍ‹ŒŒËŒLNŒ—KÌ‹ŽMËŒÍŒLÎKŒŒWKÌ‹ŽMKŒËŒMŽŒMÍ—WNÂˆÛÛœÝÛ[ÛÝV×NÂˆ›ÜŠ]LÚÜ›[™ÝLNÚŠÊÊ^ÂˆÛÛœÝO]ÜÓX]›X^
‹LJWK]ÜÚ—KÏ]ÜÚŠÌWK]ÜÓX]›Z[ŠÜ›[™ÝLKŠÌŠWNÂˆÛ[ÛÝœ\Ú
‹‹›X\

‹ÊOOŠXVÚ×JÎJŠÎJ˜ÖÚ×KYÚ×JKÌMŠJNÂˆBˆÛ[ÛÝœ\Ú
Ü˜]
LJJNÂˆ[›™\Ü›ÝÛˆHÛÛÜœË›[™ÝÈÎÂˆÙ
Û[ÛÝÙX]\™Y
NÂˆY[Ù^ÂˆËÈ[ˆH[ÛˆÝÙÜ˜\ÈHÛX[\ˆÝ[™[™ÈšYÝ\™HÝ\š]™\ÈYØZ[œÝHœ™X\Ý‚ˆËÈÙY\]ÈÛÜ›‹ÛÛ\XÝÚ\HØ\™YÝ]ÙˆHØ[YH›ØÚË‚ˆÛÛœÝKŒÎNNÂˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ^ÂˆÙ
ÖËŒÎŒÎ‹KŒÍ‹ŠËŒKË‹ŒÌË‹KŒŒËŠËŒMKËŒŒ‹‹KŒÍKŠËŒ×KˆËÌKŒL‹‹KŒÎKŠËŒL—WKÙX]\™YÚYJ‹Œ‹LŠNÂˆBˆÙ
ÖËŒËŒM‹KŒÍŠËŒL—KËÍŒ‹KŒ‹ŠËŒM—KËÎKŒK‹KŒŠËŒWKˆËŽL‹ŒL‹‹KŒKŠËŒLŒWKËŽMËŒ‹‹KŒNKŠËŒMWWKÙX]\™YN
NÂˆÝ˜[
KŒMËŠËŒ‹ŒËŒ‹ŒŒÙX]\™Y
NÂˆÝ˜[
KŒŒËŠËŒKŒÌKŒMKŒŒ‹Ü˜[š]JNÂˆ›ÜŠÛÛœÝÚYHÙˆËLKWJ[Ý˜[
ÚYJ‹ŒKŽKŠËŒÎŒÌËŒLËŒÙX]\™Y
NÂˆBˆÛÛœÝÙ[ÛY]žO[™]È

NÂˆYŠÜ›ÝÛ™Y
HÙ[ÛY]žK\Ù\‘]K˜Ü›ÝÛˆHÛÝ]\Ü›ÝÛ‹[›™\Ü›ÝÛ‹ÝÛ™NÙX]\™YNÂˆÙ[ÛY]žKœÙ]]šX]J	ÜÜÚ][Û‰Ë™]È
ÜÚ][ÛœËÊJNÂˆÙ[ÛY]žKœÙ]]šX]J	ØÛÛÜ‰Ë™]È
ÛÛÜœËÊJNÂˆÙ[ÛY]žKœÙ][™^
[™XÙ\ÊNÂˆÙ[ÛY]žK˜ÛÛ\]U™\^›Ü›X[Ê
NÂˆÙ[ÛY]žK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
NÂˆ™]\›ˆÙ[ÛY]žNÂŸB‚™[˜Ý[ÛˆYQÜ˜[š]J
HÂˆÛÛœÝX]\šX[[™]ÈÛŠÝ™\^ÛÛÜœÎYK›ÝYÚ™\ÜÎ‹ŽËY][™\ÜÎŒJNÂˆX]\šX[›˜[YOIÙYKYÜ˜[š]IÎÂˆX]\šX[›Û™Y›Ü™PÛÛ\[O\ÚY\OžÂˆÚY\‹™\^ÚY\\ÚY\‹™\^ÚY\‹œ™\XÙJ	ÈÚ[˜ÛYHÛÛ[[Û‰Ë	ÈÚ[˜ÛYHÛÛ[[Û—˜\žZ[™È™XÌÈ‘YTÝÛ™NÉÊBˆœ™\XÙJ	ÈÚ[˜ÛYH™YÚ[—Ý™\^‰Ë	ÈÚ[˜ÛYH™YÚ[—Ý™\^—‘YTÝÛ™O\ÜÚ][ÛŽÉÊNÂˆÚY\‹™œ˜YÛY[ÚY\\ÚY\‹™œ˜YÛY[ÚY\‹œ™\XÙJ	ÈÚ[˜ÛYHÛÛ[[Û‰Ëˆ	ÈÚ[˜ÛYHÛÛ[[Û—˜\žZ[™È™XÌÈ‘YTÝÛ™N×™›Ø]YQÜ˜Z[Š™XÌÈ
^ÜYœ˜XÝ

‹ŒLÌJNÜ
ÏYÝ
ž^ž
ÌÌËŒÌÊNÜ™]\›ˆœ˜XÝ

ž
ÜžJJœžŠNßIÊBˆœ™\XÙJ	ÈÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‰ËÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌÈÝÛ™PÛÛÜ™]‘YTÝÛ™JŽËŽÂˆ›Ø]Z[™\˜[YYQÜ˜Z[Š›ÛÜŠÝÛ™PÛÛÜ™
JNÂˆ›Ø]ÛÛ˜\ÝLK‹\Û[ÛÝÝ\
ŒŒ‹KKX^
[™Ý
™
ÝÛ™PÛÛÜ™
JK[™Ý
™JÝÛ™PÛÛÜ™
JJJNÂˆ›Ø]›XÚÏ\Û[ÛÝÝ\
ÌŽMZ[™\˜[
J‹\Û[ÛÝÝ\
Œ‹ŽMK‹[Z[™\˜[
J‹ŒÎNÂˆY™\ÙPÛÛÜ‹œ™ØŠLKŠÙ›XÚÊ˜ÛÛ˜\ÝØ
NÂˆNÂˆ™]\›ˆX]\šX[ÂŸB‚™[˜Ý[Ûˆ[Ý[YQ˜[ÛÛœÊ›Û™KÜ›Ý[™›ÛÜ’ZYÚ
HÂˆÛÛœÝÛÝ\^›Û™KšYOOIÙYWØÛÝ\	ÎÂˆYŠXÛÝ\	‰ˆ›Û™KšYOOIÙYWÝ[\IÊH™]\›ŽÂˆÛÛœÝÙ[ÛY]žOXZ[YQ˜[ÛÛŠÛÝ\
NÂˆÛÛœÝX]\šX[YYQÜ˜[š]J
NÂˆ›ÜŠÛÛœÝÞ‹ØØ[WHÙˆÛÝ\ÖÖÍKËKŒ×WN–ÖÍ‹KKŒŒKÎKKKŒŒWJ^ÂˆÛÛœÝY\Ú[™]ÈÝ
Ù[ÛY]žKX]\šX[
NÂˆY\Ú›˜[YOXÛÝ\ÉÙYKXÜ›ÝÛ™YZÜ\ÉÎ‰ÙYK\[Û‹ZÜ\ÉÎÂˆY\ÚœÜÚ][Û‹œÙ]
›ÛÜ’ZYÚ
ŠKŠNÂˆY\ÚœØØ[KœÙ]ØØ[\ŠØØ[JNÂˆY\Ú˜Ø\ÝÚYÝÏ]YNÂˆY\Úœ™XÙZ]™TÚYÝÏ]YNÂˆÜ›Ý[™™Ü›Ý\˜Y
Y\Ú
NÂˆBˆÛÛœÝ™]š[Ý\Ñ\ÜÜÙOYÜ›Ý[™™\ÜÜÙNÂˆÜ›Ý[™™\ÜÜÙOJ
OOžÙÙ[ÛY]žK™\ÜÜÙJ
NÛX]\šX[™\ÜÜÙJ
NÜ™]š[Ý\Ñ\ÜÜÙJ
NßNÂŸB‚‹ËÈH™XY[™È›ÛÛHÜ™X]\È\ÈÛÛ^Û›HÚ[HÛÛY[Û™H^Ü™\ÈHØÝ[\™K‚Ú[™ÝË‘Q•WÒÔ•T×Õ’QUÈH[˜Ý[ÛŠØ[˜\Ê^Âˆ]™[™\™\‹Ù[ÛY]žKX]\šX[™\Ú^™KÛÜÙYY˜[ÙNÂˆ[˜Ý[Ûˆ\ÜÜÙJ
HÂˆYŠÛÜÙY
\™]\›ŽÂˆÛÜÙY]YNÂˆ™\Ú^™OË™\ØÛÛ›™XÝ

NÂˆÙ[ÛY]žOË™\ÜÜÙJ
NÂˆX]\šX[Ë™\ÜÜÙJ
NÂˆ™[™\™\Ë™\ÜÜÙJ
NÂˆ™[™\™\Ë™›Ü˜ÙPÛÛ^ÜÜÊ
NÂˆBˆžHÂˆ™[™\™\[™]ÈXÊØØ[˜\Ë[X[X\ÎYK[N™˜[ÙKÝÙ\”™Y™\™[˜ÙN‰ÛÝË\ÝÙ\‰ßJNÂˆ™[™\™\‹›Ý]]ÛÛÜ”ÜXÙOQ]Âˆ™[™\™\‹œÙ]^[˜][ÊX]›Z[ŠÚ[™ÝË™]šXÙT^[˜][ßKŠJNÂˆ™[™\™\‹œÙ]ÛX\ÛÛÜŠ˜Œ˜‹JNÂˆÛÛœÝØÙ[™O[™]ÈÛŠ
KØ[Y\˜O[™]ÈZJÌKKŒKŒ
NÂˆÙ[ÛY]žOXZ[YQ˜[ÛÛŠYJNÂˆX]\šX[YYQÜ˜[š]J
NÂˆÛÛœÝÝ]YO[™]ÈÝ
Ù[ÛY]žKX]\šX[
NÂˆØÙ[™K˜Y
Ý]YK™]ÈXJ™™Œ™ØLŽ‹KŒMJJNÂˆ›ÜŠÛÛœÝÞK‹ÛÛÜ‹[[œÚ]WHÙˆÖËLËK™™ŒÙK‹WKÌËËMÙYX™™‹‹ŒKÌ‹KË™™XÌ×WJ^ÂˆÛÛœÝ[\[™]È\ŠÛÛÜ‹[[œÚ]JNÂˆ[\œÜÚ][Û‹œÙ]
KŠNÂˆØÙ[™K˜Y
[\
NÂˆBˆ]^š[]]KÍÂˆ[˜Ý[Ûˆ˜]Ê
^ÂˆÛÛœÝÚYXØ[˜\Ë˜ÛY[ÚYZYÚXØ[˜\Ë˜ÛY[ZYÚÂˆYŠÛÜÙY]ÚYZZYÚ
\™]\›ŽÂˆ™[™\™\‹œÙ]Ú^™JÚYZYÚ˜[ÙJNÂˆØ[Y\˜K˜\ÜXÝ]ÚYÚZYÚÂˆËÈš]HKŽLK[Û™È˜\ÙH]™[ˆÚ[ˆ]\È\›™Yœ›ØYÚYHÛˆH˜\œ›ÝÈ[™Ù]‚ˆÛÛœÝ\Ý[˜ÙOSX]›X^
‹LŒKØØ[Y\˜K˜\ÜXÝ
NÂˆØ[Y\˜KœÜÚ][Û‹œÙ]
X]œÚ[Š^š[]]
J™\Ý[˜ÙKKŠÙ\Ý[˜ÙJ‹ŒNKX]˜ÛÜÊ^š[]]
J™\Ý[˜ÙKKŒMJNÂˆØ[Y\˜K›ÛÚÐ]
KKŒMJNÂˆØ[Y\˜K\]T›Ú™XÝ[Û“X]š^

NÂˆ™[™\™\‹œ™[™\ŠØÙ[™KØ[Y\˜JNÂˆBˆ™\Ú^™O[™]È™\Ú^™SØœÙ\™\Š˜]ÊNÂˆ™\Ú^™K›ØœÙ\™JØ[˜\ÊNÂˆ˜]Ê
NÂˆÛÛœÝ™YH™]È™J	ÈØŽØŒŽIÊKÚ]HH™]È™J	ÈÙŒ™XÙ‰ÊNÂˆ[˜Ý[ÛˆÚÝÐÜ›ÝÛÛÛÜœÊ[˜X›Y
HÂˆYˆ
ÛÜÙY
H™]\›ŽÂˆÛÛœÝÛÝ]\Ü›ÝÛ‹[›™\Ü›ÝÛ‹ÝÛ™_HHÙ[ÛY]žK\Ù\‘]K˜Ü›ÝÛŽÂˆÛÛœÝÛÛÜˆHÙ[ÛY]žK™Ù]]šX]J	ØÛÛÜ‰ÊNÂˆ›Üˆ
]HHÝ]\Ü›ÝÛŽÈHÛÛÜ‹˜ÛÝ[ÈJÊÊHÂˆÛÛœÝZ[HH[›™\Ü›ÝÛˆÈ™YˆÚ]NÂˆYˆ
[˜X›Y
HÛÛÜ‹œÙ]VŠKZ[œ‹Z[™ËZ[˜ŠNÂˆ[ÙHÛÛÜ‹œÙ]VŠK‹‹œÝÛ™JNÂˆBˆÛÛÜ‹›™YYÕ\]HHYNÂˆ˜]Ê
NÂˆBˆ™]\›ˆÝ\›Š[J^ÚYŠXÛÜÙY	‰“[X™\‹š\Ñš[š]J[JJ^Ø^š[]]
ÏY[NÙ˜]Ê
Nß_KÚÝÐÜ›ÝÛÛÛÜœË\ÜÜÙ_NÂˆHØ]Ú
\œ›ÜŠHÂˆ\ÜÜÙJ
NÂˆ™]\›ˆ[ÂˆBŸNÂ‹ËÈ[™ÙˆHYHØÝ[\™H[Ù[K‚‚™[˜Ý[Ûˆ[Ý[šY[Z[[™Ê›Û™KÜ›Ý[™Z[[™Ë›ÛÜ’ZYÚ
HÂˆYˆ
ÉÛ˜\›[Ý]\ÉË	Ù[\[[™IË	Ü[›ÜÛ\ÉË	ÚÙ[\ÉË	Ý×Ú\›[ÜÛ\É×Kš[˜ÛY\Ê›Û™KšY
JH™]\›ŽÂˆYŠ›Û™KšYOOIÙ\˜IÊ\™]\›ŽÂˆÛÛœÝÚ]HHšY[^Xš]Ú]\ÖÞ›Û™KšYNÂˆYˆ
\Ú]H\Z[[™È\Z[[™Ëš[XYÙJH™]\›ŽÂˆÛÛœÝÜ›Ý\HZKY\ÚHÝ›ÞÙ[ÛY]žHHÜË[™QÙ[ÛY]žHH[ŽÂˆÛÛœÝY\ÚÝ[™\™X]\šX[HÛ‹Ø[˜\Õ^\™HHÎÂˆÛÛœÝÞ‹š\ÙKX]ËÚYHHÚ]NÂˆÛÛœÝ[™[H™]ÈÜ›Ý\

NÂˆ[™[›˜[YHH	ÙšY[\Z[[™ÉÎÂˆ[™[š\ÚX›HH˜[ÙNÂˆ[™[œÜÚ][Û‹œÙ]
›ÛÜ’ZYÚ
ŠH
Èš\ÙKŠNÂˆ[™[œ›Ý][Û‹žHHX]ÎÂˆÜ›Ý[™™Ü›Ý\˜Y
[™[
NÂ‚ˆÛÛœÝ™\ÛÝ\˜Ù\ÈH×NÂˆÛÛœÝÝÛˆH˜[YHOˆ
™\ÛÝ\˜Ù\Ëœ\Ú
˜[YJK˜[YJNÂˆÛÛœÝ˜XÙ\ÈH×NÂˆÛÛœÝ[XYÙHH™]È[XYÙJ
NÂˆÛÛœÝ^Xš]HÈÙ^NˆZ[[™ËšÙ^K[™[˜XÙ\ÈNÂˆÜ›Ý[™™šY[Z[[™ÈH^Xš]Âˆ]\ÜÜÙYH˜[ÙNÂˆÛÛœÝ\ÜÜÙQÜ›Ý[™HÜ›Ý[™™\ÜÜÙNÂˆÜ›Ý[™™\ÜÜÙHH

HOˆÂˆ\ÜÜÙYHYNÂˆ[XYÙK›Û›ØYH[Âˆ[XYÙK›Û™\œ›ÜˆH[ÂˆÜ›Ý[™™Ü›Ý\œ™[[Ý™J[™[
NÂˆ™\ÛÝ\˜Ù\Ë™›Ü‘XXÚ
™\ÛÝ\˜ÙHOˆ™\ÛÝ\˜ÙK™\ÜÜÙJ
JNÂˆÜ›Ý[™™šY[Z[[™ÈH[Âˆ\ÜÜÙQÜ›Ý[™

NÂˆNÂ‚ˆ[XYÙK›Û›ØYH

HOˆÂˆYˆ
\ÜÜÙYZ[XYÙK›˜]\˜[ZYÚZ[XYÙK›˜]\˜[ÚY
H™]\›ŽÂˆÛÛœÝØØ[HHX]›Z[ŠKLÈX]›X^
[XYÙK›˜]\˜[ÚY[XYÙK›˜]\˜[ZYÚ
JNÂˆÛÛœÝØ[˜\ÈHØÝ[Y[˜Ü™X]Q[[Y[
	ØØ[˜\ÉÊNÂˆØ[˜\ËÚYHX]›X^
KX]œ›Ý[™
[XYÙK›˜]\˜[ÚY
ˆØØ[JJNÂˆØ[˜\ËšZYÚHX]›X^
KX]œ›Ý[™
[XYÙK›˜]\˜[ZYÚ
ˆØØ[JJNÂˆÛÛœÝÛÛ^HØ[˜\Ë™Ù]ÛÛ^
	Ì™	ÊNÂˆYˆ
XÛÛ^
H™]\›ŽÂˆÛÛ^™˜]Ò[XYÙJ[XYÙKØ[˜\ËÚYØ[˜\ËšZYÚ
NÂˆÛÛœÝ^\™HHÝÛŠ™]ÈØ[˜\Õ^\™JØ[˜\ÊJNÂˆ^\™K˜ÛÛÜ”ÜXÙHH]Âˆ^\™K˜[š\ÛÝ›ÜHHÂˆÛÛœÝš[š\ÚHÛÛÜˆOˆÝÛŠ™]ÈY\ÚÝ[™\™X]\šX[
ÈÛÛÜ‹›ÝYÚ™\ÜÎˆŽLˆJJNÂˆÛÛœÝØZÈHš[š\Ú
ŒMÌ™JKœ›Ûž™HHš[š\Ú
NÙÊKÝÛ™HHš[š\Ú
˜LÎŠNÂˆÛÛœÝ\ÛÜšÈHÝÛŠ™]ÈY\ÚÝ[™\™X]\šX[
ÂˆX\ˆ^\™K›ÝYÚ™\ÜÎˆŽMË[Z\ÜÚ]™Nˆ™™™™™‹[Z\ÜÚ]™SX\ˆ^\™K[Z\ÜÚ]™R[[œÚ]NˆŒMÂˆJJNÂˆÛÛœÝ›ÞH
ËK‹X]\šX[
HOˆÂˆÛÛœÝY\ÚH™]ÈY\Ú
ÝÛŠ™]È›ÞÙ[ÛY]žJË
JKX]\šX[
NÂˆY\ÚœÜÚ][Û‹œÙ]
KŠNÂˆY\Ú˜Ø\ÝÚYÝÈHYNÂˆY\Úœ™XÙZ]™TÚYÝÈHYNÂˆ[™[˜Y
Y\Ú
NÂˆNÂˆÛÛœÝZYÚHÚY
ˆ[XYÙK›˜]\˜[ZYÚÈ[XYÙK›˜]\˜[ÚYÂˆÛÛœÝ›ÝÛHHŒÌZYHH›ÝÛH
ÈZYÚÈŽÂˆËÈHÝÈ[™[™È^[™ÈH\šX[ˆ]X^H™[™X]H›Ø\™	ÜÈÙX]Ø\™›ÛÝ‚ˆYˆ
›Û™KšYOOH	Ý×Ý\™IÊHÂˆ›Þ
ÚY
ÈŒÌ‹LKKŒÍËÝÛ™JNÂˆ›Þ
ÚY
ÈŒÌŒKNKKŒËÝÛ™JNÂˆBˆËÈÛ[™\ˆÜÝÈ[™ÝÛ™H™Y]Ú]ÛˆH^\Ý[™ÈX\ÛÛœžHÜˆ]X^K‚ˆ›Üˆ
ÛÛœÝÙ™œÙ]ÙˆË]ÚY
ˆŒÎKÚY
ˆŒÎWJHÂˆ›Þ
ŒNŒLŒŽÙ™œÙ]ŒKÝÛ™JNÂˆ›Þ
ŒÍK›ÝÛKŒKÙ™œÙ]›ÝÛH
ˆH
ÈŒØZÊNÂˆBˆ›Þ
ÚY
ÈŒLKZYÚ
ÈŒLKŒMKZYKØZÊNÂˆ›Þ
ÚY
ÈŒZYÚ
ÈŒŒLZYKœ›Ûž™JNÂˆÛÛœÝ˜XÙQÙ[ÛY]žHHÝÛŠ™]È[™QÙ[ÛY]žJÚYZYÚ
JNÂˆ›Üˆ
ÛÛœÝÚYHÙˆÌKLWJHÂˆÛÛœÝ˜XÙHH™]ÈY\Ú
˜XÙQÙ[ÛY]žK\ÛÜšÊNÂˆ˜XÙKœÜÚ][Û‹œÙ]
ZYKÚYH
ˆŒLÊNÂˆ˜XÙKœ›Ý][Û‹žHHÚYHOOHHÈˆX]”NÂˆ[™[˜Y
˜XÙJNÂˆ˜XÙ\Ëœ\Ú
˜XÙJNÂˆBˆ[™[š\ÚX›HHYNÂˆNÂˆ[XYÙKœÜ˜ÈHZ[[™Ëš[XYÙNÂŸB‚‚‹ËÈHÝ™\šY]È\Ù\ÈHØ[YH[ÛˆZYÚËÛÝ\È[™^\È\ÈH^\š[Ü‚‹ËÈ[Û[Y[ˆ]È›ÛÝš[\È™YXÙY\›Ý[™H[˜[˜ÙHÈš]Hš^Y‹ËÈšY[Ø[Y\˜H\ÙYžHH‘Ø[˜\È›Ú™XÝ[Û‹‚™[˜Ý[Ûˆ\[™[\SÝ™\šY]Ê›Û™K\™Ù]
HÂˆÛÛœÝ[Ù[^›Û™K[\S[Ù[ÂˆÛÛœÝÚYY›Ê[Ù[
K•ËØØ[OSX]›Z[ŠÌ‹M‹KÓX]›X^
KÚY
JNÂˆÛÛœÝY\Ú[™]È˜Ê
NÂˆY\Ú[\SÝ™\šY]Ï]YNÂˆžJY\Ú[Ù[
NÂˆ\[™Ý™\šY]ÑÙ[ÛY]žJY\Ú\™Ù]ËK[Ù[ž™ÏÌËKØØ[JNÂŸB™[˜Ý[Ûˆ\›ÜÒ\˜›Ý\“Y\Ú
Y\ÚÞ˜\ÙKÞ‹ØØ[J^ÂˆÛÛœÝš\œÝ[Y\Úœ›[™ÝÂˆÛÛœÝ[Ù[^žJY\Ú[ÙÛÜŽYK\ÎžÜ˜[\™˜[Ù__JNÂˆ›ÜŠ]Yš\œÝÛY\Úœ›[™ÝÛŠÏLÊ^ÂˆY\ÚœÛ—OXÞ
ÜØØ[J›Y\ÚœÛ—NÂˆY\ÚœÛŠÌWOX˜\ÙJÜØØ[J›Y\ÚœÛŠÌWNÂˆY\ÚœÛŠÌ—OXÞŠÜØØ[J›Y\ÚœÛŠÌ—NÂˆBˆ™]\›ˆÚZYÚ›[Ù[šZYÚ
œØØ[K™XXÛÛŽ–ØÞ˜\ÙJÛ[Ù[˜™XXÛÛ–ÌWJœØØ[KÞ—Kš[N›[NÂŸB™[˜Ý[Ûˆ\[™\›ÜÒ\˜›Ý\Š\™Ù]ÞÞ‹ØØ[J^ÂˆÛÛœÝY\Ú[™]È˜Ê
NÂˆ\›ÜÒ\˜›Ý\“Y\Ú
Y\ÚÞÞ‹ØØ[JNÂˆ\[™Ý™\šY]ÑÙ[ÛY]žJY\Ú\™Ù]JNÂŸB™[˜Ý[Ûˆ\[™]˜Q˜XØYJ\™Ù]ÞÞ‹ØØ[J^ÂˆÛÛœÝY\Ú[™]È˜Ê
NÂˆžJY\ÚYJNÂˆ\[™Ý™\šY]ÑÙ[ÛY]žJY\Ú\™Ù]ÞÞ‹ØØ[JNÂŸB™[˜Ý[Ûˆ\[™Ú]ØSÝ™\šY]Ê\™Ù]ÞÞŠHÂˆÛÛœÝY\Ú[™]È˜Ê
NÂˆZ[Ú]ØQšY[[Ù[
Y\ÚÞÞŠNÂˆ\[™Ý™\šY]ÑÙ[ÛY]žJY\Ú\™Ù]JNÂŸB™[˜Ý[Ûˆ\[™Ý™\šY]ÑÙ[ÛY]žJY\Ú\™Ù]ÞÞ‹ØØ[JHÂˆÛÛœÝÜ™Ø]˜[YOO˜[YOKŒÌLÌÌL‹ŽLŠ˜[YNŒKŒMJ“X]œÝÊ˜[YKKÌ‹
KKŒMNÂˆÛÛœÝÛÛÜœÏ[™]ÈX\

NÂˆ[˜Ý[ÛˆÚ[›™[
[™X\Š^ÂˆYŠXÛÛÜœËš\Ê[™X\ŠJXÛÛÜœËœÙ]
[™X\‹Ü™ØŠ[™X\ŠJNÂˆ™]\›ˆÛÛÜœË™Ù]
[™X\ŠNÂˆBˆ›ÜŠ]L™\^LÜY\Úœ›[™ÝÜ
ÏLË™\^
ÊÊ^ÂˆÛÛœÝÝ\™˜XÙO[Y\ÚšÖÝ™\^NÂˆÛÛœÝX]\šX[\Ý\™˜XÙOOOUKœÙXOÌNœÝ\™˜XÙOOOUK˜œšXÚÏÌÎœÝ\™˜XÙOOOUK˜™Y›ØÚÏÎNÂˆ\™Ù]œ\Ú
Þ
ÛY\ÚœÜJœØØ[KŒMŠÛY\ÚœÜ
ÌWJœØØ[KÞŠÛY\ÚœÜ
Ì—JœØØ[KˆY\Ú›–ÜKY\Ú›–Ü
ÌWKY\Ú›–Ü
Ì—KÚ[›™[
Y\Ú˜ÖÜJKÚ[›™[
Y\Ú˜ÖÜ
ÌWJKÚ[›™[
Y\Ú˜ÖÜ
Ì—JKX]\šX[
NÂˆBŸB‹ËÈ\˜ÚY[ÛÙÚXØ[	ˆ\ÝÜšXØ[HÜ›Ý[™YÑ™X[\ÛH[š[˜Ù[Y[È›ÜˆÝ\Ú\Ûˆ[™YÞ\‚‹ËÈ[^˜HÝ\œ›Ý[™[™ÜÈ\™HXÙYÝ]ÚYHH^XX›HÜšYÌ‹ŒMWHÌ‹ŒLHÛÈØ[ØXš[]K‹ËÈÛÜœË”ÜË[™X\šÙ\œÈ\™H™]™\ˆØœÝXÝY‚‚™[˜Ý[ÛˆZ[š[˜ÙY›YÜÝY™ŠK‹KÛÛÙÛÛÙYY
HÂˆÛÛœÝH
JNÂˆÛÛœÝÝÛ™HHYJ	ÈØÍY	ÊKœ›Ûž™HHYJ	ÈÎ™‰ÊKÛÛHYJ	ÈÙ˜Œ	ÊNÂˆÛÛœÝ™YHYJ	ÈÎXÌØL˜‰ÊKÜ™X[HHYJ	ÈÙM˜Ž	ÊNÂˆËÈÝ\YØ[™ÝÛ™HÛØÚÙ]Y\Ý[
Èœ›Ûž™HÝÙ\ˆÛÛ\‚ˆK˜›Þ
‹
KŠK
KŠK
ŽJKÝÛ™KK˜\Ú\ŠNÂˆK˜Þ[[™\Š
È
ŽJK‹
LŠK
ŠK
‹ŒŠKœ›Ûž™KK˜œ›Ûž™JNÂˆËÈÙY\ˆ›YÜÛHÚYÚ]Ú[Y˜[™ÂˆK˜Þ[[™\Š
È
ËŒ
K‹
ŠK
Œ
KH
ËŒ
KÛÛÙÛÛK˜\Ú\ŠNÂˆ›Üˆ
ÛÛœÝœ˜XÈÙˆËŒÎŽŽMJHÂˆK˜Þ[[™\Š
È
ˆœ˜XË‹
ŒÎHœ˜XÈ
ˆŒLŠK
ŒÎHœ˜XÈ
ˆŒLŠK
JKÛÛK˜œ›Ûž™JNÂˆBˆËÈÚ[Yš[šX[	ˆ›]\š[™È[\H[›˜[ˆK˜Þ[[™\Š
È‹
ŒÌŠK
ŒŠK
ŽJKÛÛK˜œ›Ûž™JNÂˆÛÛœÝÜH
ÈH
ŠK[ˆH
ËŠKH
K
NÂˆÛÛœÝ\ˆH
ÙYY	HˆOOHÈHˆLJH
ˆŒÍNÂˆÛÛœÝÛÛHÙYY	HˆOOHÈ™YˆÜ™X[NÂˆKœ]XY
ˆÞ
È
ŒŠKÜˆ
È
ŒJWKˆÞ
È
ŒŠH
È[‹ÜH
ŒÍJKˆ
È
ŒJH
È\—KˆÞ
È
ŒŠH
È[ˆ
ˆŽ‹ÜHH
ŒŠKˆ
È
ŒJH
È\ˆ
ˆŽKˆÞ
È
ŒŠKÜHˆ
È
ŒJWKˆÛÛÞÜˆH—KKœX˜›Bˆ
NÂŸB‚™[˜Ý[ÛˆZØ\Ø[šX[\˜ÚØ]JKÞÞ‹Ø]UËXÚËœšXÚËœšXÚÌ‹š[K\šÊHÂˆÛÛœÝÈH
Ø]UÊKH

KH
XÚÊNÂˆÛÛœÝ\˜ÚH
ˆ‹Üš[™ÒH
ˆŒÍ[•ÈHÈ
ˆŽÂˆËÈ\\ˆ\˜\]œšYÙHÜ[›š[™ÈHØ]HÝÙ\œÂˆK˜›Þ
Þ
È\˜ÚÞ‹
ˆŽL‹È
ˆKŒMK
ˆŒÍ‹œšXÚËK˜œšXÚËš[JNÂˆËÈÝš[™ØÛÝ\œÙ\È	ˆÝ\YØ\Ø[šX[ˆY\›ÛœÈÛˆÜÙˆHØ]ZÝ\ÙBˆK˜›Þ
ÞH
ˆ
ÈH
JKÞ‹
ÊKÈ
ˆKŒN
MJKš[KK˜œšXÚÊNÂˆÛÛœÝY\›ÛœÈHÎÂˆ›Üˆ
]HHÈHY\›ÛœÎÈJÊÊHÂˆÛÛœÝ^ˆHÞˆHÈ
ˆH
È
H
ÈJH
ˆÈÈY\›ÛœÎÂˆK˜›Þ
ÞH
ˆ
È^‹
ÍJK
KŒJK
ŽJKœšXÚÌ‹K˜œšXÚÊNÂˆK˜›Þ
ÞH
ˆ
È
È
ŽJK^‹
ÊK
ŒŠK
MJKš[KK˜œšXÚÊNÂˆBˆËÈ™XÙ\ÜÙY›[™X\˜ØYHšXÚ\ÈÛˆH\\ˆØ]H˜XØYBˆ›Üˆ
ÛÛœÝÈÙˆËLKWJHÂˆÛÛœÝžˆHÞˆ
ÈÈ
ˆÈ
ˆŒŽÂˆK˜›Þ
ÞH
ˆË
È\˜Ú
È
ŠKž‹
ŒÍJK
KÊK
ˆŒŒ‹œšXÚÌ‹K˜œšXÚÊNÂˆK˜›Þ
ÞH
ˆ
È\˜Ú
È
ŠKžˆH
ŽMJK
JK
JK
ˆŒKš[KK˜œšXÚÊNÂˆK˜›Þ
ÞH
ˆ
È\˜Ú
È
ŠKžˆ
È
ŽMJK
JK
JK
ˆŒKš[KK˜œšXÚÊNÂˆBˆËÈÙ[ZXÚ\˜Ý[\‹Ü\˜X›ÛXÈ\˜ÚÜ[™™[È	ˆY\˜][Y\ÜØYÙ]Ø^BˆÛÛœÝÙYÜÈHLÂˆ›Üˆ
]ÈHÈÈÙYÜÎÈÊÊÊHÂˆÛÛœÝLHX]”H
ˆÈÈÙYÜËLHHX]”H
ˆ
È
ÈJHÈÙYÜÎÂˆÛÛœÝŒHÞˆ
ÈX]˜ÛÜÊL
H
ˆ[•ËLH
ÈÜš[™Ò
ÈX]œÚ[ŠL
H
ˆ
\˜ÚHÜš[™Ò
NÂˆÛÛœÝŒHHÞˆ
ÈX]˜ÛÜÊLJH
ˆ[•ËLHH
ÈÜš[™Ò
ÈX]œÚ[ŠLJH
ˆ
\˜ÚHÜš[™Ò
NÂˆÛÛœÝˆHÞH
ˆ‹ˆHÞ
È
ˆŽÂˆËÈ˜][ÛÙ™š]ˆKœ]XY
Þ‹LŒKÞ‹LŒKÞ‹LKŒWKÞ‹LKŒWKœšXÚÌ‹ÙÞÞ—KK˜œšXÚÊNÂˆËÈÜ[™™[Ø[X›Ý™H\˜ÚÛˆÙ\Ý\›ˆ
Ú]KY˜XÚ[™ÊHœ›ÛˆKœ]XY
Þ‹LŒKÞ‹LKŒWKÞ‹
È\˜ÚŒWKÞ‹
È\˜ÚŒKœšXÚËÙÞ
È
È\˜ÚÞ—KK˜œšXÚÊNÂˆBˆËÈ›[šÚ[™ÈØ]HY\œÈ	ˆ™XÙ\ÜÙYœ›Ûž™K\ÝYY\šÈÜ[\ˆ›Üˆ
ÛÛœÝÈÙˆËLKWJHÂˆK˜›Þ
ÞÞˆ
ÈÈ
ˆ
[•È
ÈÈ
ˆŒLŠK
ˆŽL‹È
ˆŒ\˜ÚœšXÚÌ‹K˜œšXÚÊNÂˆK˜›Þ
ÞH
ˆ
ÈÜš[™ÒH
ŒÊKÞˆ
ÈÈ
ˆ
[•È
È
ŒÊJK
MJK
Ž
K
JKš[KK˜œšXÚÊNÂˆBˆKœ]XY
ˆÙÞ
È
ˆŒMKÞˆH[•È
ˆŽKˆÙÞ
È
ˆŒMKÞˆ
È[•È
ˆŽKˆÙÞ
È
ˆŒMK
È\˜Ú
ˆŽÞˆ
È[•È
ˆŽKˆÙÞ
È
ˆŒMK
È\˜Ú
ˆŽÞˆH[•È
ˆŽKˆ\šËÙÞH
È‹Þ—KK™\šÂˆ
NÂŸB‚™[˜Ý[ÛˆZ™X[Ú]Q]Z[Ê›Û™RYY[ÛŠHÂˆYˆ
›Û™RYOOH	Ù[\[[™WÚÚ[IÊHÂˆY[ÛŠØZ[ŠY\Ú˜\ÙJOO›Z[\[[™RÚ[JY\Ú‹Œ‹˜\ÙKKÜÝÛ™N‰ÈÙ˜Ž	ËÝÛ™LŽ‰ÈØŽNXÌ‰ËØ\][‰ÈÙXÌÎXIßJKŒ‹Œ‹[
Œ
KŽK˜[YN‰øàª8àë8àåxà¨xàìøàá¸à¨øàãxàk¸à«øàã8àè9ég¹«¯ûï"9í!LŒ0åÌÍH{ï"IËšY]ÎYKXZ[ŽYKŽ›

KZYÚ›
MJK›ÛÝ–Û
ŒJK
N
WK›ÛÝ]–Ì‹Œ‹[
Œ
KWK›ÛÝN‹KŒJNÂˆ™]\›ŽÂˆBˆYˆ
›Û™RYOOH	ÙÚ^˜WÜÜ[ž	ÊHÂˆËÈX]ÚHÛÛ\XÝ\œ˜XÙHY\Ú[ˆ˜]ÔÜ[ž\œ˜XÙK›ÝH]X]IÜÈØØ[K‚ˆY[ÛŠÞŽKÍ‹ŽŒLËÜ›Ý[™YKZ[›OO›Z™X[TÝ[JKKÍ‹ŒLËŒM
_JNÂˆ™]\›ŽÂˆBˆÛÛœÝÝÛ™HHYJ	ÈÙ˜ÌŽYIÊKÝÛ™LˆHYJ	ÈØ™˜MÙIÊK[YHHYJ	ÈÙMXÌ‰ÊNÂˆÛÛœÝÜ˜[š]HHYJ	ÈÍÙMMNIÊK\šÑÜ˜[š]HHYJ	ÈÍ‰ÊK˜\Ø[HYJ	ÈÌØÌÎLÍ‰ÊNÂˆÛÛœÝ]YHYJ	ÈØNMÍÌ‰ÊKÛÛHYJ	ÈÙXYIÊK\\ÈHYJ	ÈÌ™LÍÎ	ÊNÂˆÛÛœÝÛÛÙHYJ	ÈÍ™MLÌ	ÊKœ›Ûž™HHYJ	ÈÎM˜ŒÙIÊK[X™\ˆHYJ	ÈÙMØL™IÊNÂ‚ˆËÈKˆSQNˆÝ\YØ[™ÝÛ™H]X^Kš\œÝØ]\˜XÝÜ˜[š]H›Ý[\œËÙ\ÝÛÛÛ›˜YK˜Z˜[‰ÜÈÚ[ÜÚÂˆYˆ
›Û™RYOOH	Ü[YWÚ\Ú\ÉÈ›Û™RYOOH	Ü[YIÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆËÈÝ\YØ[™ÝÛ™H\Û[™[X˜[šÛY[Ø[\›Ý[™›Ü™XÛÝ\YÙBˆK˜›Þ
KKH
‹ŒŠKKŒ‹
KŒŠKLK
‹ŒÍJKÝÛ™L‹K˜\Ú\‹ÝÛ™JNÂˆK˜›Þ
MKKH
‹ŒŠKKŒ‹
KŒŠKLK
‹ŒÍJKÝÛ™L‹K˜\Ú\‹ÝÛ™JNÂˆK˜›Þ
ËKH
‹ŒŠKLKM‹‹
KŒŠK
‹ŒÍJKÝÛ™L‹K˜\Ú\‹ÝÛ™JNÂˆÛÛœÝ[\TÝ\HKœ›[™ÝÂˆËÈÙ\ÝÛÛÛ›˜YH
ˆØ[™ÝÛ™H\\\ÈÛÛ[[œÈ
È\˜Ú]˜]™H
È\˜\][Û™ÈÙ\Ý]X^JBˆ›Üˆ
]ÈHÈÈŽÈÊÊÊHÂˆÛÛœÝÞˆH‹
ÈÈ
ˆKMKÞHLKNÂˆK˜›Þ
ÞÞ‹
KŒÊK
KŒÊK
JKÝÛ™L‹K˜\Ú\ŠNÂˆK˜Þ[[™\ŠÞ
È
JKÞ‹

K
ŒÍŠK
ŠKLÝÛ™KËK˜\Ú\ŠNÂˆK˜Þ[[™\ŠÞ
È
KŒJKÞ‹
ŒÎ
K

K
ŽMJKL[YKËK˜\Ú\ŠNÂˆK˜›Þ
Þ
È
‹Œ
KÞ‹
KŒJK
KŒJK
ŒÍJKÝÛ™L‹K˜\Ú\ŠNÂˆBˆK˜›Þ
LKK
È
‹ŒÍJK‹ŒK
KŒŠK‹
ŽMJKÝÛ™KK˜\Ú\‹[YJNÂˆËÈÝÈ[\˜ÛÛ[[˜\ˆØÜ™Y[ˆØ[ÛˆÙ\Ý]X^BˆK˜›Þ
LKŽ‹ŒK
MJKŒ‹
KŠKÝÛ™L‹K˜\Ú\ŠNÂˆËÈ˜Z˜[‰ÜÈÚ[ÜÚÈÚ[ÝY]HÛˆX\Ý\›ˆÚÜ™H
LŒKKMŒŠBˆÛÛœÝÞHŒKKÞˆHŒ‹ÝÈH
MK
KÛH
ŒÊNÂˆK˜›Þ
ÞH
KŠKÞ‹ÝÈ
È

KÛ
È

K
KŽ
KÝÛ™L‹K˜\Ú\‹ÝÛ™JNÂˆ›Üˆ
]ˆHÈˆNÈŠÊÊHÂˆ›Üˆ
ÛÛœÝÞÙˆËLKWJHÂˆÛÛœÝÞHÞ
ÈÞ
ˆÝÈ
ˆÞˆHÞˆHÛ
ˆ
Èˆ
ˆÛ
ˆŒŒŽÂˆK˜Þ[[™\ŠÞ
È
ŒŠKÞ‹

K
ŠK

KLÝÛ™K‹K˜\Ú\ŠNÂˆK˜Þ[[™\ŠÞ
È
ŠKÞ‹

K
ÍŠK
KŒÊKL[YK‹K˜\Ú\ŠNÂˆK˜›Þ
Þ
È
KŽJKÞ‹
KŒŠK
KŒŠK
K
KÝÛ™L‹K˜\Ú\ŠNÂˆBˆBˆ›Üˆ
ÛÛœÝÞÙˆËLKWJHÂˆK˜›Þ
Þ
ÈÞ
ˆÝÈ
ˆ
È
ŒŠKÞ‹
JKÛ
ˆŽ
ŒŠKÝÛ™L‹K˜\Ú\ŠNÂˆK˜›Þ
Þ
ÈÞ
ˆÝÈ
ˆ
È
LKŒÊKÞ‹
K
KÛ
ˆŽM‹
KŒÊKÝÛ™KK˜\Ú\‹[YJNÂˆBˆ›Üˆ
ÛÛœÝÞˆÙˆËLKWJHÂˆK˜›Þ
Þ
È
LKŒÊKÞˆ
ÈÞˆ
ˆÛ
ˆÝÈ
ˆŽM‹
K
K
KŒÊKÝÛ™KK˜\Ú\‹[YJNÂˆBˆZ[\Qš[š\Ú
K[\TÝ\	øàåxà¨øàêxàª8àk¹b%ù§ìynâ¸àj8à«xàª¸à®xà«ÉÊNÂˆËÈš\œÝØ]\˜XÝÛ[ÛÝ\šËYÜ˜[š]H›Ý[\œÈ][™Èœ›ÛHHš[BˆÛÛœÝ›ØÚÜÈHÂˆËMKKK‹KŽKËMËŒ‹Œ‹ËŒK‹Œ—KËMŒ‹L‹Œ‹‹ŒKKˆÌKKLË‹ŒËKŒ×KÌLËŽL‹Ž‹‹K—KÌNKLKËŒ‹‹ŒKˆËNKKKŒ‹ËŽ‹—KÌ‹KL‹ŒŒ‹ŽBˆNÂˆ›Üˆ
ÛÛœÝÜžž‹œ‹šHÙˆ›ØÚÜÊHÂˆK˜Þ[[™\ŠžH
‹Œ
Kž‹œ‹œˆ
ˆŒ‹
‹Œ
H
ÈšK\šÑÜ˜[š]KžK˜™Y›ØÚÊNÂˆBˆ™]\›ˆÈZYÚˆ
LÊKš[Nˆ[NÂˆKˆˆËKŽˆKŽˆÜ›Ý[™ˆLˆJNÂˆB‚ˆËÈ‹ˆÐTTPTHÓÕUÓÕT•ˆ›ÜÙ\‰ÜÈšXÚY[Y\ÝÛ™H[˜ÛÜÝ\™HØ[	ˆ‹\Ú\YX‹TÙYØZ\›œÂˆËÈHÛÝ]ÛÝ\\È\ÙˆHÚ[™ÛH›ÜÙ\ˆ[˜ÛÜÝ\™H][ØØ[K‚‚ˆËÈËˆÒVHUPUNˆ˜\Ø[[ÜX\žH[\H]™[Y[ÚYH›Ø]\]YYØ[]ËØ]\Ù]Ø^HÝ\˜œÂˆYˆ
›Û™RYOOH	ÙÚ^˜WÜ]X]IÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆK˜›Þ
N‹HŒ‹‹KKŒ‹ŽŒN˜\Ø[K˜\Ú\ŠNÂˆ›Üˆ
]ÈHÈÈNÈÊÊÊHÂˆK˜›Þ
M‹ˆ
È
È	HŠH
ˆK
ÈŒKLH
ÈÈ
ˆK‹KŒKKŒKŒÍKÜ˜[š]KK™Ü˜[š]JNÂˆBˆ›Üˆ
]ÈHÈÈÈÊÊÊHÂˆK˜›Þ
‹Œˆ
ÈÈ
ˆKMKLKKKŒÎ‹ŒKˆ
È
È	HŠH
ˆŒ‹[YKK˜\Ú\‹ÝÛ™JNÂˆBˆK˜›Þ
NKK‹‹KŽKŽMKÝÛ™L‹K˜\Ú\‹[YJNÂˆ™]\›ˆÈZYÚˆ
ŠKš[Nˆ[NÂˆKˆˆËKŽˆKŽˆŒ‹Ü›Ý[™ˆLˆJNÂˆB‚ˆËÈˆÐT“RÈSUSŽˆØ™[\ÚÈ\È
]Ú\Ý]Õ][ÜÙHJKZ\œXHÚX[\\\ÈÛÛ[[œË[Y[›ÜÈÝ\˜œÂˆYˆ
›Û™RYOOH	ÚØ\›˜Z×Ø[][‰ÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆ›Üˆ
ÛÛœÝÞÙˆËLKWJHÂˆK˜›Þ
ÞÈL‹ŒˆˆMËŒ‹KŽ
‹ŠKLKŒ
ËJK]YK˜œšXÚËÝÛ™LŠNÂˆBˆ›Üˆ
ÛÛœÝÛÞÞ‹ÚHÙˆÖÍKŒ‹LM‹ŒŽKWKÌLLMKŒ‹ŒWJHÂˆÛÛœÝˆH
Ú
H
ˆŒNÂˆK™œ\Ý[JÞÞ‹‹‹ˆ
ˆŒ‹ˆ
ˆŒ‹
Ú
H
ˆŽLKÜ˜[š]KK™Ü˜[š]JNÂˆK™œ\Ý[JÞ
È
Ú
H
ˆŽLKÞ‹ˆ
ˆŒ‹ˆ
ˆŒ‹ŒKŒK
Ú
H
ˆŒKÛÛK˜œ›Ûž™JNÂˆBˆ›Üˆ
ÛÛœÝÞÙˆËLKWJHÂˆ›Üˆ
]ÈHÈÈÎÈÊÊÊHÂˆÛÛœÝÞHËH
ÈÞ
ˆ‹ÞˆHMËHHÈ
ˆ‹ŽÂˆK˜Þ[[™\ŠÞÞ‹
ŽMJK
Î
K
NKŒ
KLÝÛ™KËK˜\Ú\ŠNÂˆK˜Þ[[™\ŠÞ
È
NKŒ
KÞ‹
ŽŠK
KMJK
‹ŒŠKL[YKËK˜\Ú\ŠNÂˆBˆBˆ™]\›ˆÈZYÚˆ
Ì
Kš[Nˆ[NÂˆKˆˆËKŽˆMŽˆŽÜ›Ý[™ˆLˆJNÂˆB‚ˆËÈKˆÓÓHÓP“Îˆš[Hš]™\˜˜[šÈ\œ˜XÙKÚ\˜Ý[\ˆš[ÛY]\ˆÝÛ™HÙ[Ú[ˆÙ™™\š[™È[ÂˆYˆ
›Û™RYOOH	ÚÛÛ[ÛX›×Ý[\IÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆK˜›Þ
L‹H
KŽ
KKŒ
ËŠKLËŒ
‹ŒŠKÝÛ™L‹K˜\Ú\‹ÝÛ™JNÂˆÛÛœÝžHL‹žˆH‹ŒŽÂˆK˜Þ[[™\Šž
È
ŒŠKž‹
‹ŠK
‹JK
KŒÊKMÝÛ™KK˜\Ú\ŠNÂˆK˜Þ[[™\Šž
È
ŒJKž‹
KŽJK
KŽJK
KŒŽ
KM˜\Ø[K™\šÊNÂˆ›Üˆ
ÛÛœÝÞÙˆËLKWJHÂˆÛÛœÝÞHÞÈLKˆM‹Âˆ›Üˆ
ÛÛœÝÞˆÙˆÌËK‹KKŒJHÂˆK˜Þ[[™\ŠÞÞ‹
MJK
ŠK
KŒŠKLÝÛ™KÞ‹K˜\Ú\ŠNÂˆK˜Þ[[™\ŠÞ
È
KŒŠKÞ‹

K
Î
K
KŒ
KL[YKÞ‹K˜\Ú\ŠNÂˆBˆBˆ™]\›ˆÈZYÚˆ
ÊKš[Nˆ[NÂˆKˆˆËKŽˆKŽˆŒ‹Ü›Ý[™ˆLˆJNÂˆB‚ˆËÈ‹ˆS‘TNˆ\Ý›Û›ÛZXØ[\\ËÙÛÛÛÜ›šXÙHXØÙ[	ˆ]ÜˆÙ™™\š[™Èœ˜^šY\œÂˆYˆ
›Û™RYOOH	Ù[™\˜WÝ[\IÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆK˜›Þ
ËK
È
MŠK‹ŒË
ÍJK
JK
MJK\\ËK˜\Ú\ŠNÂˆK˜›Þ
ËK
È
MKŒŠK‹ŒË
ÍŽ
K
ÊK
ŒÌŠKÛÛK˜œ›Ûž™JNÂˆ›Üˆ
ÛÛœÝÞÙˆËLKWJHÂˆÛÛœÝžHÞÈLKŒˆˆM‹ŒŽÂˆ›Üˆ
ÛÛœÝžˆÙˆÍŽŒ—JHÂˆK˜›Þ
žž‹
KŒŠK
KŒŠK
JKÝÛ™L‹K˜\Ú\ŠNÂˆK˜Þ[[™\Šž
È
JKž‹
ŠK
MŠK
KŒJKœ›Ûž™Kž‹K˜œ›Ûž™JNÂˆK˜Þ[[™\Šž
È
KŠKž‹
ŠK
ŒŒŠK
ŒŽ
K[X™\‹ž‹KœX˜›JNÂˆBˆBˆ™]\›ˆÈZYÚˆ
MŠKš[Nˆ[NÂˆKˆˆËKŽˆŽˆŒ‹Ü›Ý[™ˆLˆJNÂˆB‚ˆËÈËˆÕTÒTÓˆUÐSˆ
\HØ\Ü˜JNˆ›[šÚ[™ÈØ\Ø[šX[ˆš\™KXœ˜^šY\ˆš\ÙÈ	ˆÝÈ˜ZÙYXœšXÚÈÛÝ\Ý\˜œÂˆYˆ
›Û™RYOOH	ØÝ\Ú\Û—Ú]Ø[‰ÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆ›Üˆ
ÛÛœÝÞˆÙˆËLKWJHÂˆÛÛœÝžˆHH
ÈÞˆ
ˆKŽÂˆK˜›Þ
Kž‹L‹Œ
KŒŠK
KŒÊK]YK˜œšXÚËÝÛ™LŠNÂˆK˜›Þ
Ë‹žˆHÞˆ
ˆŒ‹
KJK
KJK
ŠKÝÛ™L‹K˜\Ú\ŠNÂˆK˜Þ[[™\ŠË‹
È
ŠKžˆHÞˆ
ˆŒ‹

K
ŒÍJK
KŒŠKœ›Ûž™KÞ‹K˜œ›Ûž™JNÂˆK˜Þ[[™\ŠË‹
È
KŽ
KžˆHÞˆ
ˆŒ‹
Ž
K
LŠK
JKLœ›Ûž™KÞ‹K˜œ›Ûž™JNÂˆK˜Þ[[™\ŠË‹
È
‹ŒJKžˆHÞˆ
ˆŒ‹
ŠK
ŒM
K
JK[X™\‹Þ‹KœX˜›JNÂˆBˆ™]\›ˆÈZYÚˆ
ÊKš[Nˆ[NÂˆKˆˆËKŽˆKŽˆM‹Ü›Ý[™ˆLˆJNÂˆB‚ˆËÈˆSVS‘’PHÈT“ÔÈT“ÕTŽˆ[ÛÜ™Y[[š\ÝXÈY\˜Ú[Ú\È\Ú[™ÈÝ\™Y[Zš]™\”Ú\ˆYˆ
›Û™RYOOH	Ø[^[™šXIÈ›Û™RYOOH	Ü\›Ü×ØÛÝ\	ÊHÂˆY[ÛŠÂˆZ[ˆ
K
HOˆÂˆÛÛœÝÚ\ÈH›Û™RYOOH	Ø[^[™šXIÂˆÈÖËMËKNKŒMWKÌŒKKLLKM‹LWWBˆˆÖËNKKKKMKWKÌK‹ŒMLWWNÂˆ›Üˆ
ÛÛœÝÜÞÞ‹[‹\—HÙˆÚ\ÊHÂˆZš]™\”Ú\
KÞH
ŒMJKÞ‹[‹\ŠNÂˆBˆ™]\›ˆÈZYÚˆ
LJKš[Nˆ[NÂˆKˆˆËKŽˆKŽˆÌÜ›Ý[™ˆLˆJNÂˆBŸB‚‹ËÈKKKHÚ]H[Ù[È
ÚÙ]Ú˜XˆÐÈ–HÈÐÌØØ[œÈ[™™XÛÛœÝXÝ[ÛœÊHKKKB‹ËÈÚ[™ÝË”ÒUWÓSÑSÈHÛ[Ù[ÎžÚÙ^Nˆ‹‹Ø\ÜÙ]ËÛ[Ù[ËÚÙ^K™Ûˆˆ˜\ÙMKXÙ[Y[Î–Ë‹‹—KÜ™Y]ÎžË‹‹Ÿ_B‹ËÈHXÙ[Y[Z]\ˆ™\XÙ\ÈH˜[YY›ØÙY\˜[[Û[Y[
XÙYÛˆ]È[˜ÚÜ‹]ÈÝÛˆZYÚ
B‹ËÈÜˆÝ[™È][HÛÛÜ™[˜]\ÈÞŸKˆH›ØÙY\˜[[Û[Y[Ý^\Èš\ÚX›H[[H[Ù[\Â‹ËÈØYYÛÈHZ\ÜÚ[™ÈÜˆ˜Z[Y[Ù[™]™\ˆX]™\ÈHÛH[ˆHØÙ[™K‚˜ÛÛœÝZÚ]TÚYO[™]ÈX\

KZÚ]PØXÚO[™]ÈX\

NÂ™[˜Ý[ÛˆZÚ]TXÙ[Y[Ê›Û™RY
^ØÛÛœÝÏ]\[ÙˆÚ[™ÝÏH‰‰Ú[™ÝË”ÒUWÓSÑSÎÚYŠTßTËœXÙ[Y[Ê\™]\›ˆ×NÜ™]\›ˆËœXÙ[Y[Ë™š[\ŠOœž›Û™OOO^›Û™RY	‰”Ë›[Ù[É‰”Ë›[Ù[ÖÜ›[Ù[JNßB˜ÛÛœÝZØÐ˜\ÙOSØÎÂ“ØÏY[˜Ý[ÛŠ›Û™J^ÂˆÛÛœÝ[ZØÐ˜\ÙJ›Û™JK[ZÚ]TXÙ[Y[Ê›Û™I‰ž›Û™KšY
NÂˆYŠ\[ÙˆÚ[™ÝÏH‰‰œ‰‰œ‹š][\É‰ž›Û™JJÚ[™ÝË—×ÛZ[Û“˜[Y\ß
Ú[™ÝË—×ÛZ[Û“˜[Y\Ï^ßJJVÞ›Û™KšYO\‹š][\Ë™š[\Š]Oš]›˜[YJK›X\
]O–Ú]›˜[YK
Ú]žÑš^Y
ŠK
Ú]ž‹Ñš^Y
ŠWJNÂˆYŠ\›[™Ý\Ÿ\‹š][\Ê\™]\›ˆŽÂˆÛÛœÝ™XÜÏV×NÂˆ‹š][\Ï\‹š][\Ë›X\
]OžÂˆÛÛœÝ\™š[™
OOœKœ™\XÙI‰œKœ™\XÙOOOZ]›˜[YJNÂˆYŠ\
\™]\›ˆ]Âˆ™]\›ˆË‹‹š]Z[ŠKJOOžØÛÛœÝÚYO[™]È˜Ê
KÏZ]˜Z[
ÚYKKJ_ßNÜ™XÜËœ\Ú
ÜÚYKš]žŽš]ž‹N˜KZYÚ›ËšZYÚ]šZYÚLJNÜ™]\›ˆÎß_NÂˆJNÂˆZÚ]TÚYKœÙ]
›Û™KšYÜ™XÜßJNÂˆ™]\›ˆŽÂŸNÂ™[˜Ý[ÛˆZX]][
KŠ^ØÛÛœÝÏ[™]È\œ˜^JMŠNÙ›ÜŠ]ÏLØÏØÊÊÊY›ÜŠ]LÜÜŠÊÊ^Û]ÏLÙ›ÜŠ]ÏLÚÏÚÊÊÊ\ÊÏXVÚÊ
Ü—J˜–ØÊ
Ú×NÛÖØÊ
Ü—O\Îß\™]\›ˆÎßB™[˜Ý[ÛˆZ”ÊŠ^ÂˆYŠ‹›X]š^
\™]\›ˆ‹›X]š^œÛXÙJ
NÂˆÛÛœÝÞK‹×O[‹œ›Ý][ÛŸÌWKÜÞÞKÞ—O[‹œØØ[_ÌKKWKÝK—O[‹˜[œÛ][ÛŸÌNÂˆ™]\›ˆÊKLŠŠJžJÞŠžŠJJœÞ
ŠŠ
žJÞŠÊJJœÞ
ŠŠ
ž‹^JÊJJœÞ
ŠŠ
žK^ŠÊJJœÞK
KLŠŠ
ž
ÞŠžŠJJœÞK
ŠŠJžŠÞ
ÊJJœÞK
ŠŠ
žŠÞJÊJJœÞ‹
ŠŠJž‹^
ÊJJœÞ‹
KLŠŠ
ž
ÞJžJJJœÞ‹K‹WNÂŸB˜\Þ[˜È[˜Ý[ÛˆZ\œÙQÛŠYŠ^ÂˆÛÛœÝ[™]È]UšY]ÊYŠNÂˆYŠ‹™Ù]Z[ÌŠYJHOOLMÍÊ]›ÝÈ™]È\œ›ÜŠ››ÝHÓˆŠNÂˆ]Ù™LL‹œÛÛ[[š[[[ÂˆÚ[JÙ™Y‹˜ž]S[™Ý
^ØÛÛœÝ[Y‹™Ù]Z[ÌŠÙ™‹YJK\OY‹™Ù]Z[ÌŠÙ™ŠÍYJKÝ\[Ù™ŠÎÂˆYŠ\OOOLMLÍJZœÛÛR”ÓÓ‹œ\œÙJ™]È^XÛÙ\Š
K™XÛÙJ™]ÈZ[\œ˜^JY‹Ý\[ŠJJNÂˆ[ÙHYŠ\OOOLMMŠXš[XY‹œÛXÙJÝ\Ý\
Û[ŠNÂˆÙ™\Ý\
Û[ŽßBˆYŠZœÛÛŠ]›ÝÈ™]È\œ›ÜŠ‘ÓˆÚ]Ý]”ÓÓˆŠNÂˆÛÛœÝÓÓT^ÍLLŒ’[\œ˜^KLLŒN•Z[\œ˜^KLLŒŽ’[M\œ˜^KLLŒÎ•Z[M\œ˜^KLLN•Z[Ì\œ˜^KLLŽ‘›Ø]Ì\œ˜^_KÒV‘O^ÔÐÐSTŽŒK‘PÌŽŒ‹‘PÌÎŒË‘PÍPUŒMŸNÂˆÛÛœÝšY]ÜÏZœÛÛ‹˜Y™™\•šY]Üß×NÂˆ[˜Ý[ÛˆXØÙ\ÜÛÜŠJ^ÂˆÛÛœÝOZœÛÛ‹˜XØÙ\ÜÛÜœÖÚWKPÓÓTØK˜ÛÛ\Û™[\WKTÒV‘VØK\WK]šY]ÜÖØK˜Y™™\•šY]×KÝ][™]È
K˜ÛÝ[
›ŠNÂˆYŠK˜Y™™\•šY]ÏOO]›ÚY
\™]\›ˆØ\œ˜^N›Ý]Ú^™N›‹›Ü›X[^™YˆHXK››Ü›X[^™YXØÎ˜_NÂˆÛÛœÝ˜\ÙOJ‹˜ž]SÙ™œÙ]
JÊK˜ž]SÙ™œÙ]
KÝšYO]‹˜ž]TÝšY_Š•–UT×ÔT—ÑSSQS•ÂˆYŠÝšYOOO[Š•–UT×ÔT—ÑSSQS•
[Ý]œÙ]
™]È
š[‹˜\ÙKK˜ÛÝ[
›ŠJNÂˆ[Ù^ØÛÛœÝÜ˜Ï[™]È]UšY]Êš[ŠNØÛÛœÝÙ]^ÍLLŒˆ™Ù][‹LLŒNˆ™Ù]Z[‹LLŒŽˆ™Ù][Mˆ‹LLŒÎˆ™Ù]Z[Mˆ‹LLNˆ™Ù]Z[Ìˆ‹LLŽˆ™Ù]›Ø]ÌˆŸVØK˜ÛÛ\Û™[\WNÂˆ›ÜŠ]OLÙOK˜ÛÝ[ÙJÊÊY›ÜŠ]ÏLØÏŽØÊÊÊ[Ý]ÙJ›ŠØ×O\Ü˜ÖÙÙ]J˜\ÙJÙJœÝšYJØÊ•–UT×ÔT—ÑSSQS•YJNßBˆ™]\›ˆØ\œ˜^N›Ý]Ú^™N›‹›Ü›X[^™YˆHXK››Ü›X[^™YXØÎ˜_NÂˆBˆÛÛœÝ[XYÙ\ÏX]ØZ]›ÛZ\ÙK˜[

œÛÛ‹š[XYÙ\ß×JK›X\
\Þ[˜È[OOžÂˆž^ØÛÛœÝ]šY]ÜÖÚ[K˜Y™™\•šY]×K›Ø[™]È›ØŠÛ™]ÈZ[\œ˜^Jš[‹‹˜ž]SÙ™œÙ]‹˜ž]S[™Ý
WKÝ\Nš[K›Z[YU\_š[XYÙKÚœYÈŸJNÂˆ™]\›ˆ]ØZ]Ü™X]R[XYÙPš]X\
›Ø‹Ú[XYÙSÜšY[][ÛŽˆ››Û™H‹™[][\P[Nˆ››Û™HŸJNßXØ]Ú
\œŠ^Ü™]\›ˆ[ßBˆJJNÂˆÛÛœÝ^ØXÚO[™]ÈX\

NÂˆ[˜Ý[Ûˆ^\™JJ^ÂˆYŠOOO]›ÚYZœÛÛ‹^\™\ßZœÛÛ‹^\™\ÖÚWJ\™]\›ˆ[ÂˆYŠ^ØXÚKš\ÊJJ\™]\›ˆ^ØXÚK™Ù]
JNÂˆÛÛœÝZœÛÛ‹^\™\ÖÚWKÜ˜Ï]™^[œÚ[ÛœÉ‰™^[œÚ[ÛœË‘VÝ^\™WÝÙXœÝ™^[œÚ[ÛœË‘VÝ^\™WÝÙXœœÛÝ\˜ÙNœÛÝ\˜ÙK[YÏZ[XYÙ\ÖÜÜ˜×NÂˆ]^[[ÚYŠ[YÊ^Ý^[™]ÈšJ[YÊNÝ^˜ÛÛÜ”ÜXÙOQ]Ý^™›\OHLNÝ^Ü˜\Ï]^Ü˜\LYLÎÝ^˜[š\ÛÝ›ÜOMÝ^›™YYÕ\]OHLßBˆ^ØXÚKœÙ]
K^
NÜ™]\›ˆ^ÂˆBˆÛÛœÝX]ØXÚO[™]ÈX\

NÂˆ[˜Ý[ÛˆX]\šX[
J^ÂˆYŠX]ØXÚKš\ÊJJ\™]\›ˆX]ØXÚK™Ù]
JNÂˆÛÛœÝOZOOO]›ÚYÞßNšœÛÛ‹›X]\šX[ÖÚWK[Kœœ“Y][XÔ›ÝYÚ™\ÜßßK\‹˜˜\ÙPÛÛÜ‘˜XÝÜŸÌKKKWKX\]^\™J‹˜˜\ÙPÛÛÜ•^\™I‰œ‹˜˜\ÙPÛÛÜ•^\™Kš[™^
NÂˆÛÛœÝX][™]ÈÛŠÛX\›ÝYÚ™\ÜÎŒKY][™\ÜÎŒÚYN›K™ÝX›TÚYYÛÚN•š_JNÂˆX]˜ÛÛÜ‹œÙ]‘ÐŠ–ÌK–ÌWK–Ì—JNÂˆYŠK˜[S[ÙOOOH“PTÒÈŠ[X]˜[U\Ý[K˜[PÝ]Ù™ÏËNÂˆX]ØXÚKœÙ]
KX]
NÜ™]\›ˆX]ÂˆBˆÛÛœÝ›ÛÝ[™]ÈZK›Ý[™ÏVÌKÌKÌKÌLKÌLKÌLKÌKÙ[Û\ÏV×KX]Ï[™]ÈÙ]

NÛ]š\ÏLÂˆ[˜Ý[Ûˆ›ÙJšK\™[K\™[ØšŠ^ÂˆÛÛœÝZœÛÛ‹››Ù\ÖÛšWKØØ[[Z”ÊŠKÛÜ›[ZX]][
\™[KØØ[
KØš[™]ÈZNÂˆØš‹›X]š^]]Õ\]OHLNÛØš‹›X]š^™œ›ÛP\œ˜^JØØ[
NÜ\™[Øš‹˜Y
ØšŠNÂˆYŠ‹›Y\ÚOO]›ÚY
Y›ÜŠÛÛœÝˆÙˆœÛÛ‹›Y\Ú\ÖÛ‹›Y\ÚKœš[Z]]™\Ê^ÂˆYŠ‹›[ÙHOO]›ÚY	‰œ‹›[ÙHOOM
XÛÛ[YNÂˆÛÛœÝÏ[™]ÈÜÏXXØÙ\ÜÛÜŠ‹˜]šX]\Ë”ÔÒUSÓŠNÂˆËœÙ]]šX]JœÜÚ][Ûˆ‹™]È
ÜË˜\œ˜^KËÜË››Ü›X[^™Y
JNÂˆYŠ‹˜]šX]\Ë““Ô“PSOO]›ÚY
^ØÛÛœÝ›OXXØÙ\ÜÛÜŠ‹˜]šX]\Ë““Ô“PS
NÙËœÙ]]šX]J››Ü›X[‹™]È
›K˜\œ˜^KË›K››Ü›X[^™Y
JNßBˆYŠ‹˜]šX]\Ë•VÓÓÔ‘ÌOO]›ÚY
^ØÛÛœÝ]XXØÙ\ÜÛÜŠ‹˜]šX]\Ë•VÓÓÔ‘Ì
NÙËœÙ]]šX]J]ˆ‹™]È
]‹˜\œ˜^K‹]‹››Ü›X[^™Y
JNßBˆYŠ‹š[™XÙ\ÈOO]›ÚY
^ØÛÛœÝ^XXØÙ\ÜÛÜŠ‹š[™XÙ\ÊNÙËœÙ][™^
™]È
^˜\œ˜^KJJNÝš\ÊÏZ^˜\œ˜^K›[™ÝÌÎßY[ÙHš\ÊÏ\ÜË˜\œ˜^K›[™ÝÎNÂˆYŠ‹˜]šX]\Ë““Ô“PSOO]›ÚY
YË˜ÛÛ\]U™\^›Ü›X[Ê
NÂˆË˜ÛÛ\]P›Ý[™[™ÔÜ\™J
NÂˆÛÛœÝ[\ÜË˜XØË›Z[‹^\ÜË˜XØË›X^ÂˆYŠ[‰‰›^
Y›ÜŠ]ÏLØÏØÊÊÊ^ØÛÛœÝVØÉŒOÛ^ÌN›[–ÌKÉŒÛ^ÌWN›[–ÌWKÉÛ^Ì—N›[–Ì—WNÂˆ›ÜŠ]ÏLÚÏÎÚÊÊÊ^ØÛÛœÝ]ÛÜ›Ú×JœÌJÝÛÜ›Í
Ú×JœÌWJÝÛÜ›Î
Ú×JœÌ—JÝÛÜ›ÌLŠÚ×NØ›Ý[™ÖÚ×OSX]›Z[Š›Ý[™ÖÚ×KŠNØ›Ý[™ÖÌÊÚ×OSX]›X^
›Ý[™ÖÌÊÚ×KŠNß_BˆÛÛœÝX][X]\šX[
‹›X]\šX[
KY\Ú[™]ÈÝ
ËX]
NÂˆY\Ú˜Ø\ÝÚYÝÏHLÛY\Úœ™XÙZ]™TÚYÝÏHLÛY\Ú›˜[YOHœÚ]S[Ù[ŽÛØš‹˜Y
Y\Ú
NÙÙ[Û\Ëœ\Ú
ÊNÛX]Ë˜Y
X]
NÂˆBˆ›ÜŠÛÛœÝÈÙˆ‹˜Ú[™[Ÿ×J[›ÙJËÛÜ›ØšŠNÂˆBˆÛÛœÝØÏZœÛÛ‹œØÙ[™\ÏÚœÛÛ‹œØÙ[™\ÖÚœÛÛ‹œØÙ[™_NžÛ›Ù\ÎŠœÛÛ‹››Ù\ß×JK›X\

ËÊOOšÊ_NÂˆ›ÜŠÛÛœÝšHÙˆØË››Ù\ß×J[›ÙJšKÌKKKWK›ÛÝ
NÂˆ›ÛÝ\]SX]š^ÛÜ›
L
NÂˆ™]\›ˆÜ›ÛÝ›Ý[™Ëš\ËÙ[Û\ËX]Î–Ë‹‹›X]×_NÂŸB™[˜Ý[ÛˆZÚ]S[Ù[
Ù^J^ÂˆYŠZÚ]PØXÚKš\ÊÙ^JJ\™]\›ˆZÚ]PØXÚK™Ù]
Ù^JNÂˆÛÛœÝÜ˜Ï]Ú[™ÝË”ÒUWÓSÑSË›[Ù[ÖÚÙ^WNÂˆÛÛœÝ\›K×Š—ßÏÎŸ]NŠKË\Ý
Ü˜ÊOÜÜ˜Îˆ™]N›[Ù[ÙÛ‹Xš[˜\žNØ˜\ÙMŠÜÜ˜ÎÂˆÛÛœÝ›ØY™]Ú
\›
K[ŠOžÚYŠ\‹›ÚÊ]›ÝÈ™]È\œ›ÜŠ’ŠÜ‹œÝ]\ÊNÜ™]\›ˆ‹˜\œ˜^PY™™\Š
NßJK[ŠZ\œÙQÛŠNÂˆ›Ø‹˜Ø]Ú
\œOžØÛÛœÛÛKØ\›Š–ÜÚ]H[Ù[×H‹Ù^K\œ‰‰™\œ‹›Y\ÜØYÙJNÛZÚ]PØXÚK™[]JÙ^JNßJNÂˆZÚ]PØXÚKœÙ]
Ù^K›ØŠNÜ™]\›ˆ›ØŽÂŸB™[˜Ý[Ûˆ[Ý[Ú]S[Ù[Ê‹X]Ê^ÂˆÛÛœÝ[ZÚ]TXÙ[Y[Ê‹šY
KÙ[ZÚ]TÚYK™Ù]
‹šY
NÛZÚ]TÚYK™[]J‹šY
NÂˆYŠ\›[™Ý
\™]\›ŽÂˆÛÛœÝ[™›ÏZš[™›ßßK]JŠOOš[™›ËšZYÚ]Ú[™›ËšZYÚ]
ŠNŒÂˆÛÛœÝÝ]\Ï]Ú[™ÝË—×ÜÚ]S[Ù[Ý]\ß
Ú[™ÝË—×ÜÚ]S[Ù[Ý]\Ï^ßJNÂˆ›ÜŠÛÛœÝÙˆ
^ÂˆÛÛœÝ™XÏ\œ™\XÙOÜÙ	‰œÙœ™XÜË™š[™
Oœ‹œOO\
N›[ÂˆYŠœ™\XÙI‰ˆ\™XÊ^ÜÝ]\ÖÑ‹šY
ÈŽˆŠÜ›[Ù[OH››ËX[˜ÚÜˆŽØÛÛ[YNßBˆ]ÚYSY\Ú[[ÂˆYŠ™XÉ‰œ™XËœÚYKœ›[™Ý
^ÜÚYSY\Ú[™]ÈÝ
™XËœÚYK™Ù[ÛY]žJ
KX]Ë›[Û[Y[
NÜÚYSY\Ú˜Ø\ÝÚYÝÏHLÜÚYSY\Úœ™XÙZ]™TÚYÝÏHLÜÚYSY\Ú›˜[YOH›[Û[Y[ÈŽÚ™Ü›Ý\˜Y
ÚYSY\Ú
NßBˆÛÛœÝ^\™XÏÜ™XËž
Ê™
Nœž^\™XÏÜ™XËžŠÊ™Ÿ
Nœž‹^OJ™XÏÜ™XËžNš]
žžŠJJÊ™_
NÂˆÛÛœÝ\™Ù][
šZYÚ_
™XÏÜ™XËšZYÚÐžNŒL
JNÂˆÝ]\ÖÑ‹šY
ÈŽˆŠÜ›[Ù[OH›ØY[™ÈŽÂˆZÚ]S[Ù[
›[Ù[
K[ŠOOžÂˆYŠZ™Ü›Ý\œ\™[
^Ü™]\›ŽßBˆÛÛœÝ[K˜›Ý[™ËSX]›X^
YKM‹–ÍKX–ÌWJKÏ\œØØ[OÛ
œØØ[JN\™Ù]ÚÂˆÛÛœÝÝ]\[™]ÈZK[›™\[Kœ›ÛÝ˜ÛÛ™J
NÂˆ[›™\‹œÜÚ][Û‹œÙ]
J–ÌJØ–Ì×JKÌŠœËX–ÌWJœËJ–Ì—JØ–ÍWJKÌŠœÊNÚ[›™\‹œØØ[KœÙ]ØØ[\ŠÊNÂˆÝ]\‹œÜÚ][Û‹œÙ]
^^K^ŠNÛÝ]\‹œ›Ý][Û‹žOJœ›Ý_
J“X]”KÌNÛÝ]\‹›˜[YOHœÚ]S[Ù[ˆŠÜ›[Ù[ÂˆÝ]\‹˜Y
[›™\ŠNÚ™Ü›Ý\˜Y
Ý]\ŠNÂˆÝ]\ÖÑ‹šY
ÈŽˆŠÜ›[Ù[OHœÚÝÛˆŽÂˆYŠÚYSY\Ú	‰ˆ\šÙY\›ØÙY\˜[
\ÚYSY\Úš\ÚX›OHLNÂˆJK˜Ø]Ú


OOžÜÝ]\ÖÑ‹šY
ÈŽˆŠÜ›[Ù[OH™˜Z[YŽßJNÂˆBŸB‹ËÈKKKH[™Ú]H[Ù[ÈKKKBÚ[™ÝË“ZZŒÑ^ØÜ™X]S[™ØØ\N›Z[™ØØ\UšY]Ë\[™]˜Q˜XØYK\[™[\SÝ™\šY]Ë\[™Ú]ØSÝ™\šY]Ë\[™\›ÜÒ\˜›Ý\‹Ü™X]QšY[[™Ú[™N“Ì]XÝ]X[]N’š™\œÚ[ÛŽˆŒKŒŒŸNßJJ
NÂ‹ÊˆH[™YXÙ[œÙH[™›Ü›X][ÛŽ‚‚™YKØZ[Ý™YK˜ÛÜ™KšœÎ‚™YKØZ[Ý™YK›[Ù[KšœÎ‚ˆ

Š‚ˆ
ˆXÙ[œÙBˆ
ˆÛÜ\šYÚŒLLŒˆ™YKšœÈ]]ÜœÂˆ
ˆÔSXÙ[œÙKRY[YšY\ŽˆRUˆ
ŠB‚œÜÝ›ØÙ\ÜÚ[™ËØZ[Ú[™^šœÎ‚ˆ

Š‚ˆ
ˆÜÝ›ØÙ\ÜÚ[™È‹ŒÎKˆZ[Ý[ˆ›ÝˆHŒ‚ˆ
ˆÎ‹ËÙÚ]X‹˜ÛÛKÜ[™œËÜÜÝ›ØÙ\ÜÚ[™Âˆ
ˆÛÜ\šYÚŒMKLŒˆ˜[Ý[˜[ˆ°ïØÚ[‚ˆ
ˆXÙ[œÙH›X‚ˆ
ŠBŠ‹Â‚