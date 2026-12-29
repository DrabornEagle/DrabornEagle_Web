(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ir=`attached`,Co=1e3,ol=1001,ru=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=3200,mt=3201,ht=`srgb`,I=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function sn(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new B,pn=new dn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new V,hn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=St(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new B,er=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ol,i=ol,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Co:e.x-=Math.floor(e.x);break;case ol:e.x=e.x<0?0:1;break;case ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Co:e.y-=Math.floor(e.y);break;case ol:e.y=e.y<0?0:1;break;case ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var H=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new H(0,0,e,t),this.scissorTest=!1,this.viewport=new H(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new B,or=new U,sr=new B(0,0,0),cr=new B(1,1,1),lr=new B,ur=new B,dr=new B,fr=new U,pr=new dn,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new B,vr=new dn,yr=new U,br=new B,xr=new B,Sr=new B,Cr=new dn,wr=new B(1,0,0),Tr=new B(0,1,0),Er=new B(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new mr,r=new dn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new V}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new B(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=ui[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return _n.workingToColorSpace(mi.copy(this),e),Math.round(sn(mi.r*255,0,255))*65536+Math.round(sn(mi.g*255,0,255))*256+Math.round(sn(mi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=ht){_n.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=cn(di.h,fi.h,t),r=cn(di.s,fi.s,t),i=cn(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new W;W.NAMES=ui;var hi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new B,_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new B,Ei=new H,ea=new H,ta=new H,na=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gi.subVectors(r,t),_i.subVectors(n,t),vi.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(_i),s=gi.dot(vi),c=_i.dot(_i),l=_i.dot(vi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)!==null&&yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yi.x),s.addScaledVector(a,yi.y),s.addScaledVector(o,yi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ei.setScalar(0),ea.setScalar(0),ta.setScalar(0),Ei.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ei,i.x),a.addScaledVector(ea,i.y),a.addScaledVector(ta,i.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),_i.subVectors(e,t),gi.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),gi.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bi.subVectors(r,n),xi.subVectors(i,n),Ci.subVectors(e,n);let s=bi.dot(Ci),c=xi.dot(Ci);if(s<=0&&c<=0)return t.copy(n);wi.subVectors(e,r);let l=bi.dot(wi),u=xi.dot(wi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bi,a);Ti.subVectors(e,i);let f=bi.dot(Ti),p=xi.dot(Ti);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Si.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Si,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ra=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(aa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(aa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=aa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,aa):aa.fromBufferAttribute(r,t),aa.applyMatrix4(e.matrixWorld),this.expandByPoint(aa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,aa),aa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),ma.subVectors(this.max,pa),sa.subVectors(e.a,pa),ca.subVectors(e.b,pa),la.subVectors(e.c,pa),!va(_a,sa,ca,la,ma)))return!1;ua.subVectors(ca,sa),da.subVectors(la,ca),fa.subVectors(sa,la);let t=[0,-ua.z,ua.y,0,-da.z,da.y,0,-fa.z,fa.y,ua.z,0,-ua.x,da.z,0,-da.x,fa.z,0,-fa.x,-ua.y,ua.x,0,-da.y,da.x,0,-fa.y,fa.x,0];return va(t,sa,ca,la,ma)?(ha.crossVectors(ua,da),t=[ha.x,ha.y,ha.z],va(t,sa,ca,la,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,aa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(aa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ia=[new B,new B,new B,new B,new B,new B,new B,new B],aa=new B,oa=new ra,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=new B,_a=[1,0,0,0,1,0,0,0,1];function va(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ga.fromArray(e,a);let o=i.x*Math.abs(ga.x)+i.y*Math.abs(ga.y)+i.z*Math.abs(ga.z),s=t.dot(ga),c=n.dot(ga),l=r.dot(ga);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ya=new B,ba=new z,xa=0,Sa=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix4(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyNormalMatrix(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.transformDirection(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},Ca=class extends Sa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wa=class extends Sa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Sa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ta=new ra,Ea=new B,eo=new B,to=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ta.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ea,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(eo)),this.expandByPoint(Ea.copy(e.center).sub(eo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},no=0,ro=new U,io=new oi,ao=new B,oo=new ra,so=new ra,co=new B,lo=new B,uo=new B,fo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?wa:Ca)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ro.makeRotationFromQuaternion(e),this.applyMatrix4(ro),this}rotateX(e){return ro.makeRotationX(e),this.applyMatrix4(ro),this}rotateY(e){return ro.makeRotationY(e),this.applyMatrix4(ro),this}rotateZ(e){return ro.makeRotationZ(e),this.applyMatrix4(ro),this}translate(e,t,n){return ro.makeTranslation(e,t,n),this.applyMatrix4(ro),this}scale(e,t,n){return ro.makeScale(e,t,n),this.applyMatrix4(ro),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,oo.min),uo.addVectors(this.boundingBox.max,oo.max),this.boundingBox.expandByPoint(lo),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(oo.min),this.boundingBox.expandByPoint(oo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(oo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(oo.min,so.min),uo.addVectors(oo.max,so.max),oo.expandByPoint(lo),oo.expandByPoint(uo)):(oo.expandByPoint(so.min),oo.expandByPoint(so.max))}oo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)co.fromBufferAttribute(a,t),o&&(ao.fromBufferAttribute(e,t),co.add(ao)),r=Math.max(r,n.distanceToSquared(co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)co.fromBufferAttribute(e,t),co.normalize(),e.setXYZ(t,co.x,co.y,co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sa(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},po=new B,mo=new B,ho=new V,go=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=po.subVectors(n,t).cross(mo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(po),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ho.getNormalMatrix(e),r=this.coplanarPoint(po).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_o=0,vo=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new go().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yo=new B,bo=new B,xo=new B,So=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yo.copy(this.origin).addScaledVector(this.direction,t),yo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bo.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(bo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xo),o=So.dot(this.direction),s=-So.dot(xo),c=So.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bo).addScaledVector(xo,d),f}intersectSphere(e,t){if(e.radius<0)return null;yo.subVectors(e.center,this.origin);let n=yo.dot(this.direction),r=yo.dot(yo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wo=class extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},To=new U,Eo=new t,es=new to,ts=new B,ns=new B,rs=new B,is=new B,as=new B,os=new B,ss=new B,cs=new z,ls=new z,us=new z,ds=new H,fs=new H,ps=new B,ms=new B,K=class extends oi{constructor(e=new fo,t=new wo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ds.fromBufferAttribute(a[e],t),o?fs.addScaledVector(ds,r):fs.addScaledVector(ds.sub(n),r))}n.add(fs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(i),Eo.copy(e.ray).recast(e.near),es.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(es,ts)===null||Eo.origin.distanceToSquared(ts)>(e.far-e.near)**2)||(To.copy(i).invert(),Eo.copy(e.ray).applyMatrix4(To),(n.boundingBox===null||Eo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Eo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ns),e.getVertexAttribute(`position`,c,rs),e.getVertexAttribute(`position`,l,is);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ms.copy(s),ms.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ms);return c<n.near||c>n.far?null:{distance:c,point:ms.clone(),object:e}}(e,t,n,r,ns,rs,is,ps);if(u){let t=new B;na.getBarycoord(ps,ns,rs,is,t),i&&(e.getVertexAttribute(`uv`,s,cs),e.getVertexAttribute(`uv`,c,ls),e.getVertexAttribute(`uv`,l,us),u.uv=new z().addScaledVector(cs,t.x).addScaledVector(ls,t.y).addScaledVector(us,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cs),e.getVertexAttribute(`uv1`,c,ls),e.getVertexAttribute(`uv1`,l,us),u.uv1=new z().addScaledVector(cs,t.x).addScaledVector(ls,t.y).addScaledVector(us,t.z)),o&&(e.getVertexAttribute(`normal`,s,as),e.getVertexAttribute(`normal`,c,os),e.getVertexAttribute(`normal`,l,ss),u.normal=new B().addScaledVector(as,t.x).addScaledVector(os,t.y).addScaledVector(ss,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};na.getNormal(ns,rs,is,n.normal),u.face=n,u.barycoord=t}return u}var gs=new H,_s=new H,vs=new H,ys=new H,bs=new H,xs=new B,Ss=new to,Cs=new U,ws=new t,Ts=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ir,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ra),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xs),this.boundingBox.expandByPoint(xs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new to),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xs),this.boundingSphere.expandByPoint(xs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(r),e.ray.intersectsSphere(Ss)!==!1&&(Cs.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Cs),this.boundingBox===null||ws.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ws))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(bs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,bs),n.x=bs.x,n.y=bs.y,n.z=bs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new H,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_s.fromBufferAttribute(r.attributes.skinIndex,e),vs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gs.copy(t),t.set(0,0,0,0)):(gs.set(t.x,t.y,t.z,1),t.set(0,0,0)),gs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=vs.getComponent(e);if(r!==0){let i=_s.getComponent(e);ys.copy(gs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ys,r)}}return t.isVector4&&(t.w=gs.w),t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends oi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ec=class extends er{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tc=new U,nc=new U,rc=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:nc;tc.multiplyMatrices(i,t[r]),tc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ec(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new Es),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ic=class extends Sa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ac=new U,oc=new U,sc=[],cc=new ra,lc=new U,uc=new K,dc=new to,fc=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,lc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ra),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ac),cc.copy(e.boundingBox).applyMatrix4(ac),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new to),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ac),dc.copy(e.boundingSphere).applyMatrix4(ac),this.boundingSphere.union(dc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(uc.geometry=this.geometry,uc.material=this.material,uc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(n),e.ray.intersectsSphere(dc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ac),oc.multiplyMatrices(n,ac),uc.matrixWorld=oc,uc.raycast(e,sc);for(let e=0,n=sc.length;e<n;e++){let n=sc[e];n.instanceId=i,n.object=this,t.push(n)}sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pc=new to,mc=new z(.5,.5),hc=new B,gc=class{constructor(e=new go,t=new go,n=new go,r=new go,i=new go,a=new go){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pc)}intersectsSprite(e){return pc.center.set(0,0,0),pc.radius=.7071067811865476+mc.distanceTo(e.center),pc.applyMatrix4(e.matrixWorld),this.intersectsSphere(pc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hc.x=r.normal.x>0?e.max.x:e.min.x,hc.y=r.normal.y>0?e.max.y:e.min.y,hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_c=new U,vc=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gc),n[e].setFromProjectionMatrix(_c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yc=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bc=class extends er{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xc=class extends bc{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sc=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cc=class e extends fo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wc=class e extends fo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tc=class e extends fo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ec=class e extends fo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},el=class e extends Ec{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tl=class e extends fo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nl=class e extends fo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rl=class e extends fo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},il=class e extends fo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function al(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sl(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=al(e[n]);for(let e in r)t[e]=r[e]}return t}function sl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var ll={clone:al,merge:n},ul=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fl=class extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ul,this.fragmentShader=dl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=al(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends fl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ml=class extends vo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bl=class extends yl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends yl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=El(n,t,g,y,r);i[p]=wl(x,o,_,b,m)}return i}};function wl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function El(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var eu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vl(e.settings)&&(n.settings={inTangents:_l(e.settings.inTangents,Array),outTangents:_l(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vl(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vl(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}eu.prototype.ValueTypeName=``,eu.prototype.TimeBufferType=Float32Array,eu.prototype.ValueBufferType=Float32Array,eu.prototype.DefaultInterpolation=lt;var r=class extends eu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=ct,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};iu.prototype.ValueTypeName=`color`;var au=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`number`;var ou=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},su=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};su.prototype.ValueTypeName=`quaternion`,su.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends eu{constructor(e,t,n){super(e,t,n)}};cu.prototype.ValueTypeName=`string`,cu.prototype.ValueBufferType=Array,cu.prototype.DefaultInterpolation=ct,cu.prototype.InterpolantFactoryMethodLinear=void 0,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};lu.prototype.ValueTypeName=`vector`;var uu=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},du=class extends uu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new U,pu=new B,mu=new B,hu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new H(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(pu),mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gu=new B,_u=new dn,vu=new B,yu=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gu,_u,vu),vu.x===1&&vu.y===1&&vu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gu,_u,vu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gu,_u,vu),vu.x===1&&vu.y===1&&vu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gu,_u,vu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bu=new B,xu=new z,Su=new z,Cu=class extends yu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bu.x,bu.y).multiplyScalar(-e/bu.z),bu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bu.x,bu.y).multiplyScalar(-e/bu.z)}getViewSize(e,t){return this.getViewBounds(e,xu,Su),t.subVectors(Su,xu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wu=class extends hu{constructor(){super(new Cu(90,1,.5,500)),this.isPointLightShadow=!0}},Tu=class extends uu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Eu=class extends yu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends hu{constructor(){super(new Eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},td=class extends uu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},nd=class extends fo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},rd=-90,id=1,ad=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cu(rd,id,e,t);r.layers=this.layers,this.add(r);let i=new Cu(rd,id,e,t);i.layers=this.layers,this.add(i);let a=new Cu(rd,id,e,t);a.layers=this.layers,this.add(a);let o=new Cu(rd,id,e,t);o.layers=this.layers,this.add(o);let s=new Cu(rd,id,e,t);s.layers=this.layers,this.add(s);let c=new Cu(rd,id,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},od=class extends Cu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),cd=`[^\\[\\]\\.:\\/]`,ld=`((?:WC+[\\/:])*)`.replace(`WC`,cd),ud=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cd),dd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cd),fd=RegExp(`^`+ld+`([^\\[\\]:\\/]+)?`+ud+dd+`$`),pd=[`material`,`materials`,`bones`,`map`],md=[`__proto__`,`constructor`,`prototype`],hd=class{constructor(e,t,n){let r=n||gd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sd,``)}static parseTrackName(e){let t=fd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(md.includes(r)||md.includes(n.objectIndex)||md.includes(i)||md.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _d(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}gd.Composite=hd,gd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gd.prototype.GetterByBindingType=[gd.prototype._getValue_direct,gd.prototype._getValue_array,gd.prototype._getValue_arrayElement,gd.prototype._getValue_toArray],gd.prototype.SetterByBindingTypeAndVersioning=[[gd.prototype._setValue_direct,gd.prototype._setValue_direct_setNeedsUpdate,gd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_array,gd.prototype._setValue_array_setNeedsUpdate,gd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_arrayElement,gd.prototype._setValue_arrayElement_setNeedsUpdate,gd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_fromArray,gd.prototype._setValue_fromArray_setNeedsUpdate,gd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},bd=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cc(5,5,5),i=new fl({name:`CubemapFromEquirect`,uniforms:al(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ad(1,10,null),this._boxMesh=new K(new Cc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sd(e,t,n){return new bd(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function Cd(e,t,n){return new fl({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wd(e){return Cd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Td(e){return Cd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ed=256,ef=256,tf=512,nf=class{constructor(e){this._cubeMapGenerator=new xd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),Ed),o=Math.min(2*a,ef),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sd(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),ef),tf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},rf={basic:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:n([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:n([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:n([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:n([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:n([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:n([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:n([J.common,J.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:n([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};rf.physical={uniforms:n([rf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var af={r:0,b:0,g:0},of=new U,sf=new V;sf.set(-1,0,0,0,1,0,0,0,1);function cf(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new nf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(af,cl(e)),n.buffers.color.setClear(af.r,af.g,af.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new Cc(1,1,1),new fl({name:`BackgroundCubeMaterial`,uniforms:al(rf.backgroundCube.uniforms),vertexShader:rf.backgroundCube.vertexShader,fragmentShader:rf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(of.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sf),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new tl(2,2),new fl({name:`BackgroundMaterial`,uniforms:al(rf.background.uniforms),vertexShader:rf.background.vertexShader,fragmentShader:rf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function lf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function uf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function df(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ff(e){let t=this,n=null,r=0,i=!1,a=!1,o=new go,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pf=256,mf=3,hf=20,gf=256,_f=16,vf=3,yf=new B,bf=new W,xf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bf));let h=new ad(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sd(e,!1,!1),n=Math.log2(e)-mf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gf}u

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
	`),this._integrationMaterial=Cd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_f);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Sf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?wa:Ca)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ef(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function ep(e,t,n){let r=new WeakMap,i=new H;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new rr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var np={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rp(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new Eu(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bc(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=np[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ip=new er,ap=new bc(1,1),op=new xc(1),sp=new rr,cp=new e,lp=new yc,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function hp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=up[i];if(a===void 0&&(a=new Float32Array(i),up[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _p(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vp(e,t){let n=dp[t];n===void 0&&(n=new Int32Array(t),dp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gp(n,t))return;e.uniform2fv(this.addr,t),_p(n,t)}}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gp(n,t))return;e.uniform3fv(this.addr,t),_p(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gp(n,t))return;e.uniform4fv(this.addr,t),_p(n,t)}}function Cp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_p(n,t)}else{if(gp(n,r))return;mp.set(r),e.uniformMatrix2fv(this.addr,!1,mp),_p(n,r)}}function wp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_p(n,t)}else{if(gp(n,r))return;pp.set(r),e.uniformMatrix3fv(this.addr,!1,pp),_p(n,r)}}function Tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_p(n,t)}else{if(gp(n,r))return;fp.set(r),e.uniformMatrix4fv(this.addr,!1,fp),_p(n,r)}}function Ep(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gp(n,t))return;e.uniform2iv(this.addr,t),_p(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gp(n,t))return;e.uniform3iv(this.addr,t),_p(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gp(n,t))return;e.uniform4iv(this.addr,t),_p(n,t)}}function rm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gp(n,t))return;e.uniform2uiv(this.addr,t),_p(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gp(n,t))return;e.uniform3uiv(this.addr,t),_p(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gp(n,t))return;e.uniform4uiv(this.addr,t),_p(n,t)}}function sm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sm(ap):ip,n.setTexture2D(t||a,i)}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cp,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sm(op):lp,n.setTextureCube(t||a,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sp,i)}function fm(e,t){e.uniform1fv(this.addr,t)}function pm(e,t){let n=hp(t,this.size,2);e.uniform2fv(this.addr,n)}function mm(e,t){let n=hp(t,this.size,3);e.uniform3fv(this.addr,n)}function hm(e,t){let n=hp(t,this.size,4);e.uniform4fv(this.addr,n)}function gm(e,t){let n=hp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _m(e,t){let n=hp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vm(e,t){let n=hp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ym(e,t){e.uniform1iv(this.addr,t)}function bm(e,t){e.uniform2iv(this.addr,t)}function xm(e,t){e.uniform3iv(this.addr,t)}function Sm(e,t){e.uniform4iv(this.addr,t)}function Cm(e,t){e.uniform1uiv(this.addr,t)}function wm(e,t){e.uniform2uiv(this.addr,t)}function Tm(e,t){e.uniform3uiv(this.addr,t)}function Em(e,t){e.uniform4uiv(this.addr,t)}function eh(e,t,n){let r=this.cache,i=t.length,a=vp(n,i),o;gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sm(ap):ip;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function th(e,t,n){let r=this.cache,i=t.length,a=vp(n,i);gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cp,a[e])}function nh(e,t,n){let r=this.cache,i=t.length,a=vp(n,i),o;gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sm(op):lp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rh(e,t,n){let r=this.cache,i=t.length,a=vp(n,i);gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sp,a[e])}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return yp;case 35664:return bp;case 35665:return xp;case 35666:return Sp;case 35674:return Cp;case 35675:return wp;case 35676:return Tp;case 5124:case 35670:return Ep;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return rm;case 36294:return im;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return hm;case 35674:return gm;case 35675:return _m;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return bm;case 35668:case 35672:return xm;case 35669:case 35673:return Sm;case 5125:return Cm;case 36294:return wm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return eh;case 35679:case 36299:case 36307:return th;case 35680:case 36300:case 36308:case 36293:return nh;case 36289:case 36303:case 36311:case 36292:return rh}}(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function ch(e,t){e.seq.push(t),e.map[t.id]=t}function lh(e,t,n){let r=e.name,i=r.length;for(sh.lastIndex=0;;){let a=sh.exec(r),o=sh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ch(n,l===void 0?new ih(s,e,t):new ah(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oh(s),ch(n,e)),n=e}}}var uh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fh=37297,ph=0,mh=new V;function hh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var gh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_h=new B;function vh(e){return e!==``}function yh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(e){return e.replace(xh,Ch)}function Ch(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sh(n)}var wh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(e){return e.replace(wh,Eh)}function Eh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function eg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var tg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ng={302:`ENVMAP_MODE_REFRACTION`},rg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ig(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return tg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ng[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:rg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vh).join(`
`)).length>0&&(g+=`
`)):(h=[eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vh).join(`
`),g=[eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gh[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(mh,_n.workingColorSpace,e);let t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(_h),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_h.x.toFixed(4)}, ${_h.y.toFixed(4)}, ${_h.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vh).join(`
`)),o=Sh(o),o=yh(o,n),o=bh(o,n),s=Sh(s),s=yh(s,n),s=bh(s,n),o=Th(o),s=Th(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dh(i,i.VERTEX_SHADER,v),x=dh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=hh(i,b,`vertex`),n=hh(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new uh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ph++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ag=0,og=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sg(e),t.set(e,n)),n}},sg=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function cg(e,t,n,r,i,a){let o=new hr,s=new og,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rf[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rf[t];n=ll.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ig(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function lg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ug(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ug),r.length>1&&r.sort(t||dg),i.length>1&&i.sort(t||dg)}}}function pg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fg,e.set(t,[i])):n>=r.length?(i=new fg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function mg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new W};break;case`SpotLight`:n={position:new B,direction:new B,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var hg=0;function gg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _g(e){let t=new mg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(gg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=hg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function vg(e){let t=new _g(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function yg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vg(e),t.set(n,[a])):r>=i.length?(a=new vg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`,Sg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Cg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],wg=new U,Tg=new B,Eg=new B;function e_(e,t,n){let r=new gc,a=new z,o=new z,c=new H,l=new hl,u=new gl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:bg,fragmentShader:xg}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new fo;y.setAttribute(`position`,new Sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new bc(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new bd(a.x),p.map.depthTexture=new xc(a.x,h)):(p.map=new nr(a.x,a.y),p.map.depthTexture=new bc(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tg.setFromMatrixPosition(d.matrixWorld),e.position.copy(Tg),Eg.copy(e.position),Eg.add(Sg[t]),e.up.copy(Cg[t]),e.lookAt(Eg),e.updateMatrixWorld(),n.makeTranslation(-Tg.x,-Tg.y,-Tg.z),wg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(wg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t_(e,t){let n=new function(){let t=!1,n=new H,r=null,i=new H(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new H().fromArray(ne),N=new H().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n_(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new z,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):St(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[Co]:e.REPEAT,[ol]:e.CLAMP_TO_EDGE,[ru]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_d(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_d(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function r_(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,o_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fl({vertexShader:i_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s_=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new o_,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new z,O=null,k=null,A=new Cu;A.viewport=new H;let te=new Cu;te.viewport=new H;let j=[A,te],M=new od,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new bc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new vd;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new Cu,o.layers.enable(n),o.viewport=new H,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Sc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},c_=new U,l_=new V;l_.set(-1,0,0,0,1,0,0,0,1);function u_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function d_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p_=null,m_=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new H,ge=new H,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new H(0,0,be,xe),Ee=new H(0,0,be,xe),et=!1,tt=new gc,nt=new vc,rt=!1,it=!1,at=new U,ot=new B,st=new H,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,gt,_t,vt,yt,bt,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,V,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}z()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,V,!1),R(`WebGLRenderer: `+e.message),e}function z(){ft=new Cf(P),ft.init(),cn=new r_(P,ft),pt=new df(P,ft,e,cn),F=new t_(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new Ef(P),I=new lg,gt=new n_(P,ft,F,I,pt,cn,mt),_t=new Sf(N),vt=new yd(P),ln=new lf(P,vt),yt=new wf(P,vt,mt,ln),bt=new tp(P,yt,vt,ln,mt),an=new ep(P,pt,gt),tn=new ff(I),Ct=new cg(N,_t,ft,pt,ln,tn),Tt=new u_(N,I),Et=new pg,en=new yg(ft),rn=new cf(N,_t,F,bt,S,c),nn=new e_(N,bt,pt),un=new d_(P,mt,pt,F),on=new uf(P,ft,mt),sn=new Tf(P,ft,mt),mt.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(ie=new rp(C,t.width,t.height,o,r,i));let dn=new s_(N,P);function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;z(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function V(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,V,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),ln.dispose(),un.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):er(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(p_===null&&(p_=new ec(f_,16,16,k,_),p_.name=`DFG_LUT`,p_.minFilter=s,p_.magFilter=s,p_.wrapS=ol,p_.wrapT=ol,p_.generateMipmaps=!1,p_.needsUpdate=!0),p_)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}uh.upload(P,tr(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uh.upload(P,tr(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new vd;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?bn.stop():bn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,xt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,N.sortObjects)}xn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(j,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&rn.render(e),Sn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},Y={uTime:{value:0},uWind:{value:new B(1,0,.4)},uGust:{value:.5},uFlat:{value:0},uFocus:{value:new B},uCamBack:{value:0},uFogCol:{value:new W(`#9fc4c8`)},uFogSun:{value:new W(`#ffd9a0`)},uFogRange:{value:new H(30,520,0,40)},uSunDir:{value:new B(.4,.7,.3).normalize()},uSunCol:{value:new W(1,1,1)},uWet:{value:0},uSnow:{value:0},uDetail:{value:null},uDetailN:{value:null},uDetailOn:{value:0},uNight:{value:0},uToCam:{value:new H(0,1,0,0)}},h_=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
`,g_=h_,__=`
uniform vec3 uFogCol,uFogSun,uSunDir;uniform vec4 uFogRange;uniform float uCamBack;
vec3 dbcFog(vec3 col,vec3 wp){
 vec3 v=wp-cameraPosition;float L=length(v);vec3 dir=v/max(L,.001);
 float d=max(0.,L-uCamBack-uFogRange.x);
 float f=1.-exp(-pow(d/uFogRange.y,1.35));
 float hf=exp(-max(wp.y-uFogRange.z,0.)/uFogRange.w);
 f=clamp(f+(1.-f)*hf*.5*(1.-exp(-d/uFogRange.y*1.6)),0.,1.);
 float s=pow(max(dot(dir,uSunDir),0.),6.);
 return mix(col,mix(uFogCol,uFogSun,s*.75),f);
}`,v_=e=>`if(uToCam.w>.01){vec3 cv=vWPos-uFocus;float al=dot(cv,uToCam.xyz);float pr=length(cv-uToCam.xyz*al);float cw=uToCam.w*(1.+max(al,0.)*.5*step(uToCam.w,1.)+${(e-1).toFixed(2)}*step(1.,uToCam.w));float k=smoothstep(cw,cw*.5,pr)*smoothstep(.5,1.6,al);if(uToCam.w<1.)k=max(k,smoothstep(4.4,2.6,distance(vWPos,cameraPosition)));if(k>.0&&h12(floor(gl_FragCoord.xy)+.5)<k*1.05)discard;}`;function y_(e,t={}){let n=t.uniforms||{};return e.fog=!1,e.onBeforeCompile=r=>{for(let e in Y)r.uniforms[e]=Y[e];Object.assign(r.uniforms,n),e.userData.shader=r,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;uniform float uTime,uGust,uFlat;uniform vec3 uWind,uFocus;${t.vPars||``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${t.vNormal||``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vBegin||``}`).replace(`#include <project_vertex>`,`${t.vSkinned||``}
#include <project_vertex>

        vec4 dbcW=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        dbcW=instanceMatrix*dbcW;
        #endif
        vWPos=(modelMatrix*dbcW).xyz;${t.vEnd||``}`);let i=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;uniform float uTime,uFlat,uWet,uSnow,uNight;uniform vec3 uFocus,uSunCol;uniform vec4 uToCam;${h_}${__}${t.fPars||``}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
${t.cut?v_(t.cut):``}${t.fStart||``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.fColor||``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.fNormal||``}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
${t.fAO||``}`).replace(`#include <opaque_fragment>`,`${t.fOut||``}
#include <opaque_fragment>
gl_FragColor.rgb=dbcFog(gl_FragColor.rgb,vWPos);`);t.fRough&&(i=i.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${t.fRough}`)),t.fMetal&&(i=i.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
${t.fMetal}`)),t.fEmis&&(i=i.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${t.fEmis}`)),r.fragmentShader=i,t.after?.(r)},e.customProgramCacheKey=()=>`dbc`+(t.key||``)+(t.cut?`c`:``)+(e.userData.key||``),e}var b_={dusuk:{dpr:1,shadow:1024,msaa:0,bloom:4,ssao:!1,rays:!1,normals:!1,grass:5200,propR:190,midR:60,nearR:16,terrainRange:.7,terrainShadow:!1,clouds:0},orta:{dpr:1.25,shadow:1536,msaa:0,bloom:5,ssao:!1,rays:!0,normals:!0,grass:15e3,propR:300,midR:90,nearR:24,terrainRange:.85,clouds:1},yuksek:{dpr:1.6,shadow:2048,msaa:4,bloom:5,ssao:!0,rays:!0,normals:!0,grass:34e3,propR:430,midR:125,nearR:34,terrainRange:1.1,clouds:1},ultra:{dpr:2,shadow:4096,msaa:4,bloom:6,ssao:!0,rays:!0,normals:!0,grass:72e3,propR:620,midR:170,nearR:52,terrainRange:1.5,clouds:1}},x_=`varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,S_=class{constructor(e,t=`orta`){let n=this.r=new m_({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1,preserveDrawingBuffer:!1});n.toneMapping=0,n.outputColorSpace=I,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1,this.r.debug.checkShaderErrors=!1,this.canvas=e,this.scene=new hi,this.tier=t,this.q={...b_[t]},this.scale=1,this.sun=new td(`#fff`,3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.045,this.scene.add(this.sun,this.sun.target),this.hemi=new du(`#bfe4ee`,`#6b6a4a`,1.2),this.scene.add(this.hemi);let r=new fo;r.setAttribute(`position`,new G([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new K(r),this.tri.frustumCulled=!1,this.qs=new hi,this.qs.add(this.tri),this.qc=new yu,this.fxu={uShift:{value:0},uShiftDir:{value:1},uInk:{value:0},uTilt:{value:0},uVig:{value:.32},uSat:{value:1.1},uHurt:{value:0},uExp:{value:1},uTintC:{value:new W(1,1,1)},uFlash:{value:new H(1,1,1,0)},uRay:{value:0},uLow:{value:0}},this.build(),this.applyTier(t),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.onLost?.()})}M(e,t){return new fl({vertexShader:x_,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})}build(){let e=this.fxu,t={value:new z},n={value:null};this.mDown=this.M(`uniform sampler2D t;uniform vec2 px;uniform float th;varying vec2 vUv;vec3 s(vec2 o){return min(texture2D(t,vUv+o*px).rgb,vec3(24.));}void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.75,th*1.6,l);}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:t,th:{value:0}}),this.mUp=this.M(`uniform sampler2D t,b;uniform vec2 px;uniform float k;varying vec2 vUv;void main(){vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(t,vUv+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(texture2D(b,vUv).rgb+c*k,1.);}`,{t:{value:null},b:{value:null},px:t,k:{value:1}}),this.mAO=this.M(`uniform highp sampler2D d;uniform mat4 ip;uniform vec2 px;uniform float R,H;varying vec2 vUv;${g_}vec3 P(vec2 u){vec4 p=ip*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);return p.xyz/p.w;}
      void main(){float z=texture2D(d,vUv).r;if(z>=1.){gl_FragColor=vec4(1.);return;}vec3 p=P(vUv);vec3 a=P(vUv+vec2(px.x,0.))-p,a2=p-P(vUv-vec2(px.x,0.)),b=P(vUv+vec2(0.,px.y))-p,b2=p-P(vUv-vec2(0.,px.y));a=abs(a.z)<abs(a2.z)?a:a2;b=abs(b.z)<abs(b2.z)?b:b2;vec3 n=normalize(cross(a,b));float r0=R*H;float an=h12(gl_FragCoord.xy)*6.28;float o=0.;
      for(int i=0;i<9;i++){float f=(float(i)+.6)/9.;float g=an+float(i)*2.4;vec2 q=vUv+vec2(cos(g),sin(g)*1.6)*r0*f;vec3 v=P(q)-p;float l=length(v);o+=max(0.,dot(n,v)/(l+.001)-.08)*smoothstep(R*1.6,R*.2,l);}
      gl_FragColor=vec4(vec3(clamp(1.-o/9.*2.3,0.,1.)),1.);}`,{d:{value:null},ip:{value:new U},px:{value:new z},R:{value:.9},H:{value:.1}}),this.mRay=this.M(`uniform sampler2D t;uniform vec2 sp;varying vec2 vUv;${g_}void main(){vec2 d=(sp-vUv)/26.;vec2 u=vUv+d*h12(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<24;i++){u+=d;c+=texture2D(t,u).rgb*w;w*=.95;}gl_FragColor=vec4(c/14.,1.);}`,{t:{value:null},sp:{value:new z}}),this.mOut=this.M(`uniform sampler2D t,b,ao,ray;uniform highp sampler2D d;uniform vec2 px;uniform vec3 uTintC;uniform vec4 uFlash;uniform float uShift,uShiftDir,uInk,uTilt,uVig,uSat,uHurt,uExp,uRay,uLow,uAo,uTime,uNear,uFar,uBl;varying vec2 vUv;${g_}
      float L(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*uNear*uFar/(uFar+uNear-z*(uFar-uNear));}
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      vec2 cell(vec2 p,out float e){vec2 i=floor(p),f=fract(p),mg=vec2(0.);float m=9.,m2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h12(i+g),h12(i+g+71.));float q=dot(g+o-f,g+o-f);if(q<m){m2=m;m=q;mg=i+g;}else if(q<m2)m2=q;}e=sqrt(m2)-sqrt(m);return mg;}
      void main(){vec2 u=vUv;vec3 add=vec3(0.);float ca=.0;
       if(uShift>.001){float ar=px.y/px.x;vec2 q=(u-.5)*vec2(ar,1.);float e;vec2 id=cell(q*5.5+3.,e);float h=h12(id+9.);float s=sin(uShift*3.14159);float wv=smoothstep(0.,.35,uShift*1.5-length(q)*.55);float k=s*wv;
        vec2 o=(vec2(h12(id),h12(id+5.))-.5)*.16*k;float a=(h-.5)*.7*k;vec2 c2=u-.5+o;c2*=vec2(ar,1.);c2=mat2(cos(a),-sin(a),sin(a),cos(a))*c2;c2/=vec2(ar,1.);u=c2*(1.-.12*k*h)+.5;ca=.0055*k;float ed=smoothstep(.055,.0,e)*k;add=mix(vec3(.25,1.,.82),vec3(1.,.6,.2),h)*ed*2.2+vec3(.5,1.,.9)*pow(h,8.)*k*.35;}
       ca+=uHurt*.004;vec3 c;if(ca>.0002){c=vec3(texture2D(t,u+vec2(ca,0.)).r,texture2D(t,u).g,texture2D(t,u-vec2(ca,0.)).b);}else c=texture2D(t,u).rgb;
       if(uAo>.5){float a=0.;vec2 q=px*1.5;a=(texture2D(ao,u+q*vec2(1,1)).r+texture2D(ao,u+q*vec2(-1,1)).r+texture2D(ao,u+q*vec2(1,-1)).r+texture2D(ao,u-q).r+texture2D(ao,u).r)/5.;c*=mix(vec3(1.),vec3(a)*vec3(1.,.98,1.04)+vec3(.06,.04,.05)*(1.-a),.85);}
       vec3 bl=texture2D(b,u).rgb;if(uTilt>.01){float k=smoothstep(.26,.6,abs(vUv.y-.46))*uTilt*.8;c=mix(c,(texture2D(t,u+px*vec2(2.2,1.)*k*2.).rgb+texture2D(t,u-px*vec2(1.,2.2)*k*2.).rgb+texture2D(t,u+px*vec2(-2.,1.7)*k*2.).rgb+texture2D(t,u+px*vec2(1.5,-2.)*k*2.).rgb)*.25,k);}
       if(uInk>.01){float z=L(u);float w=1.25;float g=abs(L(u+vec2(px.x*w,0.))+L(u-vec2(px.x*w,0.))-2.*z)+abs(L(u+vec2(0.,px.y*w))+L(u-vec2(0.,px.y*w))-2.*z);float ink=smoothstep(.4,1.5,g)*smoothstep(260.,60.,z-uNear);c*=1.-ink*uInk*.78;float l=dot(c,vec3(.3,.6,.1));float st=floor(pow(l,.6)*7.+.5)/7.;c*=mix(1.,pow(max(st,.02),1.667)/max(l,.004),uInk*.3);}
       c+=bl*uBl;if(uRay>.01)c+=texture2D(ray,u).rgb*uRay;c+=add;c*=uExp*uTintC;c=aces(c*.92);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,uSat);c=mix(c,c*c*(3.-2.*c),.16);
       float v=length((vUv-.5)*vec2(1.05,1.));c*=1.-uVig*smoothstep(.36,.85,v);c=mix(c,vec3(.75,.05,.02)*(.4+l),uHurt*smoothstep(.22,.75,v)*.85);c=mix(c,vec3(l)*vec3(.9,.5,.45),uLow*.5*smoothstep(.1,.7,v));c=mix(c,uFlash.rgb,uFlash.a);
       c=mix(c*12.92,1.055*pow(max(c,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,c));c+=(h12(gl_FragCoord.xy+fract(uTime)*61.)-.5)/255.*1.6;gl_FragColor=vec4(c,1.);}`,{t:n,b:{value:null},ao:{value:null},ray:{value:null},d:{value:null},px:{value:new z},uAo:{value:0},uTime:Y.uTime,uNear:{value:.1},uFar:{value:1e3},uBl:{value:.055},...e})}applyTier(e){this.tier=e,this.q={...b_[e]};let t=this.sun.shadow;t.mapSize.set(this.q.shadow,this.q.shadow),t.map?.dispose(),t.map=null,this.r.shadowMap.enabled=!0,this.resize(!0),this.onTier?.(this.q)}resize(e){let t=this.canvas.clientWidth||innerWidth,n=this.canvas.clientHeight||innerHeight,r=Math.min(devicePixelRatio||1,this.q.dpr)*this.scale;if(!e&&t===this.w&&n===this.h&&r===this.d)return;this.w=t,this.h=n,this.d=r,this.r.setPixelRatio(r),this.r.setSize(t,n,!1);let i=Math.max(2,Math.floor(t*r)),a=Math.max(2,Math.floor(n*r));this.rt?.dispose(),this.chain?.forEach(e=>{e[0].dispose(),e[1].dispose()}),this.aoT?.dispose(),this.rayT?.dispose();let o={type:_,minFilter:s,magFilter:s,depthBuffer:!1},c=new bc(i,a);c.type=h,this.rt=new nr(i,a,{...o,depthBuffer:!0,depthTexture:c,samples:this.q.msaa}),this.chain=[];let l=i,u=a;for(let e=0;e<this.q.bloom;e++)l=Math.max(2,l>>1),u=Math.max(2,u>>1),this.chain.push([new nr(l,u,o),new nr(l,u,o)]);this.aoT=new nr(i>>1,a>>1,{depthBuffer:!1}),this.rayT=new nr(i>>2,a>>2,o),this.W=i,this.H=a}pass(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.qc)}async warm(e,t,n){let r=this.r,i=r.getContext().getExtension(`KHR_parallel_shader_compile`),a=()=>new Promise(e=>setTimeout(e,0)),o=performance.now(),s=new Set,c=[],l=[];e.traverse(t=>{if(t.material&&!Array.isArray(t.material)){let n=[t.material.uuid,t.isInstancedMesh,t.isSkinnedMesh,!!t.instanceColor,Object.keys(t.geometry.attributes)].join();s.has(n)||(s.add(n),c.push([t,e,this.rt]))}});for(let e of[this.mDown,this.mUp,this.mAO,this.mRay,this.mOut])e&&c.push([new K(this.tri.geometry,e),this.qs,e===this.mOut?null:this.rt]);let u=performance.now(),d=e=>n?.(e/c.length);for(let[n,[o,s,f]]of c.entries()){r.setRenderTarget(f),r.compile(o,s===e?t:this.qc,s);let c=r.properties.get(o.material).currentProgram;c&&(l.push(c),i||c.getUniforms()),performance.now()-u>24&&(i||d(n+1),await a(),u=performance.now())}if(i)for(let e=0;e<l.length&&performance.now()-o<45e3;)e=l.filter(e=>e.isReady()).length,d(e),e<l.length&&await new Promise(e=>setTimeout(e,30));r.setRenderTarget(null)}setShadow(e,t){let n=this.sun.shadow.camera,r=2*t/this.q.shadow;n.right!==t&&(n.left=n.bottom=-t,n.right=n.top=t,n.near=1,n.far=420,n.updateProjectionMatrix());let i=Y.uSunDir.value;this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(i,210),this.sun.updateMatrixWorld(),this.sun.target.updateMatrixWorld();let a=this._sm||=new U,o=this._sv||=new B,s=this._si||=new U;a.lookAt(this.sun.position,e,oi.DEFAULT_UP),s.copy(a).invert(),o.copy(e).applyMatrix4(s);let c=Math.round(o.x/r)*r-o.x,l=Math.round(o.y/r)*r-o.y;o.set(c,l,0).applyMatrix4(a),this.sun.position.add(o),this.sun.target.position.add(o)}render(e,t){let n=this.r,r=this.q;n.info.reset(),n.setRenderTarget(this.rt),n.clear(),n.render(e,t),this.stat={calls:n.info.render.calls,tris:n.info.render.triangles};let i=this.mDown.uniforms,a=this.chain,o=this.rt;for(let e=0;e<a.length;e++)i.t.value=o.texture,i.px.value.set(1/o.width,1/o.height),i.th.value=e?0:1.05,this.pass(this.mDown,a[e][0]),o=a[e][0];let s=this.mUp.uniforms,c=a[a.length-1][0];for(let e=a.length-2;e>=0;e--)s.t.value=c.texture,s.b.value=a[e][0].texture,s.px.value.set(1/c.width,1/c.height),s.k.value=1.05,this.pass(this.mUp,a[e][1]),c=a[e][1];let l=this.mOut.uniforms,u=this.fxu;if(l.uAo.value=0,r.ssao&&u.uShift.value<.01){let e=this.mAO.uniforms;e.d.value=this.rt.depthTexture,e.ip.value.copy(t.projectionMatrixInverse),e.px.value.set(1/this.W,1/this.H);let n=Y.uCamBack.value+7;e.R.value=.85,e.H.value=1/(2*Math.tan(t.fov*Math.PI/360)*n),this.pass(this.mAO,this.aoT),l.ao.value=this.aoT.texture,l.uAo.value=1}if(u.uRay.value=0,r.rays&&this.rayK>.01&&a.length>1){let e=this._p||=new B;e.copy(t.position).addScaledVector(Y.uSunDir.value,900).project(t),e.z<1&&Math.abs(e.x)<1.5&&Math.abs(e.y)<1.5&&(this.mRay.uniforms.t.value=a[1][0].texture,this.mRay.uniforms.sp.value.set(e.x*.5+.5,e.y*.5+.5),this.pass(this.mRay,this.rayT),l.ray.value=this.rayT.texture,u.uRay.value=this.rayK*Math.max(0,1-Math.max(Math.abs(e.x),Math.abs(e.y))/1.5))}l.t.value=this.rt.texture,l.b.value=c.texture,l.d.value=this.rt.depthTexture,l.px.value.set(1/this.W,1/this.H),l.uNear.value=t.near,l.uFar.value=t.far,this.pass(this.mOut,null)}},C_=Math.PI/180,w_=e=>((e=(e+Math.PI)%(2*Math.PI))<0?e+2*Math.PI:e)-Math.PI,T_=(e,t,n)=>e+(t-e)*n,E_={"3d":{fov:60,H:7.6,pitch:14*C_,min:-28*C_,max:72*C_,flat:0},"25d":{fov:13,H:17,pitch:37*C_,min:30*C_,max:58*C_,flat:0},"2d":{fov:10,H:11,pitch:2.5*C_,min:2.5*C_,max:2.5*C_,flat:1}},e1=class{constructor(){this.cam=new Cu(60,1,.1,4e3),this.focus=new B,this.pref=`3d`,this.stack=[],this.yaw=Math.PI,this.pitch=14*C_,this.zoom=1,this.isoYaw=Math.PI*.25,this.mode=`3d`,this.t=1,this.dur=1.15,this.p={fov:60,H:7.6,flat:0},this.from={...this.p,yaw:this.yaw,pitch:this.pitch},this.tgt={yaw:this.yaw,pitch:this.pitch},this.shake=0,this.shakeV=new B,this.bias=new B,this.bossH=0,this._bh=0,this.blockFn=null,this.dist=7,this.onShift=null,this.fwd=new B(0,0,-1),this.right=new B(1,0,0),this.kick=0,this.cine=null}get want(){return this.stack.length?this.stack[this.stack.length-1].mode:this.pref}setPref(e){this.pref=e,this._go()}push(e,t,n={}){this.stack=this.stack.filter(t=>t.id!==e),this.stack.push({id:e,mode:t,opt:n}),this.stack.sort((e,t)=>(e.opt.pri||0)-(t.opt.pri||0)),this._go()}pop(e){let t=this.stack.length;this.stack=this.stack.filter(t=>t.id!==e),this.stack.length!==t&&this._go()}top(){return this.stack[this.stack.length-1]}_go(){let e=this.want,t=this.top()?.opt||{};if(e===this.mode&&t.yaw===void 0)return;let n=E_[e],r=e!==this.mode;this.from={fov:this.p.fov,H:this.p.H,flat:this.p.flat,yaw:this.yaw,pitch:this.pitch};let i=this.yaw;e===`25d`&&(i=t.yaw??Math.round((this.yaw-Math.PI/4)/(Math.PI/2))*Math.PI/2+Math.PI/4),e===`2d`&&(i=t.yaw??Math.round(this.yaw/(Math.PI/2))*Math.PI/2),this.tgt={yaw:this.yaw+w_(i-this.yaw),pitch:n.pitch},this.mode=e,this.t=0,this.dur=t.dur||(r?1.15:.6),r&&this.onShift?.(e)}rotate(e,t){this.mode!==`2d`&&(this.mode===`3d`?(this.yaw-=e,this.pitch=Math.min(E_[`3d`].max,Math.max(E_[`3d`].min,this.pitch+t)),this.t<1&&(this.tgt.yaw-=e)):(this.pitch=Math.min(E_[`25d`].max,Math.max(E_[`25d`].min,this.pitch+t*.5)),this.yaw-=e*.7,this.t<1&&(this.tgt.yaw-=e*.7)))}step(e){this.mode!==`3d`&&(this.tgt={yaw:this.yaw+w_(Math.round((this.yaw-Math.PI/4)/(Math.PI/2))*Math.PI/2+Math.PI/4-this.yaw)+e*Math.PI/2,pitch:this.pitch},this.from={...this.p,yaw:this.yaw,pitch:this.pitch},this.t=0,this.dur=.45)}addShake(e){this.shake=Math.min(1.6,this.shake+e)}update(e,t,n){let r=E_[this.mode];if(this.t<1){this.t=Math.min(1,this.t+e/this.dur);let t=(e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2)(this.t),n=this.from;this.p.fov=Math.exp(T_(Math.log(n.fov),Math.log(r.fov),t)),this.p.H=T_(n.H,r.H,t),this.p.flat=T_(n.flat,r.flat,t),this.yaw=T_(n.yaw,this.tgt.yaw,t),this.pitch=T_(n.pitch,this.tgt.pitch,t)}this._bh+=(this.bossH+(this.bossX||0)-this._bh)*Math.min(1,e*1.6);let i=n<1?1/Math.max(.55,n):1,a=(this.p.H+this._bh)*this.zoom*Math.min(1.45,i),o=this.p.fov+this.kick*6;this.kick=Math.max(0,this.kick-e*2.5);let s=a/(2*Math.tan(o*C_/2)),c=1-Math.exp(-e*(this.mode===`3d`?16:9));this.focus.lerp(t,this.snap?1:c),this.snap=!1;let l=Math.cos(this.pitch),u=Math.sin(this.pitch),d=Math.sin(this.yaw),f=Math.cos(this.yaw),p=this._d||=new B;p.set(d*l,u,f*l),this.fwd.set(-d,0,-f),this.right.set(f,0,-d);let m=1-Math.min(1,Math.max(0,(s-9)/18));if(m>.5&&this.blockFn){let t=this.blockFn(this.focus,p,s);this._bd=this._bd===void 0||t<this._bd?t:T_(this._bd,t,Math.min(1,e*4)),s=Math.min(s,Math.max(1.1,this._bd))}else this._bd=void 0;this.shake=Math.max(0,this.shake-e*1.9);let h=this.shake*this.shake*.32*(a/9),g=performance.now()*.001;this.shakeV.set(Math.sin(g*47)*h,Math.sin(g*61+1)*h,Math.sin(g*53+2)*h);let _=this.cam;_.fov=o,_.aspect=n,this.dist=s;let v=this.p.flat;_.near=Math.max(.12,T_(Math.min(s*.5,Math.max(.12,s-34)),s-1.15,v**3)),_.far=s+(this.farD||1500),_.updateProjectionMatrix(),_.position.copy(this.focus).addScaledVector(p,s).add(this.shakeV).add(this.bias),this._l||=new B,this._l.copy(this.focus).add(this.shakeV).add(this.bias),m>.3&&(_.position.addScaledVector(this.right,.42*m),this._l.addScaledVector(this.right,.42*m)),_.lookAt(this._l),_.updateMatrixWorld(),Y.uCamBack.value=Math.max(0,s-7.5);let y=Math.min(1,Math.max(0,(s-9)/20))*(1-v);Y.uToCam.value.set(p.x,p.y,p.z,T_(m>.5?.75:0,4.6,y)),Y.uFlat.value=v,Y.uFocus.value.copy(this.focus)}},t1=class e{constructor(e){let t=new DataView(e).getUint32(4,!0);this.head=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,t))),this.buf=e,this.base=8+t,this.cache=new Map}static async load(t,n){let r=await fetch(t);if(!r.ok)throw Error(`model paketi `+r.status);let i=await r.arrayBuffer();n?.(i.byteLength);let a=new Uint8Array(i,0,2);return a[0]===31&&a[1]===139&&(i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),new e(i)}has(e){return e in this.head}names(){return Object.keys(this.head)}geometry(e){let t=this.cache.get(e);if(t)return t;let n=this.head[e];if(!n)throw Error(`model yok: `+e);let r=this.base,i=this.buf,a=n.nv;t=new fo;let o=new Uint16Array(i,r+n.p,a*4),s=new Float32Array(a*3);for(let e=0;e<a;e++)for(let t=0;t<3;t++)s[e*3+t]=n.lo[t]+o[e*4+t]/65535*n.sc[t];t.setAttribute(`position`,new Sa(s,3));let c=new Int8Array(a*3),l=new Int8Array(i,r+n.n,a*4);for(let e=0;e<a;e++)c[e*3]=l[e*4],c[e*3+1]=l[e*4+1],c[e*3+2]=l[e*4+2];return t.setAttribute(`normal`,new Sa(c,3,!0)),t.setAttribute(`aCol`,new Sa(new Uint8Array(i,r+n.c,a*4),4,!0)),t.setAttribute(`aMat`,new Sa(new Uint8Array(i,r+n.m,a*4),4,!0)),n.j!==void 0&&(t.setAttribute(`skinIndex`,new Sa(new Uint8Array(i,r+n.j,a*4),4)),t.setAttribute(`skinWeight`,new Sa(new Uint8Array(i,r+n.w,a*4),4,!0))),t.setIndex(new Sa(a<65536?new Uint16Array(i,r+n.i,n.ni):new Uint32Array(i,r+n.i,n.ni),1)),t.userData={detail:n.d,bones:n.b,extra:n.x||{}},t.computeBoundingSphere(),t.computeBoundingBox(),this.cache.set(e,t),t}skeleton(e){let t=this.geometry(e).userData.bones;if(!t)return null;let n=t.map(e=>{let t=new Es;return t.name=e[0],t}),r={};return t.forEach((e,i)=>{let a=e[1];if(n[i].position.set(e[2],e[3],e[4]),a>=0){let e=t[a];n[i].position.sub(new B(e[2],e[3],e[4])),n[a].add(n[i])}n[i].userData.rest=n[i].position.clone(),r[e[0]]=n[i]}),{bones:n,map:r,roots:n.filter((e,n)=>t[n][1]<0),skeleton:new rc(n,t.map(e=>new U().makeTranslation(-e[2],-e[3],-e[4])))}}},n1=[`filiz`,`kanyon`,`buzul`,`kor`,`batak`,`prizma`,`hiclik`],r1=1024,i1=2048,a1=(e,t,n)=>e<t?t:e>n?n:e;function o1(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x4bf19f61);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/4294967296}function s1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}async function c1(e){let t=new Uint8Array(e,0,2);return t[0]===31&&t[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():e}var l1=class{constructor(e){let t=new DataView(e).getUint32(4,!0);Object.assign(this,JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,t))));let n=this.n,r=new Uint8Array(e,8+t),i=r.subarray(0,n*n),a=r.subarray(n*n,2*n*n),o=new Float32Array(n*n),s=(this.hi-this.lo)/65535;for(let e=0;e<n;e++){let t=0;for(let r=0;r<n;r++){let c=e*n+r;t=t+i[c]+(a[c]<<8)&65535,o[c]=this.lo+t*s}}let c=2*n*n,l=this.bn=512,u=l*l*4;this.b1=r.slice(c,c+u),this.b2=r.slice(c+u,c+2*u),this.aux=r.slice(c+2*u,c+3*u),this.upsample(o,n)}upsample(e,t){let n=i1,r=new Float32Array(t*n),i=this.h=new Float32Array(n*n),a=(e,t,n,r)=>(-e+9*t+9*n-r)/16;for(let i=0;i<t;i++)for(let o=0;o<t;o++){let s=i*t,c=s+o;r[i*n+o*2]=e[c],r[i*n+o*2+1]=a(e[s+Math.max(0,o-1)],e[c],e[s+Math.min(t-1,o+1)],e[s+Math.min(t-1,o+2)])}for(let e=0;e<t;e++){let o=Math.max(0,e-1)*n,s=e*n,c=Math.min(t-1,e+1)*n,l=Math.min(t-1,e+2)*n,u=2*e*n,d=u+n;for(let e=0;e<n;e++)i[u+e]=r[s+e],i[d+e]=a(r[o+e],r[s+e],r[c+e],r[l+e])}let o=new Float32Array(65536),s=s1(77);for(let e=0,t=8,n=.5;e<3;e++,t*=2,n*=.55){let e=new Float32Array(t*t).map(()=>s()-.5);for(let r=0;r<256;r++)for(let i=0;i<256;i++){let a=i/256*t,s=r/256*t,c=a|0,l=s|0,u=a-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=e[l*t+c],p=e[l*t+(c+1)%t],m=e[(l+1)%t*t+c],h=e[(l+1)%t*t+(c+1)%t];o[r*256+i]+=n*2*(f+(p-f)*u+(m-f)*d+(f-p-m+h)*u*d)}}let c=this.bn,l=c/n;for(let e=0;e<n;e++){let t=Math.min(c-1,e*l|0)*c;for(let r=0;r<n;r++){let a=(t+Math.min(c-1,r*l|0))*4,s=1-Math.max(this.aux[a],this.b2[a+3])/255,u=e*n+r;s>.1&&i[u]>.6&&(i[u]+=o[(e&255)*256+(r&255)]*s*(.9+this.b1[a+3]/255*.9+this.b2[a+2]/255*.6))}}}height(e,t){let n=a1(e+r1,0,2046.999),r=a1(t+r1,0,2046.999),i=n|0,a=r|0,o=n-i,s=r-a,c=this.h,l=a*i1+i,u=c[l],d=c[l+1],f=c[l+i1],p=c[l+i1+1];return u+(d-u)*o+(f-u)*s+(u-d-f+p)*o*s}slope(e,t){let n=this.height(e+1,t)-this.height(e-1,t),r=this.height(e,t+1)-this.height(e,t-1);return Math.hypot(n,r)/2}normal(e,t,n){n.x=this.height(e-1,t)-this.height(e+1,t),n.y=2,n.z=this.height(e,t-1)-this.height(e,t+1);let r=Math.hypot(n.x,2,n.z);return n.x/=r,n.y/=r,n.z/=r,n}_i(e,t){let n=this.bn,r=n/i1;return(a1((t+r1)*r|0,0,n-1)*n+a1((e+r1)*r|0,0,n-1))*4}weight(e,t,n){let r=this._i(t,n);return(e<4?this.b1[r+e]:this.b2[r+e-4])/255}biome(e,t){let n=this._i(e,t),r=-1,i=0;for(let e=0;e<7;e++){let t=e<4?this.b1[n+e]:this.b2[n+e-4];t>r&&(r=t,i=e)}return i}road(e,t){return this.aux[this._i(e,t)]/255}arena(e,t){return this.b2[this._i(e,t)+3]/255}},X={models:null,world:null,leaf:null,base:`./assets/`},u1=16;async function d1(e=()=>{}){let t={models:0,world:0},n={models:68e5,world:175e4},r=()=>e((t.models+t.world)/(n.models+n.world)),i=async(e,i)=>{let a=await fetch(X.base+i);if(!a.ok)throw Error(i+` `+a.status);if(!a.body)return a.arrayBuffer();let o=a.body.getReader(),s=[],c=0;for(;;){let{done:i,value:a}=await o.read();if(i)break;s.push(a),c+=a.length,t[e]=Math.min(c,n[e]),r()}let l=new Uint8Array(c),u=0;for(let e of s)l.set(e,u),u+=e.length;return l.buffer},[a,o]=await Promise.all([i(`models`,`models.bin`),i(`world`,`world.bin`)]);X.models=new t1(await c1(a)),await new Promise(e=>setTimeout(e)),X.world=new l1(await c1(o)),e(1)}var f1=async(e,t)=>{let n=e instanceof Blob?e:await(await fetch(e)).blob();return createImageBitmap(n,{premultiplyAlpha:`none`,colorSpaceConversion:`none`,...t?{resizeWidth:t,resizeHeight:t,resizeQuality:`high`}:{}})};async function p1(e,{base:t=X.base+`tex/`,color:n=512,normal:r=512,get:i=null,onProg:a=()=>{}}={}){let o=e.getContext(),c=e=>i?i(e):t+e,d=(t,n)=>{let r=new rr(null,t,t,u1);return r.format=T,r.type=u,r.colorSpace=n?ht:``,r.wrapS=r.wrapT=Co,r.minFilter=l,r.magFilter=s,r.generateMipmaps=!0,r.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),r.source.dataReady=!1,r.needsUpdate=!0,e.initTexture(r),r},f=d(n,!0),p=d(r,!1),m=0,h=(t,n,r)=>{e.state.bindTexture(o.TEXTURE_2D_ARRAY,e.properties.get(t).__webglTexture),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,n,r.width,r.height,1,o.RGBA,o.UNSIGNED_BYTE,r),r.close()},g=async e=>{let t=String(e).padStart(2,`0`),[i,o]=await Promise.all([f1(await c(`c${t}.webp`),n),f1(await c(`n${t}.webp`),r)]);h(f,e,i),h(p,e,o),a(++m/17)};for(let e=0;e<u1;e+=4)await Promise.all([0,1,2,3].map(t=>g(e+t)));for(let t of[f,p])e.state.bindTexture(o.TEXTURE_2D_ARRAY,e.properties.get(t).__webglTexture),o.generateMipmap(o.TEXTURE_2D_ARRAY);e.state.unbindTexture?.();let _=new er(await f1(await c(`leaf.webp`)));_.colorSpace=``,_.flipY=!1,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,a(1);let v=[Y.uDetail.value,Y.uDetailN.value,X.leaf];Y.uDetail.value=f,Y.uDetailN.value=p,Y.uDetailOn.value=1,X.leaf=_,X.onLeaf?.(_);for(let e of v)e?.dispose()}function m1(e={}){let t=new ml({side:e.double?2:0,transparent:!!e.transparent,opacity:e.opacity??1}),n={uDet:{value:new B(...e.detail||[3,3,1])},uTint:{value:new W(e.tint||`#ffffff`)},uGlow:{value:new W(e.glow||`#ffffff`)},uGlowK:{value:e.glowK??2.2},uRim:{value:new W(e.rim||`#a8d8e0`)},uRimK:{value:e.rimK??.35},uHit:{value:0},uDissolve:{value:0},uPulse:{value:e.pulse??.25},uGhost:{value:new H(0,0,0,0)}};return t.userData.u=n,y_(t,{key:`sculpt`+(e.key||``),uniforms:n,cut:e.cut,vPars:`attribute vec4 aCol,aMat;varying vec4 vC,vM;varying vec3 vRest,vRestN;`+(e.vPars||``),vBegin:`vC=aCol;vM=aMat;vRest=position;vRestN=normal;`+(e.vBegin||``),vEnd:e.vEnd||``,fPars:`varying vec4 vC,vM;varying vec3 vRest,vRestN;uniform vec3 uDet,uTint,uGlow,uRim;uniform vec4 uGhost;uniform float uGlowK,uRimK,uHit,uDissolve,uPulse,uDetailOn;
      uniform highp sampler2DArray uDetail,uDetailN;vec4 dA,dN;vec3 triN;${e.fPars||``}`,fStart:`
      if(uDissolve>0.){float n=vn3(vRest*9.)*.6+vn3(vRest*23.)*.4;if(n<uDissolve)discard;}
      vec3 tw=pow(abs(normalize(vRestN)),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 tp=vRest*uDet.z;
      dA=vec4(.5);dN=vec4(.5,.5,.8,1.);
      if(uDetailOn>.5){
        dA=texture(uDetail,vec3(tp.zy,uDet.x))*tw.x+texture(uDetail,vec3(tp.xz,uDet.x))*tw.y+texture(uDetail,vec3(tp.xy,uDet.x))*tw.z;
        vec4 nx=texture(uDetailN,vec3(tp.zy,uDet.x)),ny=texture(uDetailN,vec3(tp.xz,uDet.x)),nz=texture(uDetailN,vec3(tp.xy,uDet.x));
        dN=nx*tw.x+ny*tw.y+nz*tw.z;
        triN=vec3(0.,nx.g-.5,nx.r-.5)*tw.x+vec3(ny.r-.5,0.,ny.g-.5)*tw.y+vec3(nz.r-.5,nz.g-.5,0.)*tw.z;
      }${e.fStart||``}`,fColor:`vec3 base=vC.rgb*vC.rgb;float lum=dot(dA.rgb,vec3(.33));
      diffuseColor.rgb=base*uTint*mix(1.,.55+lum*.95,uDetailOn*(1.-vM.z));${e.fColor||``}`,fRough:`roughnessFactor=clamp(vM.x*mix(1.,.7+dN.b*.45,uDetailOn)-uWet*.25,.08,1.);`,fMetal:`metalnessFactor=vM.y;`,fNormal:e.noDetailNormal?``:`if(uDetailOn>.5){normal=normalize(normal+(viewMatrix*vec4(triN*1.1*(1.-vM.z),0.)).xyz);}`,fEmis:`float pul=1.+uPulse*sin(uTime*2.3+vRest.y*3.+vRest.x*2.);
      totalEmissiveRadiance+=base*uGlow*vM.z*uGlowK*pul+vec3(1.,.55,.4)*uHit*.9;${e.fEmis||``}`,fAO:`float aoV=vC.a;reflectedLight.indirectDiffuse*=aoV;reflectedLight.indirectSpecular*=aoV;reflectedLight.directDiffuse*=mix(1.,aoV,.45);`,fOut:`float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),3.);
      outgoingLight+=uRim*fr*uRimK*(.35+.65*aoV)*(.4+.6*clamp(normal.y*.5+.5,0.,1.));
      if(uDissolve>0.){float n=vn3(vRest*9.)*.6+vn3(vRest*23.)*.4;outgoingLight+=uGlow*smoothstep(.09,0.,n-uDissolve)*4.;}${e.fOut||``}`})}var h1=class{constructor(){this.vol={m:.7,s:.9},this.cur=null,this.els={},this.ctx=null,this.pos={x:0,y:0,z:0},this.right={x:1,z:0},this.base=`./assets/muzik/`,this.want=null,this.last={},this.duck=1,this.loops={}}wake(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.out=t.createDynamicsCompressor(),this.out.threshold.value=-14,this.out.ratio.value=5,this.sg=t.createGain(),this.sg.gain.value=this.vol.s,this.sg.connect(this.out),this.out.connect(t.destination);let n=t.sampleRate*2,r=(this.nb=t.createBuffer(1,n,t.sampleRate)).getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;let i=t.sampleRate*1.6,a=t.createBuffer(2,i,t.sampleRate);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<i;e++)t[e]=(Math.random()*2-1)*(1-e/i)**3.2}this.rv=t.createConvolver(),this.rv.buffer=a;let o=t.createGain();o.gain.value=.3,this.rv.connect(o),o.connect(this.sg)}this.ctx.state===`suspended`&&this.ctx.resume(),this.want!==null&&this.els[this.want]?.paused&&this.els[this.want].play().catch(()=>{})}pause(e){if(e){for(let e in this.els)this.els[e].pause();this.ctx?.suspend?.()}else this.ctx?.resume?.(),this.want&&this.els[this.want]?.play().catch(()=>{})}setVol(e,t){this.vol={m:e,s:t},this.sg&&(this.sg.gain.value=t)}music(e,t=1.6){if(this.want!==e){if(this.want=e,this.fade=t,e&&!this.els[e]){let t=this.els[e]=new window.Audio(this.base+e+`.mp3`);t.loop=!0,t.volume=0,t.preload=`auto`,t._v=0}e&&this.els[e].play().catch(()=>{})}}update(e){for(let t in this.els){let n=this.els[t],r=+(t===this.want),i=e/(this.fade||1.6);n._v+=Math.max(-i,Math.min(i,r-n._v)),n.volume=Math.max(0,Math.min(1,n._v*n._v*this.vol.m*this.duck)),n._v<=0&&!r&&!n.paused&&(n.pause(),n.currentTime=0)}if(this.ctx&&this.amb)for(let t in this.amb){let n=this.loops[t]||=this.loop(t);n.g.gain.value+=(this.amb[t]*n.k-n.g.gain.value)*Math.min(1,e*2)}}loop(e){let t=this.ctx,n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createGain();n.buffer=this.nb,n.loop=!0;let a={ruzgar:[`bandpass`,420,.7,.09],su:[`lowpass`,900,.3,.12],yagmur:[`highpass`,2400,.2,.1],ates:[`bandpass`,900,.5,.08],kasirga:[`bandpass`,170,1.4,.5]}[e];r.type=a[0],r.frequency.value=a[1],r.Q.value=a[2],i.gain.value=0,n.connect(r),r.connect(i),i.connect(this.sg),n.start();let o=t.createOscillator(),s=t.createGain();return o.frequency.value=e===`su`?.16:.11,s.gain.value=a[1]*.35,o.connect(s),s.connect(r.frequency),o.start(),{g:i,k:a[3]}}_d(e,t,n,r){let i=this.ctx,a=i.createGain(),o=t;if(n){let e=n.x-this.pos.x,t=n.z-this.pos.z,s=Math.hypot(e,t);if((o*=Math.min(1,9/(s+4)))<.004)return null;let c=i.createStereoPanner?.();if(c)return c.pan.value=Math.max(-.8,Math.min(.8,(e*this.right.x+t*this.right.z)/(s+3))),a.connect(c),c.connect(this.sg),r&&c.connect(this.rv),a.gain.value=o,a}return a.gain.value=o,a.connect(this.sg),r&&a.connect(this.rv),a}n(e,t,n,r,i,a,o,s=`bandpass`,c=.003){let l=this.ctx,u=l.createBufferSource(),d=l.createBiquadFilter(),f=l.createGain();u.buffer=this.nb,d.type=s,d.Q.value=a,d.frequency.setValueAtTime(r,t),d.frequency.exponentialRampToValueAtTime(Math.max(20,i),t+n),f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(o,t+c),f.gain.exponentialRampToValueAtTime(8e-4,t+n),u.connect(d),d.connect(f),f.connect(e),u.start(t,Math.random()),u.stop(t+n+.02)}o(e,t,n,r,i,a,o=`sine`,s=.004){let c=this.ctx,l=c.createOscillator(),u=c.createGain();l.type=o,l.frequency.setValueAtTime(r,t),l.frequency.exponentialRampToValueAtTime(Math.max(18,i),t+n),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(a,t+s),u.gain.exponentialRampToValueAtTime(8e-4,t+n),l.connect(u),u.connect(e),l.start(t),l.stop(t+n+.02)}sfx(e,t=1,n=1,r){if(!this.ctx||this.ctx.state!==`running`||!this.vol.s)return;let i=this.ctx.currentTime;if(i-(this.last[e]||0)<.035)return;this.last[e]=i;let a=_1[e];if(!a)return;let o=a.wet,s=this._d(i,t,r,o);s&&a(this,s,i,n*(.95+Math.random()*.1))}},g1=Math.random,_1={adim:(e,t,n,r)=>{e.n(t,n,.07,900*r,300,.8,.16,`lowpass`),e.n(t,n+.012,.05,3200*r,1800,.6,.05)},adimT:(e,t,n,r)=>{e.n(t,n,.05,1800*r,500,1.2,.16),e.o(t,n,.05,160*r,80,.1)},adimK:(e,t,n,r)=>{e.n(t,n,.13,2600*r,900,.5,.13)},adimS:(e,t,n,r)=>{e.n(t,n,.2,700*r,1900,1.4,.2)},zipla:(e,t,n,r)=>{e.n(t,n,.14,500*r,1400,.9,.12),e.o(t,n,.12,190*r,330,.07)},in:(e,t,n,r)=>{e.n(t,n,.12,700,160,.7,.35,`lowpass`),e.o(t,n,.1,120,55,.25)},yuvar:(e,t,n,r)=>e.n(t,n,.32,420*r,1500,.9,.22),kanat:(e,t,n)=>{e.n(t,n,.35,300,1200,.8,.25),e.o(t,n,.3,330,660,.06,`triangle`)},savur:(e,t,n,r)=>e.n(t,n,.19,700*r,2900*r,1.6,.3),vur:(e,t,n,r)=>{e.n(t,n,.1,1500*r,260,.8,.5),e.o(t,n,.13,190*r,60,.5)},krit:(e,t,n,r)=>{e.n(t,n,.14,2600*r,300,.8,.6),e.o(t,n,.2,240*r,48,.6),e.o(t,n,.3,1760*r,1320,.09,`triangle`)},odun:(e,t,n,r)=>{e.o(t,n,.09,330*r,150,.4,`triangle`),e.n(t,n,.07,1900*r,600,1.3,.4)},tasv:(e,t,n,r)=>{e.n(t,n,.06,4200*r,1700,2,.4),e.o(t,n,.12,1250*r,900,.1,`triangle`),e.o(t,n,.06,220*r,120,.25)},devril:(e,t,n,r)=>{for(let i=0;i<7;i++)e.n(t,n+i*.09*(1+g1()*.4),.07,1300*r+g1()*900,500,2.4,.25);e.n(t,n+.85,.5,500,60,.5,.8,`lowpass`),e.o(t,n+.85,.4,90,34,.6)},kopar:(e,t,n,r)=>{for(let i=0;i<5;i++)e.n(t,n+i*.06,.09,900*r+g1()*1200,300,2,.35);e.n(t,n+.1,.8,180,700,.8,.3)},topla:(e,t,n,r)=>{e.n(t,n,.12,1800*r,3600,1,.14),e.o(t,n,.1,520*r,780,.1,`triangle`)},esya:(e,t,n,r)=>{e.o(t,n,.09,660*r,880,.12,`triangle`),e.o(t,n+.05,.13,990*r,1320,.1,`triangle`)},uret:(e,t,n)=>{[523,659,784].forEach((r,i)=>e.o(t,n+i*.06,.24,r,r,.13,`triangle`)),e.n(t,n,.06,3e3,900,1,.25)},kur:(e,t,n)=>{e.o(t,n,.1,260,110,.5,`triangle`),e.n(t,n,.09,1400,400,.9,.45),e.n(t,n+.09,.06,2200,700,1,.2)},sok:(e,t,n)=>{e.n(t,n,.25,1200,200,.7,.4)},sandik:(e,t,n)=>{e.n(t,n,.3,260,700,5,.35),[660,880,1100,1320].forEach((r,i)=>e.o(t,n+.16+i*.07,.5,r,r,.08,`triangle`))},ye:(e,t,n,r)=>{for(let i=0;i<3;i++)e.n(t,n+i*.13,.07,1500*r+g1()*700,600,1.6,.25)},ic:(e,t,n)=>{for(let r=0;r<3;r++)e.o(t,n+r*.13,.1,240+r*40,420,.16)},acit:(e,t,n,r)=>{e.o(t,n,.2,240*r,120,.26,`sawtooth`),e.n(t,n,.12,900,260,.8,.35)},ol:(e,t,n)=>{[392,330,262,196].forEach((r,i)=>e.o(t,n+i*.2,.7,r,r*.97,.16,`triangle`)),e.n(t,n,1.2,600,60,.5,.4,`lowpass`)},ok:(e,t,n,r)=>{e.n(t,n,.16,3600*r,900,1.4,.25),e.o(t,n,.11,420*r,170,.2,`triangle`)},isin:(e,t,n,r)=>{e.o(t,n,.28,1500*r,280,.14,`sawtooth`),e.o(t,n,.3,760*r,1520,.12)},gum:(e,t,n,r)=>{e.n(t,n,.55,900*r,50,.5,.8,`lowpass`),e.o(t,n,.5,110*r,30,.7)},kaya:(e,t,n,r)=>{e.n(t,n,.3,1700*r,200,.9,.45),e.o(t,n,.2,140,50,.4)},kirik:(e,t,n,r)=>{for(let i=0;i<6;i++)e.o(t,n+g1()*.12,.22+g1()*.3,(1700+g1()*2600)*r,1500,.05,`triangle`);e.n(t,n,.2,6e3,2400,.8,.25)},sarj:(e,t,n)=>{e.o(t,n,.95,80,760,.2,`sawtooth`),e.n(t,n,.95,200,3200,2,.3,`bandpass`,.7)},boyut:(e,t,n,r)=>{e.o(t,n,1,66,330*r,.3,`sawtooth`),e.n(t,n,.9,260,5200,1.4,.4,`bandpass`,.5),[523,784,1046,1568].forEach((i,a)=>e.o(t,n+.42+a*.05,.9,i*r,i*r,.08,`triangle`)),e.o(t,n+.5,.7,95,32,.7)},kukreme:(e,t,n,r)=>{e.o(t,n,1.7,92*r,38*r,.5,`sawtooth`,.12),e.o(t,n,1.7,139*r,55*r,.34,`sawtooth`,.14),e.o(t,n,1.5,61*r,30,.6,`square`,.1),e.n(t,n,1.6,420*r,150,.7,.8,`bandpass`,.12),e.n(t,n+.1,1.2,1900*r,500,.8,.25,`bandpass`,.2)},portal:(e,t,n)=>{e.o(t,n,1.4,110,440,.22),e.o(t,n,1.4,165,660,.16,`triangle`),e.n(t,n,1.4,500,3e3,3,.3,`bandpass`,.8)},yoltasi:(e,t,n)=>{[392,523,659,784,1046].forEach((r,i)=>e.o(t,n+i*.1,1.5,r,r,.12,`triangle`)),e.o(t,n,1.4,130,130,.22)},seviye:(e,t,n)=>{[523,659,784,1046,1318].forEach((r,i)=>{e.o(t,n+i*.08,.7,r,r,.13,`triangle`),e.o(t,n+i*.08,.7,r*2,r*2,.04)}),e.n(t,n,.8,1200,7e3,1,.16,`bandpass`,.5)},gorev:(e,t,n)=>{[440,587,740,880].forEach((r,i)=>e.o(t,n+i*.11,.55,r,r,.12,`triangle`))},hata:(e,t,n)=>{e.o(t,n,.1,190,150,.2,`square`),e.o(t,n+.1,.13,150,110,.2,`square`)},tik:(e,t,n,r)=>{e.o(t,n,.05,1150*r,850,.09,`triangle`),e.n(t,n,.03,5200,2600,1,.07)},gec:(e,t,n,r)=>{e.n(t,n,.16,900,3600*r,1.2,.1),e.o(t,n,.1,620*r,930,.07,`triangle`)},bildir:(e,t,n)=>{e.o(t,n,.3,880,880,.11,`triangle`),e.o(t,n+.12,.45,1318,1318,.11,`triangle`)},gir:(e,t,n)=>{[261,392,523,784].forEach((r,i)=>e.o(t,n+i*.05,1.4,r,r,.11,`triangle`,.02)),e.n(t,n,1.2,300,5e3,1.2,.3,`bandpass`,.6),e.o(t,n+.3,.9,70,35,.6)}};for(let e of[`boyut`,`kukreme`,`gum`,`portal`,`yoltasi`,`seviye`,`gir`,`gorev`,`sandik`,`kirik`,`sarj`,`devril`])_1[e].wet=1;Object.keys(_1);var v1={Space:`zipla`,ShiftLeft:`kos`,ControlLeft:`yuvar`,KeyC:`yuvar`,KeyE:`etki`,KeyQ:`boyut`,KeyF:`ye`,KeyV:`gorunum`,KeyB:`insa`,KeyR:`don`,KeyM:`harita`,KeyI:`canta`,Tab:`canta`,KeyK:`yetenek`,KeyJ:`gunluk`,KeyP:`arkadas`,KeyT:`sohbet`,Enter:`sohbet`,Escape:`kapat`,KeyG:`ifade`,BracketLeft:`camL`,BracketRight:`camR`,KeyX:`sok`};for(let e=1;e<9;e++)v1[`Digit`+e]=`yuva`+(e-1);var y1=class{constructor(e){this.x=0,this.y=0,this.look=[0,0],this.down={},this.edge={},this.keys={},this.touch=matchMedia(`(pointer:coarse)`).matches||`ontouchstart`in window&&innerWidth<1100,this.sens=1,this.lock=!1,this.el=e,this.active=!1,this.pinch=0,this.wheel=0,this.ptr=new Map,this.st={x:0,y:0},addEventListener(`keydown`,e=>{if(this.typing(e))return;(e.code===`Tab`||this.active&&[`Space`,`ArrowUp`,`ArrowDown`].includes(e.code))&&e.preventDefault(),this.keys[e.code]=1;let t=v1[e.code];t&&!e.repeat&&this.press(t)}),addEventListener(`keyup`,e=>{this.keys[e.code]=0;let t=v1[e.code];t&&(this.down[t]=0)}),addEventListener(`blur`,()=>{this.keys={},this.down={}}),e.addEventListener(`mousedown`,t=>{!this.active||this.touch&&t.sourceCapabilities?.firesTouchEvents||(this.wantLock?.()&&document.pointerLockElement!==e&&e.requestPointerLock?.()?.catch?.(()=>{}),t.button===0&&this.press(`vur`),t.button===2&&this.press(`nisan`),this.drag=t.button===1||!this.wantLock?.())}),addEventListener(`mouseup`,e=>{e.button===0&&(this.down.vur=0),e.button===2&&(this.down.nisan=0),this.drag=!1}),addEventListener(`mousemove`,t=>{this.mx=t.clientX,this.my=t.clientY,this.active&&(document.pointerLockElement===e||t.buttons&6)&&(this.look[0]+=t.movementX*.0026*this.sens,this.look[1]+=t.movementY*.0022*this.sens)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`wheel`,e=>{this.active&&(this.wheel+=Math.sign(e.deltaY))},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{this.lock=document.pointerLockElement===e,this.lock||(this.down.vur=0,this.onUnlock?.())}),e.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.active&&(this.touch=!0,this.ptr.set(e.pointerId,[e.clientX,e.clientY]))}),addEventListener(`pointermove`,e=>{let t=this.ptr.get(e.pointerId);if(t){if(this.ptr.size===1)this.look[0]+=(e.clientX-t[0])*.0062*this.sens,this.look[1]+=(e.clientY-t[1])*.0052*this.sens;else{let[n,r]=[...this.ptr.values()],i=Math.hypot(n[0]-r[0],n[1]-r[1]);t[0]=e.clientX,t[1]=e.clientY,this.pinch+=i-Math.hypot(n[0]-r[0],n[1]-r[1]);return}t[0]=e.clientX,t[1]=e.clientY}});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>this.ptr.delete(e.pointerId))}typing(e){return/INPUT|TEXTAREA/.test(e.target?.tagName||``)}press(e){this.down[e]=1,this.edge[e]=1,this.onAct?.(e)}release(e){this.down[e]=0}hit(e){return this.edge[e]?(this.edge[e]=0,!0):!1}poll(){let e=this.keys,t=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),n=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0);t+=this.st.x,n+=this.st.y;let r=navigator.getGamepads?.()[0];if(r){let e=e=>Math.abs(e)<.16?0:e;t+=e(r.axes[0]||0),n-=e(r.axes[1]||0),this.look[0]+=e(r.axes[2]||0)*.045*this.sens,this.look[1]+=e(r.axes[3]||0)*.032*this.sens;let i=[`zipla`,`yuvar`,`etki`,`boyut`,`ye`,`vur`,`nisan`,`vur`,`canta`,`harita`,`kos`,`gorunum`];this.gp||=[],r.buttons.forEach((e,t)=>{let n=i[t];n&&(e.pressed&&!this.gp[t]&&this.press(n),!e.pressed&&this.gp[t]&&this.release(n),this.gp[t]=e.pressed)})}let i=Math.hypot(t,n);i>1&&(t/=i,n/=i),this.x=this.active?t:0,this.y=this.active?n:0}flush(){this.edge={},this.look[0]=this.look[1]=0,this.wheel=0,this.pinch=0}},b1=`
uniform highp sampler2D uHgt;
float hTex(ivec2 p){return texelFetch(uHgt,clamp(p,ivec2(0),ivec2(${i1-1})),0).r;}
float hAt(vec2 xz){vec2 u=clamp(xz+${r1}.,vec2(0.),vec2(${i1-1}.));vec2 i=floor(u),f=u-i;ivec2 p=ivec2(i);
 return mix(mix(hTex(p),hTex(p+ivec2(1,0)),f.x),mix(hTex(p+ivec2(0,1)),hTex(p+ivec2(1,1)),f.x),f.y);}
`,x1=`uniform sampler2D uB1,uB2,uAux;vec2 bUv(vec2 xz){return (xz+${r1}.)/${i1}.;}`;function S1(e){if(e.tex)return e.tex;let t=new ec(e.h,i1,i1,ee,g);t.minFilter=t.magFilter=i,t.needsUpdate=!0;let n=new Uint8Array(i1*i1*2),r=e.h;for(let e=0;e<i1;e++){let t=Math.max(0,e-1)*i1,i=Math.min(i1-1,e+1)*i1,a=e*i1;for(let e=0;e<i1;e++){let o=r[a+(e?e-1:0)]-r[a+(e<2047?e+1:e)],s=r[t+e]-r[i+e],c=127/Math.sqrt(o*o+s*s+4),l=(a+e)*2;n[l]=128+o*c,n[l+1]=128+s*c}}let a=new ec(n,i1,i1,k);a.minFilter=l,a.magFilter=s,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0;let o=t=>{let n=new ec(t,e.bn,e.bn);return n.minFilter=n.magFilter=s,n.needsUpdate=!0,n};return e.tex={uHgt:{value:t},uNrm:{value:a},uB1:{value:o(e.b1)},uB2:{value:o(e.b2)},uAux:{value:o(e.aux)}}}var C1=`
uniform highp sampler2DArray uDetail,uDetailN;uniform float uDetailOn,uTq;uniform vec3 uSunDir2;const int BL[21]=int[21](${[[0,1,3],[4,7,3],[9,6,3],[8,7,8],[10,5,3],[5,15,15],[8,10,3]].flat().join(`,`)});const vec3 BT[21]=vec3[21](${[[`#ffffff`,`#c9cf9a`,`#c8c8b4`],[`#ffd2a0`,`#ffb98a`,`#ff9a5c`],[`#f2f8ff`,`#d8eeff`,`#a9bccd`],[`#c9b3aa`,`#6b4a40`,`#a08c86`],[`#cfd8b0`,`#8fae7c`,`#8f9a86`],[`#9fe8c4`,`#d8fff0`,`#bff5e4`],[`#a6b4cc`,`#8294a8`,`#8794b0`]].flat().map(e=>{let t=new W(e);return`vec3(${t.r.toFixed(3)},${t.g.toFixed(3)},${t.b.toFixed(3)})`}).join(`,`)});
vec4 gC,gN;vec2 gdx,gdy;
void gS(int l,vec2 uv,float s,out vec4 c,out vec4 n){c=textureGrad(uDetail,vec3(uv*s,float(l)),gdx*s,gdy*s);n=uTq>.5?textureGrad(uDetailN,vec3(uv*s,float(l)),gdx*s,gdy*s):vec4(.5,.5,dot(c.rgb,vec3(.4)),1.);}
void hb(inout vec4 c,inout vec4 n,vec4 c2,vec4 n2,float m){float k=clamp((m-.5)*1.+ (n2.b-n.b)*.55+ (m*2.-1.)*.75+.5,0.,1.);k=m<=0.?0.:m>=1.?1.:smoothstep(.2,.8,k);c=mix(c,c2,k);n=mix(n,n2,k);}
void ground(vec3 wp,vec3 N,float far,out vec3 alb,out vec3 nT,out float rou){
 vec4 b1=texture2D(uB1,bUv(wp.xz)),b2=texture2D(uB2,bUv(wp.xz)),ax=texture2D(uAux,bUv(wp.xz));
 float w[7];w[0]=b1.x;w[1]=b1.y;w[2]=b1.z;w[3]=b1.w;w[4]=b2.x;w[5]=b2.y;w[6]=b2.z;
 float ns=vn2(wp.xz*.09)*.65+vn2(wp.xz*.55)*.35;int a=0,b=0;float wa=-1.,wb=-1.;
 for(int i=0;i<7;i++){float v=w[i];if(v>.004)v+=(fract(ns*3.7+float(i)*.37)-.5)*.34*(1.-abs(v*2.-1.));if(v>wa){wb=wa;b=a;wa=v;a=i;}else if(v>wb){wb=v;b=i;}}
 float mb=smoothstep(.36,.5,wb/max(wa+wb,.001));gdx=dFdx(wp.xz);gdy=dFdy(wp.xz);
 float slope=1.-N.y;float big=vn2(wp.xz*.018+7.)*.6+vn2(wp.xz*.061)*.4;float S=.26;
 vec4 rc=vec4(0.),rn=vec4(.5,.5,.5,1.);float steepA=0.;
 for(int k=0;k<2;k++){
  int bi=k==0?a:b;if(k==1&&mb<.01)break;int o=bi*3;
  float alt=smoothstep(.5,.6,vn2(wp.xz*.038+float(bi)*17.)*.62+vn2(wp.xz*.19)*.38+(ax.a-.5)*.7);
  if(bi==0)alt*=.75;if(bi==1)alt*=smoothstep(.45,.6,big);if(bi==2)alt=smoothstep(.62,.7,big)*(1.-smoothstep(.02,.07,slope));if(bi==2)alt=max(alt,b2.a);
  float st=smoothstep(.17,.3,slope+(ns-.5)*.12);if(bi==1)st=smoothstep(.1,.2,slope);if(bi==2)st=smoothstep(.24,.42,slope+(ns-.5)*.14);
  vec4 c,n,c2,n2;
  if(st<.99){gS(BL[o],wp.xz,S,c,n);c.rgb*=BT[o];if(alt>.01){gS(BL[o+1],wp.xz,S*.9,c2,n2);c2.rgb*=BT[o+1];hb(c,n,c2,n2,alt);}}else{c=vec4(0.);n=vec4(.5,.5,0.,1.);}
  if(st>.01){vec2 wu=abs(N.x)>abs(N.z)?wp.zy:wp.xy;vec2 sx=gdx,sy=gdy;gdx=dFdx(wu);gdy=dFdy(wu);vec2 ql=vec2(1.);
   if(max(length(gdx),length(gdy))>6.*max(length(sx),length(sy))+.4){gdx=sx;gdy=sy;}
   gS(BL[o+2],wu,.17,c2,n2);gdx=sx;gdy=sy;c2.rgb*=BT[o+2];
   if(bi==1){float bd=vn2(vec2(wp.y*.55+ns*.8,3.));c2.rgb*=mix(vec3(.72,.5,.42),vec3(1.32,1.1,.92),bd);}
   n2.rg=mix(vec2(.5),n2.rg,.9);hb(c,n,c2,n2,st);steepA=st;}
  if(k==0){rc=c;rn=n;}else hb(rc,rn,c,n,mb);
 }
 // Kıyı kumu, yol, ıslaklık
 float sh=smoothstep(2.6,1.1,wp.y+ns*1.4)*(1.-steepA*.7)*(1.-w[2])*(1.-w[3]*.6)*(1.-w[4]*.75);if(sh>.01){vec4 c,n;gS(4,wp.xz,S,c,n);c.rgb*=vec3(.96,.93,.88);hb(rc,rn,c,n,sh);}
 float rd=smoothstep(.25,.75,ax.r+(ns-.5)*.5);if(rd>.01&&wp.y>.5){vec4 c,n;gS(2,wp.xz,S*1.2,c,n);c.rgb*=mix(vec3(1.15),vec3(.75,.8,.9),w[6]+w[3])*mix(1.,1.5,w[2]);hb(rc,rn,c,n,rd*.96);}
 float mac=.74+.52*vn2(wp.xz*.011+31.)*.6+.31*vn2(wp.xz*.045+5.)*.55;alb=rc.rgb*mac*mix(.72,1.1,clamp(ax.a+.12,0.,1.));
 float under=smoothstep(.35,-2.5,wp.y);alb*=mix(vec3(1.),vec3(.45,.62,.66),under);
 rou=clamp(.96-rn.b*.25,0.,1.);if(uTq>.5){rou=mix(rou,.32,w[2]*b2.a);}rou=mix(rou,.35,smoothstep(1.,.1,wp.y+ns*.6));
 nT=vec3(rn.r-.5,0.,rn.g-.5);
}`,w1=32,T1=class{constructor(e,t){this.W=e,this.q=t;let n=this.tx=S1(e);this.group=new si,this.nodes=new Float32Array(2048),this.attr=new ic(this.nodes,4),this.attr.setUsage(bt),this.morph={value:[]},this.setRange(t.terrainRange||1),this.uTq={value:t.normals===!1?0:1};let r=function(e){let t=[],n=[];for(let n=0;n<=e;n++)for(let r=0;r<=e;r++)t.push(r/e,0,n/e);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=t*(e+1)+r;r+t&1?n.push(i,i+e+1,i+1,i+1,i+e+1,i+e+2):n.push(i,i+e+1,i+e+2,i,i+e+2,i+1)}let r=new nd;return r.setAttribute(`position`,new G(t,3)),r.setAttribute(`normal`,new G(t.map((e,t)=>+(t%3==1)),3)),r.setIndex(n),r}(w1);r.setAttribute(`aNode`,this.attr),r.instanceCount=0,this.geo=r;let i=this.uni={...n,uMorph:this.morph,uTq:this.uTq,uGlowK:{value:1},uScar:{value:new H(0,0,0,0)}},a=`attribute vec4 aNode;uniform vec2 uMorph[8];uniform vec3 uFocus;${b1}
      vec3 node(){vec2 xz=aNode.xy+position.xz*aNode.z;vec2 m=uMorph[int(aNode.w)];float k=clamp((distance(xz,uFocus.xz)-m.x)/(m.y-m.x),0.,1.);
      vec2 f=fract(position.xz*${w1/2}.)*2.;xz-=f*(aNode.z/${w1}.)*k;return vec3(xz.x,hAt(xz),xz.y);}`;this.mat=y_(new ml({roughness:1,metalness:0}),{key:`terrain`,uniforms:i,vPars:a.replace(`uniform vec3 uFocus;`,``),vBegin:`transformed=node();`,fPars:`uniform sampler2D uNrm;uniform vec4 uScar;${x1}${C1}vec3 gAlb,gTn,gNw;float gRou;`,fStart:`vec2 nq=(texture2D(uNrm,(vWPos.xz+${r1}.5)/${i1}.).rg*255.-128.)/127.;gNw=normalize(vec3(nq.x,sqrt(max(.02,1.-dot(nq,nq))),nq.y));ground(vWPos,gNw,0.,gAlb,gTn,gRou);
        vec3 gEm=vec3(0.);{float kw=texture2D(uB1,bUv(vWPos.xz)).w;if(kw>.35){float v=abs(vn2(vWPos.xz*.12)-.5)+abs(vn2(vWPos.xz*.37+9.)-.5)*.5;float lv=smoothstep(.055,.0,v)*smoothstep(.35,.75,kw)*(1.-smoothstep(.12,.3,1.-gNw.y));gEm+=vec3(2.2,.42,.05)*lv*(.75+.35*sin(uTime*1.3+vWPos.x*.2));gAlb*=1.-lv*.8;}
        float hw=texture2D(uB2,bUv(vWPos.xz)).z;if(hw>.4){float v=abs(vn2(vWPos.xz*.07+uTime*.01)-.5);float lv=smoothstep(.02,.0,v)*smoothstep(.4,.8,hw);gEm+=vec3(.12,.9,.75)*lv*(.6+.4*sin(uTime+vWPos.z*.1));}
        if(uScar.w>0.){float d=distance(vWPos.xz,uScar.xy);float r=smoothstep(uScar.z,uScar.z*.86,d);float ed=smoothstep(3.,0.,abs(d-uScar.z*.95));gAlb*=mix(1.,.35,r*uScar.w);gEm+=vec3(1.6,.25,.12)*ed*uScar.w;}}`,fColor:`diffuseColor.rgb=gAlb;`,fRough:`roughnessFactor=clamp(gRou-uWet*.45,.08,1.);`,fNormal:`normal=normalize((viewMatrix*vec4(normalize(gNw+vec3(gTn.x,0.,gTn.z)*1.15*uTq),0.)).xyz);`,fEmis:`totalEmissiveRadiance+=gEm;`,fAO:`float gao=mix(.55,1.,clamp(texture2D(uAux,bUv(vWPos.xz)).a+.35,0.,1.));reflectedLight.indirectDiffuse*=gao;reflectedLight.indirectSpecular*=gao;`}),this.mesh=new K(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.castShadow=t.terrainShadow!==!1;let o=new hl({depthPacking:mt});o.onBeforeCompile=e=>{Object.assign(e.uniforms,i,{uFocus:Y.uFocus}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+a).replace(`#include <begin_vertex>`,`vec3 transformed=node();`)},this.mesh.customDepthMaterial=o,this.group.add(this.mesh),this.makeRibbon(n),this.fr=new gc,this.box=new ra,this.m4=new U,this.bounds=this.makeBounds()}setRange(e){let t=[],n=46*e;for(let e=0;e<8;e++)t.push(new z(n*.68,n*.98)),n*=2.1;this.morph.value=t}makeBounds(){let e=this.W.h,t=[],n=i1/32,r=new Float32Array(n*n).fill(1e9),i=new Float32Array(n*n).fill(-1e9);for(let t=0;t<i1;t++)for(let a=0;a<i1;a++){let o=(t>>5)*n+(a>>5),s=e[t*i1+a];s<r[o]&&(r[o]=s),s>i[o]&&(i[o]=s)}for(t.push([n,r,i]);n>1;){let e=n/2,a=new Float32Array(e*e).fill(1e9),o=new Float32Array(e*e).fill(-1e9);for(let t=0;t<n;t++)for(let s=0;s<n;s++){let c=(t>>1)*e+(s>>1),l=t*n+s;a[c]=Math.min(a[c],r[l]),o[c]=Math.max(o[c],i[l])}n=e,r=a,i=o,t.push([n,r,i])}return t}update(e,t,n=60){this.m4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.m4);let r=0,i=this.nodes,a=t,o=this.morph.value,s=(e,t,c)=>{let l=32<<e,u=t*l-r1,d=c*l-r1,[f,p,m]=this.bounds[e],h=c*f+t,g=this.box;g.min.set(u,p[h]-1,d),g.max.set(u+l,m[h]+1,d+l);let _=Math.max(u-a.x,0,a.x-u-l),v=Math.max(d-a.z,0,a.z-d-l),y=Math.hypot(_,v);if(!(!this.fr.intersectsBox(g)&&y>n)&&!(m[h]<-26)){if(e>0&&y<o[e-1].y)for(let n=0;n<4;n++)s(e-1,t*2+(n&1),c*2+(n>>1));else r<512&&(i[r*4]=u,i[r*4+1]=d,i[r*4+2]=l,i[r*4+3]=e,r++)}};s(6,0,0),this.geo.instanceCount=r,this.attr.clearUpdateRanges(),this.attr.addUpdateRange(0,r*4),this.attr.needsUpdate=!0,this.count=r}makeRibbon(e){let t=new tl(1,1,220,14),n=this.rib={...e,uR:{value:new B(1,0,0)},uO:{value:new B},uSpan:{value:40},uOp:{value:0},uTq:{value:0}},r=`uniform vec3 uR,uO;uniform float uSpan;varying float vD;${b1}`,i=y_(new ml({roughness:1,transparent:!0}),{key:`ribbon`,uniforms:n,vPars:r,vBegin:`vec3 rp=uO+uR*position.x*2.*uSpan;float rh=hAt(rp.xz);float dv=.5-position.y;vD=dv*dv*46.;transformed=vec3(rp.x,rh+.02-vD,rp.z);`,fPars:`varying float vD;uniform float uOp;uniform vec3 uR;${x1}${C1}`,fStart:`vec2 q=vec2(dot(vWPos,uR),vWPos.y);gdx=dFdx(q);gdy=dFdy(q);vec4 b1=texture2D(uB1,bUv(vWPos.xz)),b2=texture2D(uB2,bUv(vWPos.xz));float bw[7];bw[0]=b1.x;bw[1]=b1.y;bw[2]=b1.z;bw[3]=b1.w;bw[4]=b2.x;bw[5]=b2.y;bw[6]=b2.z;int bi=0;float bm=0.;for(int i=0;i<7;i++)if(bw[i]>bm){bm=bw[i];bi=i;}
        vec4 c,n;float e=vn2(q*1.3)*.5+vn2(q*vec2(.35,.7))*.9;gS(BL[bi*3],q,.4,c,n);vec3 top=c.rgb*BT[bi*3]*1.05;gS(2,q,.33,c,n);vec3 dirt=c.rgb*mix(vec3(1.),BT[bi*3+1],.55);gS(BL[bi*3+2],q,.2,c,n);vec3 rock=c.rgb*BT[bi*3+2]*.9;
        vec3 col=mix(top,dirt,smoothstep(.12,.26,vD-e*.28));col=mix(col,rock,smoothstep(1.7,2.1,vD-e*1.4));col=mix(col,rock*vec3(.55,.6,.68),smoothstep(7.,9.,vD-e*3.));
        float line=smoothstep(.12,.0,abs(vD-e*.28-.2))*.35+smoothstep(.1,.0,abs(vD-e*1.4-1.9))*.3;col*=1.-line;
        vec2 gi=floor(q*.7),gf=fract(q*.7)-.5;float gh=h12(gi+3.);vec3 gemc=mix(vec3(.1,1.,.75),vec3(1.,.5,.12),step(.5,fract(gh*7.)));float gem=gh>.86?smoothstep(.2,.12,abs(gf.x)*1.3+abs(gf.y)):0.;gem*=smoothstep(2.4,3.2,vD);`,fColor:`diffuseColor=vec4(col*(1.-smoothstep(5.,30.,vD)*.75),uOp);`,fEmis:`totalEmissiveRadiance+=gemc*gem*(1.1+.5*sin(uTime*2.+gh*40.));`,fNormal:`normal=normalize(vec3(0.,.25,1.)+vec3(n.r-.5,n.g-.5,0.)*.8);`});this.ribbon=new K(t,i),this.ribbon.frustumCulled=!1,this.ribbon.visible=!1,this.ribbon.renderOrder=2,this.group.add(this.ribbon);let a=new wo({transparent:!0,depthWrite:!1});y_(a,{key:`wribbon`,uniforms:n,vPars:r,vBegin:`vec3 rp=uO+uR*position.x*2.*uSpan;float rh=min(hAt(rp.xz),0.);float sy=sin(rp.x*.7+uTime*1.3)*.06+sin(rp.z*.9+uTime)*.06;float k=position.y+.5;vD=1.-k;transformed=vec3(rp.x,mix(rh,sy,k),rp.z);`,fPars:`varying float vD;uniform float uOp;`,fColor:`float foam=smoothstep(.05,.0,vD);diffuseColor=vec4(mix(vec3(.05,.42,.48),vec3(.0,.1,.2),vD)+foam*.6,uOp*(.62+foam*.3));`}),this.wrib=new K(t,a),this.wrib.frustumCulled=!1,this.wrib.visible=!1,this.wrib.renderOrder=3,this.group.add(this.wrib)}setRibbon(e,t,n,r,i){let a=e>.01;if(this.ribbon.visible=this.wrib.visible=a,!a)return;let o=this.rib;o.uOp.value=e,o.uR.value.copy(n),o.uO.value.copy(t).addScaledVector(r,i)}},E1=e=>new W(e),e0=(e,t,n)=>e+(t-e)*n,t0=[[0,`#050d1c`,`#0f2c3a`,`#1d4a55`,`#9fc8e8`,.55,`#31566b`,`#17232a`,.85],[.2,`#0b1a33`,`#24505c`,`#5b7a78`,`#b8cfe0`,.5,`#3f6677`,`#1e2a2c`,.85],[.255,`#2d5f86`,`#f0a06a`,`#ff8a45`,`#ff9d5c`,2,`#9db8c4`,`#5c4638`,1.05],[.34,`#3f8fc4`,`#bfe0dc`,`#ffe0a8`,`#ffe2b4`,3.4,`#bfe2ee`,`#75704c`,1.35],[.5,`#2f86c6`,`#b4dfe6`,`#fff0cc`,`#fff4dc`,3.9,`#c4e8f2`,`#7c7a50`,1.45],[.66,`#3a83b8`,`#d7dfc4`,`#ffdc9a`,`#ffe0a4`,3.5,`#bfdfe8`,`#7a6f48`,1.35],[.745,`#33567e`,`#f59a5a`,`#ff7436`,`#ff8a48`,2.1,`#a9a6ac`,`#60442f`,1.05],[.8,`#101f38`,`#355a62`,`#b5603c`,`#a8c4e0`,.5,`#476a7a`,`#25292a`,.85],[1,`#050d1c`,`#0f2c3a`,`#1d4a55`,`#9fc8e8`,.55,`#31566b`,`#17232a`,.85]].map(e=>e.map(e=>typeof e==`string`?E1(e):e)),n0=[null,[`#f3c48a`,.3,1],[`#dcecf5`,.34,.55],[`#6e3a26`,.62,.42],[`#5d8468`,.6,.32],[`#9fe0d0`,.32,.8],[`#22424a`,.72,.4]].map(e=>e&&[E1(e[0]),e[1],e[2]]),r0={uTop:{value:E1(`#2f86c6`)},uHor:{value:E1(`#b4dfe6`)},uCloud:{value:.45},uStars:{value:0},uVF:{value:.7},uAsp:{value:1},uCR:{value:new V},uRift:{value:1},uAur:{value:0},uCl:{value:1},uRiftDir:{value:new B(0,.6,-.8)},uDisc:{value:1}},i0=`uniform vec3 uTop,uHor,uRiftDir;uniform float uCloud,uStars,uRift,uAur,uCl,uDisc;
vec3 skyBase(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,1.-exp(-h*3.2));float s=max(dot(d,uSunDir),0.);c+=uFogSun*(pow(s,6.)*.28+pow(s,48.)*.45)*(1.-uStars*.8);return mix(c,uFogCol,exp(-h*14.)*.75);}`,a0=class{constructor(e,t){let n=this.mat=new fl({depthWrite:!1,depthTest:!0,uniforms:{...Y,...r0},vertexShader:`uniform mat3 uCR;uniform float uVF,uAsp;varying vec3 vD;void main(){vD=uCR*vec3(position.x*uVF*uAsp,position.y*uVF,-1.);gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec3 vD;uniform vec3 uFogCol,uFogSun,uSunDir,uSunCol;uniform float uTime;${g_}${i0}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.;a*=.5;}return s;}
      void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);float up=smoothstep(-.02,.12,d.y);
       if(uStars>.01){vec3 q=d*160.;vec3 i=floor(q);float h=h13(i);float st=step(.9935,h)*smoothstep(.5,.1,length(fract(q)-.5));c+=st*(.6+.5*sin(uTime*2.+h*900.))*uStars*up*mix(vec3(.7,.95,1.),vec3(1.,.8,.55),fract(h*77.))*1.6;}
       float sd=dot(d,uSunDir);c+=mix(uSunCol*vec3(1.,.93,.8)*14.,vec3(.8,.95,1.)*2.2,uStars)*smoothstep(mix(.9994,.9990,uStars),mix(.9997,.9993,uStars),sd)*uDisc;
       if(uAur>.01){float y=d.y;vec2 a=d.xz/max(y+.12,.05);float w=fb(a*.55+vec2(uTime*.02,0.));float b=pow(smoothstep(.36,.5,w)*smoothstep(.66,.5,w),1.5)*smoothstep(.05,.3,y)*smoothstep(.95,.4,y);float r=fb(vec2(a.x*7.+w*9.,uTime*.1));c+=mix(vec3(.05,1.,.62),vec3(.1,.7,1.),smoothstep(.2,.7,y))*b*(.35+r)*uAur*1.1;}
       if(uRift>.01){vec3 R=normalize(uRiftDir);vec3 X=normalize(cross(R,vec3(0.,1.,0.))),Y=cross(X,R);float z=dot(d,R);if(z>.2){vec2 p=vec2(dot(d,X),dot(d,Y))/z;float jag=(vn2(vec2(p.y*7.,1.))-.5)*.16+(vn2(vec2(p.y*23.,5.))-.5)*.05;float w=.055*smoothstep(.62,.1,abs(p.y))*(1.+.1*sin(uTime*.7));float x=abs(p.x+jag);float core=smoothstep(w,w*.55,x)*step(abs(p.y),.62);float glow=exp(-max(x-w,0.)*13.)*smoothstep(.75,.2,abs(p.y));
         vec3 inn=mix(vec3(.02,.1,.14),vec3(.1,.9,.75),pow(vn2(p*9.+uTime*.15),3.))+vec3(1.,.55,.2)*pow(vn2(p*31.-uTime*.1),9.)*4.;c=mix(c,inn,core*uRift);c+=mix(vec3(.2,1.,.82),vec3(1.,.55,.2),smoothstep(-.4,.4,p.y))*glow*uRift*(.55+uStars*.35);
         for(int k=0;k<9;k++){float f=float(k);float a=f*2.399+uTime*.012*(1.+f*.1);vec2 o=vec2(cos(a),sin(a)*1.25)*(.2+.045*f);vec2 q=p-o;float t=a*2.+uTime*.05;q=mat2(cos(t),sin(t),-sin(t),cos(t))*q;float s=max(abs(q.x)*1.1+q.y*.55,-q.y)-.013-.013*h12(vec2(f,2.));float sh=smoothstep(.003,.0,s);c=mix(c,mix(uHor*.35,uTop*.8+.1,step(q.x,0.))+vec3(.1,.5,.42)*step(-.004,s),sh*uRift*.92);}}}
       if(uCl>.5&&d.y>.0){vec2 p=d.xz/(d.y+.11)*1.15+uTime*vec2(.006,.003);float n=fb(p);float k=smoothstep(1.-uCloud,1.35-uCloud*.75,n+.12)*smoothstep(.0,.2,d.y);if(k>.001){float n2=fb(p+uSunDir.xz*.16);float lit=clamp((n-n2)*3.2+.55,0.,1.);vec3 cc=mix(mix(uTop,uHor,.45)*.75,uHor*.7+uSunCol*(.35-.24*uStars),lit);cc+=uFogSun*pow(max(sd,0.),8.)*.7*(1.-k*.6);c=mix(c,cc,k*.88);}}
       c=mix(uFogCol,c,smoothstep(-.06,.05,d.y));gl_FragColor=vec4(c,1.);}`}),r=new fo;r.setAttribute(`position`,new G([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new K(r,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5,e.add(this.mesh),this.time=.36,this.tint=E1(`#ffffff`),this.tintK=0,this.fogM=1,this.weather=0,this.rain=0,this.preset=null,this.cloudT=.45,this.mix=new Float32Array(7),t&&(this.makeWater(t),e.add(this.water)),this.W=t,this._a=E1(0)}makeWater(e){let t=new tl(1,1,96,96);t.rotateX(-Math.PI/2);let n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e)*2,r=n.getZ(e)*2,i=e=>Math.sign(e)*(Math.abs(e)*60+Math.abs(e)**4*1500);n.setXYZ(e,i(t),0,i(r))}let r=S1(e),i=this.wmat=new fl({transparent:!0,depthWrite:!0,uniforms:{...Y,...r0,...r,uO:{value:new z}},vertexShader:`uniform float uTime;uniform vec2 uO;varying vec3 vW;varying float vH;${b1}void main(){vec3 p=position+vec3(uO.x,0.,uO.y);float h=hAt(p.xz);float d=clamp(-h*.25,0.,1.);p.y=(sin(p.x*.32+uTime*1.1)*.12+sin(p.z*.27+uTime*.9+p.x*.1)*.12+sin((p.x+p.z)*.9+uTime*1.7)*.03)*d;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vW;uniform vec3 uFogCol,uFogSun,uSunDir,uSunCol;uniform vec4 uFogRange;uniform float uTime,uCamBack,uWet,uFlat;uniform sampler2D uB1,uB2;${g_}${i0}${b1}
      float wv(vec2 p){return vn2(p+uTime*vec2(.5,.2))*.6+vn2(p*2.3-uTime*vec2(.3,.6))*.3+vn2(p*5.1+uTime*vec2(-.6,.4))*.14;}
      void main(){vec3 v=vW-cameraPosition;float L=length(v);v/=L;float h=hAt(vW.xz);float dp=vW.y-h;if(dp<0.)discard;float ds=max(0.,L-uCamBack);float e=.12;vec2 q=vW.xz*.55;float a=wv(q);float nk=.5/(1.+ds*.012);vec3 n=normalize(vec3((a-wv(q+vec2(e,0.)))/e*nk*.55,1.,(a-wv(q+vec2(0.,e)))/e*nk*.55));
       float cz=max(dot(-v,n),0.);float fr=.03+.97*pow(1.-cz,5.);vec3 r=reflect(v,n);r.y=abs(r.y);vec3 rf=skyBase(r);float sp=pow(max(dot(r,uSunDir),0.),320.)*7.+pow(max(dot(r,uSunDir),0.),36.)*.3;rf+=uSunCol*sp;
       vec2 bu=(vW.xz+1024.)/2048.;vec4 b1=texture2D(uB1,bu),b2=texture2D(uB2,bu);vec3 sh=vec3(.10,.62,.58),de=vec3(.015,.13,.2);sh=mix(sh,vec3(.22,.36,.16),b2.x);de=mix(de,vec3(.05,.1,.05),b2.x);sh=mix(sh,vec3(.35,.7,.85),b1.z);
       float k=1.-exp(-dp*.42);float day=clamp(dot(uTop,vec3(1.2)),.06,1.);vec3 c=mix(sh,de,k)*day;float ca=pow(1.-abs(vn2(vW.xz*1.1+uTime*.6)-vn2(vW.xz*1.3-uTime*.5))*1.7,6.);c+=vec3(.3,.5,.4)*max(ca,0.)*(1.-k)*day*.55;c=mix(c,rf,fr*.9);
       float fo=smoothstep(.55,.0,dp+sin(uTime*1.2+vW.x*.5+vW.z*.4)*.12)*smoothstep(.35,.62,vn2(vW.xz*2.4+uTime*.35)+smoothstep(.2,.0,dp)*.5);c=mix(c,vec3(.95)*day+uFogSun*.05,fo*.85);
       float al=clamp(mix(.35,.97,k)+fr*.6+fo,0.,1.)*smoothstep(0.,.12,dp);float d=max(0.,ds-uFogRange.x);float f=1.-exp(-pow(d/uFogRange.y,1.35));float s=pow(max(dot(v,uSunDir),0.),6.);c=mix(c,mix(uFogCol,uFogSun,s*.75),clamp(f*1.05,0.,1.));gl_FragColor=vec4(c,max(al,f));}`});this.water=new K(t,i),this.water.frustumCulled=!1,this.water.renderOrder=1}biomeMix(e,t,n,r){for(let i=0;i<7;i++){let a=e.weight(i,t,n);this.mix[i]+=(a-this.mix[i])*Math.min(1,r*.8)}}update(e,t,n,r=1440){this.freeze||(this.time=(this.time+e/r)%1);let i=this.time,a=0;for(;a<t0.length-2&&t0[a+1][0]<=i;)a++;let o=t0[a],s=t0[a+1],c=(i-o[0])/(s[0]-o[0]),l=r0,u=(e,t)=>e.copy(o[t]).lerp(s[t],c);u(l.uTop.value,1),u(l.uHor.value,2),u(Y.uFogSun.value,3),u(Y.uSunCol.value,4);let d=e0(o[5],s[5],c),f=e0(o[8],s[8],c);u(t.hemi.color,6),u(t.hemi.groundColor,7),Y.uFogCol.value.copy(l.uHor.value).lerp(l.uTop.value,.22);let p=1-Math.min(1,Math.max(0,Math.min((i-.21)/.06,(.79-i)/.05)));this.night=p,Y.uNight.value=p,l.uStars.value=p;let m=(i-.25)*Math.PI*2,h=Math.sin(m)>-.02?m:m+Math.PI;Y.uSunDir.value.set(Math.cos(h)*.8,Math.max(.16,Math.sin(h)),.42+.1*Math.cos(h)).normalize();let g=1,_=1;for(let e=1;e<7;e++){let t=this.mix[e],n=n0[e];if(!n||t<.01)continue;let r=this._a.copy(n[0]).multiplyScalar(e0(1,.22,p));Y.uFogCol.value.lerp(r,t*n[1]*1.15),l.uHor.value.lerp(r,t*n[1]),l.uTop.value.lerp(r,t*n[1]*.42),g*=e0(1,n[2],t),(e===3||e===6)&&(_*=e0(1,.74,t))}let v=this.rain;if(v>.01){let e=this._a.set(`#6d7f86`).multiplyScalar(e0(1,.2,p));Y.uFogCol.value.lerp(e,v*.7),l.uHor.value.lerp(e,v*.7),l.uTop.value.lerp(e,v*.75),g*=e0(1,.42,v),d*=e0(1,.35,v)}if(this.preset){let e=this.preset,n=e.k??1;l.uTop.value.lerp(e.top,n),l.uHor.value.lerp(e.hor,n),Y.uFogCol.value.lerp(e.fog,n),e.sun&&Y.uSunCol.value.lerp(e.sun,n),e.sunK&&(d=e0(d,e.sunK,n)),e.amb&&(f=e0(f,e.amb,n)),e.ground&&t.hemi.groundColor.lerp(e.ground,n),e.sky&&t.hemi.color.lerp(e.sky,n),g=e0(g,e.fogM||g,n)}l.uCloud.value+=((v>.2?.82:this.cloudT)-l.uCloud.value)*Math.min(1,e*.3),l.uCl.value=t.q.clouds,l.uAur.value=p*Math.min(1,this.mix[2]*1.4+this.mix[5]*.8+.12),Y.uWet.value+=(+(v>.3)-Y.uWet.value)*Math.min(1,e*.12);let y=n.p.flat;Y.uFogRange.value.set(e0(26,60,y)*this.fogM,430*g*this.fogM*e0(1,.8,y),this.preset?-999:2,24),t.sun.color.copy(Y.uSunCol.value),t.sun.intensity=d*_,t.hemi.intensity=f*(1-v*.25)*1.75,t.rayK=(1-p)*(1-v)*.5;let b=n.cam,x=e0(Math.tan(b.fov*Math.PI/360),Math.tan(28*Math.PI/180),Math.min(1,Math.max(0,(24-b.fov)/12)));l.uVF.value=x,l.uAsp.value=b.aspect,l.uCR.value.setFromMatrix4(b.matrixWorld);let S=n.focus;l.uRiftDir.value.set(-S.x,620+Math.hypot(S.x,S.z)*.32,-S.z).normalize(),this.rift&&l.uRiftDir.value.copy(this.rift),this.water&&this.wmat.uniforms.uO.value.set(Math.round(S.x/4)*4,Math.round(S.z/4)*4)}},o0={mese:{m:`t_mese`,r:.42,s:[1.25,1.9],hp:60,tool:`axe`,drop:[[`odun`,4,7],[`recine`,0,1],[`tohum`,0,2]],leaf:0,big:1,ad:`Meşe`},hus:{m:`t_hus`,r:.26,s:[1.15,1.6],hp:45,tool:`axe`,drop:[[`odun`,3,5],[`lif`,0,2]],leaf:1,big:1,ad:`Huş`},cam:{m:`t_cam`,r:.34,s:[1.1,2],hp:60,tool:`axe`,drop:[[`odun`,4,7],[`recine`,1,2]],big:1,ad:`Karlı Çam`},akasya:{m:`t_akasya`,r:.34,s:[1.2,1.7],hp:50,tool:`axe`,drop:[[`odun`,3,6],[`recine`,0,2]],leaf:1,big:1,ad:`Akasya`},yanik:{m:`t_yanik`,r:.34,s:[1.1,1.7],hp:40,tool:`axe`,drop:[[`odun`,2,4],[`komur`,1,3]],big:1,ad:`Yanık Ağaç`},sogut:{m:`t_sogut`,r:.5,s:[1.3,2],hp:70,tool:`axe`,drop:[[`odun`,4,7],[`lif`,1,3]],leaf:3,big:1,ad:`Bataklık Söğüdü`},kristal:{m:`t_kristal`,r:.6,s:[1,2.1],hp:80,tool:`pick`,lv:1,drop:[[`kristalP`,1,3],[`tas`,1,3]],big:1,ad:`Kristal Ağaç`},olu:{m:`t_olu`,r:.3,s:[1.1,1.7],hp:35,tool:`axe`,drop:[[`odun`,2,4]],big:1,ad:`Ölü Ağaç`},mantar:{m:`t_mantar`,r:.5,s:[.9,2],hp:45,tool:`axe`,drop:[[`mantarY`,2,5],[`lif`,1,3]],big:1,ad:`Dev Mantar`},kaktus:{m:`t_kaktus`,r:.4,s:[.8,1.4],hp:35,tool:`axe`,drop:[[`lif`,2,4],[`su`,0,1]],big:1,ad:`Kaktüs`},mercan:{m:`t_mercan`,r:.4,s:[.8,1.6],hp:30,tool:`pick`,drop:[[`tas`,1,2],[`kristalB`,0,1]],ad:`Mercan`},kaya0:{m:`rock0`,r:.95,s:[.8,1.8],hp:60,tool:`pick`,drop:[[`tas`,4,8]],ad:`Kaya`},kaya1:{m:`rock1`,r:.8,s:[.9,2.2],hp:70,tool:`pick`,drop:[[`tas`,5,9]],big:1,ad:`Dikili Kaya`},kaya2:{m:`rock2`,r:.55,s:[.5,1.2],hp:25,tool:`pick`,drop:[[`tas`,2,4]],ad:`Taş`},kaya3:{m:`rock3`,r:1.15,s:[1,2.8],hp:110,tool:`pick`,drop:[[`tas`,7,12]],big:1,ad:`Katmanlı Kaya`},komur:{m:`ore0`,r:.75,s:[.9,1.3],hp:60,tool:`pick`,drop:[[`komur`,3,6],[`tas`,1,3]],ore:`#3a3a40`,ad:`Kömür Damarı`},bakir:{m:`ore1`,r:.75,s:[.9,1.3],hp:70,tool:`pick`,drop:[[`cevherB`,3,5],[`tas`,1,3]],ore:`#e07a3a`,ad:`Bakır Damarı`},demir:{m:`ore2`,r:.75,s:[.9,1.3],hp:95,tool:`pick`,lv:1,drop:[[`cevherD`,3,5],[`tas`,1,3]],ore:`#c9b8a8`,ad:`Demir Damarı`},buz:{m:`ore3`,r:.75,s:[.9,1.4],hp:95,tool:`pick`,lv:1,drop:[[`kristalB`,2,4]],ore:`#8fe0ff`,ad:`Buz Kristali`},prizma:{m:`ore4`,r:.8,s:[.9,1.4],hp:130,tool:`pick`,lv:2,drop:[[`kristalP`,2,4]],ore:`#4dffd0`,ad:`Prizma Damarı`},kor:{m:`ore5`,r:.75,s:[.9,1.3],hp:120,tool:`pick`,lv:2,drop:[[`kristalK`,2,4],[`komur`,1,3]],ore:`#ff8a2a`,ad:`Kor Damarı`},cali:{m:`bush0`,r:0,s:[.9,1.4],hp:1,pick:1,drop:[[`meyve`,2,4],[`tohum`,0,1]],leaf:0,ad:`Yemiş Çalısı`},lif:{m:`bush1`,r:0,s:[.9,1.5],hp:1,pick:1,drop:[[`lif`,2,4]],ad:`Lif Otu`},cicek0:{m:`flower0`,r:0,s:[.9,1.5],hp:1,pick:1,drop:[[`cicek`,1,1]],tiny:1,ad:`Çiçek`},cicek1:{m:`flower1`,r:0,s:[.9,1.5],hp:1,pick:1,drop:[[`cicek`,1,1]],tiny:1,ad:`Çiçek`},cicek2:{m:`flower2`,r:0,s:[.9,1.5],hp:1,pick:1,drop:[[`cicek`,1,1]],tiny:1,ad:`Çiçek`},cicek3:{m:`flower3`,r:0,s:[.9,1.5],hp:1,pick:1,drop:[[`cicek`,1,1]],tiny:1,ad:`Çiçek`}},s0=Object.keys(o0);s0.forEach((e,t)=>{o0[e].i=t,o0[e].k=e});var c0=[[[`mese`,5],[`hus`,3]],[[`kaktus`,3],[`akasya`,4]],[[`cam`,1]],[[`yanik`,1]],[[`sogut`,5],[`mantar`,3],[`olu`,2]],[[`kristal`,4],[`hus`,1],[`mercan`,1]],[[`olu`,3],[`kristal`,1]]],l0=[.5,.12,.42,.2,.4,.26,.13],u0=[.05,.17,.1,.2,.05,.1,.22],d0=[[`kaya0`,`kaya2`,`kaya2`],[`kaya3`,`kaya1`,`kaya0`],[`kaya0`,`kaya1`],[`kaya3`,`kaya1`,`kaya0`],[`kaya0`,`kaya2`],[`kaya1`,`kaya3`],[`kaya3`,`kaya1`]],f0=[[[`komur`,4],[`bakir`,5]],[[`bakir`,4],[`demir`,4],[`komur`,1]],[[`buz`,5],[`demir`,3]],[[`kor`,4],[`komur`,3],[`demir`,3]],[[`komur`,3],[`bakir`,2],[`demir`,2]],[[`prizma`,5],[`buz`,1],[`demir`,1]],[[`prizma`,2],[`kor`,2]]],p0=[[`cali`,`lif`,`cicek0`,`cicek1`,`cicek2`,`cicek3`,`cicek1`,`cicek0`],[`lif`],[],[],[`lif`,`lif`,`cicek3`,`cali`],[`cicek3`,`cicek2`,`lif`],[]],m0=(e,t)=>{let n=0;for(let t of e)n+=t[1];t*=n;for(let n of e)if((t-=n[1])<=0)return n[0];return e[0][0]},h0=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=o1(r,i,n),c=o1(r+1,i,n),l=o1(r,i+1,n),u=o1(r+1,i+1,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o};function g0(e,t,n,r){let i=[],a=t*16-r1,o=n*16-r1;for(let s=0;s<16;s++){let c=e=>o1(t*16+(s&3),n*16+(s>>2),e),l=a+((s&3)+.1+c(1)*.8)*4,u=o+((s>>2)+.1+c(2)*.8)*4,d=e.height(l,u);if(d<-9)continue;let f=e.biome(l,u),p=e.slope(l,u),m=e.road(l,u),h=e.arena(l,u);if(m>.3||h>.3||r&&r(l,u))continue;let g=null,_=c(3);if(d<.6)d<-1.6&&_<.1?g=`mercan`:_>.97&&(g=`kaya2`);else{let e=h0(l*.016,u*.016,5)*.65+h0(l*.05,u*.05,6)*.35,t=l0[f]*Math.min(1.7,Math.max(0,(e-.3)*3.4));p<.75&&_<t*(d<2.4&&f!==4?.15:1)?g=m0(c0[f],c(4)):_>1-u0[f]*(p>.4?1.6:1)?g=c(5)<(p>.25?.42:.22)?m0(f0[f],c(6)):d0[f][c(4)*d0[f].length|0]:p<.5&&p0[f].length&&_>.42&&_<.42+.24*(1.2-e)&&(g=p0[f][c(4)*p0[f].length|0])}if(!g)continue;let v=o0[g],y=v.s[0]+(v.s[1]-v.s[0])*c(7)*c(7)*(v.big?1:1.2);i.push({id:(n*128+t)*16+s,t:g,x:l,y:d-.06*y,z:u,s:y,r:c(8)*6.283,hp:v.hp*y,b:f})}return i}var _0=new W,v0=new U,y0=new dn,b0=new B,x0=new B,S0=new mr;function C0(e,t,n,r=1,i=1){let a=X.models.geometry(e).userData.extra,o=a.leaves,s=[],c=[],l=[],u=[],d=[],f=a.leaf.map(e=>new W(e)),p=0,m=()=>o1(++p,i,9),h=o.reduce((e,t)=>e+t[1],0)/o.length,g=(t&1)*.5,_=(t>>1)*.5,v=new B,y=new B,b=new B,x=new B;for(let e of o)for(let i=0;i<n;i++){let a=e[3]*r*(t===3?1.05:1.18),o=t===3;S0.set(o?(m()-.5)*.5:(m()-.5)*2.4,m()*6.283+i*6.283/n,o?0:(m()-.5)*2.4,`YXZ`),y0.setFromEuler(S0),v.set(a,0,0).applyQuaternion(y0),y.set(0,o?a*1.3:a,0).applyQuaternion(y0),x.set(e[0],e[1]-(o?a*.5:0),e[2]),n>2&&x.add(b0.set(m()-.5,(m()-.5)*.7,m()-.5).multiplyScalar(a*.7));let p=s.length/3;_0.copy(f[m()*f.length|0]).multiplyScalar(.8+m()*.4);for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=x.x+v.x*t+y.x*n,i=x.y+v.y*t+y.y*n,o=x.z+v.z*t+y.z*n;s.push(r,i,o),b.set(r-e[0],i-e[1]+a*.5,o-e[2]).normalize().add(b0.set(r,(i-h)*1.2+.8,o).normalize().multiplyScalar(1.1)).normalize(),c.push(b.x,b.y,b.z),l.push(g+(t*.485+.5)*.5,_+(.5-n*.485)*.5);let d=Math.min(1,.5+.55*Math.max(0,(i-h)/2.4+.55));u.push(_0.r*d,_0.g*d,_0.b*d)}d.push(p,p+1,p+2,p,p+2,p+3)}let S=new fo;return S.setAttribute(`position`,new G(s,3)),S.setAttribute(`normal`,new G(c,3)),S.setAttribute(`uv`,new G(l,2)),S.setAttribute(`aLc`,new G(u,3)),S.setIndex(d),S}function w0(e=1){return y_(new ml({map:X.leaf,alphaTest:.42,side:2,roughness:.72}),{key:`leaf`,cut:1.9,uniforms:{uWk:{value:e}},vPars:`attribute vec3 aLc;varying vec3 vLc;uniform float uWk;`,vBegin:`vLc=aLc;`,vSkinned:`{vec3 ip=vec3(0.);
      #ifdef USE_INSTANCING
      ip=instanceMatrix[3].xyz;float hh=fract(sin(dot(ip.xz,vec2(12.98,78.23)))*4375.5);vLc*=.84+.34*hh;vLc=mix(vLc,vLc.grb*vec3(1.25,.95,.8),step(.88,hh)*.55);
      #endif
      float a=uTime*1.4+ip.x*.13+ip.z*.17;vec3 sw=uWind*(sin(a)*.5+.5*sin(a*2.3+transformed.y))*.045*(1.+uGust)*max(transformed.y,0.)*uWk*.55;sw+=vec3(sin(uTime*4.+transformed.x*7.),cos(uTime*3.4+transformed.z*6.),sin(uTime*3.7+transformed.y*6.))*.022*(.6+uGust);transformed+=sw;}`,fPars:`varying vec3 vLc;`,fStart:`{vec3 fn=normalize(cross(dFdx(vWPos),dFdy(vWPos)));float nv=abs(dot(fn,normalize(vWPos-cameraPosition)));if(nv<.32&&h12(floor(gl_FragCoord.xy)+3.)>smoothstep(.08,.32,nv))discard;}`,fColor:`diffuseColor.rgb=diffuseColor.r*vLc*1.5;`,fNormal:`if(!gl_FrontFacing)normal=-normal;normal=normalize(mix(normal,normalize(vNormal),.75));`,fOut:`float bk=pow(max(dot(normalize(vWPos-cameraPosition),uSunDir),0.),4.);outgoingLight+=diffuseColor.rgb*uSunCol*(bk*.75+.05)*(1.-uNight*.85);if(uSnow>0.)outgoingLight=mix(outgoingLight,vec3(.8),uSnow*.4);`})}var T0=class{constructor(e,t,n){this.W=e,this.eng=t,this.group=new si,n.add(this.group),this.cells=new Map,this.gone=new Map,this.dmg=new Map,this.avoid=null,this.sets={},this.fr=new gc,this.sp=new to,this.visible=!0,this.shadowR=46,this.build()}build(){let e=this.group;this.mats=[],this.leafM=w0(1),this.leafMid=w0(1);for(let t of s0){let n=o0[t],r=this.sets[t]={},i=X.models.has(n.m+`_l`)?n.m+`_l`:n.m,a=X.models.geometry(n.m),o=this.propMat(t,a.userData.detail),s=(t,n,r,i)=>{let a=new fc(t,n,r);return a.instanceMatrix.setUsage(bt),a.count=0,a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,e.add(a),a},c=n.tiny?900:420;r.near=s(a,o,c,!n.tiny),r.mid=n.tiny?null:s(X.models.geometry(i),o,n.big?2600:1400,!n.tiny),n.leaf!==void 0&&(r.ln=s(C0(n.m,n.leaf,t===`cali`?4:5,1),this.leafM,c,!0),r.ln.instanceMatrix=r.near.instanceMatrix,r.mid&&(r.lm=s(C0(n.m,n.leaf,2,1.22),this.leafMid,n.big?2600:1400,!0),r.lm.instanceMatrix=r.mid.instanceMatrix))}X.onLeaf=e=>{for(let t of[this.leafM,this.leafMid])t.map=e,t.needsUpdate=!0}}propMat(e,t){let n=o0[e].m.startsWith(`rock`)||o0[e].m.startsWith(`ore`),r=o0[e].m.startsWith(`bush`)||o0[e].m.startsWith(`flower`)||o0[e].big&&!n,i=m1({detail:t,cut:o0[e].big,glowK:1.15,rimK:n?.18:.14,key:n?`rock`:e===`cam`?`cam`:r?`pl`:``,vPars:n||e===`cam`?`varying vec3 vTi;varying vec3 vWn;`:``,vEnd:n||e===`cam`?`vec3 ip=instanceMatrix[3].xyz;vWn=normalize(mat3(instanceMatrix)*vRestN);vTi=vec3(1.);`:``,fPars:n||e===`cam`?`varying vec3 vTi,vWn;uniform sampler2D uB1,uB2;`:``,fColor:n?`{vec4 a=texture2D(uB1,(vWPos.xz+1024.)/2048.),b=texture2D(uB2,(vWPos.xz+1024.)/2048.);vec3 t=vec3(1.)*a.x+vec3(1.4,.56,.3)*a.y+vec3(.78,.92,1.08)*a.z+vec3(.42,.36,.36)*a.w+vec3(.62,.72,.55)*b.x+vec3(.62,1.,.88)*b.y+vec3(.42,.5,.66)*b.z;float key=smoothstep(.12,.3,abs(vC.r-vC.g)+abs(vC.g-vC.b)+vM.z+vM.y*.6);diffuseColor.rgb*=mix(t*1.05,vec3(1.),key);float sn=smoothstep(.45,.75,vWn.y+(lum-.4)*.4)*a.z;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,.98),sn);float ms=smoothstep(.5,.8,vWn.y+(lum-.4)*.5)*(a.x*.75+b.x);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.14,.24,.06)*(.5+lum),ms*.7*(1.-key));}`:e===`cam`?`{float sn=smoothstep(.28,.62,vWn.y+(lum-.4)*.35+(vn3(vRest*2.)-.5)*.3);diffuseColor.rgb=mix(diffuseColor.rgb*1.5,vec3(.86,.93,.99),sn);}`:``});if(n&&Object.assign(i.userData.u,{uB1:this.W.tex.uB1,uB2:this.W.tex.uB2}),r){let e=i.onBeforeCompile;i.onBeforeCompile=t=>{e(t),t.vertexShader=t.vertexShader.replace(`#include <project_vertex>`,`#ifdef USE_INSTANCING
{vec3 ip=instanceMatrix[3].xyz;float a=uTime*1.4+ip.x*.13+ip.z*.17;transformed+=uWind*(sin(a)*.5+.5*sin(a*2.3+transformed.y))*.045*(1.+uGust)*max(transformed.y,0.)*.55;}
#endif
#include <project_vertex>`)}}return this.mats.push(i),i}cell(e,t){if(e<0||t<0||e>=128||t>=128)return null;let n=t*128+e,r=this.cells.get(n);if(r)return r;let i=g0(this.W,e,t,this.avoid);return r={cx:e,cz:t,x:e*16-r1+8,z:t*16-r1+8,y:this.W.height(e*16-r1+8,t*16-r1+8)+4,L:i,by:null},this.cells.set(n,r),this.pack(r),r}pack(e){let t=new Map,n=[];for(let r of e.L){if(this.gone.has(r.id))continue;let e=t.get(r.t);e||t.set(r.t,e=[]),S0.set((o1(r.id,1)-.5)*.12,r.r,(o1(r.id,2)-.5)*.12),v0.compose(b0.set(r.x,r.y,r.z),y0.setFromEuler(S0),x0.setScalar(r.s)),e.push(...v0.elements),o0[r.t].big&&n.push(r.x,r.y,r.z,r.s,o0[r.t].i,r.id%97/97)}e.by=[...t].map(([e,t])=>[e,new Float32Array(t)]),e.far=new Float32Array(n)}repack(e){let t=e>>4,n=this.cells.get(t);n&&this.pack(n)}setGone(e,t){t?this.gone.set(e,t):this.gone.delete(e),this.repack(e)}each(e,t,n,r){let i=Math.floor((e-n+r1)/16),a=Math.floor((e+n+r1)/16),o=Math.floor((t-n+r1)/16),s=Math.floor((t+n+r1)/16);for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=this.cell(o,c);if(i){for(let a of i.L)if(!this.gone.has(a.id)){let i=Math.hypot(a.x-e,a.z-t);i<n+o0[a.t].r*a.s&&r(a,i)}}}}find(e){let t=e>>4;return this.cell(t%128,t/128|0)?.L.find(t=>t.id===e)}bakeImpostors(e){let t=s0.filter(e=>o0[e].big),n=Math.ceil(t.length/4),r=new nr(1024,256*n,{samples:4,generateMipmaps:!0,minFilter:l}),i=new hi,a=new Eu(-1,1,1,-1,.1,60);this.imp={};let o=Y.uFogRange.value.x;Y.uFogRange.value.x=1e6,i.add(new du(`#ffffff`,`#8a8a80`,3));let s=new td(`#fff`,.7);s.position.set(.4,1,.8),i.add(s);let c=Y.uCamBack.value;Y.uCamBack.value=1e6;let u=e.getClearAlpha();e.setClearColor(`#000`,0),e.setRenderTarget(r),e.clear();let d=e.shadowMap.enabled;e.shadowMap.enabled=!1;let f=new Float32Array(s0.length*4);t.forEach((t,o)=>{let s=o0[t],c=X.models.geometry(s.m),l=new si,u=new fc(c,this.sets[t].near.material,1);if(u.setMatrixAt(0,v0.identity()),u.frustumCulled=!1,l.add(u),s.leaf!==void 0){let e=new fc(this.sets[t].ln.geometry,this.leafM,1);e.setMatrixAt(0,v0),e.frustumCulled=!1,l.add(e)}i.add(l);let d=c.boundingBox,p=Math.max(-d.min.x,d.max.x,-d.min.z,d.max.z)+(s.leaf===void 0?.1:1.15),m=d.max.y+(s.leaf===void 0?.1:1.4),h=Math.max(m/2,p);a.left=-h,a.right=h,a.top=h,a.bottom=-h,a.position.set(0,+h,30),a.lookAt(0,h,0),a.updateProjectionMatrix();let g=o%4,_=o/4|0;r.viewport.set(g*256,_*256,256,256),r.scissor.set(g*256,_*256,256,256),r.scissorTest=!0,e.setRenderTarget(r),e.render(i,a),i.remove(l),u.dispose(),f.set([g/4,_/n,h,0],s.i*4)}),e.setRenderTarget(null),e.shadowMap.enabled=d,e.setClearColor(`#000`,u),Y.uFogRange.value.x=o,Y.uCamBack.value=c,r.scissorTest=!1,this.impRT=r;let p=new nd;p.setAttribute(`position`,new G([-1,0,0,1,0,0,1,2,0,-1,2,0],3)),p.setIndex([0,1,2,0,2,3]),this.ia=new ic(new Float32Array(36e3),4),this.ib=new ic(new Float32Array(18e3),2),this.ia.setUsage(bt),this.ib.setUsage(bt),p.setAttribute(`aP`,this.ia),p.setAttribute(`aT`,this.ib),p.instanceCount=0;let m=new fl({uniforms:{...Y,t:{value:r.texture},uUV:{value:t.length?s0.map((e,t)=>new H(f[t*4],f[t*4+1],f[t*4+2],0)):[]},uHs:{value:new W},uHg:{value:new W},uSI:{value:1},uHI:{value:1}},vertexShader:`attribute vec4 aP;attribute vec2 aT;uniform vec4 uUV[${s0.length}];varying vec2 vU,vQ;varying vec3 vW;varying float vR;void main(){vec4 q=uUV[int(aT.x+.5)];vec3 c=aP.xyz;vec3 f=cameraPosition-c;f.y*=.35;f=normalize(f);vec3 r=normalize(cross(vec3(0.,1.,0.),f));vec3 u=cross(f,r);float s=aP.w*q.z;vec3 p=c+r*position.x*s+u*position.y*s;vW=p;vQ=position.xy-vec2(0.,1.);vU=q.xy+vec2(position.x*.49+.5,position.y*.49+.01)*vec2(${.25.toFixed(5)},${(1/n).toFixed(5)});vR=aT.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D t;uniform vec3 uHs,uHg,uSunCol,uFogCol,uFogSun,uSunDir;uniform vec4 uFogRange;uniform float uCamBack,uSI,uHI;varying vec2 vU,vQ;varying vec3 vW;varying float vR;void main(){vec4 c=texture2D(t,vU);if(c.a<.4)discard;vec3 a=c.rgb/max(c.a,.01)*.36*(.82+.36*vR);vec3 f=normalize(vec3(cameraPosition.x-vW.x,0.,cameraPosition.z-vW.z));vec3 r=vec3(f.z,0.,-f.x);vec3 n=normalize(r*vQ.x+vec3(0.,1.,0.)*(vQ.y*.8+.35)+f*.7);float d=max(dot(n,uSunDir),0.);vec3 l=a*(uSunCol*uSI*d*.75+mix(uHg,uHs,n.y*.5+.5)*uHI);
       vec3 v=vW-cameraPosition;float L=length(v);v/=L;float q=max(0.,L-uCamBack-uFogRange.x);float k=1.-exp(-pow(q/uFogRange.y,1.35));float hf=exp(-max(vW.y-uFogRange.z,0.)/uFogRange.w);k=clamp(k+(1.-k)*hf*.5*(1.-exp(-q/uFogRange.y*1.6)),0.,1.);gl_FragColor=vec4(mix(l,mix(uFogCol,uFogSun,pow(max(dot(v,uSunDir),0.),6.)*.75),k),1.);}`});this.im=new K(p,m),this.im.frustumCulled=!1,this.impN=9e3,this.group.add(this.im)}update(e,t,n){if(!this.visible)return;let r=this.eng.q,i=this.fr.setFromProjectionMatrix(v0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),a=this.sp,o=this.sets,s=r.propR,c=Math.floor((t.x+r1)/16),l=Math.floor((t.z+r1)/16),u=Math.ceil(s/16),d={},f={},p=0,m=this.warm?60:1e9;this.warm=!0;for(let e of s0)d[e]=0,f[e]=0;let h=this.ia.array,g=this.ib.array;if(!this.order||this.orderN!==u){this.orderN=u,this.order=[];for(let e=-u;e<=u;e++)for(let t=-u;t<=u;t++){let n=Math.hypot(t,e);n<=u&&this.order.push([t,e,n])}this.order.sort((e,t)=>e[2]-t[2])}for(let[e,n]of this.order){let u=c+e,_=l+n;if(u<0||_<0||u>=128||_>=128)continue;let v=this.cells.get(_*128+u);if(!v){if(m--<=0)break;v=this.cell(u,_)}if(!v.L.length)continue;let y=Math.hypot(v.x-t.x,v.z-t.z);if(!(y>s)&&(a.center.set(v.x,v.y,v.z),a.radius=19,!(!i.intersectsSphere(a)&&y>this.shadowR))){if(y<r.midR){let e=y<r.nearR;for(let[t,n]of v.by){let i=o[t];if(e||!i.mid&&y<r.nearR*1.7){let e=i.near,r=d[t];r+n.length<=e.instanceMatrix.array.length&&(e.instanceMatrix.array.set(n,r),d[t]=r+n.length)}else if(i.mid){let e=i.mid,r=f[t];r+n.length<=e.instanceMatrix.array.length&&(e.instanceMatrix.array.set(n,r),f[t]=r+n.length)}}}else{let e=v.far;for(let t=0;t<e.length&&p<this.impN;t+=6)h[p*4]=e[t],h[p*4+1]=e[t+1],h[p*4+2]=e[t+2],h[p*4+3]=e[t+3],g[p*2]=e[t+4],g[p*2+1]=e[t+5],p++}}}let _=(e,t,n)=>{e&&(e.count=n/16,e.visible=n>0,t&&(t.count=e.count,t.visible=e.visible),n&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,n),e.instanceMatrix.needsUpdate=!0))};for(let e of s0)_(o[e].near,o[e].ln,d[e]),_(o[e].mid,o[e].lm,f[e]);this.im.geometry.instanceCount=p,this.im.visible=p>0;for(let e of[this.ia,this.ib])e.clearUpdateRanges(),e.addUpdateRange(0,p*e.itemSize),e.needsUpdate=!0;let v=this.im.material.uniforms;if(v.uHs.value.copy(this.eng.hemi.color),v.uHg.value.copy(this.eng.hemi.groundColor),v.uSI.value=this.eng.sun.intensity,v.uHI.value=this.eng.hemi.intensity,this.impCount=p,this.cells.size>9e3)for(let[e,n]of this.cells)Math.hypot(n.x-t.x,n.z-t.z)>s*2&&this.cells.delete(e)}},E0=class{constructor(e,t,n){this.W=e,this.eng=t,this.scene=n,this.build(t.q.grass)}build(e){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose());let t=new nd,n=[],r=[];for(let e=0;e<3;e++){let t=n.length/3;for(let t=0;t<=3;t++){let r=t/3;t<3?n.push(-1,r,e,1,r,e):n.push(0,1,e)}for(let e=0;e<2;e++){let n=t+e*2;r.push(n,n+1,n+2,n+1,n+3,n+2)}let i=t+4;r.push(i,i+1,i+2)}t.setAttribute(`position`,new G(n,3)),t.setIndex(r);let i=this.R=Math.min(46,9+Math.sqrt(e)*.155),a=new Float32Array(e*4),o=Math.ceil(Math.sqrt(e)),s=7,c=()=>(((s=Math.imul(s^s>>>15,739982445)+0x9e3779b9|0)^s>>>13)>>>0)/4294967296;for(let t=0;t<e;t++)a[t*4]=(t%o+c())/o,a[t*4+1]=((t/o|0)+c())/o,a[t*4+2]=c(),a[t*4+3]=c();t.setAttribute(`aI`,new ic(a,4)),t.instanceCount=e;let l=[[`#2f5a17`,`#9ccf45`],[`#6b5524`,`#d8b45c`],[`#8fb2c4`,`#eef8ff`],[`#2a1a16`,`#a34a22`],[`#1f3a22`,`#8fae48`],[`#1c6a5a`,`#9af0d0`],[`#1f2b33`,`#5fb8b0`]].flat().map(e=>new W(e)),u=[1,.16,.06,.1,.8,.62,.1];this.u={...Y,...S1(this.W),uR:{value:i},uC:{value:l},uDn:{value:u},uHs:{value:this.eng.hemi.color},uHg:{value:this.eng.hemi.groundColor},uSI:{value:1},uHI:{value:1},uPush:{value:[0,1,2,3].map(()=>new H(0,-999,0,0))},uK:{value:1}};let d=new fl({side:2,uniforms:this.u,vertexShader:`attribute vec4 aI;uniform vec3 uFocus,uWind;uniform vec4 uPush[4];uniform float uTime,uGust,uR,uK,uFlat;uniform vec3 uC[14];uniform float uDn[7];uniform sampler2D uNrm;varying vec3 vC,vW,vN;varying float vT;${g_}${b1}${x1}
      void main(){vec2 S=vec2(2.*uR);vec2 w=(aI.xy)*S;vec2 b=w+floor((uFocus.xz-w)/S+.5)*S;float d=distance(b,uFocus.xz)/uR;float bl=position.z;float h1=h12(b+bl*3.1),h2=h12(b*1.7+bl*5.+9.);b+=(vec2(h1,h2)-.5)*.5;
       vec4 b1=texture2D(uB1,bUv(b)),b2=texture2D(uB2,bUv(b)),ax=texture2D(uAux,bUv(b));float W[7];W[0]=b1.x;W[1]=b1.y;W[2]=b1.z;W[3]=b1.w;W[4]=b2.x;W[5]=b2.y;W[6]=b2.z;float dn=0.;vec3 lo=vec3(0.),hi=vec3(0.);for(int i=0;i<7;i++){dn+=W[i]*uDn[i];lo+=W[i]*uC[i*2];hi+=W[i]*uC[i*2+1];}
       float y=hAt(b);vec2 nq=(texture2D(uNrm,(b+1024.5)/2048.).rg*255.-128.)/127.;float ny=sqrt(max(0.,1.-dot(nq,nq)));float pt=vn2(b*.11)*.6+vn2(b*.45)*.4;dn*=smoothstep(.12,.45,pt+.12*W[0]);
       float k=step(aI.z,dn)*smoothstep(1.,.72,d)*smoothstep(.55,.2,ax.r)*(1.-b2.a*.9)*smoothstep(.72,.84,ny)*smoothstep(1.3,2.2,y+b2.x*1.6)*uK;float H=(.2+.34*aI.w*aI.w+.2*pt)*mix(smoothstep(.4,3.6,distance(cameraPosition,vec3(b.x,y,b.y))),1.,uFlat)*k*(1.+W[4]*.4)*(.7+.6*h1);
       if(H<.03){gl_Position=vec4(0.,0.,-9.,1.);return;}
       float t=position.y;float an=h2*6.283;vec2 dir=vec2(cos(an),sin(an));vec3 p=vec3(b.x,y-.04,b.y);vec3 vd=normalize(cameraPosition-p);vec2 side=normalize(mix(vec2(-dir.y,dir.x),vec2(vd.z,-vd.x)*sign(dot(vec2(vd.z,-vd.x),vec2(-dir.y,dir.x))+.0001),.55));
       float g=vn2(b*.09-uWind.xz*uTime*.75);float bend=(.22+.35*h1)+g*(.35+uGust*.8);vec2 bd=dir*(.2+.3*h1)+uWind.xz*(g*(.5+uGust)+.05*sin(uTime*3.+h1*20.));
       for(int i=0;i<4;i++){vec2 q=b-uPush[i].xz;float l=length(q);float s=smoothstep(uPush[i].w,0.,l)*step(abs(y-uPush[i].y),1.6);bd+=q/max(l,.05)*s*1.5;H*=1.-s*.45;}
       float wd=.024*(1.-t*.75)*(1.+d*.9)*(1.+uFlat*.4);p.xz+=side*position.x*wd+bd*t*t*H*.75;p.y+=H*t*(1.-.22*length(bd)*t);vN=normalize(vec3(nq.x+side.y*position.x*.25,ny+.5,nq.y-side.x*position.x*.25));vT=t;vC=mix(lo,hi,t*.85+.12*h2)*(.72+.45*vn2(b*.05+3.))*mix(1.,1.18,step(.9,h1));vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 vC,vW,vN;varying float vT;uniform vec3 uHs,uHg,uSunCol;uniform float uSI,uHI,uNight;${__}void main(){vec3 n=normalize(vN);float d=max(dot(n,uSunDir),0.)*.85+.15;vec3 v=normalize(vW-cameraPosition);float tr=pow(max(dot(v,uSunDir),0.),5.)*vT*(1.-uNight);float ao=mix(.38,1.,vT);vec3 c=vC*(uSunCol*uSI*d*.3+mix(uHg,uHs,n.y*.5+.5)*uHI*.36)*ao;c+=vC*uSunCol*tr*1.5;gl_FragColor=vec4(dbcFog(c,vW),1.);}`});this.mesh=new K(t,d),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.n=e}setPush(e){let t=this.u.uPush.value,n=e.player,r=0,i=(e,n,i,a)=>{r<4&&t[r++].set(e,n,i,a)};if(e.active&&n&&!e.ctx){i(n.x,n.y,n.z,1.05),e.boss&&i(e.boss.x,e.boss.root.position.y,e.boss.z,e.boss.r*1.5);for(let t of e.rem.values())i(t.x,t.y,t.z,1);for(let t of e.mobs.values())Math.abs(t.x-n.x)+Math.abs(t.z-n.z)<26&&i(t.x,t.y||0,t.z,t.r*1.5)}for(;r<4;)t[r++].set(0,-999,0,.01)}update(e,t){let n=this.eng;n.q.grass!==this.n&&this.build(n.q.grass),this.u.uSI.value=n.sun.intensity,this.u.uHI.value=n.hemi.intensity}},ev=e=>new W(e),tv=[{ad:`Yassı Orman`,k:`2d`,top:`#124e50`,hor:`#e8a866`,sun:`#ffd9a0`,b:`#8fc06a`,g:`#9dff7a`,deco:[`t_mese`,`t_hus`,`p_kemer`,`t_mantar`]},{ad:`Eğik Kervansaray`,k:`25d`,top:`#123a4c`,hor:`#d9743a`,sun:`#ffc98a`,b:`#e0905a`,g:`#ffb45a`,deco:[`p_sutun`,`t_akasya`,`rock3`]},{ad:`Kopuk Buzullar`,k:`3d`,top:`#0f4468`,hor:`#bfeaf5`,sun:`#eaf8ff`,b:`#b9def0`,g:`#9fe6ff`,deco:[`t_cam`,`ore3`]},{ad:`Eğik Dökümhane`,k:`25d`,top:`#120d0f`,hor:`#8f2f16`,sun:`#ff9a5a`,b:`#8a6a62`,g:`#ff6a2a`,deco:[`p_sutun`,`t_yanik`,`ore5`]},{ad:`Yassı Bataklık`,k:`2d`,top:`#0b2b2a`,hor:`#7fae62`,sun:`#d8ff9a`,b:`#7d9a5c`,g:`#b8ff6a`,deco:[`t_sogut`,`t_mantar`,`t_olu`,`p_kemer`]},{ad:`Kopuk Prizmalar`,k:`3d`,top:`#0b3f4a`,hor:`#8fffe0`,sun:`#d8fff4`,b:`#9fd8cc`,g:`#5fffd8`,deco:[`t_kristal`,`ore4`]}],nv=tv,rv=class{constructor(e,t,n){var r,i;this.g=e,this.b=t;let a=this.L=function(e,t){let n=tv[e],r=s1(t),i=[],a=[],o=[],s=[],c=[],l=(e,t,n,r,a,o,s={})=>(i.push({x:e,y:t,z:n,hx:r,hy:a,hz:o,...s}),i[i.length-1]);if(n.k===`2d`){let e=0,t=0;l(0,-1,0,4,1,1.5);let u=0;for(let c=1;c<25;c++){let d=c%6==4,f=c%8==0?3.5:1+(r()*2|0)*.5,p=d?2.2:1.8+r()*1.7,m=Math.max(-3,Math.min(9-t,(r()-.38)*3.2));e+=p+f+(i[i.length-1].hx||1),t+=Math.min(1.7,m),l(e,t-.5,0,f,.5,1.5,d?{mv:[0,1.5+r(),0],sp:.9+r()*.4,ph:r()*6}:{}),c%8==0?(a.push([e,t+2.6,0]),u++,l(e-1,t+1.45,0,1.3,.25,1.5,{thin:1}),a[a.length-1][1]=t+2.95):c%5==3&&f>1.4&&o.push([e+f*.4,t,0]),c%3==1&&s.push([n.deco[r()*n.deco.length|0],e+r()*4,t-2-r()*4,-7-r()*16,1.6+r()*1.8,r()*6])}return e+=7.5,l(e,t-1,0,4,1,1.5),{P:i,K:a,S:o,D:s,W:c,end:[e+1,t,0],spawn:[-1,.2,0],T:n}}if(n.k===`25d`){let e={},t=new Set,u=[[0,0]],d=[];for(t.add(`0,0`),e[`0,0`]=0;u.length;){let[n,i]=u[u.length-1],a=[[1,0],[-1,0],[0,1],[0,-1]].map(e=>[n+e[0],i+e[1]]).filter(e=>e[0]>=0&&e[1]>=0&&e[0]<7&&e[1]<7&&!t.has(e+``));if(!a.length){u.pop();continue}let o=a[r()*a.length|0];t.add(o+``),e[o+``]=Math.max(-3,Math.min(6,e[n+`,`+i]+[0,0,1,1,-1][r()*5|0])),d.push([[n,i],o]),u.push(o)}for(let n of t){let[t,r]=n.split(`,`).map(Number);l(t*5,e[n]-1.5,-r*5,1.5,1.5,1.5,{col:1})}d.forEach(([t,n],r)=>{let i=e[t+``],a=e[n+``],s=(t[0]+n[0])/2*5,c=-(t[1]+n[1])/2*5,u=n[0]-t[0],d=r%7==5;l(s,(i+a)/2-.5,c,u?1:.8,.5,u?.8:1,d?{mv:[0,1.2,0],sp:.8,ph:r}:{}),r%9==4&&o.push([t[0]*5+.8,i,-t[1]*5+.8])}),a.push([30,e[`6,0`]+1.2,0],[0,e[`0,6`]+1.2,-30],[15,e[`3,3`]+1.2,-15]);let f=e[`6,6`];for(let e=0;e<16;e++)s.push([n.deco[e%n.deco.length],-9+r()*50,-7-r()*6,8-r()*50,1.3+r(),r()*6]);return{P:i,K:a,S:o,D:s,W:c,end:[30,f,-30],spawn:[0,.2,0],T:n}}let u=0,d=0,f=0,p=0,m=0,h=(e,t,n,r)=>{i.push({x:e,y:t-.6,z:n,hx:2.6*r,hy:.6,hz:2.4*r,isl:r,rd:2.7*r})};h(0,0,0,1.6);for(let e=1;e<13;e++){u+=.62+r()*.3,f=15+e*2.4;let t=Math.cos(u)*f-15,i=Math.sin(u)*f,o=e%4==3,g=Math.hypot(t-p,i-m),_=Math.max(1,Math.round((g-5)/4.2)),v=d+(o?11:1.2+r()*1.6);if(o&&c.push([p,d,m,15]),o)for(let e=1;e<=_;e++){let n=e/(_+1);l(p+(t-p)*n,v-.3,m+(i-m)*n,1.4,.3,1.4)}else for(let n=1;n<=_;n++){let r=n/(_+1);l(p+(t-p)*r,d+(v-d)*r-.3,m+(i-m)*r,1.05,.3,1.05,n%3==2?{mv:[0,.9,0],sp:1,ph:n+e}:{})}h(t,v,i,1.05+r()*.5),e%4==0?a.push([t,v+1.3,i]):s.push([n.deco[r()*n.deco.length|0],t+1.4,v-.1,i-1.2,.8+r()*.5,r()*6]),p=t,m=i,d=v}return{P:i,K:a,S:o,D:s,W:c,end:[p,d,m],spawn:[0,.2,0],T:n}}(t,n),o=this.T=a.T;this.kind=o.k,this.group=new si,e.scene.add(this.group),this.t=0,this.got=0,this.cp=[...a.spawn],this.done=!1,this.flatY=o.k===`2d`?0:void 0;let s=m1({detail:X.models.geometry(`p_blok`).userData.detail,tint:o.b,glowK:1.5,glow:`#ffffff`,pulse:.5,rimK:.5,rim:o.g,key:`rb`,fColor:`float cy=smoothstep(.0,.16,base.g-base.r);diffuseColor.rgb=mix(diffuseColor.rgb,uRim*uRim*(.22+.3*lum),cy*.9);`,fEmis:`totalEmissiveRadiance+=uRim*uRim*smoothstep(.0,.16,base.g-base.r)*.12;`}),c=X.models.geometry(`p_blok`),l=0,u=[];for(let t of a.P){if(t.isl){let n=new K(X.models.geometry(`p_ada`),e.fx.modelMat(`p_ada`));n.scale.setScalar(t.isl),n.castShadow=n.receiveShadow=!0,n.position.set(t.x,t.y+.6-.12,t.z),this.group.add(n);continue}let n=Math.max(1,Math.round(t.hx*2)),r=Math.max(1,Math.round(t.hy*2)),i=Math.max(1,Math.round(t.hz*2));t.sc=[t.hx*2/n,t.hy*2/r,t.hz*2/i],t.i0=l,t.n=n*r*i;for(let e=0;e<n;e++)for(let a=0;a<r;a++)for(let o=0;o<i;o++)u.push([t,(e-(n-1)/2)*t.sc[0],(a-(r-1)/2)*t.sc[1],(o-(i-1)/2)*t.sc[2],(e*7+a*3+o*5)%4]),l++}if(this.list=u,l){let e=this.im=new fc(c,s,l);e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,this.group.add(e),this.M=new U,this.Q=[0,1,2,3].map(e=>new dn().setFromAxisAngle(new B(0,1,0),e*Math.PI/2)),this.v=new B,this.sv=new B,u.forEach((e,t)=>this.setI(e,t))}for(let t of a.D){let n=new K(X.models.geometry(t[0]),e.fx.modelMat(t[0]));n.position.set(t[1],t[2],t[3]),n.scale.setScalar(t[4]),n.rotation.y=t[5],n.castShadow=!0,this.group.add(n);let r=Object.values(e.props.sets).find(e=>e.near.geometry===n.geometry);r?.ln&&n.add(new K(r.ln.geometry,e.props.leafM))}this.keys=a.K.map(e=>{let t=new K(X.models.geometry(`i_anahtar`),m1({detail:X.models.geometry(`i_anahtar`).userData.detail,glowK:2.4}));return t.scale.setScalar(2.4),t.position.set(...e),this.group.add(t),t});for(let t of a.S){let n=new K(X.models.geometry(`i_kristalK`),e.fx.modelMat(`i_kristalK`));n.scale.setScalar(2.2),n.position.set(t[0],t[1],t[2]),this.group.add(n)}let d=this.pg=new K(X.models.geometry(`p_portal`),e.fx.modelMat(`p_portal`));d.position.set(...a.end),d.position.y-=.05,d.scale.setScalar(.62),d.castShadow=!0,o.k===`2d`?d.rotation.y=0:d.rotation.y=-Math.PI/4,this.group.add(d),this.pd=e.portalDisc(a.end[0],a.end[1],a.end[2],d.rotation.y,.62,o.g),this.group.add(this.pd),this.pd.visible=!1,this.group.add(this.bk=(r={uTime:Y.uTime,uA:{value:1},uO:{value:new z},cT:{value:ev(o.top)},cH:{value:ev(o.hor)},cG:{value:ev(o.g)},uF:{value:+(o.k===`2d`)},uY:{value:o.k===`25d`?-.12:.1}},i=new K(new tl(2,2),new fl({depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec2 v;void main(){v=position.xy*.5;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 v;uniform float uTime,uA,uF,uY;uniform vec2 uO;uniform vec3 cT,cH,cG;${g_}
    float fb(vec2 p){return vn2(p)*.55+vn2(p*2.1+3.)*.3+vn2(p*4.3+7.)*.15;}
    void main(){vec2 u=v*vec2(uA,1.);vec3 c=mix(cH*.95,cT,smoothstep(-.42,.5,u.y+.08*fb(u*2.+uTime*.03)));c+=cH*.35*smoothstep(.35,.8,fb(vec2(u.x*1.6+uO.x*.004+uTime*.012,u.y*5.)))*smoothstep(.5,-.1,abs(u.y));
     vec2 q=u-vec2(.3,uY)+uO*vec2(.0022,-.002);float R=length(q),A=atan(q.y,q.x)/6.28318+.5;float s=fract(A+uTime*.006)*22.;float h=h12(vec2(floor(s),3.));float ring=smoothstep(.006,.0,abs(R-.27-h*.03)-.014)*step(.12,fract(s));c+=ring*mix(cG,vec3(1.),.25)*.75;c+=cG*.018/(abs(R-.27)+.03);float sw=fb(vec2(cos(A*12.566+3.2/(R+.12)-uTime*.4)*1.8+4.,R*8.));c+=cG*sw*smoothstep(.27,.05,R)*.55;
     if(uF>.5)for(int i=0;i<4;i++){float d=float(i);float x=u.x*(1.5+d*.35)+uO.x*(.004+.006*d)+d*11.;float t=fb(vec2(x*1.6,d*4.))*.5-.36-d*.055-uO.y*(.002+.003*d)+.03*abs(sin(x*(26.+d*8.)+4.*vn2(vec2(x*9.,d))))*(d+1.)*.4;float e=smoothstep(.004,-.004,u.y-t);c=mix(c,mix(cH*.62,cT*.35,d/3.)+cH*.35*smoothstep(.09,0.,t-u.y)*(1.-d*.25),e);}
     for(int i=0;i<3;i++){float d=float(i);vec2 p=u*(5.2-d*1.3)+uO*(.012+.014*d)+vec2(d*7.,-uTime*(.02+.02*d));vec2 id=floor(p),f=fract(p)-.5;float r=h12(id+d*19.);if(r>.6){f-=(vec2(h12(id+2.),h12(id+5.))-.5)*.45;float a=r*40.+uTime*.12*(r-.8)*4.;f=mat2(cos(a),sin(a),-sin(a),cos(a))*f;float z=.09+.13*h12(id+8.);float k=max(abs(f.x)*1.5+f.y*.6,-f.y)-z;vec3 sc=mix(cT*.5,cH*.8,.55-.2*d+.3*step(f.x,0.));c=mix(c,sc,smoothstep(.02,-.01,k)*(.55+.15*d));c+=cG*smoothstep(.03,.0,abs(k))*.35*(1.-d*.2);}}
     c*=1.-.35*dot(v,v)*2.;gl_FragColor=vec4(c,1.);}`})),i.frustumCulled=!1,i.renderOrder=-4,i.userData.u=r,i)),this.preset={k:1,top:ev(o.top),hor:ev(o.hor),fog:ev(o.hor).lerp(ev(o.top),.35),sun:ev(o.sun),sunK:3.3,amb:1.35,sky:ev(o.hor).lerp(ev(`#ffffff`),.4),ground:ev(o.top),fogM:.55}}setI([e,t,n,r,i],a){this.v.set(e.x+t,e.y+n+(e.oy||0),e.z+r),this.sv.set(i&1?e.sc[2]:e.sc[0],e.sc[1],i&1?e.sc[0]:e.sc[2]),this.M.compose(this.v,this.Q[i],this.sv),this.im.setMatrixAt(a,this.M)}surface(e,t,n,r){let i=-60,a=null;for(let o of this.L.P){let s=o.y+o.hy+(o.oy||0);s>n+r||s<i||(o.rd?Math.hypot(e-o.x,t-o.z)<o.rd:Math.abs(e-o.x)<o.hx+.2&&Math.abs(t-o.z)<o.hz+.2)&&(i=s,a=o)}return{y:i,mv:a?.mv?a:null}}push(e,t,n){for(let r of this.L.P){let i=r.oy||0;if(r.rd||r.thin||t>r.y+r.hy+i-.4||t+1.5<r.y-r.hy+i)continue;let a=e.x-r.x,o=e.z-r.z,s=r.hx+n-Math.abs(a),c=r.hz+n-Math.abs(o);s>0&&c>0&&(s<c||this.kind===`2d`?e.x+=Math.sign(a||1)*s:e.z+=Math.sign(o||1)*c)}}updraft(e,t,n){for(let r of this.L.W)if(Math.hypot(e-r[0],n-r[2])<2.4&&t>r[1]-1&&t<r[1]+r[3])return 9;return 0}update(e){this.t+=e;let t=this.g,n=t.player,r=this.L,i=this.bk.material.uniforms,a=t.dc;i.uA.value=t.eng.w/t.eng.h,this.kind===`3d`?i.uO.value.set(-a.yaw*60,-a.pitch*60):i.uO.value.set(a.focus.x*a.right.x+a.focus.z*a.right.z,a.focus.y);for(let e of r.P)if(e.mv&&(e.oy=Math.sin(this.t*e.sp+e.ph)*e.mv[1],this.im))for(let t=e.i0;t<e.i0+e.n;t++)this.setI(this.list[t],t);this.im&&(this.im.instanceMatrix.needsUpdate=!0),this.keys.forEach((i,a)=>{i.visible&&(i.rotation.y=this.t*1.6,i.position.y=r.K[a][1]+Math.sin(this.t*2+a)*.18,Math.random()<e*9&&t.fx.emit({x:i.position.x,y:i.position.y+.5,z:i.position.z,vx:Math.random()-.5,vy:.8,vz:Math.random()-.5,s:.1,c:`#5fffd8`,k:2.5}),Math.hypot(n.x-i.position.x,n.y+.9-i.position.y,n.z-i.position.z)<1.7&&(i.visible=!1,this.got++,this.cp=[n.x,n.y+.3,n.z],n.gain(`parca`,1),t.audio.sfx(`sandik`,.9,1.2),t.fx.ring(i.position.x,n.y,i.position.z,5,this.T.g),t.fx.burst(i.position.x,i.position.y,i.position.z,34,{c:`#5fffd8`,k:3,sp:6,s:.11}),t.ui.toast(`Boyut Parçası ${this.got}/3`,`iyi`),this.got===3&&(this.pd.visible=!0,t.audio.sfx(`portal`,1),t.ui.toast(`Çıkış açıldı`,`iyi`))))});for(let n of r.W)if(Math.random()<e*26){let e=Math.random()*6.28;t.fx.emit({x:n[0]+Math.cos(e)*1.9,y:n[1]+Math.random()*3,z:n[2]+Math.sin(e)*1.9,vy:8,s:.13,l:1.6,c:this.T.g,k:1.6})}for(let e of r.S)Math.hypot(n.x-e[0],n.z-e[2])<.85&&n.y-e[1]<.9&&n.y-e[1]>-.5&&n.damage(12,e[0],e[2],`Kor dikeni`,{kb:8,up:7});n.y<Math.min(this.cp[1],r.spawn[1])-16&&!n.dead&&(n.tp(this.cp[0],this.cp[2],this.cp[1]+.5),n.inv=1,n.hp=Math.max(1,n.hp-8),t.fxHurt=.8,t.audio.sfx(`acit`,.6)),this.got>=3&&!this.done&&Math.hypot(n.x-r.end[0],n.z-r.end[2])<1.5&&Math.abs(n.y-r.end[1])<2.5&&(this.done=!0,t.leaveRealm(!0))}dispose(){this.g.scene.remove(this.group),this.im?.dispose()}},iv=new B,av=new W,ov=(e=1,t)=>t===void 0?(Math.random()-.5)*2*e:e+Math.random()*(t-e),sv=class{constructor(e){this.g=e,this.scene=e.scene;let t=this.N=1600;this.P=new Float32Array(t*4),this.C=new Float32Array(t*4),this.S=new Float32Array(t*2),this.p=[];for(let e=0;e<t;e++)this.p.push({l:0});this.i=0;let n=new nd;n.setAttribute(`position`,new G([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.aP=new ic(this.P,4),this.aC=new ic(this.C,4),this.aS=new ic(this.S,2);for(let e of[this.aP,this.aC,this.aS])e.setUsage(bt);n.setAttribute(`aP`,this.aP),n.setAttribute(`aC`,this.aC),n.setAttribute(`aS`,this.aS);let r=new fl({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,uniforms:Y,vertexShader:`attribute vec4 aP,aC;attribute vec2 aS;varying vec4 vC;varying vec2 vQ;varying float vT;varying vec3 vW;void main(){vC=aC;vQ=position.xy;vT=aS.x;float a=aS.y;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;vec4 v=viewMatrix*vec4(aP.xyz,1.);v.xy+=q*aP.w;vW=aP.xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec4 vC;varying vec2 vQ;varying float vT;varying vec3 vW;${__}void main(){float r=length(vQ);float a;float add=0.;if(vT<.5){a=smoothstep(1.,.0,r);a*=a;add=1.;}else if(vT<1.5){a=smoothstep(1.,.35,r)*.55;}else if(vT<2.5){a=step(max(abs(vQ.x)*1.6+abs(vQ.y)*.5,abs(vQ.y)),.75);add=.35;}else if(vT<3.5){a=smoothstep(.12,.0,abs(r-.82));add=1.;}else{a=smoothstep(.0,.1,1.-length(vQ*vec2(1.9,1.))-abs(vQ.x)*.2);}a*=vC.a;if(a<.004)discard;vec3 c=vC.rgb;if(add<.5&&vT!=2.)c=dbcFog(c*(.35+.65*(1.-uNightK)),vW);gl_FragColor=vec4(c*a,a*(1.-add));}`.replace(`(1.-uNightK)`,`1.`)});this.mesh=new K(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.scene.add(this.mesh),this.dec=[],this.proj=[],this.fly=[],this.arcs=[],this.beams=[],this.rings=[]}emit(e){let t=this.p[this.i=(this.i+1)%this.N];t.x=e.x,t.y=e.y,t.z=e.z,t.vx=e.vx||0,t.vy=e.vy||0,t.vz=e.vz||0,t.g=e.g??0,t.d=e.d??1,t.s=e.s||.1,t.s1=e.s1??0,t.l=t.L=e.l||.8,av.set(e.c||`#fff`);let n=e.k||1;return t.r=av.r*n,t.gg=av.g*n,t.b=av.b*n,t.a=e.a??1,t.t=e.t||0,t.ro=ov(3),t.w=e.w??ov(3),t}burst(e,t,n,r,i){let a=i.sp||3,o=i.r||0;for(let s=0;s<r;s++)iv.set(ov(),ov()+(i.up||0),ov()).normalize().multiplyScalar(a*ov(.35,1)),this.emit({x:e+ov(o),y:t+ov(o*.6),z:n+ov(o),vx:iv.x,vy:iv.y,vz:iv.z,...i,s:(i.s||.1)*ov(.6,1.4),l:(i.l||.7)*ov(.6,1.3)})}hit(e,t,n,r=`#ffd9a0`,i=1){this.burst(e,t,n,9*i,{c:r,k:3,sp:5*i,s:.07*i,l:.35,g:6,d:.9}),this.emit({x:e,y:t,z:n,s:.7*i,s1:1.1*i,l:.16,c:r,k:2.5})}dust(e,t,n,r=6,i=`#b9a27e`,a=.4){this.burst(e,t,n,r,{t:1,c:i,sp:1.5,s:a,s1:a*2.2,l:1,g:-.4,d:.92,a:.6,up:.6})}boom(e,t,n,r=3,i=`#ff8a3a`){this.emit({x:e,y:t,z:n,s:r*.8,s1:r*1.6,l:.28,c:i,k:4}),this.burst(e,t,n,26,{c:i,k:4,sp:r*4,s:.16,l:.7,g:9,d:.93,up:.5}),this.burst(e,t,n,14,{t:1,c:`#4a4038`,sp:r*1.6,s:r*.3,s1:r*.8,l:1.5,g:-.8,d:.9,a:.6,up:.5}),this.ring(e,t,n,r*1.7,i)}ring(e,t,n,r,i,a=.55){this.decal({x:e,y:t,z:n,r,c:i,dur:a,sh:3})}decal({x:e,z:t,y:n,r,r2:i,c:a=`#ff5a2a`,dur:o=1,sh:s=0,yaw:c=0,k:l=1,cb:u}){let d=this.dec.find(e=>!e.on);if(!d){if(this.dec.length>40)return null;let e=new tl(2,2,26,26);e.rotateX(-Math.PI/2),d={m:new K(e,new fl({transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...Y,...S1(this.g.W),uP:{value:new H},uR:{value:new H},uC:{value:new W},uT:{value:new H}},vertexShader:`uniform vec4 uP,uR;uniform float uFl;varying vec2 q;${b1}void main(){q=position.xz;vec2 l=position.xz*uR.xy;float c=cos(uR.z),s=sin(uR.z);vec2 w=vec2(l.x*c+l.y*s,-l.x*s+l.y*c)+uP.xz;float y=uP.w>.5?uP.y:max(hAt(w),0.);if(abs(y-uP.y)>7.)y=uP.y;gl_Position=projectionMatrix*viewMatrix*vec4(w.x,y+.09,w.y,1.);}`,fragmentShader:`varying vec2 q;uniform vec3 uC;uniform vec4 uT;uniform float uTime;void main(){float t=uT.x,a=0.;float r=length(q);if(uT.y<.5){a=smoothstep(1.,.97,r)*(.16+.5*smoothstep(t,t-.06,r)*.6)+smoothstep(.05,.0,abs(r-.96))*1.2;}else if(uT.y<1.5){vec2 b=abs(q);float e=max(b.x,b.y);a=step(e,1.)*(.18+.35*step(q.y*.5+.5,t))+smoothstep(.06,.0,abs(b.x-.95))*.9*step(e,1.);}else if(uT.y<2.5){float an=abs(atan(q.x,q.y));a=step(r,1.)*smoothstep(uT.z,uT.z-.04,an)*(.2+.45*step(r,t))+smoothstep(.05,0.,abs(r-.96))*step(an,uT.z);}else if(uT.y<3.5){a=smoothstep(.16,.0,abs(r-t))*(1.-t)*1.6;}else{a=smoothstep(1.,.8,r)*(.35+.15*sin(uTime*5.+r*12.))*min(1.,(1.-t)*5.)*min(1.,t*9.);}gl_FragColor=vec4(uC*a*uT.w,1.);}`}))},d.m.frustumCulled=!1,d.m.renderOrder=5,this.scene.add(d.m),this.dec.push(d)}let f=d.m.material.uniforms,p=this.g.ctx?.flatY;return f.uP.value.set(e,n??this.g.groundAt(e,t),t,p===void 0?0:1),f.uR.value.set(r,i||r,c,0),f.uC.value.set(a),f.uT.value.set(0,s,s===2?l||.6:0,s===2?1.4:1.4*l),Object.assign(d,{on:!0,t:0,dur:o,cb:u}),d.m.visible=!0,d}arc(e){let t=this.arcs.find(e=>!e.on);t||((t={m:new K(new nl(.35,1,28,1,0,2.6),new fl({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uC:{value:new W},uT:{value:0}},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec3 uC;uniform float uT;void main(){float r=length(p),a=atan(p.y,p.x)/2.6;float h=uT*1.7;float k=smoothstep(h-.75,h,a)*step(a,h)*smoothstep(.35,.95,r)*smoothstep(1.,.93,r)*(1.-uT);gl_FragColor=vec4(uC*k*2.6,1.);}`})),p:new si}).p.add(t.m),this.scene.add(t.p),this.arcs.push(t)),t.p.position.set(e.x,e.y,e.z),t.p.rotation.set(0,e.yaw,0),t.m.rotation.set(-Math.PI/2+(e.tilt||0),0,(e.dir,-1.3-Math.PI/2),`XYZ`),t.m.scale.set((e.dir>0?1:-1)*e.r,e.r,1),t.m.material.uniforms.uC.value.set(e.c||`#cfeee6`),Object.assign(t,{on:!0,t:0,dur:e.dur||.22}),t.p.visible=!0}shot(e){let t=new K(this._sg||=new el(1,2),new wo({color:av.set(e.c||`#4dffd8`).clone().multiplyScalar(e.k||3)}));e.model&&(t.geometry=X.models.geometry(e.model),t.material=this.modelMat(e.model)),t.scale.setScalar(e.vr||e.r||.25),t.position.set(e.x,e.y,e.z),this.scene.add(t);let n={...e,m:t,t:0,life:e.life||4};return this.proj.push(n),n}modelMat(e){return(this._mm||={})[e]||=m1({detail:X.models.geometry(e).userData.detail,glowK:1.4,cut:1})}fling(e){let t=new K(X.models.geometry(e.model),this.modelMat(e.model));t.castShadow=!0,t.position.set(e.x,e.y,e.z),t.scale.setScalar(e.s||1),t.rotation.y=e.r||0,this.scene.add(t);let n={m:t,t:0,dur:e.dur||1.4,x:e.x,y:e.y,z:e.z,s:e.s||1,w:new B(ov(3),ov(3),ov(3)),vx:0,vy:0,vz:0,...e};return n.m=t,this.fly.push(n),n}topple(e,t,n,r){let i=this.fling({model:r.m,x:e.x,y:e.y,z:e.z,s:e.s,r:e.r,dur:1.5});if(i.top=1,i.ax=new B(n,0,-t).normalize(),i.q0=i.m.quaternion.clone(),r.leaf!==void 0){let t=this.g.props.sets[e.t],n=new K(t.ln.geometry,t.ln.material);i.m.add(n)}}beam(e,t,n,r=.25,i=.25){let a=this.beams.find(e=>!e.on);if(!a){let e=new Tc(1,1,1,10,1,!0);e.translate(0,.5,0),e.rotateX(Math.PI/2),a={m:new K(e,new fl({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uC:{value:new W},uT:{value:0},uTime:Y.uTime},vertexShader:`varying vec3 n,v;varying float z;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);z=position.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,v;varying float z;uniform vec3 uC;uniform float uT,uTime;void main(){float f=pow(abs(dot(normalize(n),v)),1.6);gl_FragColor=vec4((uC*2.5+vec3(1.)*pow(f,5.)*2.)*f*(1.-uT)*(.8+.2*sin(z*60.-uTime*50.)),1.);}`}))},this.scene.add(a.m),this.beams.push(a)}return a.m.position.copy(e),a.m.lookAt(t),a.m.scale.set(r,r,e.distanceTo(t)),a.m.material.uniforms.uC.value.set(n),Object.assign(a,{on:!0,t:0,dur:i}),a.m.visible=!0,a}text(e,t,n,r,i=``){this.g.ui?.float(e,t,n,r,i)}update(e){let t=0,n=this.P,r=this.C,i=this.S;for(let a of this.p){if(a.l<=0||(a.l-=e,a.l<=0))continue;let o=a.l/a.L,s=a.d**(e*60);a.vx*=s,a.vy=a.vy*s-a.g*e,a.vz*=s,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.ro+=a.w*e;let c=t*4;n[c]=a.x,n[c+1]=a.y,n[c+2]=a.z,n[c+3]=a.s1?a.s1+(a.s-a.s1)*o:a.s*(.3+.7*o),r[c]=a.r,r[c+1]=a.gg,r[c+2]=a.b,r[c+3]=a.a*Math.min(1,o*2.2)*Math.min(1,(1-o)*12),i[t*2]=a.t,i[t*2+1]=a.ro,t++}this.mesh.geometry.instanceCount=t,this.mesh.visible=t>0;for(let e of[this.aP,this.aC,this.aS])e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0;for(let t of this.dec)if(t.on){t.t+=e;let n=t.t/t.dur;if(t.m.material.uniforms.uT.value.x=Math.min(1,n),n>=1){t.on=!1,t.m.visible=!1;let e=t.cb;t.cb=null,e?.()}}for(let t of this.arcs)t.on&&(t.t+=e/t.dur,t.m.material.uniforms.uT.value=t.t,t.t>=1&&(t.on=!1,t.p.visible=!1));for(let t of this.beams)t.on&&(t.t+=e/t.dur,t.m.material.uniforms.uT.value=t.t,t.t>=1&&(t.on=!1,t.m.visible=!1));for(let t=this.proj.length-1;t>=0;t--){let n=this.proj[t];if(n.t+=e,n.home){let t=n.home();if(t){iv.set(t.x-n.m.position.x,t.y-n.m.position.y,t.z-n.m.position.z).normalize();let r=Math.hypot(n.vx,n.vy,n.vz),i=Math.min(1,e*(n.turn||1.6));n.vx+=(iv.x*r-n.vx)*i,n.vy+=(iv.y*r-n.vy)*i,n.vz+=(iv.z*r-n.vz)*i}}n.vy-=(n.g||0)*e;let r=n.m.position;r.x+=n.vx*e,r.y+=n.vy*e,r.z+=n.vz*e,n.model&&(n.face?(n.m.lookAt(r.x+n.vx,r.y+n.vy,r.z+n.vz),n.m.rotateX(Math.PI/2)):n.m.rotation.set(n.t*5,n.t*3,0)),n.trail!==0&&Math.random()<e*50&&this.emit({x:r.x,y:r.y,z:r.z,s:(n.r||.25)*.8,l:.4,c:n.c||`#4dffd8`,k:2.2,t:n.tt||0});let i=this.g.groundAt(r.x,r.z,r.y);(n.t>n.life||n.test?.(r,n)||r.y<i+.05&&!n.ghost)&&(n.end?.(r),this.scene.remove(n.m),n.model||n.m.material.dispose(),this.proj.splice(t,1))}for(let t=this.fly.length-1;t>=0;t--){let n=this.fly[t],r=n.m;n.t+=e;let i=n.t/n.dur;if(n.top){let e=Math.min(1,i*1.25);if(r.quaternion.setFromAxisAngle(n.ax,e*e*e*1.5).multiply(n.q0),e>=1&&!n.dn){n.dn=1,this.g.shake(.25,n);for(let e=0;e<5;e++)this.dust(n.x+n.ax.z*-e,n.y+.3,n.z+n.ax.x*e,3)}i>1.15&&r.scale.setScalar(n.s*Math.max(0,1.6-i)*2.2),i>=1.55&&(this.scene.remove(r),this.fly.splice(t,1))}else{if(n.to){let e=n.to(iv),t=i*i*i;r.position.set(n.x+(e.x-n.x)*t,n.y+(e.y-n.y)*t+Math.sin(Math.min(1,i)*Math.PI)*(n.h||4),n.z+(e.z-n.z)*t);let a=i*(n.sw||2.4),o=r.position.x-e.x,s=r.position.z-e.z,c=Math.cos(a),l=Math.sin(a);r.position.x=e.x+o*c-s*l,r.position.z=e.z+o*l+s*c,r.scale.setScalar(n.s*(1-.55*t))}else n.vy-=16*e,r.position.x+=n.vx*e,r.position.y+=n.vy*e,r.position.z+=n.vz*e;r.rotation.x+=n.w.x*e,r.rotation.y+=n.w.y*e,r.rotation.z+=n.w.z*e,(i>=1||!n.to&&n.vy<0&&r.position.y<this.g.groundAt(r.position.x,r.position.z))&&(n.end?.(r.position),this.scene.remove(r),this.fly.splice(t,1))}}}clear(){for(let e of this.proj)this.scene.remove(e.m);for(let e of this.fly)this.scene.remove(e.m);this.proj=[],this.fly=[];for(let e of this.dec)e.on=!1,e.m.visible=!1}},cv=class{constructor(e){this.g=e,this.on=!0,this.rainT=200+Math.random()*200,this.rain=0;let t=new Float32Array(4500);for(let e=0;e<4500;e++)t[e]=Math.random();let n=new nd;n.setAttribute(`position`,new G([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute(`aS`,new ic(t,3)),n.instanceCount=0,this.n=1500,this.u={uTime:Y.uTime,uF:{value:new B},uV:{value:new B(0,-14,0)},uC:{value:new H(1,1,1,1)},uSz:{value:new z(.01,.4)},uW:{value:0},uBox:{value:new B(34,20,34)}},this.m=new K(n,new fl({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`attribute vec3 aS;uniform vec3 uF,uV,uBox;uniform vec2 uSz;uniform float uTime,uW;varying vec2 q;varying float a;void main(){q=position.xy;vec3 p=aS*uBox+uV*uTime*(.75+aS.y*.5);p.xz+=vec2(sin(uTime*1.3+aS.x*40.),cos(uTime*1.1+aS.z*40.))*uW;p=mod(p-uF+uBox*.5,uBox)-uBox*.5;a=1.-smoothstep(.35,.5,max(abs(p.x)/uBox.x,abs(p.z)/uBox.z));vec4 v=viewMatrix*vec4(p+uF,1.);vec3 d=normalize((viewMatrix*vec4(uV,0.)).xyz);vec2 dd=length(d.xy)>.01?normalize(d.xy):vec2(0.,1.);if(uSz.x==uSz.y)dd=vec2(0.,1.);v.xy+=dd*position.y*uSz.y+vec2(dd.y,-dd.x)*position.x*uSz.x;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 q;varying float a;uniform vec4 uC;uniform vec2 uSz;void main(){float k=uSz.x==uSz.y?smoothstep(1.,.2,length(q)):(1.-abs(q.x))*(1.-abs(q.y));gl_FragColor=vec4(uC.rgb,uC.a*k*a);}`})),this.m.frustumCulled=!1,this.m.renderOrder=15,e.scene.add(this.m),this.k=0,this.kind=``}update(e){let t=this.g,n=t.sky,r=n.mix;this.rainT-=e,this.rainT<0&&(this.wet=!this.wet,this.rainT=this.wet?70+Math.random()*70:260+Math.random()*320);let i=this.wet&&this.on?Math.max(0,r[0]+r[4]*1.2+r[5]*.7):0;n.rain+=(Math.min(1,i)-n.rain)*Math.min(1,e*.25);let a=r[2],o=r[3],s=r[4]*.6+r[6]*.5;Y.uSnow.value=0;let c=`yok`,l=0;this.on&&(a>.35?(c=`kar`,l=a):o>.35?(c=`kul`,l=o):n.rain>.08?(c=`yagmur`,l=n.rain):s>.3&&n.night>-1?(c=`spor`,l=s):n.night>.5&&r[0]>.4&&(c=`atesb`,l=r[0]*.6)),t.ctx&&(c=`boyut`,l=.5),c===this.kind?this.k+=(l-this.k)*Math.min(1,e):(this.k-=e*2,this.k<=0&&(this.k=0,this.kind=c));let u=this.u,d={kar:[[.8,-1.6,.4],[1,1,1,.85],.045,.045,.5,.8],kul:[[.6,1.1,.3],[3.2,1.1,.3,.9],.035,.035,.8,.35],yagmur:[[1.6,-15,.6],[.75,.88,.95,.3],.008,.42,0,1],spor:[[.15,.28,.1],[1,1.9,.7,.7],.035,.035,1.2,.22],atesb:[[.1,.12,.1],[1.9,2.2,.7,.9],.04,.04,1.8,.07],boyut:[[.2,.9,.1],[.6,2.4,2,.7],.05,.05,.6,.2]}[this.kind],f=this.m.geometry;d?(this.m.visible=!0,u.uV.value.set(...d[0]),u.uC.value.set(...d[1]),u.uSz.value.set(d[2],d[3]),u.uW.value=d[4],f.instanceCount=Math.floor(this.n*d[5]*Math.min(1,this.k)*(t.q.tier===`dusuk`?.4:1)),u.uF.value.copy(t.dc.focus)):(f.instanceCount=0,this.m.visible=!1);let p=t.dc.focus,m=this.on&&Math.max(0,1-Math.max(0,t.W.height(p.x,p.z))/9);t.active&&(t.audio.amb={ruzgar:t.ctx?.3:.25+r[2]*.7+r[3]*.3+r[6]*.6+(t.player?.glide?.8:0),su:t.ctx?0:m,yagmur:n.rain,kasirga:t.boss?.i===6&&!t.bossFar?.8:0})}};function lv(e=`#3fae8f`,t=`#e0b48c`){let n=new ml({roughness:.12}),r={uIris:{value:new W(e)},uLid:{value:new W(t)},uBlink:{value:0},uLook:{value:new z}};return n.userData.u=r,y_(n,{key:`eye`,uniforms:r,vPars:`varying vec3 vE;`,vBegin:`vE=position;`,fPars:`varying vec3 vE;uniform vec3 uIris,uLid;uniform float uBlink;uniform vec2 uLook;`,fColor:`vec3 e=normalize(vE);vec2 q=e.xy-uLook*.22;float r=length(q*vec2(1.,.92));vec3 col=mix(vec3(.93,.92,.9),vec3(.75,.6,.55),smoothstep(.6,.95,abs(e.x)));
      float ang=atan(q.y,q.x);float fib=.75+.35*sin(ang*22.+sin(ang*7.)*2.);vec3 ir=uIris*fib*(.55+.9*smoothstep(.1,-.4,q.y));ir=mix(ir,uIris*.12,smoothstep(.4,.5,r));
      col=mix(col,ir,smoothstep(.52,.49,r));col=mix(col,vec3(.01),smoothstep(.24,.2,r));col=mix(col,vec3(1.),smoothstep(.12,.07,length(q-vec2(-.16,.2))));
      col*=mix(1.,.35,smoothstep(.25,.62,e.y));float lid=mix(.62,-.7,uBlink);float up=smoothstep(lid-.03,lid+.03,e.y+e.x*e.x*.25);col=mix(col,vec3(.06,.03,.02),smoothstep(lid-.12,lid-.05,e.y+e.x*e.x*.25));col=mix(col,uLid*.85,up);
      diffuseColor.rgb=col;`})}function uv(e){return new K(new rl(1,20,14),e)}var dv={body:0,hair:1,beard:0,cape:1,skin:`#c98d62`,hairC:`#3a2418`,eye:`#3fae8f`,c1:`#2f6f5e`,c2:`#c8702e`,capeC:`#b5432a`,kok:0},fv={skin:[`#f3cfae`,`#e6b48c`,`#c98d62`,`#a56a43`,`#7d4a2e`,`#55311f`,`#9fc7b0`,`#b9d3e0`],hairC:[`#15100e`,`#3a2418`,`#6e3f1e`,`#a9682f`,`#e0b45a`,`#d8d4cc`,`#c23b22`,`#2f8f7a`,`#e87a2a`,`#3f6fae`],eye:[`#3fae8f`,`#4a86c8`,`#7a4a22`,`#6a8a2a`,`#d98a20`,`#c43a2a`,`#8a94a0`,`#23d6c0`],cloth:[`#2f6f5e`,`#c8702e`,`#8a2f22`,`#2b4a6b`,`#d8a83a`,`#3d3a36`,`#e4dccb`,`#5f7f2f`,`#1f8f94`,`#7a4a2a`]},pv={axe:1,pick:1,sword:1,hammer:1,torch:1,staff:1,bow:1,rod:1},mv=Math.PI/180,hv=(e,t,n,r)=>{e.rotation.set(t,n,r)},Z=(e,t,n)=>e+(t-e)*n,gv=class{constructor(e,t={}){this.root=new si,this.sk=X.models.skeleton(`body0`),this.b=this.sk.map,this.sk.roots.forEach(e=>this.root.add(e)),this.parts={},this.mats={},this.ph=Math.random()*6,this.blink=1+Math.random()*3,this.act=null,this.at=0,this.w={run:0,air:0,swim:0,glide:0,sit:0,block:0},this.look={},this.eq={},this.shadow=!0,this.set(e,t),this.flat=0,this.hurt=0,this.vy=0,this.lean=0,this.capeV=0,this.hold=null}mesh(e,t,n){let r=this.parts[e];if(r&&(this.root.remove(r),delete this.parts[e]),!t)return;let i=X.models.geometry(t),a=new Ts(i,n||(this.mats[e]||=m1({detail:i.userData.detail,rimK:.3,key:`av`})));return a.material.userData.u.uDet.value.set(...i.userData.detail),a.bind(this.sk.skeleton,new U),a.castShadow=this.shadow,a.receiveShadow=!0,a.frustumCulled=!1,this.parts[e]=a,this.root.add(a),a}dye(e,t){let n=this.parts[e];if(!n)return;let r=n.material.userData.u;for(let e in t)(r[`uZ`+e]||={value:new W}).value.set(t[e]);if(!n.material.userData.dyed){n.material.userData.dyed=1;let e=n.material.onBeforeCompile;n.material.userData.key=`dye`,n.material.onBeforeCompile=t=>{e(t);for(let e of[1,2,3,4])t.uniforms[`uZ`+e]=r[`uZ`+e]||{value:new W(1,1,1)};t.fragmentShader=t.fragmentShader.replace(`vec3 base=vC.rgb*vC.rgb;`,`vec3 base=vC.rgb*vC.rgb;{int zi=int(vM.w*8.+.5);vec3 zc=zi==1?uZ1:zi==2?uZ2:zi==3?uZ3:zi==4?uZ4:vec3(-1.);if(zc.r>=0.){float zl=dot(vC.rgb,vec3(.33));base=zc*pow(zl/.8,2.);}}`).replace(`uniform vec3 uDet`,`uniform vec3 uZ1,uZ2,uZ3,uZ4;uniform vec3 uDet`)}}}set(e,t={}){e={...dv,...e};let n=this.look,r=e.body|0;n.body!==r&&(this.mesh(`body`,`body`+r),this.mesh(`head`,`head`+r),this.mesh(`brow`,`brow`+r));let i=t.helm??-1,a=t.armor??-1;(n.hair!==e.hair||this.eq.helm!==i)&&this.mesh(`hair`,e.hair>=0&&i<0?`hair`+e.hair:null),n.beard!==e.beard&&this.mesh(`beard`,e.beard?`beard`:null),n.cape!==e.cape&&this.mesh(`cape`,e.cape?`cape`:null),this.eq.armor!==a&&this.mesh(`armor`,a>=0?`armor`+a:null),this.eq.helm!==i&&this.mesh(`helm`,i>=0?`helm`+i:null);for(let t of[`body`,`head`])this.dye(t,{1:e.skin,2:e.c1,3:e.c2,4:e.hairC});for(let t of[`hair`,`brow`,`beard`])this.dye(t,{1:e.skin,2:e.c1,3:e.c2,4:e.hairC});if(this.dye(`cape`,{1:e.skin,2:e.capeC,3:e.c2,4:e.hairC}),!this.eyeM){this.eyeM=lv(e.eye,e.skin);for(let e of[-1,1]){let t=uv(this.eyeM),n=X.models.geometry(`body0`).userData.bones.find(e=>e[0]===`head`);t.scale.set(.0245,.0208,.02),t.position.set(.0402*e-n[2],1.6925-n[3],.0865-n[4]),t.rotation.y=.22*e,this.b.head.add(t)}}this.eyeM.userData.u.uIris.value.set(e.eye),this.eyeM.userData.u.uLid.value.set(e.skin),this.look=e,this.eq={armor:a,helm:i},this.b.head.scale.setScalar(1)}wield(e){if(this.hold===e||(this.hold=e,this.tool&&=(this.tool.parent?.remove(this.tool),null),!e||!X.models.has(e)))return;let t=X.models.geometry(e),n=this.tool=new K(t,m1({detail:t.userData.detail,glowK:1.2,pulse:.4}));n.castShadow=!0;let r=e in pv||/^(axe|pick|sword)\d/.test(e);this.isBow=e===`bow`,this.b[this.isBow?`hand.L`:`hand.R`].add(n),this.isBow?(n.position.set(.02,-.08,.03),n.rotation.set(0,Math.PI,0)):r?(n.position.set(-.01,-.085,.03),n.rotation.set(1.42,0,0)):(n.scale.setScalar(.62),n.position.set(0,-.1,.08))}play(e,t=.42){this.act=e,this.at=0,this.ad=t}tint(e,t,n){for(let n in this.parts){let r=this.parts[n].material.userData.u;e!==void 0&&(r.uHit.value=e),t!==void 0&&(r.uDissolve.value=t)}}update(e,t){let n=this.b,r=this.w,i=Math.min(1,e*11),a=t.speed||0;r.run=Z(r.run,Math.min(1,a/5.2),i),r.air=Z(r.air,t.ground||t.swim?0:1,i),r.swim=Z(r.swim,+!!t.swim,i*.6),r.glide=Z(r.glide,+!!t.glide,i),r.block=Z(r.block,+!!t.block,i),r.sit=Z(r.sit,+!!t.sit,i*.5),r.aim=Z(r.aim||0,+!!t.aim,i),r.dead=Z(r.dead||0,+!!t.dead,e*4),this.ph+=e*(2.2+a*1.62)*(r.run>.03?1:.45);let o=this.ph,s=Math.sin(o),c=Math.cos(o),l=r.run*(1-r.air)*(1-r.swim),u=this._t=(this._t||0)+e,d=Math.sin(u*1.9),f=Math.max(0,(a-5)/3),p=26*mv,m=n.hips,h=m.userData.rest;m.position.set(h.x,h.y-.015-Math.abs(c)*.05*l+.055*l-r.sit*.42-r.dead*.72,h.z),hv(m,.05*l+r.swim*1.15+r.glide*1.05-r.dead*1.45,s*.12*l,s*.05*l),hv(n.spine,.06+.12*l+f*.16+d*.012,-s*.1*l,0),hv(n.chest,.02+.05*l+d*.02,-s*.13*l,0),hv(n.neck,-.05-.08*l-r.swim*.5-r.glide*.4,0,0),hv(n.head,-.03-.06*l-r.swim*.35+(t.look?.[1]||0),(t.look?.[0]||0)+Math.sin(u*.6)*.05*(1-l),0);let g=.82+f*.22;for(let[e,t]of[[`.L`,s],[`.R`,-s]]){let i=Math.max(0,e===`.L`?c:-c);hv(n[`legU`+e],-t*g*l-i*.32*l+.06*(1-l)-r.air*(e===`.L`?.75:.1)+r.swim*Math.sin(o*1.3+(e===`.L`?0:3.1))*.4-r.sit*1.45+r.glide*.2,0,(e===`.L`?1:-1)*.02),hv(n[`legL`+e],(.12+i*1.25+Math.max(0,t)*.2)*l+.05+r.air*(e===`.L`?1.15:.55)*(1-r.glide*.8)+r.sit*1.5+r.swim*.2,0,0),hv(n[`foot`+e],(-.25*i+.22*Math.max(0,-t))*l+r.swim*.6+r.glide*.5,0,0)}let _={".L":1,".R":-1};for(let e of[`.L`,`.R`]){let t=_[e],i=e===`.L`?-s:s,a=r.swim*.4+r.glide*.9+r.air*.3*(1-r.glide);hv(n[`armU`+e],(-i*.85*l+.04-r.air*.35-r.swim*(2.3+Math.sin(o*1.3+t)*.7)-r.sit*.5-r.dead*.6)*(1-r.glide),0,-t*(p-a*(1-r.swim))+t*r.glide*.75+t*d*.012),hv(n[`armF`+e],-(.28+(.95+f*.3)*l+r.air*.5+r.sit*.5)*(1-r.swim*.7)*(1-r.glide*.8),0,0),hv(n[`hand`+e],0,0,0)}if(r.block>.02){let e=r.block;n[`armU.R`].rotation.x=Z(n[`armU.R`].rotation.x,-1.15,e),n[`armU.R`].rotation.y=Z(0,.7,e),n[`armF.R`].rotation.x=Z(n[`armF.R`].rotation.x,-1.5,e),n[`armU.L`].rotation.x=Z(n[`armU.L`].rotation.x,-.95,e),n[`armF.L`].rotation.x=Z(n[`armF.L`].rotation.x,-1.6,e)}if(r.aim>.02){let e=r.aim;n.chest.rotation.y=Z(n.chest.rotation.y,-.75,e),n[`armU.L`].rotation.set(Z(n[`armU.L`].rotation.x,-1.45,e),Z(0,.7,e),Z(n[`armU.L`].rotation.z,-.4,e)),n[`armF.L`].rotation.x=Z(n[`armF.L`].rotation.x,-.08,e),n[`armU.R`].rotation.set(Z(n[`armU.R`].rotation.x,-1.25,e),Z(0,-.35,e),Z(n[`armU.R`].rotation.z,-.5,e)),n[`armF.R`].rotation.x=Z(n[`armF.R`].rotation.x,-2.1,e),n.head.rotation.y=Z(n.head.rotation.y,.6,e)}if(this.act){this.at+=e;let t=this.at/this.ad;t>=1?this.act=null:this[this.act]?.(t,n)}let v=Math.min(1.25,a*.13+r.air*.5)*(1-r.glide*.85),y=Math.sin(u*5.5)*.06+Math.sin(u*9.1)*.03;this.capeV=Z(this.capeV,v,Math.min(1,e*5)),n.cape1&&(hv(n.cape1,.1+this.capeV*.62+y*(.4+this.capeV),0,s*.05*l),hv(n.cape2,.05+this.capeV*.35+y*1.4,0,0),hv(n.cape3,.04+this.capeV*.2-y*1.8,0,0)),this.blink-=e;let b=this.blink<.13?Math.sin((.13-Math.max(0,this.blink))/.13*Math.PI):0;this.blink<0&&(this.blink=1.6+Math.random()*3.4);let x=this.eyeM.userData.u;x.uBlink.value=Math.max(b,r.dead),x.uLook.value.set(Math.sin(u*.7)*.3*(1-l),0),this.hurt=Math.max(0,this.hurt-e*4),this.tint(this.hurt);let S=Y.uFlat.value;for(let e in this.parts){let t=this.parts[e].material.userData.u;t.uRimK.value=.3+S*2.4,t.uTint.value.setScalar(1+S*.35)}}swing1(e,t){let n=e<.28?e/.28:1,r=e<.28?0:Math.min(1,(e-.28)/.24),i=e>.6?(e-.6)/.4:0,a=1-(1-r)**3,o=1-i*i;t[`armU.R`].rotation.x=Z(t[`armU.R`].rotation.x,Z(-2.7*n,-.35,a),o),t[`armU.R`].rotation.y=Z(0,Z(.35*n,-.55,a),o),t[`armU.R`].rotation.z=Z(t[`armU.R`].rotation.z,.1,o),t[`armF.R`].rotation.x=Z(t[`armF.R`].rotation.x,Z(-1.25,-.15,a),o),t.chest.rotation.y+=Z(-.5*n,.6,a)*o,t.spine.rotation.x+=Z(-.12*n,.3,a)*o,t[`armU.L`].rotation.x=Z(t[`armU.L`].rotation.x,Z(-.8,.5,a),o)}swing2(e,t){let n=Math.min(1,e/.25),r=e<.25?0:Math.min(1,(e-.25)/.27),i=e>.6?(e-.6)/.4:0,a=1-(1-r)**3,o=1-i*i;t[`armU.R`].rotation.set(Z(t[`armU.R`].rotation.x,-1.45,o),Z(0,Z(-1.1*n,1.15,a),o),Z(t[`armU.R`].rotation.z,-.1,o)),t[`armF.R`].rotation.x=Z(t[`armF.R`].rotation.x,Z(-.9,-.1,a),o),t.chest.rotation.y+=Z(.75*n,-.75,a)*o,t.hips.rotation.y+=Z(.25*n,-.3,a)*o}swing3(e,t){let n=Math.min(1,e/.35),r=e<.35?0:Math.min(1,(e-.35)/.22),i=e>.7?(e-.7)/.3:0,a=1-(1-r)**3,o=1-i*i;for(let e of[`.L`,`.R`]){let r=e===`.L`?1:-1;t[`armU`+e].rotation.set(Z(t[`armU`+e].rotation.x,Z(-3*n,-.7,a),o),0,Z(t[`armU`+e].rotation.z,r*-.25-r*.35,o)),t[`armF`+e].rotation.x=Z(t[`armF`+e].rotation.x,Z(-.8,-.25,a),o)}t.spine.rotation.x+=Z(-.4*n,.6,a)*o,t.hips.position.y-=.16*a*o}thrust(e,t){let n=Math.min(1,e/.3),r=e<.3?0:Math.min(1,(e-.3)/.15),i=e>.6?1-(e-.6)/.4:1;t[`armU.R`].rotation.x=Z(t[`armU.R`].rotation.x,Z(.7*n,-1.5,r),i),t[`armF.R`].rotation.x=Z(t[`armF.R`].rotation.x,Z(-1.9,-.05,r),i),t.chest.rotation.y+=Z(-.5*n,.6,r)*i}shoot(e,t){let n=1-e;t[`armU.R`].rotation.x=Z(t[`armU.R`].rotation.x,-.7,n),t.chest.rotation.x-=.12*n}cast(e,t){let n=Math.sin(Math.min(1,e*1.6)*Math.PI/2),r=e>.7?1-(e-.7)/.3:1;for(let e of[`.L`,`.R`]){let i=e===`.L`?1:-1;t[`armU`+e].rotation.set(Z(t[`armU`+e].rotation.x,-2.2*n,r),0,Z(t[`armU`+e].rotation.z,i*.5*n,r)),t[`armF`+e].rotation.x=Z(t[`armF`+e].rotation.x,-.3,r)}t.spine.rotation.x-=.25*n*r,t.head.rotation.x-=.3*n*r}gather(e,t){let n=Math.sin(e*Math.PI);t.spine.rotation.x+=.75*n,t.hips.position.y-=.3*n,t[`legU.L`].rotation.x-=.9*n,t[`legL.L`].rotation.x+=1.1*n,t[`legU.R`].rotation.x-=.3*n,t[`legL.R`].rotation.x+=+n,t[`armU.R`].rotation.x=Z(t[`armU.R`].rotation.x,-1.1,n),t[`armU.L`].rotation.x=Z(t[`armU.L`].rotation.x,-.9,n)}eat(e,t){let n=Math.sin(Math.min(1,e*1.2)*Math.PI);t[`armU.R`].rotation.x=Z(t[`armU.R`].rotation.x,-1.2+Math.sin(e*30)*.08,n),t[`armU.R`].rotation.y=.5*n,t[`armF.R`].rotation.x=Z(t[`armF.R`].rotation.x,-2.1,n),t.head.rotation.x+=.15*n}roll(e,t){t.hips.rotation.x+=e*Math.PI*2,t.hips.position.y-=Math.sin(e*Math.PI)*.42;let n=Math.sin(e*Math.PI);t.spine.rotation.x+=.7*n,t.neck.rotation.x+=.6*n;for(let e of[`.L`,`.R`])t[`legU`+e].rotation.x=Z(t[`legU`+e].rotation.x,-1.9,n),t[`legL`+e].rotation.x=Z(t[`legL`+e].rotation.x,2.1,n),t[`armU`+e].rotation.x=Z(t[`armU`+e].rotation.x,-1.2,n),t[`armF`+e].rotation.x=Z(t[`armF`+e].rotation.x,-1.6,n)}wave(e,t){let n=Math.sin(Math.min(1,e*3)*Math.PI/2)*(e>.8?(1-e)*5:1);t[`armU.R`].rotation.set(Z(t[`armU.R`].rotation.x,-.3,n),0,Z(t[`armU.R`].rotation.z,-2.3,n)),t[`armF.R`].rotation.set(Z(t[`armF.R`].rotation.x,-.3,n),0,Math.sin(e*26)*.45*n)}dance(e,t){let n=e*this.ad*7.5,r=Math.sin(n),i=Math.cos(n*.5);t.hips.position.y-=.06+Math.abs(r)*.07,t.hips.rotation.y+=i*.5,t.hips.position.x+=i*.08,t[`armU.L`].rotation.set(-1.4+r*.9,0,.5),t[`armU.R`].rotation.set(-1.4-r*.9,0,-.5),t[`armF.L`].rotation.x=-1.2,t[`armF.R`].rotation.x=-1.2,t[`legU.L`].rotation.x=-.35-r*.3,t[`legL.L`].rotation.x=.6+r*.3,t[`legU.R`].rotation.x=-.35+r*.3,t[`legL.R`].rotation.x=.6-r*.3,t.head.rotation.x+=Math.abs(r)*.2}bow_(e,t){let n=Math.sin(e*Math.PI);t.spine.rotation.x+=.6*n,t.neck.rotation.x+=.3*n,t[`armU.R`].rotation.set(Z(t[`armU.R`].rotation.x,-.6,n),.6*n,Z(t[`armU.R`].rotation.z,.3,n)),t[`armF.R`].rotation.x=Z(t[`armF.R`].rotation.x,-1.6,n)}cheer(e,t){let n=Math.min(1,e*6)*(e>.85?(1-e)/.15:1),r=Math.sin(e*this.ad*11);for(let e of[`.L`,`.R`]){let i=e===`.L`?1:-1;t[`armU`+e].rotation.set(Z(t[`armU`+e].rotation.x,-2.7+r*.2,n),0,Z(t[`armU`+e].rotation.z,i*.15,n)),t[`armF`+e].rotation.x=Z(t[`armF`+e].rotation.x,-.4-r*.2,n)}t.hips.position.y+=Math.max(0,r)*.1*n}},_v={},Q=(e,t,n,r,i={})=>_v[e]={id:e,ad:t,m:n,k:r,st:i.st??(r===`mat`||r===`food`||r===`place`?99:r===`potion`?20:1),...i};Q(`odun`,`Odun`,`i_odun`,`mat`,{d:`Her yapının ilk adımı.`}),Q(`tas`,`Taş`,`i_tas`,`mat`,{d:`Sert, soğuk, güvenilir.`}),Q(`lif`,`Lif`,`i_lif`,`mat`,{d:`Bükülünce ip, dokununca kumaş.`}),Q(`recine`,`Reçine`,`i_recine`,`mat`,{d:`Yapışkan ve yanıcı.`}),Q(`komur`,`Kömür`,`i_komur`,`mat`,{d:`Fırını besler.`}),Q(`cevherB`,`Bakır Cevheri`,`i_cevherB`,`mat`,{d:`Fırında eritilir.`}),Q(`cevherD`,`Demir Cevheri`,`i_cevherD`,`mat`,{d:`Fırında eritilir.`}),Q(`kulceB`,`Bakır Külçe`,`i_kulceB`,`mat`),Q(`kulceD`,`Demir Külçe`,`i_kulceD`,`mat`),Q(`kulceP`,`Prizma Külçe`,`i_kulceP`,`mat`,{d:`Üç boyutu birden taşıyan alaşım.`,ra:2}),Q(`kristalB`,`Buz Kristali`,`i_kristalB`,`mat`,{ra:1}),Q(`kristalP`,`Prizma Kristali`,`i_kristalP`,`mat`,{ra:1}),Q(`kristalK`,`Kor Kristali`,`i_kristalK`,`mat`,{ra:1}),Q(`post`,`Post`,`i_post`,`mat`),Q(`kemik`,`Kemik`,`i_kemik`,`mat`),Q(`tohum`,`Tohum`,`i_tohum`,`mat`,{d:`Tarlaya ekilir.`}),Q(`bugday`,`Buğday`,`i_bugday`,`mat`),Q(`cicek`,`Kır Çiçeği`,`flower0`,`mat`,{d:`Simya masasının sevdiği.`}),Q(`parca`,`Boyut Parçası`,`i_anahtar`,`mat`,{ra:2,d:`Diyarlardan ve yassı rünlerden toplanır.`}),Q(`meyve`,`Yemiş`,`i_meyve`,`food`,{f:9,w:6}),Q(`et`,`Çiğ Et`,`i_et`,`food`,{f:8,hp:-4}),Q(`etP`,`Pişmiş Et`,`i_etP`,`food`,{f:34,hp:8}),Q(`mantarY`,`Işık Mantarı`,`i_mantarY`,`food`,{f:12,en:12}),Q(`ekmek`,`Ekmek`,`i_ekmek`,`food`,{f:45,hp:6}),Q(`su`,`Matara`,`i_su`,`food`,{w:45,d:`Kıyıda doldurulur.`}),Q(`iksirC`,`Can İksiri`,`i_iksirC`,`potion`,{hp:60}),Q(`iksirD`,`Çeviklik İksiri`,`i_iksirD`,`potion`,{buff:[`hiz`,60]}),Q(`iksirS`,`Güneş İksiri`,`i_iksirS`,`potion`,{buff:[`isi`,180],d:`Üç dakika boyunca soğuk ve sıcak işlemez.`});var vv=[`Taş`,`Demir`,`Buz`,`Prizma`];for(let e=0;e<4;e++)Q(`axe`+e,vv[e]+` Balta`,`axe`+e,`tool`,{tool:`axe`,lv:e,dmg:11+e*7,pw:14+e*11,ra:e}),Q(`pick`+e,vv[e]+` Kazma`,`pick`+e,`tool`,{tool:`pick`,lv:e,dmg:9+e*6,pw:14+e*11,ra:e}),Q(`sword`+e,vv[e]+` Kılıç`,`sword`+e,`weapon`,{lv:e,dmg:18+e*13,pw:3,ra:e});Q(`bow`,`Rüzgâr Yayı`,`bow`,`bow`,{dmg:30,ra:1}),Q(`staff`,`Prizma Asası`,`staff`,`staff`,{dmg:34,ra:2,d:`Prizma enerjisiyle ışın atar.`}),Q(`hammer`,`Yapı Çekici`,`hammer`,`hammer`,{dmg:12,d:`Eline al, inşa listesini aç.`}),Q(`torch`,`Meşale`,`torch`,`torch`,{dmg:8,st:20}),Q(`ok`,`Ok`,`i_ok`,`mat`,{st:99});var yv=[`Gezgin`,`Demir`,`Buzul`,`Prizma`];for(let e=0;e<4;e++)Q(`armor`+e,yv[e]+` Zırhı`,`armor`+e,`armor`,{def:[6,14,21,30][e],ra:e,cold:+(e===2),lv:e}),Q(`helm`+e,yv[e]+` Miğferi`,`helm`+e,`helm`,{def:[3,7,11,16][e],ra:e,cold:+(e===2),lv:e});Q(`kanat`,`Prizma Kanadı`,`i_kanat`,`glide`,{ra:2,d:`Havada zıpla tuşuna basılı tut: süzül.`});var bv=[`Filiz Vadisi`,`Kızıl Kanyon`,`Buzul Taç`,`Kor Ocağı`,`Fısıltı Bataklığı`,`Prizma Yaylası`,`Hiçlik Krateri`],xv=[`#8fd14f`,`#ff9a4a`,`#a9e4ff`,`#ff5a2a`,`#7fbf6a`,`#5fffd0`,`#4fc7c0`],Sv=[{id:`verdanor`,ad:`Verdanor`,un:`Kökler Kralı`,hp:900,dmg:18,s:2.7,y:0,d:`Vadinin ilk ağacı. Uyandırılmayı sevmez.`},{id:`sahruk`,ad:`Sahruk`,un:`Kum Yılanı`,hp:1500,dmg:23,s:2.3,y:0,d:`Yere daldığında dünyayı da yanında yassıltır.`},{id:`iskaryn`,ad:`Iskaryn`,un:`Ayna Ejderi`,hp:1900,dmg:26,s:2.7,y:0,d:`Kanadını her çırpışında bir yansıması doğar.`},{id:`ferrox`,ad:`Ferrox`,un:`Ocak Devi`,hp:2400,dmg:32,s:3.1,y:0,d:`Çekici örse değil, dünyaya vurur.`},{id:`mycella`,ad:`Mycella`,un:`Spor Ana`,hp:2100,dmg:26,s:2.6,y:0,d:`Bataklıktaki her fısıltı onundur.`},{id:`prizmark`,ad:`Prizmark`,un:`Boyut Yargıcı`,hp:3e3,dmg:34,s:2.6,y:0,d:`Seni önce 2D, sonra 2.5D, sonra 3D yargılar.`},{id:`kharzul`,ad:`Kharzul`,un:`Dünya Yutan`,hp:7e3,dmg:40,s:2.4,y:0,d:`Ağaçları, kayaları, yapıları içine çeker. Her lokmada büyür.`}];Sv.forEach((e,t)=>{Q(`oz`+t,e.ad+` Özü`,`i_oz`,`mat`,{ra:3,tint:xv[t]}),Q(`yumurta`+t,`Yavru `+e.ad,`i_yumurta`,`pet`,{ra:3,pet:e.id,tint:xv[t],d:`Taşırsan yanında gezer.`}),Q(`anahtar`+t,e.ad+` Çağrısı`,`i_anahtar`,`key`,{ra:2,st:9,tint:xv[t],d:bv[t]+` sunağında kullanılır.`})});var Cv=(e,t,n,r,i={})=>Q(e,t,n,`place`,{c:r,d:i.d,...i});for(let[e,t,n]of[[0,`Ahşap`,`odun`],[1,`Taş`,`tas`]])Cv(`b_temel`+e,t+` Zemin`,`b_temel`+e,{[n]:4},{sn:`temel`,hp:200+300*e}),Cv(`b_duvar`+e,t+` Duvar`,`b_duvar`+e,{[n]:4},{sn:`duvar`,hp:180+320*e}),Cv(`b_kapi`+e,t+` Kapı`,`b_kapi`+e,{[n]:4,lif:2},{sn:`duvar`,hp:160+300*e,door:1}),Cv(`b_pencere`+e,t+` Pencere`,`b_pencere`+e,{[n]:3,recine:1},{sn:`duvar`,hp:140+260*e}),Cv(`b_cati`+e,t+` Çatı`,`b_cati`+e,{[n]:4,lif:1},{sn:`cati`,hp:160+260*e}),Cv(`b_merdiven`+e,t+` Merdiven`,`b_merdiven`+e,{[n]:4},{sn:`merdiven`,hp:160+260*e});Cv(`b_cit0`,`Kazık Çit`,`b_cit0`,{odun:3},{sn:`serbest`,hp:160}),Cv(`s_tezgah`,`Tezgâh`,`s_tezgah`,{odun:10,tas:4},{sn:`serbest`,stn:`tezgah`}),Cv(`s_firin`,`Fırın`,`s_firin`,{tas:18,recine:2},{sn:`serbest`,stn:`firin`,light:`#ff8a3a`}),Cv(`s_ors`,`Örs`,`s_ors`,{odun:6,kulceB:4},{sn:`serbest`,stn:`ors`}),Cv(`s_simya`,`Simya Masası`,`s_simya`,{odun:10,cicek:4,kristalB:2},{sn:`serbest`,stn:`simya`,light:`#5fffd0`}),Cv(`s_prizmatez`,`Prizma Tezgâhı`,`s_prizmatez`,{tas:20,kristalP:6,kulceD:6},{sn:`serbest`,stn:`prizmatez`,light:`#5fffd0`}),Cv(`s_ates`,`Kamp Ateşi`,`s_ates`,{odun:5,tas:4},{sn:`serbest`,stn:`ates`,light:`#ff8a3a`,warm:1}),Cv(`s_sandik`,`Sandık`,`s_sandik`,{odun:8,kulceB:1},{sn:`serbest`,chest:1}),Cv(`s_yatak`,`Yatak`,`s_yatak`,{odun:6,lif:8,post:2},{sn:`serbest`,bed:1}),Cv(`s_tarla`,`Tarla`,`s_tarla`,{odun:4,tohum:1},{sn:`serbest`,farm:1}),Cv(`s_mesale`,`Ayaklı Meşale`,`s_mesale`,{odun:2,recine:1},{sn:`serbest`,light:`#ffb04a`,warm:.5});var $=_v,wv=Object.values(_v).filter(e=>e.k===`place`).map(e=>e.id),Tv=[[`axe0`,1,{odun:3,tas:3,lif:2},`el`],[`pick0`,1,{odun:3,tas:4,lif:2},`el`],[`sword0`,1,{odun:2,tas:5,lif:2},`el`],[`torch`,2,{odun:1,recine:1},`el`],[`hammer`,1,{odun:3,tas:2},`el`],[`su`,1,{post:1,lif:2},`el`],[`ok`,8,{odun:2,tas:1},`el`],[`etP`,1,{et:1},`ates`],[`ekmek`,1,{bugday:3},`ates`],[`bow`,1,{odun:8,lif:10,recine:2},`tezgah`],[`armor0`,1,{post:6,lif:10},`tezgah`],[`helm0`,1,{post:3,lif:5},`tezgah`],[`ok`,24,{odun:4,kemik:2,tas:2},`tezgah`],[`kulceB`,1,{cevherB:2,komur:1},`firin`],[`kulceD`,1,{cevherD:2,komur:1},`firin`],[`kulceP`,1,{kristalP:3,kristalK:1,kulceD:1},`firin`],[`komur`,2,{odun:3},`firin`],[`axe1`,1,{kulceB:2,odun:3,lif:2},`tezgah`],[`pick1`,1,{kulceB:3,odun:3,lif:2},`tezgah`],[`sword1`,1,{kulceB:2,kulceD:3,post:1},`ors`],[`armor1`,1,{kulceD:8,post:3},`ors`],[`helm1`,1,{kulceD:5,post:1},`ors`],[`axe2`,1,{kulceD:4,kristalB:5},`ors`],[`pick2`,1,{kulceD:4,kristalB:5},`ors`],[`sword2`,1,{kulceD:5,kristalB:8,oz0:1},`ors`],[`armor2`,1,{kulceD:8,kristalB:10,post:6},`ors`],[`helm2`,1,{kulceD:5,kristalB:6,post:3},`ors`],[`kanat`,1,{post:6,kristalP:4,oz0:1},`tezgah`],[`staff`,1,{odun:6,kristalP:8,oz1:1},`prizmatez`],[`axe3`,1,{kulceP:4,oz2:1},`prizmatez`],[`pick3`,1,{kulceP:4,oz2:1},`prizmatez`],[`sword3`,1,{kulceP:6,oz3:1,kristalK:6},`prizmatez`],[`armor3`,1,{kulceP:9,oz4:1,post:6},`prizmatez`],[`helm3`,1,{kulceP:6,oz4:1},`prizmatez`],[`iksirC`,1,{meyve:4,cicek:2},`simya`],[`iksirD`,1,{mantarY:3,cicek:2},`simya`],[`iksirS`,1,{recine:2,kristalK:1,cicek:1},`simya`],[`anahtar0`,1,{parca:2,odun:10,cicek:5},`tezgah`],[`anahtar1`,1,{parca:3,tas:20,kemik:4},`tezgah`],[`anahtar2`,1,{parca:3,kristalB:8},`tezgah`],[`anahtar3`,1,{parca:4,kristalK:6,kulceD:4},`ors`],[`anahtar4`,1,{parca:4,mantarY:12,lif:20},`tezgah`],[`anahtar5`,1,{parca:5,kristalP:12},`prizmatez`],[`anahtar6`,1,{oz0:1,oz1:1,oz2:1,oz3:1,oz4:1,oz5:1},`prizmatez`]].map(([e,t,n,r])=>({o:e,n:t,i:n,st:r})),Ev={el:`El`,ates:`Kamp Ateşi`,tezgah:`Tezgâh`,firin:`Fırın`,ors:`Örs`,simya:`Simya Masası`,prizmatez:`Prizma Tezgâhı`},ey={geyik:{ad:`Filiz Geyiği`,b:[0,5],hp:45,sp:7.6,ai:`pasif`,s:1,r:.6,an:`dort`,drop:[[`et`,2,3],[`post`,1,2],[`kemik`,0,1]],xp:12,w:4},ziplar:{ad:`Zıplar`,b:[0,1,5,4],hp:16,sp:5.5,ai:`pasif`,s:.9,r:.3,an:`hop`,drop:[[`et`,1,1],[`post`,0,1]],xp:5,w:4},boga:{ad:`Kalın Boynuz`,b:[0,1],hp:110,sp:6.8,ai:`yabani`,s:1.05,r:.8,an:`dort`,dmg:16,drop:[[`et`,3,5],[`post`,2,3],[`kemik`,1,2]],xp:26,w:2},kurt:{ad:`Gölge Kurt`,b:[0,2],hp:62,sp:7,ai:`av`,s:1,r:.55,an:`dort`,dmg:11,drop:[[`et`,1,2],[`post`,1,2],[`kemik`,0,2]],xp:20,w:3,gr:3},akrep:{ad:`Kum Akrebi`,b:[1],hp:95,sp:5.2,ai:`av`,s:1,r:.8,an:`akrep`,dmg:16,drop:[[`kemik`,1,2],[`et`,1,2],[`parca`,0,1,.2]],xp:32,w:3},golemtas:{ad:`Kaya Golemi`,b:[1,3],hp:190,sp:3.4,ai:`av`,s:1.5,r:1,an:`golem`,dmg:24,drop:[[`tas`,6,10],[`cevherD`,1,3],[`kristalK`,0,2]],xp:48,w:2},golembuz:{ad:`Buz Golemi`,b:[2],hp:200,sp:3.4,ai:`av`,s:1.5,r:1,an:`golem`,dmg:24,drop:[[`kristalB`,2,4],[`tas`,3,5]],xp:50,w:2},mantaradam:{ad:`Mantar Adam`,b:[4],hp:80,sp:4.6,ai:`av`,s:1.25,r:.55,an:`iki`,dmg:14,drop:[[`mantarY`,1,3],[`lif`,1,2]],xp:28,w:4},jole:{ad:`Prizma Jölesi`,b:[5,4],hp:70,sp:4.2,ai:`yabani`,s:1.1,r:.6,an:`jole`,dmg:12,drop:[[`recine`,1,2],[`kristalP`,0,2],[`parca`,0,1,.2]],xp:26,w:3},golge:{ad:`Hiçlik Gölgesi`,b:[6],hp:120,sp:5.6,ai:`av`,s:1.12,r:.5,an:`golge`,dmg:20,drop:[[`parca`,0,1,.45],[`komur`,1,2]],xp:44,w:4,night:1}},ty=[{ad:`Filizli`,d:`Ormanın çocuğu. Yemiş ve ottan iki kat verim, açlık yavaş iner.`,ic:`yaprak`,c:`#8fd14f`,give:{meyve:8,tohum:4}},{ad:`Kor Ustası`,d:`Ocak başında doğdu. Alet işleri daha hızlı, ateş az yakar.`,ic:`alev`,c:`#ff7a2f`,give:{komur:6,recine:4}},{ad:`Buzul Avcısı`,d:`Sessiz ve isabetli. Yay hasarı artar, soğuk az işler.`,ic:`kar`,c:`#a9e4ff`,give:{bow:1,ok:20}},{ad:`Prizmacı`,d:`Boyutları duyar. Prizma enerjisi daha geniş ve hızlı dolar.`,ic:`prizma`,c:`#4dffd8`,give:{parca:1,kristalP:2}}],ny=[[`s0`,0,`Keskin El`,`Yakın dövüş hasarı +%10`,5],[`s1`,0,`Kritik Göz`,`Kritik şansı +%5`,5],[`s2`,0,`Kan Bağı`,`Vuruşun %3 kadarı can olur`,3],[`h0`,1,`Sağlam Beden`,`En yüksek can +15`,5],[`h1`,1,`Tok Gezgin`,`Açlık ve susuzluk %10 yavaşlar`,5],[`h2`,1,`Rüzgâr Adımı`,`Dayanım %12 hızlı dolar`,5],[`p0`,2,`Uzun Kırılma`,`Boyut Kırma +1,5 sn`,4],[`p1`,2,`Prizma Akışı`,`Prizma enerjisi %15 hızlı dolar`,5],[`p2`,2,`Işık Kanadı`,`Süzülürken %10 daha uzağa`,3]].map(([e,t,n,r,i])=>({id:e,dal:t,ad:n,d:r,max:i})),ry=[{ad:`Kırık Uyanış`,d:`Gök yarıldı, sen de içinden düştün. Ayakta kalmak için çevrene bak.`,g:[[`topla`,`odun`,6],[`topla`,`tas`,6],[`topla`,`lif`,4]],xp:30},{ad:`İlk Alet`,d:`Çantanı aç, Üretim sekmesinden balta ve kazma yap.`,g:[[`uret`,`axe0`,1],[`uret`,`pick0`,1]],xp:40,r:{torch:2}},{ad:`Ateş ve Ekmek`,d:`Çekiç yap, kamp ateşi kur, etini pişir.`,g:[[`uret`,`hammer`,1],[`kur`,`s_ates`,1],[`uret`,`etP`,1]],xp:60},{ad:`Boyut Kırma`,d:`Prizma tuşuna bas: dünya 2D olur. Derinlik çöker, tek vuruş arka arkaya duran her şeye değer.`,g:[[`kirma`,`*`,2]],xp:60,r:{parca:1}},{ad:`Dört Duvar`,d:`Zemin, duvar ve kapıyla bir barınak kur.`,g:[[`kur`,`b_temel`,2],[`kur`,`b_duvar`,3],[`kur`,`b_kapi`,1],[`kur`,`s_tezgah`,1]],xp:90},{ad:`Yol Taşları`,d:`Yolları izle, yol taşlarına dokun. Dokunduğun taşlar arasında ışınlanırsın.`,g:[[`yoltasi`,`*`,2]],xp:80,r:{iksirC:2}},{ad:`Yassı Diyar`,d:`Vadideki portaldan gir ve üç boyut parçasını topla.`,g:[[`diyar`,`*`,1]],xp:140},{ad:`Kökler Kralı`,d:`Verdanor Çağrısı üret, vadi sunağında onu uyandır.`,g:[[`boss`,`verdanor`,1]],xp:300,r:{iksirC:3}},{ad:`Erimiş Taş`,d:`Fırın ve örs kur, demir külçe dök.`,g:[[`kur`,`s_firin`,1],[`kur`,`s_ors`,1],[`topla`,`kulceD`,5]],xp:160},{ad:`Prizma Kanadı`,d:`Verdanor özüyle kanadını yap ve göğe bırak kendini.`,g:[[`uret`,`kanat`,1]],xp:160},{ad:`Kumun Altındaki`,d:`Kızıl Kanyon sunağında Sahruk seni bekliyor.`,g:[[`boss`,`sahruk`,1]],xp:420},{ad:`Ayna Buz`,d:`Buzul Taç: Iskaryn. Sıcak tutacak bir şey al.`,g:[[`boss`,`iskaryn`,1]],xp:520},{ad:`Çekiç Sesi`,d:`Kor Ocağı kraterinde Ferrox dövüyor.`,g:[[`boss`,`ferrox`,1]],xp:620},{ad:`Fısıltı`,d:`Bataklıkta Mycella uyuyor numarası yapıyor.`,g:[[`boss`,`mycella`,1]],xp:620},{ad:`Yargı`,d:`Prizmark seni üç boyutta da sınayacak.`,g:[[`boss`,`prizmark`,1]],xp:800},{ad:`Dünya Yutan`,d:`Altı özü birleştir. Kraterin ortasında Kharzul uyanıyor.`,g:[[`boss`,`kharzul`,1]],xp:2e3}],iy=e=>Math.round(60+42*e+9*e*e),ay=(e,t,n)=>{let r=_v[t]?.st||99;for(let i of e)if(i&&i.id===t&&i.n<r){let e=Math.min(n,r-i.n);if(i.n+=e,!(n-=e))return 0}for(let i=0;i<e.length&&n>0;i++)if(!e[i]){let a=Math.min(n,r);e[i]={id:t,n:a},n-=a}return n},oy=(e,t)=>e.reduce((e,n)=>e+(n&&n.id===t?n.n:0),0),sy=(e,t,n)=>{if(oy(e,t)<n)return!1;for(let r=e.length-1;r>=0&&n>0;r--){let i=e[r];if(i&&i.id===t){let t=Math.min(n,i.n);i.n-=t,n-=t,i.n||(e[r]=null)}}return!0},cy=(e,t)=>Object.entries(t).every(([t,n])=>oy(e,t)>=n),ly=(e,t)=>{if(!cy(e,t))return!1;for(let n in t)sy(e,n,t[n]);return!0},uy=(e,t=0,n=1)=>e<t?t:e>n?n:e,dy=(e,t,n)=>e+(t-e)*n,fy=e=>((e=(e+Math.PI)%(2*Math.PI))<0?e+2*Math.PI:e)-Math.PI,py=.34,my=class{constructor(e,t){this.g=e,this.C=t,this.id=`ben`,this.x=0,this.y=0,this.z=0,this.vx=0,this.vy=0,this.vz=0,this.ry=0,this.px=0,this.pz=0,this.ground=!0,this.coy=0,this.buf=0,this.jump=0,this.dead=!1,this.inv=0,this.at=0,this.combo=0,this.act=0,this.roll=0,this.stepT=0,this.fallY=0,this.buff={},this.hurtT=9,this.plane=0,this.chg=0,this.swim=!1,this.glide=!1,this.av=new gv(t.look,this.eqLv()),e.scene.add(this.av.root),this.light=new Tu(`#ffa04a`,0,18,1.7),e.scene.add(this.light),this.recalc(),this.hp=t.hp??this.maxHp,this.hp=Math.min(this.hp,this.maxHp),this.stam=100,this.en=t.en??60}get lv(){return this.C.lv}get item(){let e=this.C.inv[this.C.hot];return e?$[e.id]:null}sk(e){return this.C.sk[e]||0}eqLv(){let e=this.C.eq;return{armor:e.armor?$[e.armor].lv:-1,helm:e.helm?$[e.helm].lv:-1}}recalc(){let e=this.C.eq;this.def=(e.armor?$[e.armor].def:0)+(e.helm?$[e.helm].def:0),this.cold=(e.armor&&$[e.armor].cold?.6:e.armor?.25:0)+(e.helm&&$[e.helm].cold?.4:0),this.maxHp=100+(this.lv-1)*4+this.sk(`h0`)*15,this.maxEn=100+(this.C.look.kok===3?30:0),this.hp>this.maxHp&&(this.hp=this.maxHp),this.av?.set(this.C.look,this.eqLv())}tp(e,t,n){this.x=e,this.z=t,this.y=n??this.g.groundAt(e,t),this.vx=this.vy=this.vz=0,this.fallY=this.y,this.g.dc.snap=!0,this.setPlane()}setPlane(){let e=this.g.dc.fwd;this.plane=this.x*e.x+this.z*e.z}gain(e,t,n){let r=ay(this.C.inv,e,t),i=t-r;return i>0&&(n||this.g.ui.gain(e,i),this.g.quest(`topla`,e,i),(this.C.seen||={})[e]=1),r>0&&this.g.ui.toast(`Çanta dolu`,`uyari`),this.g.ui.inv(),r}xp(e){let t=this.C;for(t.xp+=Math.round(e);t.xp>=iy(t.lv);)t.xp-=iy(t.lv),t.lv++,t.sp++,this.recalc(),this.hp=this.maxHp,this.g.audio.sfx(`seviye`),this.g.ui.level(t.lv),this.av.play(`cheer`,1.6),this.g.fx.ring(this.x,this.y,this.z,6,`#ffc94d`,.9),this.g.fx.burst(this.x,this.y+1,this.z,40,{c:`#ffd76a`,k:3,sp:5,s:.1,up:1,l:1.2,g:3})}damage(e,t,n,r,i={}){if(this.dead||this.inv>0||this.g.cine)return!1;e*=100/(100+this.def*1.6),e=Math.max(1,Math.round(e)),this.hp-=e,this.inv=.45,this.hurtT=0,this.av.hurt=1;let a=this.g,o=Math.hypot(this.x-t,this.z-n)||1,s=i.kb||4;return this.px+=(this.x-t)/o*s*.14,this.pz+=(this.z-n)/o*s*.14,this.vx+=(this.x-t)/o*s,this.vz+=(this.z-n)/o*s,(i.up||s>9)&&(this.vy=Math.max(this.vy,i.up||5),this.ground=!1),a.fx.text(this.x,this.y+2,this.z,`-`+e,`can`),a.fxHurt=1,a.shake(.35),a.audio.sfx(`acit`,.8),a.input.vib?.(40),this.hp<=0&&this.die(r),!0}die(e){this.hp=0,this.dead=!0,this.src=e,this.av.play(`roll`,.01),this.av.act=null,this.g.audio.sfx(`ol`),this.g.onDeath(e)}use(e){let t=this.g,n=t.input,r=this.item;if(this.at>0&&(this.at-=e,this.act&&this.at<=this.act.t)){let e=this.act;this.act=null,e.f()}if(this.comboT=(this.comboT||0)-e,this.comboT<0&&(this.combo=0),t.build.sel)n.hit(`vur`)&&t.tryPlace();else if(r?.k===`bow`){let r=oy(this.C.inv,`ok`)>0;(n.down.vur||this.auto)&&this.at<=0&&r?(this.chg=Math.min(1,this.chg+e*1.35),this.aim=!0):this.chg>0?(this.shoot(this.chg),this.chg=0):this.aim=!!n.down.nisan,n.hit(`vur`)&&!r&&(t.ui.toast(`Ok kalmadı`,`uyari`),t.audio.sfx(`hata`))}else if(this.aim=!1,this.chg=0,(n.hit(`vur`)||n.down.vur)&&this.at<=0&&this.roll<=0&&!this.glide){if(r?.k===`food`||r?.k===`potion`)return this.eat(this.C.hot);if(r?.k===`place`)return t.ui.buildFrom(r.id);if(r?.k===`staff`)return this.cast();this.swing()}}swing(){let e=this.g,t=this.item,n=this.combo,r=t?.k===`tool`?1:n===2?1.6:1,i=(t?.k===`tool`?.44:n===2?.52:.38)*(this.C.look.kok===1&&t?.k===`tool`?.85:1),a=e.assist(3.4);a?this.ry=Math.atan2(a.x-this.x,a.z-this.z):!e.flat&&e.dc.mode===`3d`&&_y(e.input)===0?this.ry=Math.atan2(e.dc.fwd.x,e.dc.fwd.z):e.flat&&this.faceFlat(),this.av.play(t?.k===`tool`?`swing1`:[`swing1`,`swing2`,`swing3`][n],i),this.at=i,this.combo=(n+1)%3,this.comboT=.9,e.audio.sfx(`savur`,.5,t?.k===`tool`?.8:1),this.stam=Math.max(0,this.stam-3),this.act={t:i*.52,f:()=>this.strike(t,r,n)},this.ground&&(this.vx+=Math.sin(this.ry)*1.6,this.vz+=Math.cos(this.ry)*1.6)}faceFlat(){let e=this.g.dc.right,t=Math.sign(Math.sin(this.ry)*e.x+Math.cos(this.ry)*e.z)||1;this.ry=Math.atan2(e.x*t,e.z*t)}dmgOf(e,t){let n=e*(1+(this.lv-1)*.025),r=.06+this.sk(`s1`)*.05;t?n*=1+this.sk(`s0`)*.1:this.C.look.kok===2&&(n*=1.2);let i=Math.random()<r;return[n*(i?1.85:1)*(.92+Math.random()*.16),i]}strike(e,t,n){let r=this.g,i=r.flat,a=Math.sin(this.ry),o=Math.cos(this.ry),s=e?.k===`weapon`?2.9:2.5,c=0,l=e?.lv===3?`#5fffd8`:e?.lv===2?`#a9e4ff`:`#ffe9c4`;r.fx.arc({x:this.x+a*.3,y:this.y+1.15,z:this.z+o*.3,yaw:this.ry,r:s*.72,dir:n===1?-1:1,tilt:n===2?.9:n===1?.1:-.35,c:l});let u=(e,t,n)=>{let c=e-this.x,l=t-this.z;if(i){let e=c*r.dc.right.x+l*r.dc.right.z,t=Math.abs(c*r.dc.fwd.x+l*r.dc.fwd.z),i=a*r.dc.right.x+o*r.dc.right.z;return t<14&&e*i>-n&&Math.abs(e)<s+n}let u=Math.hypot(c,l);return u<s+n&&(u<n+.5||(c*a+l*o)/u>.25)};for(let n of r.mobs.values())if(!n.dead&&u(n.x,n.z,n.r)&&Math.abs(n.y-this.y)<2.6+n.r){let[i,a]=this.dmgOf((e?.dmg||6)*t,1);r.hitMob(n,i,a),c=2,this.leech(i)}let d=r.boss;if(d&&u(d.hx??d.x,d.hz??d.z,d.r+.4)&&(d.fly<4.2||d.id===`kharzul`||d.fly-4<this.y-d.y)){let[n,i]=this.dmgOf((e?.dmg||6)*t,1);r.hitBoss(n,i),c=2,this.leech(n)}if(!r.ctx){let t=[];if(r.props.each(this.x,this.z,i?15:s+1.2,e=>{let n=o0[e.t];n.hp>1&&n.r&&u(e.x,e.z,n.r*e.s)&&t.push(e)}),!i&&t.length>1&&(t.sort((e,t)=>Math.hypot(e.x-this.x,e.z-this.z)-Math.hypot(t.x-this.x,t.z-this.z)),t.length=1),c!==2||i)for(let n of t)r.hitProp(n,e)&&(c||=1)}c===2?(r.shake(n===2?.3:.14),r.stop=n===2?.07:.035):c&&r.shake(.1)}leech(e){let t=this.sk(`s2`);t&&(this.hp=Math.min(this.maxHp,this.hp+e*.03*t))}aimDir(e,t){let n=this.g,r=n.assist(38,.5,1);if(r){let i=Math.hypot(r.x-e.x,r.z-e.z)/t;if(hy.set(r.x+(r.vx||0)*i-e.x,r.y+(r.h||1)-e.y,r.z+(r.vz||0)*i-e.z),n.flat){let e=hy.dot(n.dc.fwd);hy.addScaledVector(n.dc.fwd,-e)}return hy.normalize()}if(n.dc.mode===`3d`){n.dc.cam.getWorldDirection(hy);let t=gy.copy(n.dc.cam.position).addScaledVector(hy,45);return hy.subVectors(t,e).normalize()}return hy.set(Math.sin(this.ry),.06,Math.cos(this.ry)).normalize()}shoot(e){let t=this.g;if(e<.15&&(e=.15),!sy(this.C.inv,`ok`,1))return;let n=new B(this.x,this.y+1.42,this.z),r=26+24*e,i=this.aimDir(n,r).clone();this.ry=Math.atan2(i.x,i.z),this.av.play(`shoot`,.3),this.at=.32,t.audio.sfx(`ok`,.8,.8+e*.4);let[a,o]=this.dmgOf($.bow.dmg*(.4+e*.9)),s=[i.x*r,i.y*r+1.2,i.z*r];t.arrow(n,s,a,o,!0),t.net?.fx(`ok`,[n,s]),t.ui.inv(),t.shake(.08)}cast(){let e=this.g;if(this.en<8){e.ui.toast(`Prizma enerjisi yetersiz`,`uyari`),e.audio.sfx(`hata`),this.at=.4;return}this.en-=8;let t=new B(this.x,this.y+1.7,this.z),n=this.aimDir(t,60).clone();this.ry=Math.atan2(n.x,n.z),this.av.play(`thrust`,.36),this.at=.36,e.audio.sfx(`isin`,.7);let r=[n.x*40,n.y*40,n.z*40],[i,a]=this.dmgOf($.staff.dmg);t.addScaledVector(n,.9),e.bolt(t,r,i,a,!0),e.net?.fx(`isin`,[t,r])}eat(e){let t=this.C.inv[e],n=t&&$[t.id],r=this.g;if(!n||n.k!==`food`&&n.k!==`potion`||this.at>0)return!1;this.at=.7,this.av.play(`eat`,.7),r.audio.sfx(n.w||n.k===`potion`?`ic`:`ye`,.8);let i=this.C,a=i.look.kok===0&&(t.id===`meyve`||t.id===`mantarY`)?2:1;return n.f&&(i.food=Math.min(100,i.food+n.f*a)),n.w&&(i.water=Math.min(100,i.water+n.w*a)),n.hp&&(this.hp=uy(this.hp+n.hp,1,this.maxHp)),n.en&&(this.en=Math.min(this.maxEn,this.en+n.en)),n.buff&&(this.buff[n.buff[0]]=n.buff[1],r.ui.toast(n.ad+` etkisi başladı`)),n.hp>0&&r.fx.burst(this.x,this.y+1,this.z,14,{c:`#7dff9a`,k:2,sp:1.6,s:.08,up:1.5,g:-1}),t.n--,t.n||(i.inv[e]=null),r.ui.inv(),!0}update(e){let t=this.g,n=t.input,r=this.C,i=t.dc,a=t.flat,o=t.ctx;this.inv-=e,this.hurtT+=e;for(let t in this.buff)(this.buff[t]-=e)<=0&&delete this.buff[t];if(this.dead){this.vx=this.vz=0,this.vy-=22*e,this.y=Math.max(t.groundAt(this.x,this.z,this.y+1),this.y+this.vy*e),this.sync(e,0);return}let s=i.right.x*n.x,c=i.right.z*n.x;a||(s+=i.fwd.x*n.y,c+=i.fwd.z*n.y);let l=Math.hypot(s,c),u=!t.locked;u||(s=c=l=0),this.use(u?e:0);let d=!o&&t.W.height(this.x,this.z)<-1.15;this.swim=d&&this.y<-.75;let f=(n.down.kos||n.autoRun&&l>.92)&&this.stam>1&&l>.3&&!this.aim,p=this.swim?3.3:f?8.4:5.3;if(this.aim&&(p*=.5),this.buff.hiz&&(p*=1.28),this.at>0&&!this.glide&&(p*=.55),(r.food<5||r.water<5)&&(p*=.8),this.stam=f&&this.ground?Math.max(0,this.stam-e*11):Math.min(100,this.stam+e*(this.at>0?8:19)*(1+this.sk(`h2`)*.12)),this.stam<=0&&(this.tired=1.2),this.tired=Math.max(0,(this.tired||0)-e),n.hit(`yuvar`)&&this.roll<=0&&this.stam>18&&u&&!this.swim){this.roll=.5,this.inv=Math.max(this.inv,.42),this.stam-=18,this.av.play(`roll`,.5),t.audio.sfx(`yuvar`,.6);let e=l>.1?Math.atan2(s,c):this.ry;this.ry=e,this.vx=Math.sin(e)*11.5,this.vz=Math.cos(e)*11.5,this.at=0,this.act=null,t.fx.dust(this.x,this.y+.1,this.z,5)}this.roll-=e;let m=this.roll>0?.8:this.ground?13:this.glide?3:5.5;if(this.roll<=0||l>.1){let t=Math.min(1,m*e);this.vx=dy(this.vx,s*p,t),this.vz=dy(this.vz,c*p,t)}l>.1&&this.at<=.12&&this.roll<=0&&!this.aim&&(this.ry+=fy(Math.atan2(s,c)-this.ry)*Math.min(1,e*13)),this.aim&&!a&&i.mode===`3d`&&(this.ry+=fy(Math.atan2(i.fwd.x,i.fwd.z)-this.ry)*Math.min(1,e*12)),this.coy=this.ground?.12:this.coy-e,n.hit(`zipla`)&&u&&(this.buf=.14),this.buf-=e;let h=(a?9.6:8.3)*(this.buff.hiz?1.06:1);this.buf>0&&(this.coy>0||this.swim)&&(this.vy=this.swim?6:h,this.buf=0,this.coy=0,this.ground=!1,this.fallY=this.y,t.audio.sfx(`zipla`,.5),this.swim||t.fx.dust(this.x,this.y,this.z,3),this.air2=0),!r.eq.glide||this.ground||this.swim?this.glide=!1:(n.hit(`zipla`)||this.buf>0&&this.coy<0)&&(this.glide=!this.glide,this.buf=0,this.glide&&(t.audio.sfx(`kanat`,.7),this.fallY=this.y));let g=this.swim?0:this.glide?5:this.vy<0?27:n.down.zipla?19:30;if(this.vy-=g*e,this.glide){this.vy=Math.max(this.vy,-1.7/(1+this.sk(`p2`)*.1));let t=11.5*(1+this.sk(`p2`)*.1);this.vx=dy(this.vx,a?i.right.x*n.x*t:Math.sin(this.ry)*t*(.35+l*.65),e*2),this.vz=dy(this.vz,a?i.right.z*n.x*t:Math.cos(this.ry)*t*(.35+l*.65),e*2),this.fallY=this.y}let _=t.updraft?.(this.x,this.y,this.z);if(_&&(this.vy=dy(this.vy,_,Math.min(1,e*4)),this.fallY=this.y),this.swim){let n=-1.02+Math.sin(t.t*1.8)*.05;this.vy=dy(this.vy,(n-this.y)*4,Math.min(1,e*7)),this.fallY=this.y,Math.hypot(this.vx,this.vz)>1&&Math.random()<e*8&&t.fx.emit({x:this.x,y:.05,z:this.z,s:.3,s1:.9,l:.8,t:1,c:`#e8f6f4`,a:.5})}this.vy=Math.max(this.vy,-42);let v=this.x+this.vx*e+this.px,y=this.z+this.vz*e+this.pz;if(this.px=this.pz=0,!o&&!this.glide){let e=t.W.height(this.x,this.z),n=t.W.height(v,y),r=Math.hypot(v-this.x,y-this.z);if(this.y<n+.1&&n-e>r*1.55&&r>1e-4&&n>-.5){let n=t.W.height(v,this.z)-e,r=t.W.height(this.x,y)-e;a||n>Math.abs(v-this.x)*1.55&&r>Math.abs(y-this.z)*1.55?(v=this.x,y=this.z):n<r?y=this.z:v=this.x}}let b=t.collide(v,y,this.y,py);if(this.x=b.x,this.z=b.z,a){let e=i.fwd,t=this.x*e.x+this.z*e.z,n=this.plane-t;this.x+=e.x*n,this.z+=e.z*n}else this.setPlane();o||(this.x=uy(this.x,-1005,1005),this.z=uy(this.z,-1005,1005));let x=this.vy,S=this.y,C=this.y+this.vy*e,w=t.surface(this.x,this.z,this.y,this.vy<=0?Math.max(.5,S-C+.05):.3),T=w.y;if(this.vy<=0&&C<=T+(this.ground?.42:.02)&&!this.swim){if(!this.ground){let e=this.fallY-T;t.audio.sfx(`in`,uy(-x/30,.15,.9)),-x>9&&(t.fx.dust(this.x,T+.1,this.z,8),t.shake(uy(-x/60))),e>10&&!this.glide&&!a&&x<-14&&this.damage((e-9)*5.5,this.x,this.z,`Yükseklik`,{kb:0}),w.snap!==void 0&&(this.plane+=w.snap)}C=T,this.vy=0,this.ground=!0,this.glide=!1,this.fallY=C,w.mv&&(this.px+=w.mv.dx||0,this.pz+=w.mv.dz||0)}else this.ground&&(this.fallY=this.y),this.ground=!1,this.fallY=Math.max(this.fallY,C);this.vy>0&&t.ceil?.(this.x,this.z,this.y,C)&&(this.vy=0,C=this.y),this.y=C,this.y<-.3&&S>=-.3&&d&&(t.fx.burst(this.x,.1,this.z,18,{c:`#dff6f4`,t:1,sp:3.6,s:.25,s1:.5,g:9,up:1.3,l:.7}),t.audio.sfx(`adimS`,1,.7));let E=Math.hypot(this.vx,this.vz);if(this.ground&&E>1.4&&(this.stepT-=e*E,this.stepT<0)){this.stepT=2.3;let e=o?1:t.W.biome(this.x,this.z),n=o?9:t.W.height(this.x,this.z);t.audio.sfx(n<.3?`adimS`:e===2?`adimK`:e===1||e===3||e===6||o?`adimT`:`adim`,.45),E>7&&t.fx.dust(this.x,this.y+.05,this.z,1,o?`#8fb8b0`:[`#a9a27a`,`#d9a06a`,`#eef6fb`,`#4a3f3c`,`#7d8c62`,`#bfe6da`,`#56606c`][e],.22)}this.live(e),this.sync(e,E)}live(e){let t=this.g,n=this.C;if(t.ctx){this.en=Math.min(this.maxEn,this.en+e*1.6);return}let r=1-this.sk(`h1`)*.1;n.food=Math.max(0,n.food-e/15*r*(n.look.kok===0?.75:1)),n.water=Math.max(0,n.water-e/11.5*r),this.en=Math.min(this.maxEn,this.en+e*1.5*(1+this.sk(`p1`)*.15)*(n.look.kok===3?1.35:1));let i=t.W,a=t.sky.night,o=-i.weight(2,this.x,this.z)*(1+a*.5)-a*.16+i.weight(3,this.x,this.z)*1.05+i.weight(1,this.x,this.z)*(.55*(1-a)-a*.4);if(this.swim&&(o-=.4),o<0&&(o*=1-this.cold*.8-(n.look.kok===2?.2:0)),o>0&&n.look.kok===1&&(o*=.6),this.warmT=(this.warmT||0)-e,this.warmT<0){this.warmT=.5,this.warm=0;for(let e of t.build.around(this.x,this.z,7)){let t=$[e.t].warm;t&&Math.hypot(e.x-this.x,e.z-this.z)<6.5&&(this.warm=Math.max(this.warm,t))}this.item?.k===`torch`&&(this.warm=Math.max(this.warm,.45))}if(o<0&&(o=Math.min(0,o+this.warm*1.1)),this.buff.isi&&(o=0),this.temp=dy(this.temp||0,o,Math.min(1,e*.12)),this.tick=(this.tick||0)+e,this.tick>2){this.tick=0;let e=0,r=``;n.food<=0&&(e+=2,r=`Açlık`),n.water<=0&&(e+=3,r=`Susuzluk`),this.temp<-.62&&(e+=3,r=`Soğuk`),this.temp>.72&&(e+=3,r=`Sıcak`),e?(this.hp-=e,t.fx.text(this.x,this.y+2,this.z,`-`+e,`can`),t.fxHurt=Math.max(t.fxHurt,.4),this.hp<=0&&this.die(r)):this.hurtT>6&&n.food>30&&n.water>25&&(this.hp=Math.min(this.maxHp,this.hp+2.4+this.maxHp*.008))}}sync(e,t){let n=this.av,r=this.g,i=this.item,a=n.root;n.wield(r.build.sel?`hammer`:i&&[`tool`,`weapon`,`bow`,`staff`,`hammer`,`torch`].includes(i.k)||i&&i.k!==`place`&&i.k!==`glide`&&i.k!==`armor`&&i.k!==`helm`?i.m:null),a.position.set(this.x,this.y-(this.swim?.1:0),this.z),a.rotation.y+=fy(this.ry-a.rotation.y)*Math.min(1,e*18),n.update(e,{speed:t,ground:this.ground,vy:this.vy,swim:this.swim,glide:this.glide,aim:this.aim,dead:this.dead,sit:this.sit}),this.wing(n,this.glide,e);let o=+(i?.k===`torch`),s=o*30*(.4+r.sky.night*.6)*(.92+Math.sin(r.t*13)*.06);this.light.intensity=dy(this.light.intensity,s,Math.min(1,e*8)),this.light.position.set(this.x+Math.sin(this.ry)*.4,this.y+1.7,this.z+Math.cos(this.ry)*.4),o&&Math.random()<e*16&&n.tool&&(n.tool.getWorldPosition(hy),hy.y+=.35,r.fx.emit({x:hy.x,y:hy.y,z:hy.z,vy:1.2,s:.11,l:.5,c:`#ff9a3a`,k:3}))}wing(e,t,n){if(t&&!e.wg){let t=e.wg=new K(this.g.models.geometry(`i_kanat`),this.g.fx.modelMat(`i_kanat`));t.castShadow=!0,e.b.chest.add(t),t.position.set(0,.12,-.16),t.rotation.set(-1.25,0,0)}e.wg&&(e.wk=dy(e.wk||0,+!!t,Math.min(1,n*9)),e.wg.visible=e.wk>.03,e.wg.scale.set(3.6*e.wk,2.3*e.wk,2.3*e.wk))}},hy=new B,gy=new B,_y=e=>+(Math.abs(e.x)+Math.abs(e.y)>.1),vy=(e,t,n)=>e+(t-e)*n,yy=e=>((e=(e+Math.PI)%(2*Math.PI))<0?e+2*Math.PI:e)-Math.PI,by=(e,t=0,n=1)=>e<t?t:e>n?n:e,xy=e=>Math.sin(by(e)*Math.PI),Sy=e=>1-(1-by(e))**3,Cy=new B,wy=new B,Ty=new dn,Ey=new dn;new B(0,0,1);var e2=new U,t2=new B(0,1,0),n2=[`#a8f04a`,`#ffb45a`,`#9fe6ff`,`#ff6a2a`,`#8dff6a`,`#5fffd8`,`#4dffe0`],r2=class{constructor(e,t,n={}){let r=this.D=Sv[t],i=e.W.arenas[r.id];this.g=e,this.i=t,this.id=r.id,this.ax=i[0],this.az=i[1],this.ar=i[2],this.ay=i[3],this.x=i[0],this.z=i[1]-(n.net?0:6),this.y=e.groundAt(this.x,this.z),this.ry=0,this.s=r.s,this.max=Math.round(r.hp*(1+.55*((n.n||1)-1))),this.hp=n.hp??this.max,this.phase=n.ph||1,this.st=`giris`,this.t=0,this.cd=1.5,this.hurt=0,this.poise=0,this.last=``,this.c=n2[t],this.v=0,this.ph=0,this.fly=0,this.hide=0,this.k=s2[r.id],this.r=this.k.r*this.s,this.absorbed=[],this.dimT=0,this.vul=1,this.sweep=0,this.off=0,this.age=0,this.path=[],this.kn=0,this.lx=this.x,this.lz=this.z;let a=X.models.geometry(r.id),o=this.sk=X.models.skeleton(r.id);this.b=o.map,this.root=new si,o.roots.forEach(e=>this.root.add(e));let s=this.m=new Ts(a,m1({detail:a.userData.detail,glowK:1.35,pulse:.5,rimK:.5,rim:xv[t],glow:`#ffffff`}));s.bind(o.skeleton,new U),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.root.add(s),this.root.scale.setScalar(this.s),this.u=s.material.userData.u,this.u.uDissolve.value=1,e.scene.add(this.root),this.light=new Tu(this.c,0,40,1.6),this.light.position.y=2,this.root.add(this.light),a.userData.extra.leaves?.length&&this.leaves(a.userData.extra),this.k.init?.(this),this.clones=[]}leaves(e){let t=w0(.3);this.g.props.sets.mese.ln.geometry.attributes;let n={};e.leaves.forEach((t,r)=>{(n[e.leafBones[r]]||=[]).push(t)});let r=Object.fromEntries(X.models.geometry(this.id).userData.bones.map(e=>[e[0],e]));for(let e in n){let i=[],a=[],o=[],s=[],c=[],l=s1(5),u=r[e];for(let t of n[e])for(let e=0;e<7;e++){let e=wy.set(t[0]-u[2]+(l()-.5)*t[3],t[1]-u[3]+(l()-.5)*t[3],t[2]-u[4]+(l()-.5)*t[3]).clone();Ty.setFromEuler(new mr(l()*6,l()*6,l()*6));let n=t[3]*.95,r=i.length/3;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1]]){Cy.set(t*n,r*n,0).applyQuaternion(Ty).add(e),i.push(Cy.x,Cy.y,Cy.z),Cy.sub(e).multiplyScalar(.4),Cy.y+=.5,Cy.normalize(),a.push(Cy.x,Cy.y,Cy.z),o.push((t*.485+.5)*.5,(.5-r*.485)*.5);let c=.7+l()*.5;s.push(.16*c,.42*c,.06*c)}c.push(r,r+1,r+2,r,r+2,r+3)}let d=new fo;d.setAttribute(`position`,new G(i,3)),d.setAttribute(`normal`,new G(a,3)),d.setAttribute(`uv`,new G(o,2)),d.setAttribute(`aLc`,new G(s,3)),d.setIndex(c);let f=new K(d,t);f.castShadow=!0,this.b[e].add(f)}this.lm=t}damage(e,t){if(this.st===`giris`||this.st===`olum`||this.hide>.6)return 0;if(e=Math.round(e*this.vul),this.hp-=e,this.hurt=1,this.poise+=e,this.g.isHost&&this.st!==`evre`){if(this.hp<=0)this.g.net?.boss({e:`olum`}),this.die();else{let e=1+this.k.ph.filter(e=>this.hp/this.max<=e).length;e>this.phase?(this.g.net?.boss({e:`evre`,p:e,hp:this.hp}),this.setPhase(e)):this.poise>this.max*.085&&this.st===`gez`&&(this.poise=0,this.stagger(),this.g.net?.boss({e:`sersem`}))}}return e}stagger(){this.st=`sersem`,this.t=0,this.vul=1.6,this.g.fx.text(this.x,this.y+3*this.s,this.z,`SERSEMLEDİ`,`krit`),this.g.audio.sfx(`kirik`,.8)}setPhase(e){this.phase=e,this.st=`evre`,this.t=0,this.poise=0,this.cur=null,this.vul=0;let t=this.g;t.fx.ring(this.x,this.y,this.z,30,this.c,1.1),t.shake(1,this),t.audio.sfx(`kukreme`,1,.8-e*.05),t.ui.bossPhase(this),this.k.onPhase?.(this,e)}dim(e,t,n){let r=this.g;e?(r.dc.push(`boss`,e,{pri:5,...n===void 0?{}:{yaw:n}}),this.dimT=t||1e9,this.dimM=e):(r.dc.pop(`boss`),this.dimT=0,this.dimM=null)}die(){this.st!==`olum`&&(this.st=`olum`,this.t=0,this.hp=0,this.cur=null,this.dim(null),this.g.fx.clear(),this.g.audio.sfx(`kukreme`,1,.6),this.g.audio.music(null,2.5),this.g.bossDying(this))}tgt(){let e=this.g.player,t=1e9;for(let n of this.g.players()){if(n.dead)continue;let r=Math.hypot(n.x-this.x,n.z-this.z)*(n.id===this.lastT?1.25:1);r<t&&(t=r,e=n)}return e}inR(e,t,n){let r=this.g.player;return!r.dead&&this.g.hdist(e,t,r.x,r.z)<n+.35}hit(e,t=this.x,n=this.z,r={}){this.g.hurtPlayer(this.D.dmg*e*(1+(this.phase-1)*.08),t,n,this.D.ad,{kb:7,...r})}zone(e,t,n,r,i=1,a={}){let o=this.g,s=o.groundAt(e,t),c=a.c||this.c;if(o.fx.decal({x:e,z:t,y:s,r:n,r2:a.r2,yaw:a.yaw,sh:a.sh||0,k:a.k,c,dur:r,cb:()=>{this.st!==`olum`&&((a.hit?a.hit():this.inR(e,t,n))&&o.player.y-s<(a.hy??3.2)&&this.hit(i,e,t,a),a.fx?a.fx(e,s,t):o.fx.boom(e,s+.3,t,n*.55,c),o.audio.sfx(a.s||`gum`,.6,a.p||1,{x:e,z:t}),o.shake(a.sk??.3,{x:e,z:t}))}}),o.flat){Cy.set(e,s,t);for(let e of[-1,1]){let t=Cy.clone().addScaledVector(o.dc.right,e*n),i=t.clone();i.y+=9,o.fx.beam(t,i,c,.09,r)}}}cone(e,t,n,r,i,a={}){let o=this.x,s=this.z,c=e;this.g.fx.decal({x:o,z:s,r:t,sh:2,k:n,yaw:c,c:a.c||this.c,dur:r,cb:()=>{if(this.st===`olum`)return;let e=this.g.player,r=this.g.hdist(o,s,e.x,e.z),l=Math.abs(yy(Math.atan2(e.x-o,e.z-s)-c));r<t&&(this.g.flat||l<n+.08)&&e.y-this.y<4&&this.hit(i,o,s,a),a.fx?.(),this.g.shake(.35,this)}})}line(e,t,n,r,i,a={}){let o=(a.x??this.x)+Math.sin(e)*t/2,s=(a.z??this.z)+Math.cos(e)*t/2;this.zone(o,s,n,r,i,{...a,r2:t/2,yaw:e,sh:1,hit:()=>{let r=this.g.player;if(r.dead)return!1;let i=r.x-o,a=r.z-s,c=i*Math.sin(e)+a*Math.cos(e),l=i*Math.cos(e)-a*Math.sin(e);return Math.abs(c)<t/2&&(this.g.flat||Math.abs(l)<n+.3)}})}wave(e,t,n,r,i,a={}){let o=this.g,s=o.groundAt(e,t);o.fx.ring(e,s,t,n,a.c||this.c,r),this.waves=this.waves||[],this.waves.push({x:e,z:t,R:n,dur:r,t:0,m:i,y:s,o:a})}ball(e){let t=this.g;return t.fx.shot({c:this.c,r:.35,life:6,...e,test:(n,r)=>{let i=t.player;return i.dead?!1:Math.hypot(t.hdist(n.x,n.z,i.x,i.z),n.y-i.y-.9)<(r.r||.35)+.55?(this.hit(e.m??.7,n.x,n.z,{kb:4}),!0):e.test?.(n,r)},end:n=>{e.end?e.end(n):t.fx.hit(n.x,n.y,n.z,e.c||this.c,1.4)}})}hand(e,t=Cy){return this.b[e].getWorldPosition(t),t}lob(e,t,n,r,i,a={}){let o=this.g,s=this.hand(a.from||this.k.hand,new B),c=o.groundAt(e,t);this.zone(e,t,n,r,i,a),o.fx.shot({x:s.x,y:s.y,z:s.z,vx:(e-s.x)/r,vz:(t-s.z)/r,vy:(c-s.y)/r+14*r/2,g:14,c:a.c||this.c,r:a.br||.5,ghost:1,life:r,model:a.model,vr:a.vr})}start(e,t,n,r){let i=this.k.atk[e];i&&(this.cur=e,this.last=e,this.st=`saldiri`,this.t=0,this.T={x:n,z:r},this.seq=i.seq(this,s1(t),this.T).sort((e,t)=>e[0]-t[0]),this.ang=Math.atan2(n-this.x,r-this.z),this.seed=t)}update(e){let t=this.g,n=this.k;this.t+=e,this.age+=e,this.cd-=e,this.hurt=Math.max(0,this.hurt-e*5),this.u.uHit.value=this.hurt*.5,this.light.intensity=(this.st===`olum`?Math.max(0,1-this.t/3):1)*60*this.s/2.6,this.dimT>0&&this.dimT<1e8&&(this.dimT-=e,this.dimT<=0&&this.dim(null)),this.waves&&=this.waves.filter(n=>{n.t+=e;let r=n.R*Math.min(1,n.t/n.dur),i=t.player,a=t.hdist(n.x,n.z,i.x,i.z);return!n.done&&!i.dead&&Math.abs(a-r)<.9&&i.y-n.y<.75&&(n.done=1,this.hit(n.m,n.x,n.z,{kb:8,up:5})),n.t<n.dur});let r=this.tgt(),i=r.x-this.x,a=r.z-this.z,o=t.hdist(this.x,this.z,r.x,r.z),s=0;if(this.st===`giris`)this.u.uDissolve.value=by(1-this.t/2.2),this.t>3.4&&(this.st=`gez`,this.t=0,this.k.start?.(this));else if(this.st===`evre`)this.t>(n.evT||2.4)&&(this.vul=1,this.st=`gez`,this.t=0,this.cd=.5);else if(this.st===`sersem`)this.t>3.2&&(this.vul=1,this.st=`gez`,this.t=0,this.cd=.4);else if(this.st===`olum`){if(this.u.uDissolve.value=by((this.t-1.6)/2.4),Math.random()<e*22){let e=Math.random()*6.28,n=Math.random()*this.r;t.fx.boom(this.x+Math.cos(e)*n,this.y+Math.random()*3*this.s,this.z+Math.sin(e)*n,1.2,this.c)}if(this.t>4.3)return t.bossDead(this),!1}else if(this.st===`saldiri`){let r=n.atk[this.cur];for(;this.seq.length&&this.seq[0][0]<=this.t;)this.seq.shift()[1]();r.tick?.(this,this.t,e),this.t>r.d&&(this.st=`gez`,this.t=0,this.cur=null,this.cd=(r.cd||1.1)*(1-this.phase*.1)*(t.players().length>2?.85:1))}if(this.st===`gez`){let e=n.dist||3,i=n.sp*(1+this.phase*.08)*(1+by((o-28)/9,0,4));if(o>e+this.r*.6?s=i:o<e*.4&&n.back&&(s=-i*.5),t.isHost&&this.cd<=0&&!r.dead){let e=Object.entries(n.atk).filter(([e,t])=>(t.p||1)<=this.phase&&(!t.max||o<t.max)&&(!t.min||o>t.min)&&(e!==this.last||Object.keys(n.atk).length<3)),i=e.reduce((e,[,t])=>e+(t.w||1),0),a=Math.random()*i;for(let[n,i]of e)if((a-=i.w||1)<=0){let e=Math.random()*1e9|0,i={e:`atk`,n,s:e,tx:+r.x.toFixed(2),tz:+r.z.toFixed(2),x:+this.x.toFixed(2),z:+this.z.toFixed(2),hp:Math.round(this.hp),p:this.phase};this.lastT=r.id,t.net?.boss(i),this.start(n,e,r.x,r.z);break}}}if(this.v=vy(this.v,s,Math.min(1,e*3)),this.st===`gez`||this.st===`sersem`){let t=Math.atan2(i,a);this.st===`gez`&&(this.ry+=yy(t-this.ry)*Math.min(1,e*(n.turn||2.6))),this.x+=Math.sin(this.ry)*this.v*e,this.z+=Math.cos(this.ry)*this.v*e}else this.st===`saldiri`&&this.t<.4&&(this.ry+=yy(this.ang-this.ry)*Math.min(1,e*7));if(t.flat&&!n.free){let n=t.dc.fwd,r=t.player,i=(r.x-this.x)*n.x+(r.z-this.z)*n.z+this.r*.75;this.x+=n.x*i*Math.min(1,e*4),this.z+=n.z*i*Math.min(1,e*4)}let c=this.x-this.ax,l=this.z-this.az,u=Math.hypot(c,l),d=this.ar-4;return u>d&&!n.free&&(this.x=this.ax+c/u*d,this.z=this.az+l/u*d),this.y=vy(this.y,t.groundAt(this.x,this.z),Math.min(1,e*6)),this.root.position.set(this.x,this.y+this.fly-this.hide*3.6*this.s,this.z),this.root.rotation.y=this.ry,this.root.scale.setScalar(this.s),this.ph+=e*(1.2+Math.abs(this.v)*1.1/this.s*2.2),n.pose(this,e,this.st===`saldiri`?this.t/n.atk[this.cur].d:0),n.tick?.(this,e),!0}dispose(){this.g.scene.remove(this.root),this.m.material.dispose(),this.clones.forEach(e=>this.g.scene.remove(e.root)),this.k.end?.(this),this.dim(null)}};function i2(e,t,n={}){let r=e.b,i=by(Math.abs(e.v)/2.4),a=Math.sin(e.ph),o=Math.cos(e.ph),s=Math.sin(e.age*1.3),c=e.st===`sersem`?xy(e.t/3.2):0,l=e.st===`evre`||e.st===`giris`?xy(e.t/2.6):0,u=e.st===`olum`?by(e.t/2):0,d=r.hips.userData.rest;r.hips.position.set(0,d.y-Math.abs(o)*.05*i-c*.28-u*.6-(n.dip||0),n.fwd||0),r.hips.rotation.set(.05*i,a*.1*i,a*.04*i),r.spine.rotation.set(.08+s*.02+c*.5-l*.3+u*.7+(n.sx||0),n.sy||0,0),r.chest.rotation.set(s*.03-l*.3+(n.cx||0),-a*.12*i+(n.cy||0),0),r.head.rotation.set(-.05+c*.5-l*.5+(n.hx||0),Math.sin(e.age*.7)*.15,c*Math.sin(e.t*6)*.2),r.jaw.rotation.x=.05+l*.7+(n.jaw||0)+c*.2;for(let e of[`.L`,`.R`]){let t=e===`.L`?1:-1,d=t*a,f=Math.max(0,t*o),p=n[`arm`+e]||[0,0,0,0];r[`legU`+e].rotation.set(-d*.55*i-f*.3*i-c*.3-u*.8-(n.dip||0)*1.6,0,0),r[`legL`+e].rotation.x=f*.9*i+.05+c*.55+u*1.4+(n.dip||0)*3,r[`foot`+e].rotation.x=-f*.2*i-(n.dip||0)*1.2,r[`armU`+e].rotation.set(d*.5*i-.05+p[0]-l*1.1+c*.3,p[1],t*(.06+s*.03+l*.7)+p[2]),r[`armF`+e].rotation.set(-.25+p[3]-l*.4,0,0),r[`hand`+e].rotation.x=p[4]||0}}var a2=e=>{let t=Sy(e/.42),n=Sy((e-.42)/.13),r=by((e-.75)/.25);return[t*(1-n),n*(1-r)]},o2=(e,t,n,r=1,i=`t_olu`,a=.9,o=.75)=>e.zone(t,n,1.7*r,o,a,{sk:.12,hy:5,fx:(t,n,a)=>{let o=e.g;o.fx.fling({model:i,x:t,y:n-1.5,z:a,s:.9*r,r:Math.random()*6,dur:1.3,vy:7.5}).w.set(0,0,0),o.fx.dust(t,n,a,7),o.fx.hit(t,n+.6,a,e.c,1.4)},s:`kaya`,p:1.2}),s2={verdanor:{r:.75,sp:2.4,dist:4.2,ph:[.62,.28],hand:`hand.R`,music:`verdanor`,onPhase:(e,t)=>{t===2&&e.dim(`25d`),t===3&&e.dim(`2d`,22)},pose(e,t,n){let r={},i=e.cur,[a,o]=a2(n);if(i===`yumruk`&&(r[`arm.L`]=[-2.7*a-.5*o,0,-.3*o,-.5*a],r[`arm.R`]=[-2.7*a-.5*o,0,.3*o,-.5*a],r.sx=-.35*a+.75*o,r.dip=.12*o,r.jaw=.5*a),i===`supur`){let e=Sy((n-.4)/.2),t=by(n/.4);r[`arm.R`]=[-1.4*t,.8*t*(1-e)-1.4*e,-.3,.1],r.cy=1.1*t*(1-e)-e,r.sy=.5*t*(1-e)-.5*e}i===`kok`&&(r.dip=.22*xy(n),r.sx=.55*xy(n),r[`arm.L`]=[-.9*xy(n),0,0,0],r[`arm.R`]=[-.9*xy(n),0,0,0]),(i===`tohum`||i===`cagri`)&&(r[`arm.L`]=[-2.6*xy(n),0,.5*xy(n),-.3],r[`arm.R`]=[-2.6*xy(n),0,-.5*xy(n),-.3],r.hx=-.5*xy(n),r.jaw=.8*xy(n)),i2(e,t,r),e.b.heart.scale.setScalar(1+.12*Math.sin(e.age*5)+(e.vul>1?.5:0))},atk:{yumruk:{d:2.2,w:2,max:13,seq:(e,t,n)=>[[.05,()=>{let t=Math.atan2(n.x-e.x,n.z-e.z),r=Math.min(9,Math.hypot(n.x-e.x,n.z-e.z));e.zone(e.x+Math.sin(t)*r,e.z+Math.cos(t)*r,4.6,.98,1.1,{sk:.8,fx:(t,n,r)=>{e.g.fx.boom(t,n,r,3.4,`#c9a05a`),e.wave(t,r,15,.9,.6)}})}]]},supur:{d:1.7,w:2,max:10,seq:e=>[[.05,()=>e.cone(e.ang,9.5,.95,.72,1,{kb:12,fx:()=>e.g.fx.dust(e.x+Math.sin(e.ang)*5,e.y+.4,e.z+Math.cos(e.ang)*5,14)})]]},kok:{d:2.6,w:2,min:5,seq:(e,t,n)=>{let r=[],i=Math.atan2(n.x-e.x,n.z-e.z),a=e.phase>1?3:1;for(let t=0;t<a;t++)for(let n=0;n<9;n++)r.push([.35+n*.11,()=>{let r=i+(t-(a-1)/2)*.42;o2(e,e.x+Math.sin(r)*(5+n*2.5),e.z+Math.cos(r)*(5+n*2.5),1+n*.05)}]);return r}},tohum:{d:2.4,min:4,seq:(e,t,n)=>Array.from({length:5+e.phase*2},(r,i)=>[.7+i*.09,()=>e.lob(n.x+(t()-.5)*15*!!i,n.z+(t()-.5)*15*!!i,2.4,1.15+t()*.4,.7,{model:`i_tohum`,vr:2.6,c:`#b8f04a`,sk:.1})])},cagri:{d:2.4,w:.8,p:2,seq:(e,t)=>[[1,()=>{e.g.summon([`kurt`,`kurt`,`mantaradam`],e,t)}]]}}},sahruk:{r:.8,sp:6.2,dist:9,turn:1.7,ph:[.6,.3],hand:`head`,music:`sahruk`,free:1,init:e=>{e.pts=Array.from({length:15},(t,n)=>new B(e.x,e.y-6-n*1.4,e.z)),e.hd=new B(e.x,e.y-6,e.z),e.wob=0,e.lift=2.4},onPhase:(e,t)=>e.dim(null),pose(e,t,n){let r=e.g,i=e.cur,a=e.hd,o=e.t,s=e.x,c=e.z,l=e.lift,u=e.y,d=5;if(e.st===`giris`)l=vy(-6,7,Sy(by(e.t/2.6))),d=9;else if(e.st===`olum`)l=5*(1-by(e.t/1.4))-.5;else if(e.st===`sersem`)l=.8+Math.sin(e.t*9)*.2;else if(e.st===`evre`)l=8;else if(i===`dalis`){d=60;let t=e.arcs,n=Math.min(t.length-1,Math.floor((o-1.1)/1.5)),r=o<1.1?0:by((o-1.1)%1.5/1.3);if(o<1.1)l=vy(2.4,-9,o/1.1),d=6;else{let e=t[n];s=vy(e[0],e[2],r),c=vy(e[1],e[3],r),l=-3.5+Math.sin(r*Math.PI)*12.5}e.x=s,e.z=c}else if(i===`nefes`)l=6.2,s-=Math.sin(e.ang)*2,c-=Math.cos(e.ang)*2;else if(i===`hamle`){let t=Sy((n-.36)/.3);l=vy(6*by(n/.3),1,t),s+=Math.sin(e.ang)*15*t,c+=Math.cos(e.ang)*15*t,d=14,n>.95&&(e.x=s,e.z=c)}else if(i===`girdap`){let t=o*3.2;s=e.x+Math.cos(t)*8,c=e.z+Math.sin(t)*8,l=1.2+Math.sin(o*5),d=12}else l=e.lift+Math.sin(e.age*2.2)*.8+1;Cy.set(s,u+l,c),a.lerp(Cy,Math.min(1,t*d));let f=.62*e.s;e.pts[0].copy(a);for(let n=1;n<15;n++){let a=e.pts[n],o=e.pts[n-1];Cy.subVectors(a,o);let s=Cy.length()||1,c=r.groundAt(a.x,a.z);i!==`dalis`&&e.st!==`olum`&&(a.y=vy(a.y,c+(n>5?-1.6:.5),Math.min(1,t*3))),Cy.subVectors(a,o),(s=Cy.length()||1)>f?a.copy(o).addScaledVector(Cy,f/s):s<f*.75&&a.copy(o).addScaledVector(Cy,f*.75/s)}let p=t=>{if(Cy.subVectors(e.pts[Math.max(0,t-1)],e.pts[t===0?1:t]),t===0&&e.st!==`olum`){Cy.normalize();let t=e.T||r.player;wy.set(t.x-a.x,r.player.y+1-a.y,t.z-a.z).normalize(),i!==`dalis`&&Cy.lerp(wy,.72)}return Cy.lengthSq()<1e-6?Cy.set(0,0,1):Cy.normalize()};e.root.position.copy(a),e.root.rotation.set(0,0,0),Ey.identity();let m=e._pq||=new dn;m.identity();for(let t=0;t<15;t++){let n=p(t);e2.lookAt(n,wy.set(0,0,0),t2),Ty.setFromRotationMatrix(e2),(t?e.b[`seg`+(t-1)]:e.b.head).quaternion.copy(m).invert().multiply(Ty),m.copy(Ty)}let h=(i===`nefes`?.75*xy(n):i===`dalis`?.5:i===`hamle`?.8*xy(n*1.2):.12+.08*Math.sin(e.age*3))+(e.st===`evre`?.8:0);e.b.jawT.rotation.x=-h,e.b.jawL.rotation.set(h*.5,h,0),e.b.jawR.rotation.set(h*.5,-h,0),e.hide=+(a.y<u-1.5),e.hx=a.x,e.hz=a.z,Math.abs(a.y-u)<1.6&&Math.random()<t*30&&r.fx.dust(a.x,u+.3,a.z,2,`#d8a468`,1)},atk:{nefes:{d:2.8,w:2,max:24,seq:e=>[[.1,()=>e.cone(e.ang,17,.42,.95,.5,{c:`#ffc46a`})],...Array.from({length:16},(t,n)=>[1.05+n*.07,()=>{let t=e.ang+Math.sin(n*2.1)*.34,r=e.hand(`head`);e.ball({x:r.x,y:r.y,z:r.z,vx:Math.sin(t)*19,vz:Math.cos(t)*19,vy:-5,r:.45,c:`#ffbe62`,tt:1,m:.35,life:1.4})}])]},hamle:{d:2,w:2,seq:e=>[[.05,()=>e.line(e.ang,19,2.3,.85,1.1,{kb:12,c:`#ff9a3a`})]]},girdap:{d:4.4,w:1,p:2,tick:(e,t,n)=>{let r=e.g.player,i=e.g.hdist(e.x,e.z,r.x,r.z);if(t>.8&&i<22){let t=5.2*n/Math.max(1,i);r.px=(r.px||0)+(e.x-r.x)*t,r.pz=(r.pz||0)+(e.z-r.z)*t}},seq:e=>[[.1,()=>e.g.fx.decal({x:e.x,z:e.z,r:20,sh:4,c:`#d89a4a`,dur:4.2,k:.5})],...[0,1,2].map(t=>[1.6+t*.9,()=>e.zone(e.x,e.z,6.4,.7,.7,{c:`#ff9a3a`})])]},dalis:{d:7.4,w:2.2,min:0,cd:1.6,seq:(e,t,n)=>{let r=e.g;Math.round(r.dc.yaw/(Math.PI/2))*Math.PI/2,e.arcs=[];let i=[[.1,()=>{e.dim(`2d`,7.6,0)}]];for(let r=0;r<4;r++){let a=r&1?-1:1,o=n.x+(t()-.5)*6;e.arcs.push([o-a*13,n.z,o+a*13,n.z]),i.push([1.1+r*1.5-.75,()=>{let t=e.tgt(),n=t.x-o;e.arcs[r][0]+=n,e.arcs[r][2]+=n,e.arcs[r][1]=e.arcs[r][3]=t.z,e.zone(e.arcs[r][2]-a*3,t.z,3,1.75,1.1,{c:`#ffb04a`}),e.zone(e.arcs[r][0]+a*3,t.z,2.4,.85,.8,{c:`#ffb04a`})}])}return i}}}},iskaryn:{r:.95,sp:3.6,dist:7,ph:[.66,.33],hand:`head`,music:`iskaryn`,onPhase:(e,t)=>{t===2&&e.mirror(2),t===3&&(e.mirror(3),e.dim(`25d`,26))},init:e=>{e.mirror=t=>{e.clones.forEach(t=>e.g.scene.remove(t.root)),e.clones=[];for(let n=0;n<t;n++){let r=X.models.skeleton(`iskaryn`),i=X.models.geometry(`iskaryn`),a=new Ts(i,m1({detail:i.userData.detail,transparent:!0,opacity:.42,tint:`#8fd8ff`,glowK:2,rimK:2,rim:`#9fe6ff`})),o=new si;r.roots.forEach(e=>o.add(e)),o.add(a),a.bind(r.skeleton,new U),a.frustumCulled=!1,o.scale.setScalar(e.s),e.g.scene.add(o),e.clones.push({root:o,b:r.map,m:a,a:(n+1)*6.283/(t+1)})}}},pose(e,t,n){let r=e.cur,i=e.b,a=by(Math.abs(e.v)/3),o=Math.sin(e.ph),s=e.air=vy(e.air||0,r===`dalis`||r===`yagmur`||e.st===`giris`||e.g.flat&&e.st!==`sersem`?1:0,Math.min(1,t*2.6)),c=+(e.st===`sersem`),l=e.st===`olum`?by(e.t/1.5):0,u=Math.sin(e.age*(3+s*4));e.fly=s*(e.g.flat?4.4:5.6)+u*s*.5;let d=xy(e.st===`evre`?e.t/2.4:0),f=r===`nefes`?xy(n):0,p=r===`kuyruk`?Sy((n-.3)/.3)*6.283:0;i.body.position.y=i.body.userData.rest.y-l*.7-c*.4-Math.abs(o)*.05*a,i.body.rotation.set(-s*.25-d*.35,p,o*.05*a),i.neck1.rotation.x=-.1-d*.3+f*.35+c*.7+l*.8+Math.sin(e.age*1.4)*.05,i.neck2.rotation.set(-.1-d*.3+f*.25,Math.sin(e.age*.9)*.15+(f?Math.sin(n*9)*.3*f:0),0),i.head.rotation.x=.1+d*.3-f*.2,i.jaw.rotation.x=.08+d*.8+f*.75;for(let t=1;t<5;t++)i[`tail`+t].rotation.set(-.05,Math.sin(e.age*1.7-t*.7)*.22+(r===`kuyruk`?.35:0),0);for(let t of[`.L`,`.R`]){let c=t===`.L`?1:-1,l=c*o,f=Math.max(0,c*Math.cos(e.ph)),p=u*.75*s+(1-s)*(.35+Math.sin(e.age)*.06)-d*.6+(r===`firtina`?Math.sin(n*38)*.9:0);i[`wing1`+t].rotation.set(0,c*(1-s)*.5,c*p),i[`wing2`+t].rotation.set(0,c*(1-s)*.9,c*(p*.7-(1-s)*.5)),i[`wing3`+t].rotation.set(0,c*(1-s)*.6,c*p*.6),i[`armU`+t].rotation.x=-l*.5*a+s*.6,i[`armF`+t].rotation.x=f*.7*a+s*.3,i[`legU`+t].rotation.x=l*.5*a+s*.7,i[`legL`+t].rotation.x=-f*.7*a+s*.2}for(let t of e.clones){let n=t.a+e.age*.12,r=13+Math.sin(e.age*.5+t.a)*3;t.x=e.ax+Math.sin(n)*r,t.z=e.az+Math.cos(n)*r;let a=e.g.player;t.root.position.set(t.x,e.g.groundAt(t.x,t.z)+e.fly,t.z),t.root.rotation.y=Math.atan2(a.x-t.x,a.z-t.z);for(let e in t.b)e!==`root`&&(t.b[e].quaternion.copy(i[e].quaternion),t.b[e].position.copy(i[e].position))}},atk:{nefes:{d:2.9,w:2,seq:(e,t)=>[[.05,()=>{e.cone(e.ang,16,.45,1,.6)}],...Array.from({length:13},(t,n)=>[1+n*.1,()=>[{x:e.x,z:e.z,h:e.hand(`head`,new B),a:e.ang},...e.clones.map(e=>({x:e.x,z:e.z,h:e.b.head.getWorldPosition(new B),a:e.root.rotation.y}))].forEach((t,r)=>{if(r&&n%3)return;let i=t.a+Math.sin(n*.8)*.4;e.ball({x:t.h.x,y:t.h.y,z:t.h.z,vx:Math.sin(i)*17,vz:Math.cos(i)*17,vy:-(t.h.y-e.y-1)/.8,r:.42,m:.4,model:`i_kristalB`,vr:2,face:1})})])]},kuyruk:{d:1.8,w:1.6,max:9,seq:e=>[[.05,()=>e.zone(e.x,e.z,8.4,.8,1,{kb:13,fx:(t,n,r)=>e.g.fx.ring(t,n,r,11,e.c)})]]},dalis:{d:3.4,w:1.6,min:6,seq:(e,t,n)=>[[.7,()=>{e.ang=Math.atan2(n.x-e.x,n.z-e.z),e.line(e.ang,26,2.8,1.1,1.2,{kb:13}),e.dx=e.x,e.dz=e.z}]],tick:(e,t,n)=>{if(t>1.7&&t<2.5){let n=Sy((t-1.7)/.8);e.x=e.dx+Math.sin(e.ang)*24*n,e.z=e.dz+Math.cos(e.ang)*24*n,e.fly*=1-xy((t-1.6)/.9)}}},yagmur:{d:3.6,w:1.4,p:2,seq:(e,t,n)=>Array.from({length:13+e.phase*3},(n,r)=>[.6+r*.13,()=>{let n=e.tgt(),i=r%3?e.ax+(t()-.5)*e.ar*1.5:n.x,a=r%3?e.az+(t()-.5)*e.ar*1.5:n.z;e.zone(i,a,2.1,.95,.7,{sk:.1,s:`kirik`,fx:(t,n,r)=>{e.g.fx.burst(t,n+.4,r,12,{c:`#bff0ff`,t:2,sp:6,s:.16,g:12,k:1.6,up:.8}),e.g.fx.ring(t,n,r,3,e.c,.3)}});let o=e.g.groundAt(i,a);e.g.fx.shot({x:i,y:o+19,z:a,vx:0,vz:0,vy:-20,r:.4,model:`i_kristalB`,vr:2.6,face:1,life:.95,c:e.c,ghost:1})}])},firtina:{d:2.4,w:1,p:2,tick:(e,t,n)=>{let r=e.g.player,i=e.g.hdist(e.x,e.z,r.x,r.z);t>.5&&t<2&&i<24&&(r.px=(r.px||0)+(r.x-e.x)/Math.max(1,i)*9*n,r.pz=(r.pz||0)+(r.z-e.z)/Math.max(1,i)*9*n),Math.random()<n*40&&e.g.fx.emit({x:e.x+(Math.random()-.5)*20,y:e.y+Math.random()*4,z:e.z+(Math.random()-.5)*20,vx:(Math.random()-.5)*20,vz:(Math.random()-.5)*20,s:.5,s1:1.4,t:1,c:`#dff4ff`,l:.7,a:.5})},seq:e=>[[.8,()=>e.wave(e.x,e.z,24,1.1,.6)],[1.4,()=>e.wave(e.x,e.z,24,1.1,.6)]]},ayna:{d:9,w:1,p:2,cd:1.4,seq:(e,t)=>[[.1,()=>e.dim(`2d`,9,Math.PI)],...Array.from({length:8},(t,n)=>[1.4+n*.9,()=>{let t=e.tgt(),r=e.hand(`head`,new B);for(let n=-1;n<2;n++)Cy.set(t.x-r.x,t.y+1+n*2.2-r.y,t.z-r.z).normalize().multiplyScalar(13),e.ball({x:r.x,y:r.y,z:r.z,vx:Cy.x,vy:Cy.y,vz:Cy.z,r:.45,m:.55,ghost:1,life:2.4});n%2&&e.zone(t.x,t.z,2.4,.85,.7,{})}])]}}},ferrox:{r:.8,sp:2.7,dist:4.6,ph:[.65,.32],hand:`hand.R`,music:`ferrox`,start:e=>e.dim(`25d`),onPhase:(e,t)=>{e.dim(`25d`),t===3&&e.g.summon([`golemtas`,`golemtas`],e,s1(4))},pose(e,t,n){let r={},i=e.cur,[a,o]=a2(n);if((i===`cekic`||i===`yarik`)&&(r[`arm.R`]=[-2.9*a-.55*o,0,.15*a,-.6*a,0],r[`arm.L`]=[-2.3*a-.5*o,0,-.35*a,-.8*a],r.sx=-.45*a+.85*o,r.dip=.16*o,r.jaw=.6*a),i===`savur`){let t=n*1.35,i=by((t-.25)/.85);r[`arm.R`]=[-1.5,0,-.2,.1],e.ry=e.ang+Sy(i)*12.566*(t>.25),r.dip=.1}i===`yagmur`&&(r[`arm.R`]=[-2.8*xy(n),0,0,-.2],r[`arm.L`]=[-2.8*xy(n),0,0,-.2],r.hx=-.6*xy(n),r.jaw=xy(n)),i===`hucum`&&(r.sx=.5,r.fwd=.1,e.ph+=t*6),i2(e,t,r)},atk:{cekic:{d:2.1,w:2.2,max:13,seq:(e,t,n)=>[[.05,()=>{let t=Math.min(8,Math.hypot(n.x-e.x,n.z-e.z));e.zone(e.x+Math.sin(e.ang)*t,e.z+Math.cos(e.ang)*t,4.2,.95,1.2,{sk:1,fx:(t,n,r)=>{e.g.fx.boom(t,n,r,4,`#ff7a2a`),e.wave(t,r,22,1.25,.7,{c:`#ff8a3a`})}})}]]},savur:{d:2.3,w:1.3,max:9,seq:e=>[[.05,()=>e.zone(e.x,e.z,8,.65,.8,{kb:13,sk:.3})],[.75,()=>e.zone(e.x,e.z,8,.6,.8,{kb:13,sk:.3})]]},yarik:{d:2.5,w:1.8,seq:(e,t)=>{let n=[],r=4+e.phase;for(let t=0;t<r;t++)n.push([.1,()=>e.line(e.ang+t*6.283/r,23,1.25,1,.9,{c:`#ff5a1a`,sk:.3,fx:()=>{let n=e.ang+t*6.283/r;for(let t=1;t<8;t++){let r=e.x+Math.sin(n)*t*3,i=e.z+Math.cos(n)*t*3;e.g.fx.burst(r,e.y+.3,i,5,{c:`#ff7a2a`,k:4,sp:5,g:9,s:.16,up:1.6})}}})]);return n}},yagmur:{d:3.3,w:1.6,min:5,seq:(e,t,n)=>Array.from({length:9+e.phase*3},(n,r)=>[.6+r*.15,()=>{let n=e.tgt();e.lob(r%2?e.ax+(t()-.5)*e.ar*1.4:n.x+(t()-.5)*4,r%2?e.az+(t()-.5)*e.ar*1.4:n.z+(t()-.5)*4,2.6,1.3,.8,{model:`rock0`,vr:.9,c:`#ff7a2a`,sk:.25,from:`head`})}])},hucum:{d:2.6,w:1.3,p:2,min:8,seq:e=>[[.05,()=>{e.line(e.ang,25,2.6,1,1.2,{kb:15}),e.dx=e.x,e.dz=e.z}]],tick:(e,t)=>{if(t>1&&t<1.8){let n=(t-1)/.8;e.x=e.dx+Math.sin(e.ang)*23*n,e.z=e.dz+Math.cos(e.ang)*23*n,e.g.fx.dust(e.x,e.y,e.z,1,`#5a4a44`,1.2)}}}}},mycella:{r:.8,sp:2.2,dist:8,back:1,ph:[.68,.36],hand:`cap`,music:`mycella`,onPhase:(e,t)=>{e.g.summon(t===2?[`mantaradam`,`mantaradam`,`mantaradam`]:[`mantaradam`,`jole`,`mantaradam`,`jole`],e,s1(t)),t===3&&(e.trip=1)},tick:(e,t)=>{if(e.pt=(e.pt||0)-t,e.pt<=0){e.pt=.5;for(let t of e.pools||[])if(t.t>e.age&&e.inR(t.x,t.z,3.4)){e.g.player.damage(7,t.x,t.z,`Spor bulutu`,{kb:0});break}}if(e.trip&&e.st!==`olum`&&e.st!==`evre`&&(e.tt=(e.tt??5)-t,e.tt<=0)){e.tt=11;let t=[`2d`,`25d`,`3d`][Math.floor(e.age/11)%3];e.dim(t,9)}Math.random()<t*14&&e.g.fx.emit({x:e.x+(Math.random()-.5)*16,y:e.y+5+Math.random()*5,z:e.z+(Math.random()-.5)*16,vy:-.5,vx:.3,s:.1,c:`#b8ff7a`,k:2,l:3})},pose(e,t,n){let r=e.b,i=e.cur,a=Math.sin(e.age*1.5),o=xy(n),s=+(e.st===`sersem`),c=e.st===`olum`?by(e.t/2):0,l=e.st===`evre`?xy(e.t/2.4):0,u=by(Math.abs(e.v)/2);r.body.position.y=r.body.userData.rest.y+a*.06-c*.9-s*.35,r.body.rotation.set(s*.3+c*.6+u*.1,0,Math.sin(e.age*.8)*.05),r.chest.rotation.x=-l*.4-o*.2,r.head.rotation.set(s*.4-l*.3,Math.sin(e.age*.6)*.2,0);let d=1+a*.03+(i===`spor`?o*.22:0)+l*.25;r.cap.scale.set(d,1/Math.sqrt(d),d);for(let e of[`.L`,`.R`]){let t=e===`.L`?1:-1;r[`armU`+e].rotation.set(-.3-o*1.2-l*1.2,0,t*(.1+a*.08+o*.5)),r[`armF`+e].rotation.set(-.4-o*.4,0,t*.1),r[`hand`+e].rotation.x=a*.2}let f=i===`kirbac`?a2(n):[0,0];for(let t=0;t<8;t++){let n=t/8*6.283+.2,i=Math.sin(n),a=Math.cos(n);for(let n=0;n<3;n++){let o=Math.sin(e.age*(2+u*4)-n*.9+t*1.7)*(.14+u*.16)-f[0]*.75+f[1]*.55;r[`t`+t+`_`+n].rotation.set(a*o,0,-i*o)}}},atk:{spor:{d:2.4,w:2,seq:(e,t)=>Array.from({length:7+e.phase*3},(n,r)=>[.7+r*.09,()=>{let n=e.hand(`cap`,new B),r=t()*6.28;e.ball({x:n.x,y:n.y+1,z:n.z,vx:Math.sin(r)*7,vz:Math.cos(r)*7,vy:3.5,r:.4,home:()=>({x:e.g.player.x,y:e.g.player.y+1,z:e.g.player.z}),turn:1.5,life:5.5,ghost:1,m:.5})}])},kirbac:{d:2,w:1.8,max:11,seq:e=>[[.05,()=>e.zone(e.x,e.z,10,.9,1,{kb:12})]]},bulut:{d:1.9,w:1.5,seq:(e,t,n)=>Array.from({length:4},(r,i)=>[.5+i*.12,()=>{let r=n.x+(i?(t()-.5)*16:0),a=n.z+(i?(t()-.5)*16:0);e.lob(r,a,3.6,1.1,.35,{model:`i_mantarY`,vr:3,sk:.05,fx:()=>{e.g.fx.decal({x:r,z:a,r:3.8,sh:4,c:`#86d23a`,dur:6,k:.8}),e.pools=(e.pools||[]).filter(t=>t.t>e.age),e.pools.push({x:r,z:a,t:e.age+6,n:0})}})}])},isinla:{d:1.6,w:1.2,seq:(e,t)=>[[.05,()=>{e.g.fx.boom(e.x,e.y+2,e.z,4,e.c)}],[.8,()=>{let n=t()*6.28,r=t()*e.ar*.65;e.x=e.ax+Math.sin(n)*r,e.z=e.az+Math.cos(n)*r,e.g.fx.boom(e.x,e.y+2,e.z,4,e.c)}]],tick:(e,t)=>{e.hide=by(t<.8?t/.5:1-(t-.8)/.5)}},halka:{d:2.6,w:1.3,p:2,seq:(e,t)=>{let n=[],r=t()*6.28;for(let t=0;t<2;t++)for(let i=0;i<14;i++)n.push([.7+t*.7,()=>{let n=r+i/14*6.283+t*.22;o2(e,e.x+Math.sin(n)*(6+t*6),e.z+Math.cos(n)*(6+t*6),.95,`t_mantar_l`,.8,.8)}]);return n}}}},prizmark:{r:.8,sp:3.4,dist:9,back:1,ph:[.75,.5,.25],hand:`core`,music:`prizmark`,start:e=>e.dim(`2d`),onPhase:(e,t)=>{e.modeI=t,e.dim([`2d`,`25d`,`3d`,`2d`][t-1])},tick:(e,t)=>{e.st!==`olum`&&e.st!==`giris`&&(e.mt=(e.mt??15)-t,e.mt<=0&&e.st===`gez`&&(e.mt=15-e.phase*1.8,e.modeI=((e.modeI??0)+1)%3,e.dim([`2d`,`25d`,`3d`][e.modeI]),e.g.fx.boom(e.x,e.y+5,e.z,5,e.c)))},pose(e,t,n){let r=e.b;e.cur;let i=xy(n),a=Math.sin(e.age*1.3),o=+(e.st===`sersem`),s=e.st===`olum`?by(e.t/2):0,c=1+i*5+(e.st===`evre`?6:0)+s*9;e.ra=(e.ra||0)+t*c,e.fly=.7+a*.35-o*1.2-s,r.core.rotation.set(o*.4,0,o*Math.sin(e.t*7)*.1),r.ring1.rotation.set(e.ra*.8,e.ra*.5,0),r.ring2.rotation.set(-e.ra*.6,0,e.ra*.9),r.halo.rotation.z=e.ra*.7,r.head.rotation.set(o*.5,Math.sin(e.age*.5)*.25,0),r.skirt.rotation.y=-e.ra*.3;for(let t of[`.L`,`.R`]){let n=t===`.L`?1:-1,a=r[`hand`+t],o=a.userData.rest;a.position.set(o.x+n*i*.4,o.y+Math.sin(e.age*1.7+n)*.12+i*1.1,o.z+i*.5),a.rotation.set(-i*1.2,0,n*i*.4);for(let a=0;a<4;a++)r[`wing`+a+t].rotation.set(0,n*(.1+Math.sin(e.age*1.4-a*.5)*.15-i*.3),n*(Math.sin(e.age*1.4-a*.5)*.12+i*.25*(1.5-a)))}},atk:{isin:{d:3.4,w:2,seq:(e,t)=>{let n=[];for(let r=0;r<5;r++)n.push([.4+r*.5,()=>{let n=e.tgt();if(e.g.flat)e.zone(n.x+(r%2?0:(t()-.5)*7),n.z,1.5,.8,.9,{hy:30,fx:(t,n,r)=>{e.g.fx.beam(new B(t,n,r),new B(t,n+22,r),e.c,1.4,.35)}});else{let t=Math.atan2(n.x-e.x,n.z-e.z);e.line(t,32,1,.75,.9,{fx:()=>{let n=e.hand(`core`,new B);e.g.fx.beam(n,new B(e.x+Math.sin(t)*32,e.y+.8,e.z+Math.cos(t)*32),e.c,.9,.35)}})}}]);return n}},prizma:{d:2.4,w:2,seq:(e,t)=>Array.from({length:8+e.phase*2},(t,n)=>[.5+n*.1,()=>{let t=e.hand(`halo`,new B),r=n/8*6.283;e.ball({x:t.x+Math.cos(r)*2,y:t.y+Math.sin(r)*2,z:t.z,vx:Math.cos(r)*8,vy:4,vz:Math.sin(r)*8,home:()=>e.t2={x:e.g.player.x,y:e.g.player.y+1,z:e.g.player.z},turn:1.9,r:.38,life:4.4,model:`i_kristalP`,vr:1.6,c:n%2?`#5fffd8`:`#ffb24a`,ghost:1,m:.55})}])},kare:{d:3.2,w:1.8,seq:(e,t)=>{let n=[];for(let r=0;r<3;r++){let i=t()*100|0;n.push([.2+r*.85,()=>{for(let t=-3;t<4;t++)for(let n=-3;n<4;n++)(t*3+n*5+i+r)%3==0&&Math.hypot(t,n)<4.2&&e.zone(e.ax+t*8,e.az+n*8,3.9,1,.7,{sh:1,r2:3.9,sk:.05,hit:()=>{let r=e.g.player;return Math.abs(r.x-e.ax-t*8)<4&&Math.abs(r.z-e.az-n*8)<4},fx:(t,n,r)=>e.g.fx.burst(t,n,r,6,{c:e.c,t:2,sp:5,up:2,s:.2,k:2}),s:`kirik`})}])}return n}},halka:{d:2.6,w:1.5,seq:e=>[0,1,2].map(t=>[.5+t*.55,()=>e.wave(e.x,e.z,28,1.4,.65)])},yargi:{d:4.6,w:1,p:2,seq:e=>[[.1,()=>{e.lz=e.ang-1.3}]],tick:(e,t,n)=>{if(t<.9)return;let r=e.phase>2?4:2,i=e.lz+(t-.9)*.82;if(e.lb=(e.lb||0)-n,e.lb<=0){e.lb=.06;for(let t=0;t<r;t++){let n=i+t*6.283/r,a=new B(e.x,e.y+1.1,e.z);e.g.fx.beam(a,new B(e.x+Math.sin(n)*34,e.y+1.1,e.z+Math.cos(n)*34),t%2?`#ffb24a`:e.c,.5,.1)}}let a=e.g.player,o=Math.hypot(a.x-e.x,a.z-e.z),s=Math.atan2(a.x-e.x,a.z-e.z);for(let t=0;t<r;t++)Math.abs(yy(s-i-t*6.283/r))*o<.8&&a.y-e.y<1.5&&o>1&&e.hit(.6,e.x,e.z)}}}},kharzul:{r:1,sp:2,dist:12,turn:1.4,ph:[.82,.6,.38,.18],hand:`eye`,music:`kharzul`,evT:5.2,init:e=>{e.gs=1,e.eat=0,e.orb=[],e.s0=e.s,e.eye=0},start:e=>{e.feed(18,34)},onPhase:(e,t)=>{e.feed(26+t*12,46+t*16),e.dim([null,null,`25d`,`2d`,null,`3d`][t],t===3?34:0),e.g.sky.riftK=t,e.g.ui.toast([``,``,`Kharzul ağaçları söküyor!`,`Dünya yassılıyor!`,`Kharzul göğü yutuyor!`,`SON LOKMA`][t],`tehlike`)},tick(e,t){let n=e.g,r=e.s0*(1+(e.phase-1)*.42)+Math.min(1.2,e.orb.length*.006);e.s=vy(e.s,r,Math.min(1,t*.7)),e.r=+e.s,e.fd=(e.fd??3)-t,e.fd<0&&e.st!==`olum`&&e.st!==`giris`&&(e.fd=2.6-e.phase*.3,e.feed(1+(e.phase>>1),60));let i=wy.copy(e.root.position);for(let n=0;n<e.orb.length;n++){let r=e.orb[n],a=e.age*r.w+r.a,o=e.s*r.r;r.m.position.set(i.x+Math.cos(a)*o*Math.cos(r.i),i.y+Math.sin(+a)*o*Math.sin(r.i)+Math.sin(e.age+n)*.2,i.z+Math.sin(a)*o),r.m.rotation.x+=t*r.w,r.m.rotation.y+=t*r.w*.7,e.st===`olum`&&(r.m.position.y-=e.t*e.t*2)}if(Math.random()<t*30){let t=Math.random()*6.28,r=14+Math.random()*16,i=e.x+Math.cos(t)*r,a=e.z+Math.sin(t)*r;n.fx.emit({x:i,y:n.groundAt(i,a)+.3,z:a,vx:-Math.cos(t)*9,vz:-Math.sin(t)*9,vy:6,s:.16,l:1.6,c:Math.random()<.3?`#ff9a4a`:`#4dffd8`,k:2,t:Math.random()<.5?0:2})}},pose(e,t,n){let r=e.b,i=e.cur,a=+(e.st===`sersem`),o=e.st===`evre`?xy(e.t/5.2):0,s=e.st===`olum`?by(e.t/3):0,c=xy(n);e.fly=e.s*(1.75+Math.sin(e.age*.8)*.12)+o*e.s*.6-a*e.s*.5-s*e.s*1.3;let l=e.eye=vy(e.eye,a||i===`bakis`||o>.1?1:i?.55:.35,Math.min(1,t*4)),u=Math.sin(e.age*1.1)>.985?0:1;r.lidT.rotation.x=(1-l*u)*.75,r.lidB.rotation.x=-(1-l*u)*.75;let d=e.g.player,f=yy(Math.atan2(d.x-e.x,d.z-e.z)-e.ry);r.eye.rotation.set(by((e.root.position.y-d.y)/24,-.4,.5),by(f,-.55,.55),0),r.jaw.rotation.x=.1+.08*Math.sin(e.age*2)+o*.8+(i===`yut`?c*.9:0)+s*.5,r.core.rotation.set(-o*.25,0,Math.sin(e.age*.5)*.06+a*Math.sin(e.t*8)*.08);for(let t=0;t<6;t++){let a=i===`dokunac`&&e.tk?.includes(t)?a2(n):[0,0];[.52,0,-.52,-.52,0,.52][t];let s=t<3?1:-1;for(let n=0;n<5;n++){let l=e.age*(1.1+o*2)-n*.75+t*1.3;r[`t`+t+`_`+n].rotation.set(Math.sin(l)*.16-a[0]*.5+a[1]*.75-o*.2,Math.cos(l*.8)*.14*s-(i===`yut`?c*.35*s:0),Math.sin(l*.7)*.12*s+(i===`firlat`?-c*.2*s:0))}}},end:e=>{e.orb.forEach(t=>e.g.scene.remove(t.m)),e.g.sky.riftK=0},atk:{dokunac:{d:2.4,w:2.2,seq:(e,t,n)=>{e.tk=t()<.5?[1,2]:[3,4],e.phase>2&&(e.tk=[1,2,3,4]);let r=[];for(let t=0;t<e.tk.length;t++)r.push([.05+t*.1,()=>{let r=Math.atan2(n.x-e.x,n.z-e.z)+(t-(e.tk.length-1)/2)*.5;e.line(r,11+e.s*3,2.1+e.phase*.15,1.05,1,{kb:13,sk:.7})}]);return r}},firlat:{d:3.2,w:2.2,seq:(e,t)=>Array.from({length:4+e.phase*2},(n,r)=>[.6+r*.2,()=>{let n=e.orb.pop(),i=e.tgt(),a=i.x+(t()-.5)*(r?11:1),o=i.z+(t()-.5)*(r?11:1),s=n?.k||[`rock0`,`rock3`,`t_olu`,`t_mese`][t()*4|0];n&&e.g.scene.remove(n.m),e.lob(a,o,3.1,1.25,.95,{model:s,vr:1.3,sk:.5,from:`core`})}])},bakis:{d:4.2,w:1.6,seq:e=>[[.1,()=>{e.lz=Math.atan2(e.g.player.x-e.x,e.g.player.z-e.z)-.95,e.g.audio.sfx(`sarj`,.8)}]],tick:(e,t,n)=>{if(t<1||t>3.6)return;let r=e.lz+(t-1)*.75,i=e.hand(`eye`,new B),a=6+9*Math.abs(Math.sin(t*1.3))+e.s,o=e.x+Math.sin(r)*(a+6),s=e.z+Math.cos(r)*(a+6),c=e.g.groundAt(o,s);e.lb=(e.lb||0)-n,e.lb<=0&&(e.lb=.05,e.g.fx.beam(i,new B(o,c,s),`#5fffe0`,.8+e.phase*.12,.1),e.g.fx.burst(o,c+.2,s,4,{c:`#ff9a4a`,k:4,sp:6,g:10,s:.16,up:1}),e.g.fx.dust(o,c,s,1,`#3a3f44`,.9)),e.inR(o,s,1.7)&&e.g.player.y-c<2.5&&e.hit(.7,o,s)}},yut:{d:4.4,w:1.4,p:2,tick:(e,t,n)=>{let r=e.g.player,i=Math.hypot(r.x-e.x,r.z-e.z);if(t>.7&&t<3.8&&i<40){let t=(4.4+e.phase*.55)*n/Math.max(1,i);r.px=(r.px||0)+(e.x-r.x)*t,r.pz=(r.pz||0)+(e.z-r.z)*t}Math.random()<n*10&&e.feed(1,50)},seq:e=>[[.1,()=>e.g.fx.decal({x:e.x,z:e.z,r:34,sh:4,c:`#2fbfae`,dur:4.2,k:.4})],[2.6,()=>e.zone(e.x,e.z,5+e.s*1.4,1.2,1.3,{kb:16,sk:1})]]},cagri:{d:2,w:.8,p:2,seq:(e,t)=>[[.8,()=>e.g.summon([`golge`,`golge`],e,t)]]},kirilma:{d:3.4,w:1.4,p:3,seq:(e,t)=>[[.1,()=>e.dim([`2d`,`25d`,`3d`][t()*3|0],12)],[.9,()=>e.wave(e.x,e.z,34,1.5,.7)],[1.7,()=>e.wave(e.x,e.z,34,1.5,.7)],...Array.from({length:10},(n,r)=>[.8+r*.2,()=>{let n=e.tgt();e.zone(n.x+(t()-.5)*16,n.z+(t()-.5)*16,2.6,.9,.75,{})}])]}}}};r2.prototype.feed=function(e,t){let n=this.g,r=[];if(n.isHost){for(let i=0;i<3&&r.length<e;i++)n.props.each(this.x,this.z,t+i*34,(t,n)=>{r.length<e&&!r.includes(t)&&o0[t.t].hp>10&&Math.random()<.5&&r.push(t)});r.length&&(n.net?.boss({e:`ye`,ids:r.map(e=>e.id)}),this.eatProps(r))}},r2.prototype.eatIds=function(e){this.eatProps(e.map(e=>this.g.props.find(e)).filter(Boolean))},r2.prototype.eatProps=function(e){let t=this.g;e.forEach((e,n)=>{let r=o0[e.t];t.props.setGone(e.id,Date.now()+9e5),t.worldD.gone[e.id]=Date.now()+9e5,t.fx.dust(e.x,e.y,e.z,4);let i=t.fx.fling({model:r.m,x:e.x,y:e.y,z:e.z,s:e.s,r:e.r,dur:1.5+Math.random()*1.6+n*.02,h:9+Math.random()*9,sw:2+Math.random()*2,to:e=>e.copy(this.root.position),end:()=>{if(this.eat++,this.orb.length<90&&this.st!==`olum`){let n=new K(X.models.geometry(r.m),t.fx.modelMat(r.m));n.scale.setScalar(e.s*(.45+Math.random()*.4)),n.castShadow=!0,t.scene.add(n),this.orb.push({m:n,k:r.m,a:Math.random()*6.28,i:Math.random()*1.5-.4,r:1.35+Math.random()*.8,w:.35+Math.random()*.6})}}});r.leaf!==void 0&&i.m.add(new K(t.props.sets[e.t].ln.geometry,t.props.leafM))}),e.length&&t.audio.sfx(`kopar`,.5,1,this)};var c2=class{constructor(e,t,n){this.g0=e,this.o=n,this.id=t;let r=Sv.findIndex(e=>e.id===t),i=X.models.geometry(t),a=this.sk=X.models.skeleton(t);this.b=a.map,this.root=new si,a.roots.forEach(e=>this.root.add(e));let o=this.m=new Ts(i,m1({detail:i.userData.detail,glowK:1.4,rim:xv[r],rimK:.6}));o.bind(a.skeleton,new U),o.castShadow=!0,o.frustumCulled=!1,this.root.add(o),e.scene.add(this.root),this.g={flat:!1,player:{x:0,y:0,z:0},groundAt:(t,n)=>e.groundAt(t,n,this.y+1),fx:{dust(){}}},this.s={sahruk:.16,kharzul:.22,iskaryn:.24,prizmark:.26}[t]||.27,Object.assign(this,{x:n.x-1.5,z:n.z-1.2,y:n.y,st:`gez`,t:9,age:Math.random()*9,ph:0,v:0,vul:1,clones:[],ry:0,ang:0,fly:0,hide:0,eye:.6,phase:1,orb:[]}),s2[t].init?.(this),this.lift=-.2,this.root.scale.setScalar(this.s)}update(e){let t=this.o,n=this.g0,r=t.ry+2.5,i=t.x+Math.sin(r)*1.7,a=t.z+Math.cos(r)*1.7,o=i-this.x,s=a-this.z,c=Math.hypot(o,s);c>22&&(this.x=i,this.z=a,this.y=t.y);let l=c>.5?Math.min(9.5,c*2.4):0;if(this.v+=(l/this.s*.25-this.v)*Math.min(1,e*6),this.x+=o/(c||1)*l*e,this.z+=s/(c||1)*l*e,l>.3){let t=Math.atan2(o,s)-this.ry;t=Math.atan2(Math.sin(t),Math.cos(t)),this.ry+=t*Math.min(1,e*8)}let u=Math.max(n.groundAt(this.x,this.z,this.y+1.2),n.ctx?t.y-1:-.2);this.y+=(u-this.y)*Math.min(1,e*9),this.age+=e,this.t+=e,this.ph+=e*(2+this.v*1.4),this.root.position.set(this.x,this.y+this.fly*(this.id===`iskaryn`?.2:this.id===`kharzul`?1:.5),this.z),this.root.rotation.y=this.ry,this.g.player.x=t.x,this.g.player.y=t.y,this.g.player.z=t.z,s2[this.id].pose(this,e,0),this.root.scale.setScalar(this.s),this.id===`kharzul`&&(this.root.position.y=this.y+1.7+Math.sin(this.age)*.15)}dispose(){this.g0.scene.remove(this.root),this.m.material.dispose()}},l2=class{constructor(e,t){this.g=e,this.id=t.id,this.name=t.name,this.lv=t.lv||1,this.look=t.look,this.eq=t.eq||{},this.av=new gv(t.look||{},{armor:this.eq.a??-1,helm:this.eq.h??-1}),e.scene.add(this.av.root),this.x=this.nx=t.x||70,this.y=this.ny=t.y||20,this.z=this.nz=t.z||728,this.ry=this.nr=0,this.fl=0,this.hp=1,this.sp=0,this.first=!0,this.mt=new B,this.setPet(t.pet)}setPet(e){this.petId!==e&&(this.pet?.dispose(),this.pet=null,this.petId=e,e&&$[e]?.pet&&(this.pet=new c2(this.g,$[e].pet,this)))}set(e){[this.nx,this.ny,this.nz,this.nr,this.fl,this.hp,this.hold]=e,(this.first||Math.hypot(this.nx-this.x,this.nz-this.z)>26)&&(this.x=this.nx,this.y=this.ny,this.z=this.nz,this.first=!1),this.age=0,this.away=!!(this.fl&32),this.dead=!!(this.fl&16)}info(e){e.lv&&(this.lv=e.lv),e.eq&&(this.eq=e.eq,this.av.set(e.look||this.look,{armor:e.eq.a??-1,helm:e.eq.h??-1}),this.look=e.look||this.look),this.setPet(e.pet)}update(e){let t=Math.min(1,e*10),n=this.x,r=this.z;this.x+=(this.nx-this.x)*t,this.y+=(this.ny-this.y)*t,this.z+=(this.nz-this.z)*t,this.ry+=(e=>Math.atan2(Math.sin(e),Math.cos(e)))(this.nr-this.ry)*t,this.sp+=(Math.hypot(this.x-n,this.z-r)/Math.max(e,.001)-this.sp)*Math.min(1,e*8);let i=this.fl,a=!this.away&&!this.g.ctx;this.av.root.visible=a,this.pet&&(this.pet.root.visible=a),a&&(this.av.wield(this.hold||null),this.av.root.position.set(this.x,this.y,this.z),this.av.root.rotation.y=this.ry,this.av.update(e,{speed:this.sp,ground:!!(i&1),swim:!!(i&2),glide:!!(i&4),aim:!!(i&8),dead:this.dead}),this.g.player.wing(this.av,!!(i&4),e),this.pet?.update(e))}dispose(){this.g.scene.remove(this.av.root),this.pet?.dispose()}},u2=(e,t,n)=>e+(t-e)*n,d2=e=>((e=(e+Math.PI)%(2*Math.PI))<0?e+2*Math.PI:e)-Math.PI,f2=Object.keys(ey),p2=1,m2=class{constructor(e,t,n,r,i){let a=this.T=ey[t];this.g=e,this.type=t,this.id=i??p2++,this.x=n,this.z=r,this.y=e.groundAt(n,r),this.ry=Math.random()*6.28,this.s=a.s*(.92+Math.random()*.16),this.hp=this.max=a.hp,this.hx=n,this.hz=r,this.st=`bos`,this.t=0,this.ph=Math.random()*9,this.v=0,this.cd=1,this.vy=0,this.hurt=0,this.dead=0,this.kx=0,this.kz=0,this.sleep=0,this.r=a.r*this.s;let o=X.models.geometry(t),s=this.sk=X.models.skeleton(t);this.b=s.map;let c=this.m=new Ts(o,m1({detail:o.userData.detail,glowK:1.3,pulse:.4,glow:`#ffffff`,transparent:t===`golge`,opacity:t===`golge`?.93:1}));this.root=new si,s.roots.forEach(e=>this.root.add(e)),this.root.add(c),c.bind(s.skeleton,new U),c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,this.root.scale.setScalar(this.s),e.scene.add(this.root),this.u=c.material.userData.u,this.appear=1}hit(e,t,n,r){if(this.dead)return;this.hp-=e,this.hurt=1;let i=Math.hypot(this.x-t,this.z-n)||1,a=Math.min(7,2.5+e*.06)/(this.type.startsWith(`golem`)?3:1);this.kx=(this.x-t)/i*a,this.kz=(this.z-n)/i*a,this.st!==`vur`&&(this.st=this.T.ai===`pasif`?`kac`:`kovala`,this.t=0),this.anger=12,this.hp<=0&&(this.dead=.001,this.g.mobDied(this))}target(){let e=null,t=1e9;for(let n of this.g.players()){if(n.dead)continue;let r=this.g.hdist(this.x,this.z,n.x,n.z);r<t&&(t=r,e=n)}return[e,t]}think(e){let t=this.T,n=this.g;this.t+=e,this.cd-=e,this.anger=Math.max(0,(this.anger||0)-e);let[r,i]=this.target(),a=0,o=this.ry,s=t.ai===`av`?(n.sky.night>.5?24:17)*(r?.crouch?.5:1):0;this.st===`vur`?this.t>.95&&(this.st=`kovala`,this.t=0,this.cd=1.1+Math.random()):this.st===`kac`?(r&&(o=Math.atan2(this.x-r.x,this.z-r.z)+Math.sin(this.t*2)*.4),a=t.sp,this.t>5&&i>18&&(this.st=`bos`,this.t=0)):r&&(i<s||this.anger>0)&&t.ai!==`pasif`&&Math.hypot(this.x-this.hx,this.z-this.hz)<60?(this.st=`kovala`,o=Math.atan2(r.x-this.x,r.z-this.z),i>this.r+1.35?a=t.sp*(i>8?1:.85):this.cd<=0&&(this.st=`vur`,this.t=0,n.net?.mobAct(this),this.strike())):t.ai===`pasif`&&r&&i<6&&!r.crouch?(this.st=`kac`,this.t=0):(this.st===`kovala`&&(this.st=`bos`,this.t=0),this.t>(this.st===`gez`?3:4+this.id%5)&&(this.st=this.st===`bos`?`gez`:`bos`,this.t=0,this.wd=Math.hypot(this.x-this.hx,this.z-this.hz)>16?Math.atan2(this.hx-this.x,this.hz-this.z):Math.random()*6.28),this.st===`gez`&&(o=this.wd,a=t.sp*.24)),this.v=u2(this.v,a,Math.min(1,e*5)),this.ry+=d2(o-this.ry)*Math.min(1,e*6);let c=this.x+Math.sin(this.ry)*this.v*e,l=this.z+Math.cos(this.ry)*this.v*e;c+=this.kx*e,l+=this.kz*e,this.kx*=1-Math.min(1,e*6),this.kz*=1-Math.min(1,e*6);let u=n.groundAt(c,l,this.y);if(u<-.35&&!n.ctx)this.wd=this.ry+Math.PI,this.st=this.st===`kovala`?`bos`:this.st,this.v=0,this.t=0;else if(u-this.y>1.1&&u-this.y>Math.hypot(c-this.x,l-this.z)*2.2)this.ry+=e*3;else if(this.x=c,this.z=l,this.v>.1){let e=n.collide(this.x,this.z,this.y,this.r*.7,!0);this.x=e.x,this.z=e.z}}strike(){this.st=`vur`,this.t=0,this.hitDone=!1}tick(e){let t=this.g;if(this.dead)return this.dead+=e,this.u.uDissolve.value=Math.min(1,Math.max(0,this.dead-.35)*1.1),this.root.rotation.z=Math.min(1.45,this.dead*4),this.dead>1.4?(this.dispose(),!1):(this.pose(e),!0);if(t.isHost)this.think(e);else{if(this.t+=e,this.nx!==void 0){let t=Math.min(1,e*9);this.v=u2(this.v,Math.hypot(this.nx-this.x,this.nz-this.z)*5,t),this.x=u2(this.x,this.nx,t),this.z=u2(this.z,this.nz,t),this.ry+=d2(this.nr-this.ry)*t}this.st===`vur`&&this.t>.95&&(this.st=`bos`)}let n=t.groundAt(this.x,this.z,this.y+.6);if(this.y=u2(this.y,Math.max(n,this.type===`golge`?n:-.3),Math.min(1,e*14)),this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.ry,this.hurt=Math.max(0,this.hurt-e*5),this.u.uHit.value=this.hurt,this.appear>0&&(this.appear-=e*1.4,this.u.uDissolve.value=Math.max(0,this.appear)),this.st===`vur`&&!this.hitDone&&this.t>.42){this.hitDone=!0;let e=t.player;!e.dead&&t.hdist(this.x+Math.sin(this.ry)*this.r,this.z+Math.cos(this.ry)*this.r,e.x,e.z)<this.r*.6+1.15&&Math.abs(e.y-this.y)<1.6+this.r&&t.hurtPlayer(this.T.dmg,this.x,this.z,this.T.ad)}return this.pose(e),!0}pose(e){let t=this.b,n=this.v,r=Math.min(1,n/3),i=this.st===`vur`?Math.min(1,this.t/.95):0,a=i<.42?i/.42:0,o=i>=.42?Math.sin(Math.min(1,(i-.42)/.3)*Math.PI):0;this.ph+=e*(1.6+n*1.55/this.s);let s=this.ph,c=Math.sin(s),l=Math.cos(s),u=Math.sin(this.ph*.5),d=(e,n=0)=>t[e].userData.rest.y+n;switch(this.T.an){case`dort`:{let e=Math.min(1,n/5),i=.62*r;for(let[n,a,o,c]of[[`armU`,`armF`,`hand`,0],[`legU`,`legL`,`foot`,1]])for(let l of[`.L`,`.R`]){let u=s+(l===`.L`?0:Math.PI*(1-e*.75))+(c?Math.PI*(.5+e*.5):0),d=Math.sin(u),f=Math.max(0,Math.cos(u));t[n+l].rotation.x=-d*i,t[a+l].rotation.x=(c?-1:1)*f*.85*r,t[o+l].rotation.x=-f*.4*r}t.body.position.y=d(`body`,Math.abs(c)*.06*r*e),t.body.rotation.x=c*.09*e-a*.18,t.chest.rotation.x=-c*.06*e,t.neck.rotation.x=-.1+c*.08*r+(this.st===`bos`?Math.max(0,Math.sin(s*.16))*(this.type===`kurt`?.2:.9):0)-a*.5+o*.7,t.head.rotation.x=u*.05-a*.2-o*.3,t.jaw.rotation.x=a*.6+(1-o)*0,t.tail1.rotation.set(-.2-r*.3,Math.sin(s*1.3)*.35,0),t.tail2.rotation.y=Math.sin(s*1.3-1)*.4;break}case`hop`:{let e=Math.max(0,c)*r;t.body.position.y=d(`body`,e*.42),t.body.rotation.x=-l*.35*r,t[`legU.L`].rotation.x=t[`legU.R`].rotation.x=e*1.2,t.earL.rotation.set(-.3*r-e*.5,0,.1+u*.12),t.earR.rotation.set(-.3*r-e*.5,0,-.1-u*.1),t.head.rotation.x=u*.1;break}case`golem`:case`golge`:{let e=this.T.an===`golge`,n=e?0:.55*r;if(e)t.tail1.rotation.x=.3*r+Math.sin(s*1.4)*.2,t.tail2.rotation.x=.3*r+Math.sin(s*1.4-1)*.3,t.hips.position.y=d(`hips`,.12+Math.sin(s*.8)*.1);else for(let e of[`.L`,`.R`]){let i=e===`.L`?c:-c,a=Math.max(0,e===`.L`?l:-l);t[`legU`+e].rotation.x=-i*n-a*.2*r,t[`legL`+e].rotation.x=a*.8*r}for(let i of[`.L`,`.R`]){let l=i===`.L`?-c:c,u=i===`.L`?1:-1;t[`armU`+i].rotation.set(-l*n*.7-a*2.5+o*.3-(e?.5+r*.5:0),0,u*(e?.15:.05)-u*a*.3),t[`armF`+i].rotation.x=-.25-a*.5-(e?.5+Math.sin(s+u)*.15:0)}t.chest.rotation.set(.05-a*.35+o*.65+(e?.2*r:0),c*.12*r,0),e||(t.hips.position.y=d(`hips`,-Math.abs(l)*.05*r-o*.1)),t.head.rotation.y=u*.2;break}case`akrep`:{for(let e=0;e<3;e++)for(let n of[`.L`,`.R`]){let i=n===`.L`?1:-1,a=s*1.6+e*2.1+(i>0?0:Math.PI);t[`leg`+e+n].rotation.set(0,Math.sin(a)*.4*r*i,Math.max(0,Math.cos(a))*.35*r*i)}let e=u*.1;t.tail1.rotation.x=-e-a*.3+o*.35,t.tail2.rotation.x=e*.6-a*.35+o*.5,t.tail3.rotation.x=e-a*.3+o*.7,t.tail4.rotation.x=e-a*.2+o*.7;for(let e of[`.L`,`.R`]){let n=e===`.L`?1:-1;t[`armU`+e].rotation.y=n*(u*.1+a*.5-o*.3),t[`claw`+e].rotation.y=n*(Math.sin(s*.9)*.12+a*.35)}break}case`iki`:t.body.rotation.set(.05+r*.15-a*.3+o*.8,0,c*.16*r),t.body.position.y=d(`body`,Math.abs(l)*.07*r+o*.25),t[`legU.L`].rotation.x=-c*.8*r,t[`legU.R`].rotation.x=c*.8*r,t[`armU.L`].rotation.set(c*.6*r-a*2.4,0,.1),t[`armU.R`].rotation.set(-c*.6*r-a*2.4,0,-.1),t.head.rotation.set(u*.06,0,-c*.1*r);break;case`jole`:{let e=Math.max(0,c),n=1+(e-.4)*.28*(.35+r)-a*.3+o*.45;t.body.position.y=d(`body`,e*.5*r+o*.4),t.body.scale.set(1/Math.sqrt(n),n,1/Math.sqrt(n)),t.top.rotation.set(u*.12,0,l*.08)}}}dispose(){this.g.scene.remove(this.root),this.m.material.dispose(),this.sk.skeleton.dispose()}snap(){return[this.id,f2.indexOf(this.type),+this.x.toFixed(2),+this.z.toFixed(2),+this.ry.toFixed(2),Math.max(0,Math.round(this.hp)),+!!this.dead]}},h2=24,g2=Math.PI/2,_2=(e,t)=>Math.floor(e/h2)+`,`+Math.floor(t/h2),v2=[[0,1.5,0,1.5,1.5,.15]],y2={b_temel:[[0,-.45,0,1.5,.55,1.5]],b_duvar:v2,b_pencere:v2,b_kapi:[[-1.07,1.5,0,.43,1.5,.15],[1.07,1.5,0,.43,1.5,.15],[0,2.65,0,.7,.35,.15]],b_cit:[[0,.65,0,1.47,.65,.12]],s_tezgah:[[0,.5,0,.85,.5,.42]],s_firin:[[0,1,0,.62,1,.56]],s_ors:[[0,.45,0,.45,.45,.35]],s_simya:[[0,.5,0,.75,.5,.32]],s_prizmatez:[[0,.5,0,.6,.5,.6]],s_sandik:[[0,.4,0,.5,.4,.36]],s_yatak:[[0,.25,0,.56,.25,1.05]],s_ates:[[0,.1,0,.45,.12,.45]]},b2=e=>e.replace(/\d$/,``),x2=class{constructor(e){this.g=e,this.items=new Map,this.cells=new Map,this.inst={},this.group=new si,e.scene.add(this.group),this.doors=new Map,this.lights=[];for(let e=0;e<4;e++){let e=new Tu(`#ff9a4a`,0,17,1.7);this.group.add(e),this.lights.push(e)}this.rot=0,this.sel=null,this.chests=new Map,this.farmV=new Map}add(e,t){if(this.items.has(e.id))return;let n=$[e.t];if(!n)return;e.hp??=n.hp||120,this.items.set(e.id,e);let r=_2(e.x,e.z);(this.cells.get(r)||this.cells.set(r,[]).get(r)).push(e),this.dirty(e.t),n.door&&this.door(e),n.farm&&this.farm(e),t||(this.g.fx.dust(e.x,e.y+.4,e.z,8,`#c9b58e`),this.g.audio.sfx(`kur`,.8,1,e)),this.g.avoidDirty=!0}remove(e,t){let n=this.items.get(e);if(!n)return null;this.items.delete(e);let r=_2(n.x,n.z),i=this.cells.get(r);i.splice(i.indexOf(n),1),this.dirty(n.t);let a=this.doors.get(e);a&&(this.group.remove(a),this.doors.delete(e));let o=this.farmV.get(e);return o&&(this.group.remove(o),this.farmV.delete(e)),t||(this.g.fx.dust(n.x,n.y+1,n.z,12),this.g.fx.burst(n.x,n.y+1,n.z,12,{t:2,c:n.t.endsWith(`1`)?`#8d8c88`:`#9a6a3c`,sp:4,g:11,s:.14,l:1}),this.g.audio.sfx(`sok`,.8,1,n)),n}clear(){for(let e of[...this.items.keys()])this.remove(e,!0)}dirty(e){(this._d||=new Set).add(e)}flush(){if(this._d?.size){for(let e of this._d){let t=[...this.items.values()].filter(t=>t.t===e),n=this.inst[e];if(!n||n.cap<t.length){n&&(this.group.remove(n),n.dispose());let r=X.models.geometry(e),i=Math.max(16,t.length*2);n=this.inst[e]=new fc(r,this.mat(e),i),n.cap=i,n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.group.add(n)}let r=new U;t.forEach((e,t)=>{r.makeRotationY(e.r),r.setPosition(e.x,e.y,e.z),n.setMatrixAt(t,r)}),n.count=t.length,n.instanceMatrix.needsUpdate=!0}this._d.clear()}}mat(e){return(this.mats||={})[e]||=m1({detail:X.models.geometry(e).userData.detail,glowK:1.4,pulse:.5,rimK:.2,key:`bld`,cut:1})}door(e){let t=new si,n=new K(X.models.geometry(`s_kapikanat`),this.mat(`s_kapikanat`));n.castShadow=n.receiveShadow=!0,t.position.set(e.x,e.y,e.z),t.rotation.y=e.r,n.position.set(-.6,0,0),t.add(n),t.userData.m=n,this.group.add(t),this.doors.set(e.id,t)}farm(e){let t=new si;t.position.set(e.x,e.y+.1,e.z);let n=this.mat(`i_bugday`);for(let e=0;e<9;e++){let r=new K(X.models.geometry(`i_bugday`),n);r.position.set((e%3-1)*.58,0,(e/3|0)*.58-.58),r.rotation.y=e*2.1,r.castShadow=!0,t.add(r)}this.group.add(t),this.farmV.set(e.id,t)}ripe(e){return e.at?Math.min(1,(Date.now()-e.at)/24e4):0}*around(e,t,n){let r=Math.floor((e-n)/h2),i=Math.floor((e+n)/h2),a=Math.floor((t-n)/h2),o=Math.floor((t+n)/h2);for(let e=a;e<=o;e++)for(let t=r;t<=i;t++){let n=this.cells.get(t+`,`+e);if(n)for(let e of n)yield e}}near(e,t,n){for(let r of this.around(e,t,n))if(Math.hypot(r.x-e,r.z-t)<n)return!0;return!1}ground(e,t,n,r=.55){let i=-1e9;for(let a of this.around(e,t,2.4)){let o=b2(a.t),s=e-a.x,c=t-a.z,l=Math.cos(a.r),u=Math.sin(a.r),d=s*l-c*u,f=s*u+c*l;if(o===`b_merdiven`||o===`b_cati`){if(Math.abs(d)<1.5&&Math.abs(f)<1.55){let e=a.y+(o===`b_cati`?.1:0)+3*S2((1.5-f)/3);e<=n+.75&&e>i&&(i=e)}continue}let p=y2[o];if(p){for(let e of p)if(Math.abs(d-e[0])<e[3]+.12&&Math.abs(f-e[2])<e[5]+.12){let t=a.y+e[1]+e[4];t<=n+r&&t>i&&(i=t)}}}return i}push(e,t,n,r=1.6){for(let i of this.around(e.x,e.z,2.6)){let a=b2(i.t),o=y2[a];if(!o)continue;let s=Math.cos(i.r),c=Math.sin(i.r);for(let a of o){if(t>i.y+a[1]+a[4]-.5||t+r<i.y+a[1]-a[4])continue;let o=e.x-i.x,l=e.z-i.z,u=o*s-l*c-a[0],d=o*c+l*s-a[2],f=S2(u,-a[3],a[3]),p=S2(d,-a[5],a[5]),m=u-f,h=d-p,g=Math.hypot(m,h);if(!(g>=n)){if(g>1e-4){let e=(n-g)/g;m*=e,h*=e}else{let e=a[3]-Math.abs(u)+n,t=a[5]-Math.abs(d)+n;e<t?(m=Math.sign(u||1)*e,h=0):(h=Math.sign(d||1)*t,m=0)}e.x+=m*s+h*c,e.z+=-m*c+h*s,e.hit=i}}if(a===`b_kapi`&&!i.open&&t<i.y+2.2&&t>i.y-1.5){let t=e.x-i.x,r=e.z-i.z,a=t*s-r*c,o=t*c+r*s;if(Math.abs(a)<.72&&Math.abs(o)<n+.1){let t=Math.sign(o||1)*(n+.1)-o;e.x+=t*c,e.z+=t*s}}}}inside(e,t,n){for(let r of this.around(e,n,2.2)){let i=y2[b2(r.t)];if(!i||r.t===`s_ates`)continue;let a=Math.cos(r.r),o=Math.sin(r.r),s=e-r.x,c=n-r.z,l=s*a-c*o,u=s*o+c*a;for(let e of i)if(Math.abs(l-e[0])<e[3]&&Math.abs(u-e[2])<e[5]+.1&&Math.abs(t-r.y-e[1])<e[4])return!0}return!1}station(e,t,n){let r=new Set([`el`]);for(let i of this.around(e,t,5)){let a=$[i.t].stn;a&&Math.hypot(i.x-e,i.z-t)<4.5&&Math.abs(i.y-n)<4&&r.add(a)}return r}select(e){if(this.sel=e,this.gh&&=(this.g.scene.remove(this.gh),null),!e)return;let t=new K(X.models.geometry(e),new fl({transparent:!0,depthWrite:!1,uniforms:{uTime:Y.uTime,uOk:{value:1}},vertexShader:`varying vec3 n,v,w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,v,w;uniform float uTime,uOk;void main(){float f=pow(1.-abs(dot(n,v)),2.);float s=.5+.5*sin(w.y*22.-uTime*5.);vec3 c=mix(vec3(1.,.25,.12),vec3(.2,1.,.78),uOk);gl_FragColor=vec4(c*(.55+f*1.6+s*.2),.28+f*.55+s*.08);}`}));t.renderOrder=6,this.gh=t,this.g.scene.add(t)}place(e,t){let n=this.sel,r=$[n],i=this.g,a=r.sn,o=e.x+t.x*(a===`serbest`?2.2:3),s=e.z+t.z*(a===`serbest`?2.2:3),c,l=this.rot*(a===`serbest`?g2/2:g2),u=!0,d=[...this.around(o,s,8)];if(a===`serbest`)(c=Math.max(this.ground(o,s,e.y+.4,1),i.W.height(o,s)))<.1&&(u=!1),b2(n)===`b_cit`&&(o=Math.round(o*2)/2,s=Math.round(s*2)/2);else{let n=null,r=9;for(let t of d){let i=$[t.t].sn;if(i===`serbest`)continue;let a=Math.hypot(t.x-o,t.z-s)+Math.abs(t.y-e.y)*.5;a<r&&i===`temel`&&(r=a,n=t)}if(!n){for(let e of d)if($[e.t].sn!==`serbest`){n=e;break}}let f=n?{x:n.gx??n.x,z:n.gz??n.z,y:n.gy??n.y}:null,p=f||{x:Math.round(o),z:Math.round(s),y:null},m=p.x+Math.round((o-p.x)/3)*3,h=p.z+Math.round((s-p.z)/3)*3,g=p.y;if(g===null){g=-1e9;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])g=Math.max(g,i.W.height(m+e*1.4,h+t*1.4));g+=.12}let _=f?Math.max(0,Math.round((e.y-g+(a===`cati`?3:.2)+(t.y||0)*3)/3)):0;if(a===`temel`)c=g+_*3,o=m,s=h,l=0;else if(a===`duvar`){let e=o-m,t=s-h;if(Math.abs(e)>Math.abs(t)?(o=m+Math.sign(e||1)*1.5,s=h,l=g2):(o=m,s=h+Math.sign(t||1)*1.5,l=0),this.rot&1){let e=this.rot%4;[o,s,l]=[[m,h+1.5,0],[m+1.5,h,g2],[m,h-1.5,0],[m-1.5,h,g2]][e]}c=g+_*3+.08}else o=m,s=h,c=g+_*3+.08-(a===`cati`&&_===0?-3:0),a===`cati`&&_>0&&(c=g+_*3+.08),l+=Math.round(Math.atan2(-t.x,-t.z)/g2)*g2;this._g=[p.x,p.z,g],i.W.height(m,h)-c>1.6&&(u=!1),c-i.W.height(m,h)>16&&(u=!1)}for(let e of d)Math.hypot(e.x-o,e.z-s)<(a===`serbest`?.7:.4)&&Math.abs(e.y-c)<.6&&a===`serbest`==($[e.t].sn===`serbest`)&&(a!==`duvar`||$[e.t].sn===`duvar`)&&(u=!1);(i.W.arena(o,s)>.25||i.ctx)&&(u=!1);for(let e of i.pois)Math.hypot(e.x-o,e.z-s)<7&&(u=!1);return{x:+o.toFixed(2),y:+c.toFixed(2),z:+s.toFixed(2),r:+l.toFixed(3),ok:u,g:a===`serbest`?null:this._g}}preview(e,t){let n=this.cur=this.place(e,t);return this.gh.position.set(n.x,n.y+.01,n.z),this.gh.rotation.y=n.r,this.gh.material.uniforms.uOk.value=+!!n.ok,n}update(e,t){this.flush();for(let[t,n]of this.doors){let r=this.items.get(t).open?1.75:0;n.userData.m.rotation.y+=(r-n.userData.m.rotation.y)*Math.min(1,e*9)}for(let[e,t]of this.farmV){let n=this.ripe(this.items.get(e));t.visible=n>.02,t.children.forEach(e=>e.scale.setScalar(.35+n*1.05))}if(this.lt=(this.lt||0)-e,this.lt<0){this.lt=.4;let e=[];for(let n of this.around(t.x,t.z,26))$[n.t].light&&e.push([Math.hypot(n.x-t.x,n.z-t.z),n]);e.sort((e,t)=>e[0]-t[0]),this.ln=e.slice(0,4).map(e=>e[1])}let n=.35+this.g.sky.night*.65;this.lights.forEach((t,r)=>{let i=this.ln?.[r];i?(t.position.set(i.x,i.y+(i.t===`s_mesale`?1.8:1.1),i.z),t.color.set($[i.t].light),t.intensity+=(22*n*(.88+Math.sin(performance.now()*.013+r*9)*.07+Math.sin(performance.now()*.031+r)*.05)-t.intensity)*Math.min(1,e*6)):t.intensity*=1-Math.min(1,e*6)});for(let t of this.ln||[])Math.random()<e*9&&$[t.t].light!==`#5fffd0`&&this.g.fx.emit({x:t.x+(Math.random()-.5)*.3,y:t.y+(t.t===`s_mesale`?1.85:.35),z:t.z+(Math.random()-.5)*.3,vy:1.4,s:.16,s1:.02,l:.8,c:`#ff9a3a`,k:2.6,d:.97})}},S2=(e,t=0,n=1)=>e<t?t:e>n?n:e,C2=new B,w2=new B,T2=(e,t=0,n=1)=>e<t?t:e>n?n:e,E2=(e,t)=>e+Math.random()*(t-e),e4=(e,t)=>e+Math.floor(Math.random()*(t-e+1)),t4={axe:`Balta`,pick:`Kazma`},n4=[`Taş`,`Demir`,`Buz`,`Prizma`],r4=(e,t)=>{let n={name:e,look:t,lv:1,xp:0,sp:0,sk:{},inv:Array(32).fill(null),hot:0,eq:{armor:null,helm:null,glide:null,pet:null},food:85,water:85,q:0,qp:[],ws:{},beaten:{},loot:{},fog:``,pos:null,bed:null,stat:{t:0,m:0,b:0,d:0}},r=ty[t.kok]||ty[0];for(let e in r.give)ay(n.inv,e,r.give[e]);return ay(n.inv,`meyve`,4),n},i4=class{constructor(e,t,n,r,i){Object.assign(this,{eng:e,dc:t,audio:n,input:r,ui:i}),this.scene=e.scene,this.W=X.world,this.models=X.models,this.q={get tier(){return e.tier}},this.t=0,this.mobs=new Map,this.rem=new Map,this.boss=null,this.ctx=null,this.net=null,this.isHost=!0,this.locked=!1,this.fxHurt=0,this.stop=0,this.cine=0,this.focus=new B,this.pois=[],this.near=null,this.phantom=0,this.worldD={gone:{},chests:{},open:{}};let a=this.scene;this.terrain=new T1(this.W,e.q),a.add(this.terrain.group),this.sky=new a0(a,this.W),this.props=new T0(this.W,e,a),this.grass=new E0(this.W,e,a),a.environment=function(e){let t=new hi,n=new fl({side:1,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;${g_}void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(vec3(.62,.78,.8),vec3(.16,.42,.66),clamp(h*1.4,0.,1.));c=mix(c,vec3(.16,.15,.1),smoothstep(.02,-.2,h));float s=max(dot(n,normalize(vec3(.5,.62,.4))),0.);c+=vec3(1.,.86,.6)*(pow(s,24.)*3.+pow(s,3.)*.35);c+=vec3(.5)*smoothstep(.55,.7,vn2(n.xz/(abs(h)+.3)*2.))*step(0.,h);gl_FragColor=vec4(c,1.);}`});t.add(new K(new rl(10,24,16),n));let r=new xf(e),i=r.fromScene(t,.02).texture;return r.dispose(),i}(e.r),a.environmentIntensity=.35,this.fx=new sv(this),this.weather=new cv(this),this.build=new x2(this),this.makePois(),this.props.avoid=(e,t)=>this.avoid(e,t),this.props.bakeImpostors(e.r),t.blockFn=(e,t,n)=>this.camBlock(e,t,n),t.onShift=e=>this.onShift(e),this.shiftT=0,this.active=!1}get flat(){return this.dc.mode===`2d`}hdist(e,t,n,r){let i=e-n,a=t-r;if(this.flat){let e=this.dc.fwd,t=this.dc.right;return Math.abs(i*e.x+a*e.z)<14?Math.abs(i*t.x+a*t.z):Math.hypot(i,a)}return Math.hypot(i,a)}groundAt(e,t,n){if(this.ctx)return this.ctx.surface(e,t,n??99,.6).y;let r=this.W.height(e,t);return n===void 0?r:Math.max(r,this.build.ground(e,t,n))}surface(e,t,n,r){if(this.ctx)return this.ctx.surface(e,t,n,r);let i=this.W.height(e,t),a,o=this.build.ground(e,t,n,r);o>i&&(i=o),this.active&&this.props.each(e,t,3,a=>{let o=o0[a.t];if(!o.r||o.tool===`axe`&&o.big)return;let s=X.models.geometry(o.m).boundingBox,c=a.y+s.max.y*a.s*.86;c>i&&c<=n+r&&Math.hypot(a.x-e,a.z-t)<o.r*a.s*.8&&(i=c)});for(let o of this.isl){let s=o.x-e,c=o.z-t;if(s*s+c*c>900)continue;let l=this.flat,u=this.dc.fwd,d=this.dc.right;for(let s of o.steps){if(s.gh&&!l)continue;let o=s.y;if(o<i||o>n+r)continue;let c=s.x-e,f=s.z-t;if(l){let e=c*u.x+f*u.z;Math.abs(c*d.x+f*d.z)<s.r+.15&&Math.abs(e)<14&&(i=o,a=e)}else Math.hypot(c,f)<s.r&&(i=o)}}return{y:i,snap:a}}collide(e,t,n,r,i){let a={x:e,z:t,hit:null};if(this.ctx)return this.ctx.push(a,n,r),a;this.flat||this.props.each(e,t,3.4,e=>{let t=o0[e.t];if(!t.r)return;let i=t.tool===`axe`&&t.big?99:X.models.geometry(t.m).boundingBox.max.y*e.s*.86;if(n>e.y+i-.45)return;let o=t.r*e.s*(t.tool===`axe`?.8:.9)+r,s=a.x-e.x,c=a.z-e.z,l=Math.hypot(s,c);l<o&&l>1e-4&&(a.x=e.x+s/l*o,a.z=e.z+c/l*o)}),this.build.push(a,n,r);for(let e of this.solids){let t=a.x-e[0],i=a.z-e[1],o=Math.hypot(t,i),s=e[2]+r;o<s&&o>1e-4&&!this.flat&&Math.abs(n-e[3])<5&&!(e[4]&&this.boss)&&(a.x=e[0]+t/o*s,a.z=e[1]+i/o*s)}if(!i&&this.boss&&this.boss.st!==`olum`&&!this.flat&&!s2[this.boss.id].free&&this.boss.fly<2){let e=this.boss,t=a.x-e.x,n=a.z-e.z,i=Math.hypot(t,n),o=e.r*.75+r;i<o&&i>1e-4&&(a.x=e.x+t/i*o,a.z=e.z+n/i*o)}return a}camBlock(e,t,n){if(this.ctx)return n;for(let r=1;r<n+.4;r+=.45){let n=e.x+t.x*r,i=e.y+t.y*r,a=e.z+t.z*r;if(this.W.height(n,a)+.3>i||r>1.2&&this.build.inside(n,i,a))return Math.max(.9,r-.5)}return n}avoid(e,t){let n=this.clearing;if(n){let r=e-n.x,i=t-n.z,a=r*n.fx+i*n.fz;if(r*r+i*i<200||a>0&&a<230&&Math.abs(r*n.fz-i*n.fx)<9+a*.5)return!0}for(let n of this.pois){let r=n.t===`sandik`?3:n.t===`yol`?4.5:n.t===`ada`?0:8.5;if(Math.abs(n.x-e)<r&&Math.hypot(n.x-e,n.z-t)<r)return!0}return!1}players(){let e=this.player&&!this.ctx?[this.player]:[];for(let t of this.rem.values())t.away||e.push(t);return e.length?e:this.player?[this.player]:[]}updraft(e,t,n){return this.ctx?.updraft?.(e,t,n)||0}assist(e,t=-.2,n){let r=this.player,i=this.dc,a=this.flat,o=Math.sin(r.ry),s=Math.cos(r.ry);n&&i.mode===`3d`&&(o=i.fwd.x,s=i.fwd.z);let c=null,l=1e9,u=(n,i,u,d,f,p=1)=>{let m=i-r.x,h=u-r.z,g=this.hdist(i,u,r.x,r.z)-d;if(g>e)return;let _=a?1:(m*o+h*s)/(Math.hypot(m,h)||1);if(_<t&&g>1.2)return;let v=(g+1)*(2-_)*p;v<l&&(l=v,c={x:i,z:u,y:n.y??0,h:f,vx:n.v?Math.sin(n.ry)*n.v:0,vz:n.v?Math.cos(n.ry)*n.v:0,o:n})};for(let e of this.mobs.values())e.dead||u(e,e.x,e.z,e.r,.7*e.s);let d=this.boss;return d&&d.st!==`olum`&&d.hide<.6&&u({y:d.hd?d.hd.y-1:d.root.position.y,v:d.v,ry:d.ry},d.hx??d.x,d.hz??d.z,d.r,d.hd?1:d.id===`kharzul`?0:1.9*d.s,.8),c||n||this.ctx||this.props.each(r.x,r.z,e,e=>{let t=o0[e.t];t.hp>1&&t.r&&u(e,e.x,e.z,t.r*e.s,1,1.6)}),c}makePois(){let e=this.W,t=this.pois=[];this.solids=[],this.isl=[],e.poi.forEach((n,r)=>{let i={...n,i:r,bi:n1.indexOf(n.b),y:e.height(n.x,n.z)};if(t.push(i),i.t===`portal`){let e=Math.cos(i.r),t=Math.sin(i.r);for(let n of[-2.9,2.9])this.solids.push([i.x+e*n,i.z-t*n,.85,i.y])}if(i.t===`kamp`&&(i.tents=[0,1,2].map(e=>{let t=i.r+e*2.1,n=i.x+Math.cos(t)*5.4,r=i.z+Math.sin(t)*5.4;return this.solids.push([n,r,1.6,i.y]),[n,r,Math.atan2(i.x-n,i.z-r)]})),i.t===`harabe`&&(i.cols=[0,1,2,3,4].map(e=>{let t=i.r+e*1.257,n=i.x+Math.cos(t)*5.6,r=i.z+Math.sin(t)*5.6;return e&&this.solids.push([n,r,.7,i.y]),[n,r,t,e]})),i.t===`ada`){let t=Math.max(i.y,0)+10.5;i.iy=t,i.steps=[{x:i.x,z:i.z,y:t,r:2.6}];for(let t=0;t<7;t++)for(let[n,r]of[[1,1],[-1,-1]]){let a=15-t*1.95;i.steps.push({x:i.x+n*a,z:i.z+r*a,y:Math.max(e.height(i.x+n*15,i.z+r*15),e.height(i.x,i.z))*0+i.y+1.1+t*1.42,r:.8,gh:1})}this.isl.push(i)}}),e.waystones.forEach((n,r)=>{let i={...n,t:`yol`,y:e.height(n.x,n.z),i:500+r,bi:e.biome(n.x,n.z)};t.push(i),this.solids.push([i.x,i.z,1,i.y])}),Sv.forEach((n,r)=>{let i=e.arenas[n.id],a={t:`sunak`,i:600+r,b:n1[r],bi:r,x:i[0],z:i[1],y:e.height(i[0],i[1]),rad:i[2],id:n.id};t.push(a),this.solids.push([a.x,a.z,2.6,a.y,1])})}portalDisc(e,t,n,r,i,a){let o=new K(this._pg||=new wc(2.35,48),new fl({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:Y.uTime,c:{value:new W(a)}},vertexShader:`varying vec2 p;void main(){p=position.xy/2.35;vec3 q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,fragmentShader:`varying vec2 p;uniform float uTime;uniform vec3 c;float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float r=length(p),a=atan(p.y,p.x);float s=a+4.5/(r+.35)-uTime*1.5;float v=n(vec2(cos(s)*2.2+3.,sin(s)*2.2+r*4.-uTime))*.65+n(vec2(s*2.,r*9.+uTime*2.))*.35;float e=smoothstep(1.,.86,r);float rim=smoothstep(.2,.0,abs(r-.9));vec3 k=mix(vec3(.01,.05,.07),c*1.6,pow(v,1.8)*1.5)+c*rim*2.2+vec3(1.,.7,.35)*pow(v,7.)*4.;gl_FragColor=vec4(k,e*.95);}`}));return o.position.set(e,t+2.95*i,n),o.rotation.y=r,o.scale.setScalar(i),o.renderOrder=4,o}poiMesh(e){let t=e.g=new si,n=e=>{let n=new K(X.models.geometry(e),this.fx.modelMat(e));return n.castShadow=n.receiveShadow=!0,t.add(n),n},r=(e,t,r,i,a=0,o=1)=>{let s=n(e);return s.position.set(t,this.W.height(t,r)+a,r),s.rotation.y=i,s.scale.setScalar(o),s};if(e.bi>=0&&xv[e.bi],e.t===`portal`&&(r(`p_portal`,e.x,e.z,e.r),t.add(e.disc=this.portalDisc(e.x,e.y,e.z,e.r,1,nv[e.bi].g))),e.t===`yol`&&(e.st=r(`p_yoltasi`,e.x,e.z,e.i)),e.t===`sunak`){e.al=r(`p_sunak`,e.x,e.z,0);for(let t=0;t<8;t++){let n=t/8*6.283+.2,i=e.rad-1;r(`p_sutun`,e.x+Math.cos(n)*i,e.z+Math.sin(n)*i,n,-.3,1+o1(t,e.i)*.5)}}if(e.t===`kamp`){for(let t of e.tents)r(`p_cadir`,t[0],t[1],t[2]);r(`s_ates`,e.x,e.z,0),r(`s_mesale`,e.x+2.4,e.z-2.4,0),e.chest=r(`s_sandik`,e.x-2.6,e.z+1.5,e.r)}if(e.t===`harabe`){for(let t of e.cols)r(t[3]?`p_sutun`:`p_kemer`,t[0],t[1],t[3]?t[2]:-t[2]+Math.PI/2,-.1-t[3]%2*.9);e.chest=r(`s_sandik`,e.x,e.z,e.r)}if(e.t===`sandik`&&(e.chest=r(`s_sandik`,e.x,e.z,e.r)),e.t===`ada`){let r=n(`p_ada`);r.position.set(e.x,e.iy-.12,e.z),r.rotation.y=e.i,e.gm=m1({detail:X.models.geometry(`p_blok`).userData.detail,tint:`#8fffe0`,glowK:2.5,transparent:!0,opacity:.2,rimK:2,rim:`#5fffd8`,key:`gh`});for(let n of e.steps)if(n.gh){let r=new K(X.models.geometry(`p_blok`),e.gm);r.scale.set(1.5,.5,1.5),r.position.set(n.x,n.y-.25,n.z),r.castShadow=!1,t.add(r)}e.chest=n(`s_sandik`),e.chest.position.set(e.x,e.iy,e.z)}this.scene.add(t)}chestOk(e){let t=this.worldD.open[e.i];return!t||Date.now()>t}poiTick(e){let t=this.player;if(this.poiT=(this.poiT||0)-e,this.poiT<0){this.poiT=.5;for(let e of this.pois){let n=Math.hypot(e.x-this.dc.focus.x,e.z-this.dc.focus.z);if(n<230&&!e.g&&!this.ctx?this.poiMesh(e):(n>270||this.ctx)&&e.g&&(this.scene.remove(e.g),e.g=null,e.disc&&=null),e.t===`kamp`&&n<60&&this.isHost&&!this.ctx&&!this.boss&&this.chestOk(e)&&!e.sp&&Math.hypot(t.x-e.x,t.z-e.z)>22){e.sp=1;let t=f2.filter(t=>ey[t].b.includes(e.bi)&&ey[t].ai===`av`);if(t.length)for(let n=0;n<3;n++){let r=new m2(this,t[n%t.length],e.x+Math.cos(n*2.1)*4,e.z+Math.sin(n*2.1)*4);r.camp=e.i,this.mobs.set(r.id,r)}}n>160&&(e.sp=0)}}this.phantom+=(+!!this.flat-this.phantom)*Math.min(1,e*4);for(let e of this.isl)e.gm&&(e.gm.opacity=.1+.06*Math.sin(this.t*2)+this.phantom*.84);for(let n of this.pois)if(n.g){if(n.t===`yol`&&Math.random()<e*(t?.C.ws[n.id]?12:3)&&this.fx.emit({x:n.x+E2(-.8,.8),y:n.y+E2(1,3.4),z:n.z+E2(-.8,.8),vy:.8,s:.09,l:1.4,c:t?.C.ws[n.id]?`#5fffd8`:`#8aa`,k:2}),n.t===`kamp`&&Math.random()<e*14&&this.fx.emit({x:n.x+E2(-.2,.2),y:n.y+.35,z:n.z+E2(-.2,.2),vy:1.5,s:.2,l:.8,c:`#ff9a3a`,k:2.6}),n.chest&&this.chestOk(n)&&Math.random()<e*4&&this.fx.emit({x:n.chest.position.x+E2(-.4,.4),y:n.chest.position.y+.7,z:n.chest.position.z+E2(-.3,.3),vy:.7,s:.07,l:1.2,c:`#ffd76a`,k:3}),n.t===`sunak`){let t=this.boss?.i===n.bi?4.5:0;if(n.al.position.y+=(n.y-t-n.al.position.y)*Math.min(1,e*1.5),!t&&Math.random()<e*16){let e=Math.random()*6.28;this.fx.emit({x:n.x+Math.cos(e)*2.6,y:n.y+E2(.2,1),z:n.z+Math.sin(e)*2.6,vy:1.8,s:.12,l:1.8,c:xv[n.bi],k:2.2})}}n.chest&&(n.chest.rotation.x=0)}}openLoot(e){this.worldD.open[e.i]=Date.now()+216e5,this.net?.ev({k:`ac`,i:e.i});let t=this.player,n=[0,1,2,2,1,2,3][e.bi<0?0:e.bi],r=e.t!==`sandik`;this.audio.sfx(`sandik`,1),this.fx.burst(e.chest.position.x,e.chest.position.y+.7,e.chest.position.z,34,{c:`#ffd76a`,k:3,sp:4,s:.09,up:1.4,g:4}),t.av.play(`gather`,.6);let i=[[`meyve`,3,6],[`ok`,8,16],[[`kulceB`,`kulceD`,`kristalB`,`kristalP`][n],2,4],[`iksirC`,1,2]];r&&i.push([`parca`,1,e.t===`ada`?3:1],[[`cevherD`,`kristalK`,`kristalP`,`kulceP`][n],1,3]),Math.random()<.3&&i.push([[`iksirD`,`iksirS`,`torch`][e4(0,2)],1,2]),e.t===`ada`&&i.push([`kulceP`,1,2]);for(let[e,n,r]of i)t.gain(e,e4(n,r));t.xp(r?45:20),this.C.stat.c=(this.C.stat.c||0)+1}scan(){let e=this.player,t=null,n=1e9,r=(e,r,i=1)=>{(e*=i)<n&&(n=e,t={...r,d:e})};if(e.dead||this.locked||this.build.sel||this.ctx)return this.near=null;let i=this.flat,a=(t,n)=>this.hdist(t,n,e.x,e.z);for(let t of this.pois){if(Math.abs(t.x-e.x)>24||Math.abs(t.z-e.z)>24)continue;let n=a(t.x,t.z);if(t.t===`portal`&&n<4&&r(n,{l:nv[t.bi].ad+` Diyarına gir`,ic:`portal`,f:()=>this.enterRealm(t.bi)},.5),t.t===`yol`&&n<3.6&&r(n,e.C.ws[t.id]?{l:`Yol Taşı: Işınlan`,ic:`harita`,f:()=>this.ui.open(`harita`)}:{l:t.ad+` yol taşını uyandır`,ic:`yol`,f:()=>this.wake(t)},.6),t.t===`sunak`&&n<5.4&&!this.boss){let i=oy(e.C.inv,`anahtar`+t.bi);r(n,{l:i?Sv[t.bi].ad+` uyandır`:Sv[t.bi].ad+` Çağrısı gerekli`,ic:`boss`,bad:!i,f:()=>i?this.summonBoss(t.bi):this.ui.toast(Sv[t.bi].ad+` Çağrısı üretmelisin`,`uyari`)},.5)}if(t.chest){let n=t.chest.position,i=a(n.x,n.z);if(i<2.4&&Math.abs(n.y-e.y)<2&&this.chestOk(t)){let e=t.t===`kamp`&&[...this.mobs.values()].some(e=>e.camp===t.i&&!e.dead);r(i,{l:e?`Kamp korunuyor`:`Sandığı aç`,ic:`sandik`,bad:e,f:()=>e?this.ui.toast(`Önce muhafızları yen`,`uyari`):this.openLoot(t)},.7)}}}for(let t of this.build.around(e.x,e.z,3.2)){let n=a(t.x,t.z),i=$[t.t];if(!(Math.abs(t.y-e.y)>2.2)){if(i.stn&&n<2.6&&r(n,{l:i.ad,ic:`uretim`,f:()=>this.ui.open(`uretim`,i.stn)}),i.chest&&n<2.3&&r(n,{l:`Sandık`,ic:`sandik`,f:()=>this.ui.open(`sandik`,t.id)},.9),i.bed&&n<2.4&&r(n,{l:this.sky.night>.4?`Uyu`:`Doğuş noktası yap`,ic:`yatak`,f:()=>this.sleep(t)},.9),i.farm&&n<2.2){let e=this.build.ripe(t);r(n,e>=1?{l:`Hasat et`,ic:`yaprak`,f:()=>this.harvest(t)}:{l:`Ekin büyüyor %${e*100|0}`,ic:`yaprak`,bad:1,f(){}},.9)}i.door&&n<2.4&&r(n,{l:t.open?`Kapıyı kapat`:`Kapıyı aç`,ic:`kapi`,f:()=>{t.open=!t.open,this.audio.sfx(`kur`,.5,.7),this.net?.ev({k:`kapi`,id:t.id,o:t.open})}},.8)}}if(this.props.each(e.x,e.z,i?14:2.4,t=>{let n=o0[t.t];if(!n.pick)return;let o=a(t.x,t.z);o<2.2&&Math.abs(t.y-e.y)<3&&r(o,{l:n.ad+` topla`,ic:`el`,f:()=>this.pick(i)},1.1)}),!t&&e.y<1.6&&e.C.water<99){let t=this.W,n=Math.sin(e.ry),i=Math.cos(e.ry);(t.height(e.x+n*1.6,e.z+i*1.6)<-.1||e.swim)&&r(2,{l:(oy(e.C.inv,`su`),`Su iç`),ic:`su`,f:()=>{e.C.water=Math.min(100,e.C.water+34),e.av.play(`gather`,.6),this.audio.sfx(`ic`)}})}this.near=t}pick(e){let t=this.player,n=[];this.props.each(t.x,t.z,e?14:2.6,e=>{o0[e.t].pick&&this.hdist(e.x,e.z,t.x,t.z)<2.6&&n.push(e)}),t.av.play(`gather`,.45),t.at=.3,this.audio.sfx(`topla`,.7);for(let r of e?n:n.sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z)).slice(0,1))this.harvestProp(r,12)}harvestProp(e,t){let n=o0[e.t],r=this.player,i=t*6e4;this.props.setGone(e.id,Date.now()+i),this.worldD.gone[e.id]=Date.now()+i,this.net?.gone(e.id,i);for(let[e,t,i]of n.drop){let a=e4(t,i);a&&r.gain(e,a*(r.C.look.kok===0&&n.pick?2:1))}n.hp>1&&r.xp(3+(n.lv||0)*4+(n.ore?3:0)),this.fx.burst(e.x,e.y+.6,e.z,8,{t:n.pick?4:2,c:n.pick?`#8fd14f`:n.tool===`pick`?`#a8a49c`:`#a06a3a`,sp:3,s:.12,g:9,up:.8})}hitProp(e,t){let n=o0[e.t],r=t?.tool===n.tool,i=this.player,a=Math.max(e.y+.6,Math.min(i.y+1.1,e.y+1.6)),o=Math.hypot(i.x-e.x,i.z-e.z)||1,s=e.x+(i.x-e.x)/o*n.r*e.s,c=e.z+(i.z-e.z)/o*n.r*e.s;if(this.audio.sfx(n.tool===`axe`?`odun`:`tasv`,.8,1,e),this.fx.burst(s,a,c,7,{t:2,c:n.tool===`axe`?`#b98350`:n.ore||`#a8a49c`,sp:3.4,s:.08,g:12,up:.6}),n.lv&&(!r||t.lv<n.lv))return this.ui.toast(`${n4[n.lv]} ${t4[n.tool]} gerekli`,`uyari`),!0;let l=r?t.pw:t?.k===`tool`?7:t?.k===`weapon`?6:5,u=(this.props.dmg.get(e.id)??e.hp)-l;if(this.props.dmg.set(e.id,u),this.fx.text(s,a+.5,c,l,`is`),this.ui.target(n.ad,Math.max(0,u/e.hp)),n.ore&&this.fx.burst(s,a,c,4,{c:n.ore,k:2.5,sp:2.5,s:.07,g:5}),u<=0){if(this.props.dmg.delete(e.id),n.big&&n.tool===`axe`){let t=Math.atan2(e.x-i.x,e.z-i.z);this.fx.topple(e,Math.sin(t),Math.cos(t),n),this.audio.sfx(`devril`,.9,1,e)}else this.fx.burst(e.x,e.y+.7,e.z,18,{t:2,c:n.ore||`#a8a49c`,sp:5,s:.2,g:13,up:1}),this.fx.dust(e.x,e.y+.4,e.z,8),this.audio.sfx(`kaya`,.8,1,e);this.harvestProp(e,25)}return!0}harvest(e){e.at=Date.now(),this.player.gain(`bugday`,e4(4,7)),this.player.gain(`tohum`,e4(1,2)),this.player.av.play(`gather`,.5),this.audio.sfx(`topla`),this.player.xp(8),this.net?.ev({k:`ek`,id:e.id})}sleep(e){let t=this.C;if(t.bed=[e.x,e.z,e.y],this.ui.toast(`Doğuş noktan bu yatak`,`iyi`),this.sky.night>.4){if(this.rem.size){this.ui.toast(`Herkes çevrimiçiyken gece atlanmaz`,`uyari`);return}this.ui.fade(()=>{this.sky.time=.27,this.player.hp=this.player.maxHp,t.food=Math.max(10,t.food-12),t.water=Math.max(10,t.water-14)})}}wake(e){let t=this.C;t.ws[e.id]=1,this.audio.sfx(`yoltasi`),this.fx.ring(e.x,e.y,e.z,12,`#5fffd8`,1.2),this.fx.beam(C2.set(e.x,e.y+3,e.z),w2.set(e.x,e.y+60,e.z),`#5fffd8`,1.2,1.6),this.shake(.4),this.ui.banner(e.ad,`Yol taşı uyandı`),this.quest(`yoltasi`,e.id,1),this.player.xp(35),this.save()}travel(e){let t=this.pois.find(t=>t.t===`yol`&&t.id===e);return!t||!this.C.ws[e]||this.boss||this.ctx?!1:(this.audio.sfx(`portal`),this.ui.fade(()=>{this.player.tp(t.x+2.4,t.z+2.4),this.warm()}),!0)}craft(e,t=1){let n=this.player;if(!this.build.station(n.x,n.z,n.y).has(e.st))return this.ui.toast(`Yakında uygun istasyon yok`,`uyari`);let r=0;for(;r<t&&ly(n.C.inv,e.i);r++);return r?(n.gain(e.o,e.n*r),n.xp(4*r),this.quest(`uret`,e.o,r),this.audio.sfx(`uret`),!0):(this.audio.sfx(`hata`),!1)}equip(e){let t=this.C,n=t.inv[e],r=n&&$[n.id],i=r&&{armor:`armor`,helm:`helm`,glide:`glide`,pet:`pet`}[r.k];if(!i)return!1;let a=t.eq[i];return t.eq[i]=n.id,t.inv[e]=a?{id:a,n:1}:null,this.audio.sfx(`esya`),this.player.recalc(),i===`pet`&&this.setPet(),this.ui.inv(),!0}unequip(e){let t=this.C;if(t.eq[e]){if(ay(t.inv,t.eq[e],1))return this.ui.toast(`Çanta dolu`,`uyari`);t.eq[e]=null,this.player.recalc(),e===`pet`&&this.setPet(),this.audio.sfx(`esya`),this.ui.inv()}}setPet(){this.pet?.dispose(),this.pet=null;let e=this.C.eq.pet;e&&(this.pet=new c2(this,$[e].pet,this.player))}tryPlace(){let e=this.build,t=e.cur,n=$[e.sel],r=this.player;if(r.at>0)return;if(!t?.ok){this.audio.sfx(`hata`),this.ui.toast(`Buraya kurulamaz`,`uyari`);return}if(!ly(r.C.inv,n.c)){this.audio.sfx(`hata`),this.ui.toast(`Malzeme yetersiz`,`uyari`);return}r.at=.25,r.av.play(`swing1`,.35);let i={id:(this.net?.me||`y`)+Date.now().toString(36)+(Math.random()*1296|0).toString(36),t:e.sel,x:t.x,y:t.y,z:t.z,r:t.r};t.g&&([i.gx,i.gz,i.gy]=t.g),n.farm&&(i.at=Date.now()),e.add(i),this.clearUnder(i),this.net?.ev({k:`b+`,o:i}),this.quest(`kur`,i.t,1),r.xp(2),this.ui.inv()}clearUnder(e){let t=$[e.t].sn===`serbest`?1:2;this.props.each(e.x,e.z,t,e=>{this.props.gone.set(e.id,9e15),this.props.repack(e.id)})}dismantle(){let e=this.player,t=null,n=3.4;for(let r of this.build.around(e.x,e.z,4)){let i=Math.hypot(r.x-e.x-Math.sin(e.ry)*1.5,r.z-e.z-Math.cos(e.ry)*1.5)+Math.abs(r.y-e.y)*.4;i<n&&(n=i,t=r)}if(!t)return this.ui.toast(`Sökülecek yapı yok`,`uyari`);if(this.build.chests.get(t.id)?.some(Boolean))return this.ui.toast(`Sandık önce boşalmalı`,`uyari`);this.build.remove(t.id),this.net?.ev({k:`b-`,id:t.id});let r=$[t.t].c;for(let t in r)e.gain(t,Math.max(1,Math.floor(r[t]*.75)))}hurtPlayer(e,t,n,r,i){(!this.ctx||i?.realm)&&this.player.damage(e,t,n,r,i)&&this.net?.dirty()}shake(e,t){if(t&&this.player){let n=Math.hypot(t.x-this.player.x,t.z-this.player.z);e*=T2(1.3-n/45)}this.dc.addShake(e*(this.ui.set?.shake??1))}hitMob(e,t,n){let r=e.y+.9*e.s;this.fx.hit(e.x,r,e.z,`#ffd9a0`,n?1.6:1),this.fx.text(e.x,r+.8,e.z,Math.round(t)+(n?`!`:``),n?`krit`:`vur`),this.audio.sfx(n?`krit`:`vur`,.8,1,e),this.ui.target(e.T.ad,Math.max(0,(e.hp-t)/e.max)),this.isHost?e.hit(t,this.player.x,this.player.z):(e.hurt=1,this.net.hit(e.id,t))}hitBoss(e,t){let n=this.boss;if(!n)return;if(n.vul===0||n.st===`giris`){this.fx.text(n.hx??n.x,n.y+3,n.hz??n.z,`BAĞIŞIK`,`is`);return}let r=n.damage(e,t),i=this.player,a=n.hx??n.x,o=n.hz??n.z,s=Math.hypot(i.x-a,i.z-o)||1,c=a+(i.x-a)/s*n.r*.7,l=o+(i.z-o)/s*n.r*.7,u=i.y+1.4;this.fx.hit(c,u,l,n.c,t?2.2:1.4),this.fx.text(c,u+1,l,r+(t?`!`:``),t?`krit`:`vur`),this.audio.sfx(t?`krit`:`vur`,1),this.myDmg=(this.myDmg||0)+r,this.isHost||this.net.hit(`boss`,r)}arrow(e,t,n,r,i){return this.fx.shot({x:e.x,y:e.y,z:e.z,vx:t[0],vy:t[1],vz:t[2],g:6,model:`i_ok`,vr:1.5,face:1,r:.16,c:`#ffe6b0`,life:3,test:i?(e=>this.shotTest(e,n,r)):null,end:e=>this.fx.hit(e.x,e.y,e.z,`#ffe6b0`,.7)})}bolt(e,t,n,r,i){return this.fx.shot({x:e.x,y:e.y,z:e.z,vx:t[0],vy:t[1],vz:t[2],r:.24,c:`#4dffd8`,k:4,life:1.6,test:i?(e=>this.shotTest(e,n,r,1)):null,end:e=>{this.fx.boom(e.x,e.y,e.z,1.3,`#4dffd8`),this.audio.sfx(`kirik`,.5,1.2,e)}})}shotTest(e,t,n,r){for(let i of this.mobs.values())if(!i.dead&&this.hdist(e.x,e.z,i.x,i.z)<i.r+(r?.7:.35)&&e.y>i.y-.2&&e.y<i.y+2.4*i.s+.4)return this.hitMob(i,t,n),!0;let i=this.boss;if(i&&i.st!==`olum`&&i.hide<.6){let r=i.hx??i.x,a=i.hz??i.z,o=i.hd?i.hd.y:i.root.position.y+(i.id===`kharzul`?0:1.6*i.s);if(this.hdist(e.x,e.z,r,a)<i.r+.3&&Math.abs(e.y-o)<2*i.s)return this.hitBoss(t,n),!0}return!1}mobDied(e){let t=this.player;if(this.audio.sfx(`kukreme`,.22,1.9,e),this.fx.burst(e.x,e.y+.8,e.z,18,{c:`#5fffd8`,k:2,sp:3,s:.09,up:1,g:2}),!(this.ctx||t.dead||Math.hypot(e.x-t.x,e.z-t.z)>48)){for(let[n,r,i,a]of e.T.drop)if(Math.random()<(a||1)){let e=e4(r,i);e&&t.gain(n,e)}t.xp(e.T.xp),this.C.stat.m++,t.en=Math.min(t.maxEn,t.en+6)}}summon(e,t,n){this.isHost&&e.forEach((e,r)=>{let i=n()*6.28,a=new m2(this,e,t.x+Math.cos(i)*9,t.z+Math.sin(i)*9);a.anger=60,a.st=`kovala`,a.boss=1,this.mobs.set(a.id,a),this.fx.boom(a.x,a.y+1,a.z,1.6,t.c)})}shift(){let e=this.player,t=this.dc;if(e.dead||this.locked||this.ctx)return this.ctx&&this.ui.toast(`Diyarın boyutu değişmez`,`uyari`);if(t.top()?.id!==`boss`||t.top().mode!==`2d`){if(t.stack.some(e=>e.id===`kirma`))this.kir=0;else{if(e.en<35)return this.audio.sfx(`hata`),this.ui.toast(`Prizma enerjisi yetersiz`,`uyari`);e.en-=35,this.kir=6+e.sk(`p0`)*1.5,e.av.play(`cast`,.6),t.push(`kirma`,`2d`,{pri:8}),this.quest(`kirma`,`*`,1),this.C.stat.k=(this.C.stat.k||0)+1}}}onShift(e){if(this.shiftT=1,this.eng.fxu.uShiftDir.value*=-1,this.audio.sfx(`boyut`,.8,e===`2d`?1:e===`25d`?.85:1.2),this.ui.mode(e),this.dc.kick=.6,this.player){let e=this.player;this.fx.burst(e.x,e.y+1,e.z,30,{c:`#5fffd8`,k:3,sp:8,s:.1,l:.8}),setTimeout(()=>e.setPlane(),0),this.replane=1.2}}enterRealm(e){if(this.boss)return;let t=this.player;this.audio.sfx(`portal`),this.ret=[t.x,t.z,t.y],this.ui.fade(()=>{this.build.select(null);let n=Math.random()*1e9|0;this.setWorldVis(!1),this.ctx=new rv(this,e,n);let r=this.ctx;this.dc.pop(`kirma`),this.kir=0,this.sky.preset=r.preset,this.dc.push(`diyar`,r.kind,{pri:9,dur:.5,yaw:r.kind===`2d`?0:r.kind===`25d`?-Math.PI/4:void 0}),r.kind===`2d`&&(this.dc.yaw=0),t.tp(r.L.spawn[0],r.L.spawn[2],r.L.spawn[1]),this.net?.dirty()},()=>this.ui.banner(nv[e].ad,`Üç Boyut Parçası topla, çıkışa ulaş`))}leaveRealm(e){let t=this.ctx;t&&!t.out&&(t.out=1,this.audio.sfx(`portal`),this.ui.fade(()=>{t.dispose(),this.ctx=null,this.sky.preset=null,this.setWorldVis(!0),this.dc.pop(`diyar`),this.fx.clear(),this.player.tp(this.ret[0],this.ret[1],this.ret[2]),this.warm(),this.net?.dirty(),e&&(this.player.gain(`kristalP`,e4(1,3)),this.player.gain(`iksirC`,1),this.player.xp(120),this.quest(`diyar`,t.b,1),this.audio.sfx(`gorev`)),this.save()},e?()=>this.ui.banner(`Diyar aşıldı`,nv[t.b].ad):null))}setWorldVis(e){this.terrain.group.visible=e,this.props.group.visible=e,this.props.visible=e,this.grass.mesh&&(this.grass.mesh.visible=e),this.grass.hidden=!e,this.sky.water.visible=e,this.build.group.visible=e,this.weather.on=e;for(let t of this.mobs.values())t.root.visible=e;for(let t of this.pois)t.g&&(t.g.visible=e)}summonBoss(e){let t=this.player;!this.boss&&sy(t.C.inv,`anahtar`+e,1)&&(this.ui.inv(),this.net?this.net.boss({e:`bas`,i:e,n:this.players().length},!0):this.startBoss(e,1))}startBoss(e,t=1,n={}){if(this.boss)return;for(let e of[...this.mobs.values()])e.boss||(e.dispose(),this.mobs.delete(e.id));let r=this.player&&!this.ctx&&this.inArena(this.player,e,40);this.boss=new r2(this,e,{n:t,...n}),this.myDmg=0,this.dc.pop(`kirma`),this.kir=0,this.dc.bossH=e===6?13:e===1?7:6,this.bossFar=!r,r&&(this.build.select(null),this.ui.closeAll(),this.cine=3.3,this.locked=!0,this.audio.music(s2[this.boss.id].music,1),this.audio.sfx(`kukreme`,1,.75),this.shake(1),this.ui.bossIntro(this.boss),this.boss.D,this.dc.yaw=Math.atan2(this.player.x-this.boss.x,this.player.z-this.boss.z))}inArena(e,t,n=14){let r=this.W.arenas[Sv[t].id];return Math.hypot(e.x-r[0],e.z-r[1])<r[2]+n}bossDying(e){this.ui.bossEnd(e),this.stop=.25}bossDead(e){let t=this.player,n=e.i,r=!this.ctx&&this.inArena(t,n,30);this.clearBoss(),this.fx.boom(e.x,e.y+3,e.z,9,e.c),this.fx.ring(e.x,e.y,e.z,40,e.c,1.6),this.shake(1.4,e);for(let t of this.mobs.values())t.boss&&this.isHost&&t.hit(9999,e.x,e.z);if(r){let r=this.C,i=!r.beaten[e.id];r.beaten[e.id]=(r.beaten[e.id]||0)+1,r.stat.b++,t.gain(`oz`+n,1),(i||Math.random()<.3)&&t.gain(`yumurta`+n,1),t.gain(`parca`,2),t.gain([`kulceD`,`kulceD`,`kristalB`,`kristalK`,`iksirC`,`kristalP`,`kulceP`][n],e4(4,7)),t.xp(180+130*n),t.hp=t.maxHp,this.quest(`boss`,e.id,1),this.audio.sfx(`seviye`),this.ui.bossWin(e,i),this.save(),n===6&&i&&setTimeout(()=>this.ui.ending(),5200)}}clearBoss(){let e=this.boss;e&&(e.dispose(),this.boss=null,this.dc.bossH=0,this.dc.bossX=0,this.dc.pop(`boss`),this.ui.bossBar(null),this.sky.riftK=0,this.eng.fxu.uTintC.value.set(1,1,1),this.fx.clear(),this.cine=0,this.locked=!1)}bossMsg(e){let t=this.boss;if(e.e===`bas`)return this.startBoss(e.i,e.n,{hp:e.hp,ph:e.p,net:e.late});if(e.e===`sifir`)return this.clearBoss();t&&(e.hp!==void 0&&(t.hp=e.hp),e.e===`atk`&&(t.nx=e.x,t.nz=e.z,t.start(e.n,e.s,e.tx,e.tz)),e.e===`evre`&&t.setPhase(e.p),e.e===`sersem`&&t.stagger(),e.e===`olum`&&t.die(),e.e===`ye`&&t.eatIds(e.ids),e.e===`k`&&(t.nx=e.x,t.nz=e.z))}bossTick(e){let t=this.boss;if(!t)return;if(!this.isHost&&t.nx!==void 0&&t.cur!==`dalis`){let n=Math.min(1,e*3),r=t.nx-t.x,i=t.nz-t.z;if(this.flat){let e=this.dc.right,t=r*e.x+i*e.z;r=e.x*t,i=e.z*t}t.x+=r*n,t.z+=i*n}if(!t.update(e))return;let n=this.player,r=!this.ctx&&this.inArena(n,t.i,40);if(r!==!this.bossFar&&(this.bossFar=!r,r?(this.audio.music(s2[t.id].music,1),this.dc.bossH=t.i===6?13:6):(this.dc.pop(`boss`),this.dc.bossH=0)),r?this.ui.bossBar(t):this.ui.bossBar(null),t.i===6&&r&&(this.dc.bossH=10+t.phase*3.4),this.isHost){this.bh=(this.bh||0)-e,this.bh<0&&(this.bh=.3,this.net?.boss({e:`k`,x:+t.x.toFixed(1),z:+t.z.toFixed(1),hp:Math.round(t.hp)}));let n=this.players().some(e=>!e.dead&&this.inArena(e,t.i,60));this.empty=n?0:(this.empty||0)+e,this.empty>9&&t.st!==`olum`&&(this.net?.boss({e:`sifir`}),this.clearBoss(),this.ui.toast(t.D.ad+` uykusuna döndü`,`uyari`),ay(this.C.inv,`anahtar`+t.i,1),this.ui.inv())}}onDeath(e){this.C.stat.d++,this.respT=5,this.ui.death(e),this.dc.pop(`kirma`),this.kir=0,this.build.select(null),this.net?.dirty()}respawn(){let e=this.C,t=this.player;this.ui.fade(()=>{if(t.dead=!1,t.hp=t.maxHp*.7,e.food=Math.max(e.food,45),e.water=Math.max(e.water,45),t.temp=0,this.ctx)t.tp(this.ctx.cp[0],this.ctx.cp[2],this.ctx.cp[1]);else{let n=e.bed&&Math.hypot(e.bed[0]-t.x,e.bed[1]-t.z)<260?e.bed:null;if(!n){let r=1e9;for(let i of this.pois)if(i.t===`yol`&&(e.ws[i.id]||i.id===`filiz`)){let e=Math.hypot(i.x-t.x,i.z-t.z);e<r&&(r=e,n=[i.x+2.4,i.z+2.4])}}t.tp(n[0],n[1],n[2])}t.inv=3,this.warm(),this.ui.death(null),this.net?.dirty()})}quest(e,t,n){let r=this.C,i=ry[r.q];if(!i)return;let a=0;if(i.g.forEach((i,o)=>{i[0]===e&&(i[1]===`*`||i[1]===t||e===`kur`&&String(t).startsWith(i[1]))&&(r.qp[o]||0)<i[2]&&(r.qp[o]=Math.min(i[2],(r.qp[o]||0)+n),a=1)}),a){if(i.g.every((e,t)=>(r.qp[t]||0)>=e[2])){r.q++,r.qp=[],this.audio.sfx(`gorev`),this.ui.questDone(i),this.player.xp(i.xp);for(let e in i.r||{})this.player.gain(e,i.r[e]);this.prefill(),this.save()}this.ui.quest()}}prefill(){let e=this.C,t=ry[e.q];t&&(t.g.forEach((t,n)=>{let r=0;(t[0]===`topla`||t[0]===`uret`)&&(r=oy(e.inv,t[1])+ +!!Object.values(e.eq).includes(t[1])),t[0]===`boss`&&(r=e.beaten[t[1]]||0),t[0]===`yoltasi`&&(r=Object.keys(e.ws).length),r&&(e.qp[n]=Math.min(t[2],Math.max(e.qp[n]||0,r)))}),t.g.every((t,n)=>(e.qp[n]||0)>=t[2])&&setTimeout(()=>{ry[e.q]===t&&this.quest_force()},1500))}quest_force(){let e=ry[this.C.q];this.C.q++,this.C.qp=[],this.audio.sfx(`gorev`),this.ui.questDone(e),this.player.xp(e.xp);for(let t in e.r||{})this.player.gain(t,e.r[t]);this.prefill(),this.ui.quest()}questPos(){let e=ry[this.C.q];if(!e)return null;let t=e.g.find((e,t)=>(this.C.qp[t]||0)<e[2]);if(!t)return null;if(t[0]===`boss`){let n=this.W.arenas[t[1]];return{x:n[0],z:n[1],l:e.ad}}let n=this.player,r=t=>{let r=null,i=1e9;for(let e of this.pois)if(t(e)){let t=Math.hypot(e.x-n.x,e.z-n.z);t<i&&(i=t,r=e)}return r&&{x:r.x,z:r.z,l:e.ad}};return t[0]===`yoltasi`?r(e=>e.t===`yol`&&!this.C.ws[e.id]):t[0]===`diyar`?r(e=>e.t===`portal`):null}save(){let e=this.C,t=this.player;e&&this.active&&(e.hp=Math.round(t.hp),e.en=Math.round(t.en),this.ctx||(e.pos=[+t.x.toFixed(1),+t.z.toFixed(1),+t.y.toFixed(1)]),e.fog=this.fog.str(),this.onSave?.(e,this.worldState()))}worldState(){let e=Date.now(),t={};for(let n in this.worldD.gone)this.worldD.gone[n]>e&&(t[n]=this.worldD.gone[n]);return{gone:t,open:this.worldD.open,time:this.sky.time,builds:[...this.build.items.values()],chests:Object.fromEntries(this.build.chests)}}loadWorld(e){this.build.clear(),this.props.gone.clear(),this.props.cells.clear(),this.props.dmg.clear(),this.worldD={gone:e?.gone||{},open:e?.open||{},chests:{}};let t=Date.now();for(let e in this.worldD.gone)this.worldD.gone[e]>t?this.props.gone.set(+e,this.worldD.gone[e]):delete this.worldD.gone[e];this.build.chests=new Map(Object.entries(e?.chests||{}));for(let t of e?.builds||[])this.build.add(t,!0),this.clearUnder(t);this.sky.time=e?.time??.33}start(e,t){this.C=e,this.clearing=null;for(let t in e.eq)e.eq[t]&&!$[e.eq[t]]&&(e.eq[t]=null);this.fog=new a4(e.fog),this.player?.av&&this.scene.remove(this.player.av.root),this.player&&this.scene.remove(this.player.light),this.loadWorld(t),this.player=new my(this,e),this.active=!0;let n=this.W.spawn;e.pos?this.player.tp(e.pos[0],e.pos[1],e.pos[2]):this.player.tp(n[0],n[1]),this.dc.stack=[],this.dc._go(),this.setPet(),this.prefill(),this.warm(),this.svT=30,this.input.active=!0,this.locked=!1;let r=this.player;for(let e=0;e<7;e++)this.sky.mix[e]=this.W.weight(e,r.x,r.z)}stopPlay(){this.save(),this.active=!1,this.input.active=!1,this.clearBoss(),this.ctx&&(this.ctx.dispose(),this.ctx=null,this.sky.preset=null,this.setWorldVis(!0));for(let e of this.mobs.values())e.dispose();this.mobs.clear();for(let e of this.rem.values())e.dispose();this.rem.clear(),this.pet?.dispose(),this.pet=null,this.player.av.root.visible=!1,this.player.light.intensity=0,this.dc.stack=[],this.build.select(null),this.audio.amb=null}warm(){this.props.warm=!1}onEvent(e,t){if(e.k===`b+`)this.build.add(e.o,t),this.clearUnder(e.o);else if(e.k===`b-`)this.build.remove(e.id,t);else if(e.k===`ac`)this.worldD.open[e.i]=Date.now()+216e5;else if(e.k===`kapi`){let t=this.build.items.get(e.id);t&&(t.open=e.o)}else if(e.k===`ek`){let t=this.build.items.get(e.id);t&&(t.at=Date.now())}else e.k===`sn`&&(this.build.chests.set(e.id,e.c),this.ui.chest?.(e.id))}onGone(e,t,n){if(this.props.gone.has(e))return;let r=this.props.find(e);if(this.worldD.gone[e]=Date.now()+t,r&&Math.hypot(r.x-this.player.x,r.z-this.player.z)<120&&n!==`boss`){let e=o0[r.t];e.big&&e.tool===`axe`?this.fx.topple(r,1,0,e):this.fx.dust(r.x,r.y+.5,r.z,6)}this.props.setGone(e,Date.now()+t)}onMobs(e){if(this.isHost||this.ctx)return;let t=new Set;for(let[n,r,i,a,o,s,c]of e){t.add(n);let e=this.mobs.get(n);if(!e){if(c)continue;e=new m2(this,f2[r],i,a,n),this.mobs.set(n,e)}e.nx=i,e.nz=a,e.nr=o,e.hp=s,c&&!e.dead&&(e.dead=.001,this.mobDied(e))}for(let e of[...this.mobs.values()])!t.has(e.id)&&!e.dead&&(e.dispose(),this.mobs.delete(e.id))}setHost(e){if(e!==this.isHost&&(this.isHost=e,e))for(let e of this.mobs.values())e.hx=e.x,e.hz=e.z,e.st=`bos`,e.t=0}update(e){this.t+=e,Y.uTime.value=this.t%3600,this.stop>0&&(this.stop-=e,e*=.12);let t=this.dc,n=this.player,r=this.input,i=this.eng;if(this.shiftT=Math.max(0,this.shiftT-e/1.05),this.active){r.look0=r.look[0]||r.look[1],r.poll(),this.kir>0?(this.kir-=e,this.kir<=0&&t.pop(`kirma`),this.ui.kir(this.kir/(6+n.sk(`p0`)*1.5))):this.kir!==void 0&&t.stack.some(e=>e.id===`kirma`)&&t.pop(`kirma`),this.replane>0&&(this.replane-=e,t.t<1&&n.setPlane()),this.cine>0&&(this.cine-=e,this.cine<=0&&(this.locked=!1)),this.locked||(this.actions(r),t.rotate(r.look[0],r.look[1]),r.pinch&&(t.zoom=T2(t.zoom-r.pinch*.003,.6,1.8)),r.wheel&&(this.build.sel?this.build.rot=(this.build.rot+(r.wheel>0?1:3))%4:t.zoom=T2(t.zoom+r.wheel*.08,.6,1.8))),n.update(e),r.flush(),n.dead&&this.respT>0&&(this.respT-=e,this.ui.deathT(this.respT)),this.ctx?.update(e),this.pet?.update(e);for(let t of this.rem.values())t.update(e);if(!this.ctx){for(let t of[...this.mobs.values()])t.tick(e)||this.mobs.delete(t.id);(function(e,t){if(!e.isHost||e.ctx||e.boss||(e.spT=(e.spT||0)-t,e.spT>0))return;e.spT=1.3;let n=e.players(),r=e.mobs;for(let e of[...r.values()]){let t=1e9;for(let r of n)t=Math.min(t,Math.hypot(r.x-e.x,r.z-e.z));t>105&&!e.pet&&(e.dispose(),r.delete(e.id))}for(let t of n){if([...r.values()].filter(e=>Math.hypot(t.x-e.x,t.z-e.z)<80).length>=(e.q.tier===`dusuk`?7:11))continue;let n=Math.random()*6.28,i=34+Math.random()*30,a=t.x+Math.cos(n)*i,o=t.z+Math.sin(n)*i,s=e.W;if(s.height(a,o)<1.2||s.slope(a,o)>.6||s.arena(a,o)>.1||e.build.near(a,o,12))continue;let c=s.biome(a,o),l=e.sky.night>.5;c===0&&Math.hypot(a-70,o-728);let u=f2.filter(e=>ey[e].b.includes(c)||l&&ey[e].night&&t.lv>=3);if(!u.length)continue;let d=Math.hypot(t.x-70,t.z-728)<130&&t.lv<3,f=u.filter(e=>!d||ey[e].ai===`pasif`);if(!f.length)continue;let p=0;for(let e of f)p+=ey[e].w*(l&&ey[e].ai===`av`?2:1);let m=Math.random()*p,h=f[0];for(let e of f)if((m-=ey[e].w*(l&&ey[e].ai===`av`?2:1))<=0){h=e;break}let g=ey[h].gr?1+Math.random()*ey[h].gr|0:1;for(let t=0;t<g;t++){let n=new m2(e,h,a+t*2,o+t);r.set(n.id,n)}}})(this,e),this.flatPull(e),this.bossTick(e)}if(this.scT=(this.scT||0)-e,this.scT<0&&(this.scT=.12,this.scan(),this.ui.prompt(this.near)),this.build.sel){let e=C2.copy(t.mode===`3d`?t.fwd:w2.set(Math.sin(n.ry),0,Math.cos(n.ry)));e.y=t.mode===`3d`?T2(-t.pitch*1.2+.25,-1,1):0,this.build.preview(n,e)}this.ctx||this.fog.see(n.x,n.z),this.svT-=e,this.svT<0&&(this.svT=30,this.save()),this.C.stat.t+=e,this.net?.tick(e),this.region(),this.music();let a=C2.set(n.x,n.y+1.32,n.z),o=this.boss;if(o&&!this.bossFar){let i=this.cine>.5?1:t.mode===`3d`?.2:.46,s=o.hx??o.x,c=o.hz??o.z,l=Math.hypot(s-n.x,c-n.z),u=this.cine>.5?1:Math.min(1,(t.mode===`3d`?7:13)/Math.max(1,l*i));a.x+=(s-n.x)*i*u,a.z+=(c-n.z)*i*u,a.y+=this.cine>.5?2.2*o.s*(o.i===6?1:.6):t.bossH*.16;let d=(o.hd?o.hd.y:o.root.position.y+3*o.s)-n.y;if(t.mode===`3d`&&this.cine<=0&&(a.y+=T2(d*.42-l*.16,0,5)),t.bossX=t.mode===`3d`?T2((d-l*.45)*.9,0,10):T2((l-9)*.7,0,o.i===6?19:11),t.mode===`3d`&&this.cine<=0&&o.hide<.6){this.idleL=r.look0?0:(this.idleL||0)+e;let i=Math.atan2(n.x-s,n.z-c),a=Math.atan2(Math.sin(i-t.yaw),Math.cos(i-t.yaw));if(this.idleL>(r.touch?.7:1.6)&&(r.touch||Math.abs(a)>.8)&&l>3&&this.ui.set.lock!==0){t.yaw+=a*Math.min(1,e*1.7);let r=T2(.2-((o.hd?o.hd.y:o.root.position.y+3*o.s)-n.y-1.5)/Math.max(8,l)*.5,-.32,.3);t.pitch+=(r-t.pitch)*Math.min(1,e*1.4)}}}this.target=this.target||a.clone(),this.target.copy(a),t.update(e,a,i.w/i.h)}this.build.update(e,t.focus),this.poiTick(e),this.fx.update(e),this.weather.update(e),this.ctx||this.sky.biomeMix(this.W,t.focus.x,t.focus.z,e),this.audio.pos=t.focus,this.audio.right=t.right,this.audio.update(e),this.grass.setPush?.(this),this.draw(e)}actions(e){let t=this.ui;e.hit(`etki`)&&this.near&&(this.near.f(),this.scT=.2),e.hit(`boyut`)&&this.shift(),e.hit(`gorunum`)&&(this.dc.stack.length?this.dc.step(1):t.setView(this.dc.pref===`3d`?`25d`:`3d`)),e.hit(`camL`)&&this.dc.step(-1),e.hit(`camR`)&&this.dc.step(1),e.hit(`ye`)&&this.quickEat(),e.hit(`don`)&&(this.build.rot=(this.build.rot+1)%4),e.hit(`sok`)&&this.build.sel&&this.dismantle();for(let n=0;n<8;n++)e.hit(`yuva`+n)&&t.hot(n);e.hit(`ifade`)&&this.emote(`wave`)}quickEat(){let e=this.C,t=this.player,n=t.hp<t.maxHp*.45?`iksirC`:e.water<e.food?`w`:`f`,r=-1,i=0;if(e.inv.forEach((e,t)=>{let a=e&&$[e.id];if(!a||a.k!==`food`&&e.id!==`iksirC`)return;let o=n===`iksirC`&&e.id===`iksirC`?999:n===`w`?a.w||0:(a.f||0)+(a.hp>0?5:0)-(a.hp<0?20:0);o>i&&(i=o,r=t)}),r<0)return this.ui.toast(`Çantada yiyecek yok`,`uyari`);t.eat(r)}emote(e){this.player.av.play(e,e===`dance`?4:e===`cheer`?2:1.6),this.net?.fx(`ifade`,e)}flatPull(e){if(!this.flat)return;let t=this.dc.fwd,n=this.player.plane;for(let r of this.mobs.values()){let i=r.x*t.x+r.z*t.z-n;if(Math.abs(i)<14&&!r.dead){let n=-(i-.25)*Math.min(1,e*3);r.x+=t.x*n,r.z+=t.z*n}}}region(){let e=this.player;if(this.ctx)return;let t=this.W.biome(e.x,e.z);t===this.reg?this.regT=0:(this.regT=(this.regT||0)+1,(this.regT>70||this.reg===void 0)&&(this.reg=t,this.regT=0,this.boss||this.ui.region(t)))}music(){this.boss&&!this.bossFar?this.boss.st!==`olum`&&this.audio.music(s2[this.boss.id].music,1):this.audio.music(this.ctx?`diyar`:this.sky.night>.55?`gece`:`gun`,3)}draw(e,t){let n=this.eng,r=this.dc,i=n.fxu;n.resize(),this.sky.update(e,n,r),this.ctx&&(Y.uFogRange.value.z=-40),n.setShadow(r.focus,r.mode===`3d`&&r.p.fov>40?46:40),this.ctx?this.terrain.ribbon.visible=this.terrain.wrib.visible=!1:(this.terrain.update(r.cam,r.focus),this.terrain.setRibbon(r.p.flat,r.focus,r.right,w2.copy(r.fwd).negate(),1.1),this.props.update(r.cam,r.focus,e),this.grass.update()),this.fxHurt=Math.max(0,this.fxHurt-e*2);let a=this.player;i.uHurt.value=this.active?this.fxHurt*.8:0,i.uLow.value+=((this.active&&a&&!a.dead?T2(1-a.hp/a.maxHp/.3):0)-i.uLow.value)*Math.min(1,e*3),i.uShift.value=Math.sin(T2(this.shiftT)*Math.PI)*.95,i.uInk.value=r.p.flat*.8,i.uTilt.value+=(+(r.mode===`25d`)-i.uTilt.value)*Math.min(1,e*3),i.uSat.value=this.active&&a?.dead?.25:1.1,n.render(this.scene,r.cam)}},a4=class{constructor(e){if(this.n=64,this.a=new Uint8Array(4096),this.v=0,e)try{let t=atob(e);for(let e=0;e<4096;e++)this.a[e]=t.charCodeAt(e>>3)>>(e&7)&1}catch{}}str(){let e=``;for(let t=0;t<512;t++){let n=0;for(let e=0;e<8;e++)n|=this.a[t*8+e]<<e;e+=String.fromCharCode(n)}return btoa(e)}see(e,t){let n=(e+1024)/32,r=(t+1024)/32;if(!(Math.abs(n-(this.lx||0))+Math.abs(r-(this.lz||0))<.3)){this.lx=n,this.lz=r;for(let e=-3;e<4;e++)for(let t=-3;t<4;t++){let i=Math.floor(n)+t,a=Math.floor(r)+e;i>=0&&a>=0&&i<64&&a<64&&Math.hypot(i+.5-n,a+.5-r)<3.1&&!this.a[a*64+i]&&(this.a[a*64+i]=1,this.v++)}}}at(e,t){let n=T2(Math.floor((e+1024)/32),0,63),r=T2(Math.floor((t+1024)/32),0,63);return this.a[r*64+n]}pct(){let e=0;for(let t of this.a)e+=t;return e/3e3}};Object.assign(i4,{Mob:m2,MK:f2,PT:o0,REC:Tv,ITEMS:$,newChar:r4});var o4={el:`M7 11V6a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v6c0 4-2.5 7-6.500 7S7 18.500 5 15l-1.400-2.600a1.500 1.500 0 0 1 2.600-1.500L7 12.500`,portal:`M5 21V11a7 7 0 0 1 14 0v10M3 21h18M9 21v-9a3 3 0 0 1 6 0v9M12 13v3`,harita:`M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15`,yol:`M12 2l5 6-2 13H9L7 8zM12 8v6M10 11h4`,boss:`M4 4l4 4h8l4-4-1 9-3 3v4H8v-4l-3-3zM9 11.500l2 1.500M15 11.500L13 13M10 20v-2M14 20v-2`,sandik:`M3 10a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9H3zM3 12h7M14 12h7M10 10h4v5h-4z`,uretim:`M14 6l4-3 3 3-3 4zM15 9L5 19a1.500 1.500 0 0 1-2-2L13 7M4 5l3 3M4 9l3-4`,yatak:`M3 18V7M3 14h18v4M21 14v-1a4 4 0 0 0-4-4h-6v5M7 11.500a1.500 1.500 0 1 0 0-.1`,yaprak:`M5 19C4 9 11 4 20 4c0 9-5 16-15 15zM5 19c3-5 6-8 10-10`,kapi:`M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M4 21h16M14 12v1`,su:`M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 14a3 3 0 0 0 3 3`,canta:`M6 9a6 6 0 0 1 12 0v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM9 4.500V3h6v1.500M6 13h12M10 13v3h4v-3`,gunluk:`M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2zM5 19a2 2 0 0 0 2 2h12v-2M9 7h6M9 11h6`,yetenek:`M12 2l2.600 6.500L21 11l-6.400 2.500L12 21l-2.600-7.500L3 11l6.400-2.500z`,arkadas:`M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.500a4 4 0 0 1 0 7M18 14.500c2.500 1 4 3.500 4 6.500`,ayar:`M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z`,insa:`M3 11l9-8 9 8M6 9v11h12V9M10 20v-6h4v6`,kilic:`M20 3l-1 5-9 9-3-3 9-9zM5 12l7 7M4 20l3.500-3.500M3 18l3 3`,zipla:`M6 13l6-6 6 6M6 19l6-6 6 6`,yuvar:`M20 12a8 8 0 1 1-3-6.200M20 3v4.500h-4.500`,prizma:`M12 2l9 17H3zM12 2v17M12 13l-9 6M12 13l9 6`,sohbet:`M4 4h16v12H10l-5 4v-4H4zM8 8.500h8M8 12h5`,ye:`M12 7c-5-4-9 0-8 5 1 5 4 9 8 8 4 1 7-3 8-8 1-5-3-9-8-5zM12 7c0-2 1-4 3-5`,kapat:`M5 5l14 14M19 5L5 19`,ses:`M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6a8 8 0 0 1 0 12`,sessiz:`M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6`,ekran:`M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5`,indir:`M12 3v12M7 11l5 5 5-5M4 20h16`,geri:`M15 5l-7 7 7 7`,ileri:`M9 5l7 7-7 7`,don:`M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5`,sok:`M4 20l8-8M14 3l7 7-3 3-7-7zM9 8l7 7`,goz:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z`,alev:`M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3 1-3 0-6 2-9z`,kar:`M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 4l3 2 3-2M9 20l3-2 3 2`,kalp:`M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20z`,ok:`M4 20L18 6M12 5h7v7M4 16v4h4`,kopya:`M9 9h11v11H9zM5 15H4V4h11v1`,dunya:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z`,ifade:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.500 14a4 4 0 0 0 7 0M9 9.500v.5M15 9.500v.5`,cikis:`M14 4H5v16h9M10 12h11M17 8l4 4-4 4`,ayna:`M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4`,kilit:`M6 11h12v10H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3`,tac:`M3 8l4.500 4L12 5l4.500 7L21 8l-2 11H5z`,artı:`M12 5v14M5 12h14`,onay:`M4 12.500l5 5L20 6.500`,isaret:`M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z`,kask:`M4 14a8 8 0 0 1 16 0v5h-5v-5H9v5H4zM12 6v5`,kanat:`M12 4C7 5 3 9 2 16c4-2 7-2 10 2 3-4 6-4 10-2-1-7-5-11-10-12zM12 4v14`,yumurta:`M12 21c4 0 7-3 7-8S15 3 12 3 5 8 5 13s3 8 7 8zM8 13l2 2 2-3 2 3 2-2`,zirh:`M7 3l5 2 5-2 4 4-3 4v10H6V11L3 7z`},s4=(e,t=``)=>`<svg class="ic ${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${o4[e]||o4.yetenek}"/></svg>`,c4={n:10,r:10,m:{odun:0,tas:1,lif:2,recine:3,komur:4,cevherB:5,cevherD:6,kulceB:7,kulceD:8,kulceP:9,kristalB:10,kristalP:11,kristalK:12,post:13,kemik:14,tohum:15,bugday:16,cicek:17,parca:18,meyve:19,et:20,etP:21,mantarY:22,ekmek:23,su:24,iksirC:25,iksirD:26,iksirS:27,axe0:28,pick0:29,sword0:30,axe1:31,pick1:32,sword1:33,axe2:34,pick2:35,sword2:36,axe3:37,pick3:38,sword3:39,bow:40,staff:41,hammer:42,torch:43,ok:44,armor0:45,helm0:46,armor1:47,helm1:48,armor2:49,helm2:50,armor3:51,helm3:52,kanat:53,oz0:54,yumurta0:55,anahtar0:56,oz1:57,yumurta1:58,anahtar1:59,oz2:60,yumurta2:61,anahtar2:62,oz3:63,yumurta3:64,anahtar3:65,oz4:66,yumurta4:67,anahtar4:68,oz5:69,yumurta5:70,anahtar5:71,oz6:72,yumurta6:73,anahtar6:74,b_temel0:75,b_duvar0:76,b_kapi0:77,b_pencere0:78,b_cati0:79,b_merdiven0:80,b_temel1:81,b_duvar1:82,b_kapi1:83,b_pencere1:84,b_cati1:85,b_merdiven1:86,b_cit0:87,s_tezgah:88,s_firin:89,s_ors:90,s_simya:91,s_prizmatez:92,s_ates:93,s_sandik:94,s_yatak:95,s_tarla:96,s_mesale:97}},l4=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),u4=(e,t=``,n=`div`)=>{let r=document.createElement(n);return e&&(r.className=e),r.innerHTML=t,r},d4=e=>{let t=c4.m[e]??0,n=t%c4.n,r=t/c4.n|0;return`<i class="ikn" style="background-position:${n/(c4.n-1)*100}% ${r/(c4.r-1)*100}%"></i>`},f4=(e,t,n={})=>{let r=e&&$[e.id];return`<button class="yv${r?.ra?` r`+r.ra:``}${n.on?` on`:``}${n.c?` `+n.c:``}" data-i="${t}"${n.k?` data-k="${n.k}"`:``}${r?` aria-label="${r.ad} ${e.n}"`:` aria-label="Boş yuva"`}>${r?d4(e.id)+(e.n>1?`<small>${e.n}</small>`:``):n.ic||``}</button>`},p4=(e,t,n,r)=>e.addEventListener(t,t=>{let i=t.target.closest?.(n);i&&e.contains(i)&&r(i,t)}),m4=e=>e<3600?Math.round(e/60)+` dk`:(e/3600).toFixed(1).replace(`.`,`,`)+` sa`,h4=.1,g4=1.75*h4,_4=new B,v4=(e,t=0,n=1)=>e<t?t:e>n?n:e,y4=e=>new W(e),b4=[[`boss`,`boss`,`Muhafızlar`],[`yol`,`yol`,`Yol taşları`],[`portal`,`portal`,`Portallar`],[`yer`,`sandik`,`Hazineler`],[`yapi`,`insa`,`Yapılar`],[`kisi`,`arkadas`,`Oyuncular`],[`sis`,`goz`,`Keşif sisi`]],x4=class{constructor(e){this.ui=e,this.f={boss:1,yol:1,portal:1,yer:1,yapi:1,kisi:1,sis:1},this.scene=new hi,this.cam=new Cu(34,1,1,900),this.t=0,this.yaw=.5,this.pitch=.86,this.dist=170,this.c=new B,this.on=!1,this.pins=[],this.build();let t=this.el=u4(``);t.id=`hrt`,t.innerHTML=`<div class="ust yz"><h1>Kırık Kıta</h1><p></p></div><div class="sg yz"><button class="btn ikon" data-m="ben" aria-label="Beni bul">${s4(`isaret`)}</button><button class="btn ikon" data-m="kus" aria-label="Kuşbakışı">${s4(`dunya`)}</button><button class="btn ikon" data-m="kapat" aria-label="Haritayı kapat">${s4(`kapat`)}</button></div><div class="pinler"></div><div class="flt yz">${b4.map(e=>`<button class="btn on" data-f="${e[0]}">${s4(e[1])}${e[2]}</button>`).join(``)}</div><div class="bl yz pan hid"></div>`,this.pb=t.querySelector(`.pinler`),this.info=t.querySelector(`.bl`),p4(t,`click`,`[data-f]`,e=>{this.f[e.dataset.f]^=1,e.classList.toggle(`on`,!!this.f[e.dataset.f]),this.refresh()}),p4(t,`click`,`[data-m]`,t=>{let n=t.dataset.m,r=e.g.player;n===`kapat`&&e.close(),n===`ben`&&this.go(r.x,r.z,60),n===`kus`&&(this.go(0,0,215),this.tp=1.45)}),this.input()}y(e,t){return Math.max(0,this.ui.g.W.height(e,t))*g4}build(){let e=this.ui.g,t=e.W,n=this.scene;n.add(this.sun=new td(`#ffe9c8`,3.6)),this.sun.position.set(-70,95,45),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(2048,2048),r.camera.left=r.camera.bottom=-125,r.camera.right=r.camera.top=125,r.camera.far=320,r.bias=-8e-4,r.normalBias=.12,n.add(new du(`#bfe9ea`,`#3d4a38`,2.1)),n.environment=e.scene.environment,n.environmentIntensity=.3;let i=new K(new tl(2,2),new fl({depthWrite:!1,depthTest:!1,uniforms:{uTime:Y.uTime},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 p;uniform float uTime;${g_}void main(){float r=length(p*vec2(1.,.9)-vec2(0.,.1));vec3 c=mix(vec3(.035,.2,.18),vec3(.004,.022,.018),smoothstep(0.,1.5,r));float n=vn2(p*3.+uTime*.03)*vn2(p*7.-uTime*.02);c+=vec3(.05,.3,.25)*n*.5*smoothstep(1.6,.4,r);vec2 q=p*46.;float h=h12(floor(q));c+=step(.985,h)*smoothstep(.3,.0,length(fract(q)-.5))*(.4+.6*sin(uTime+h*99.))*vec3(.6,1.,.85);gl_FragColor=vec4(c,1.);}`}));i.frustumCulled=!1,i.renderOrder=-10,n.add(i);let a=2040/339,o=[],c=[],l=[],u=[`#5d8f36`,`#c9713c`,`#e6f0f6`,`#4d3733`,`#54683c`,`#63bfa3`,`#36464f`].map(y4),d=[`#7b7a68`,`#a34e2c`,`#9ab6c6`,`#2e2425`,`#5b5f49`,`#6fa99b`,`#222c34`].map(y4),f=new W,p=new W;this.fogT=new ec(new Uint8Array(4096),64,64,ee),this.fogT.magFilter=this.fogT.minFilter=s;let m=this.fu={uFg:{value:this.fogT},uFk:{value:1},uTime:Y.uTime};for(let e=0;e<340;e++)for(let n=0;n<340;n++){let r=-1020+n*a,i=-1020+e*a,s=t.height(r,i);o.push(r*h4,s*g4,i*h4),f.setRGB(0,0,0),p.setRGB(0,0,0);for(let e=0;e<7;e++){let n=t.weight(e,r,i);f.r+=u[e].r*n,f.g+=u[e].g*n,f.b+=u[e].b*n,p.r+=d[e].r*n,p.g+=d[e].g*n,p.b+=d[e].b*n}if(f.lerp(p,v4((t.slope(r,i)-.35)*1.8)),s<3&&s>-6&&f.lerp(this._q||=y4(`#d9c48c`),v4((3-s)/3)*.8),s<0&&f.lerp(this._w||=y4(`#1b5a5e`),v4(-s/14)),f.lerp(this._r||=y4(`#d8b478`),t.road(r,i)*.85),f.multiplyScalar(.9+(n*7+e*13)%11*.018),c.push(f.r,f.g,f.b),n<339&&e<339){let t=e*340+n;l.push(t,t+340,t+1,t+1,t+340,t+340+1)}}let h=new fo;h.setAttribute(`position`,new G(o,3)),h.setAttribute(`color`,new G(c,3)),h.setIndex(l),h.computeVertexNormals();let g=new ml({vertexColors:!0,roughness:.95});g.onBeforeCompile=e=>{Object.assign(e.uniforms,m),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;uniform sampler2D uFg;uniform float uFk,uTime;${g_}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float n=vn2(vP.xz*2.2)*.5+vn2(vP.xz*7.)*.5;diffuseColor.rgb*=.78+n*.44;`).replace(`#include <opaque_fragment>`,`float fg=texture2D(uFg,(vP.xz+102.4)/204.8).r;float g=dot(outgoingLight,vec3(.33));outgoingLight=mix(outgoingLight,vec3(g*.4,g*.55,g*.5),(1.-smoothstep(.15,.7,fg))*.62*uFk);
#include <opaque_fragment>`)};let _=this.ter=new K(h,g);_.receiveShadow=_.castShadow=!0,n.add(_);let v=[],y=[],b=[];for(let e=0;e<340;e++)b.push([e,0]);for(let e=1;e<340;e++)b.push([339,e]);for(let e=338;e>=0;e--)b.push([e,339]);for(let e=338;e>=0;e--)b.push([0,e]);b.forEach(([e,t],n)=>{let r=(t*340+e)*3,i=Math.sin(n*.21)*1.2+Math.sin(n*.57)*.8+Math.sin(n*1.7)*.4;if(v.push(o[r],o[r+1],o[r+2],o[r]*.985,-7.2+i,o[r+2]*.985,o[r]*.9,-16+i*1.6,o[r+2]*.9),n){let e=(n-1)*3;for(let t of[0,1])y.push(e+t,e+3+t,e+1+t,e+1+t,e+3+t,e+4+t)}});let x=new fo;x.setAttribute(`position`,new G(v,3)),x.setIndex(y),x.computeVertexNormals();let S=new ml({roughness:.9,side:2});S.onBeforeCompile=e=>{e.uniforms.uTime=Y.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;uniform float uTime;${g_}`).replace(`#include <color_fragment>`,`float h=vP.x+vP.z;float w=vn2(vec2(h*.35,vP.y*.5))*2.2;float y=vP.y+w;vec3 a=mix(vec3(.05,.035,.025),vec3(.13,.09,.055),step(.5,fract(y*.42)));a=mix(a,vec3(.03,.05,.05),smoothstep(-5.,-10.,y));a*=.6+vn2(vec2(h*1.6,vP.y*2.5))*.8;diffuseColor.rgb=a;float v=smoothstep(.05,.0,abs(vn2(vec2(h*.5,vP.y*.6+3.))-.5))*smoothstep(-5.,-9.,vP.y);float ge=step(.93,h12(floor(vec2(h*1.3,vP.y*1.3))))*smoothstep(.45,.2,length(fract(vec2(h*1.3,vP.y*1.3))-.5));`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vec3(1.,.36,.08)*v*2.2*(.8+.2*sin(uTime*2.+h))+vec3(.15,1.,.78)*ge*1.2;`)},n.add(new K(x,S));let C=this.wat=new K(new tl(203.8,203.8,1,1).rotateX(-Math.PI/2),new fl({transparent:!0,depthWrite:!1,uniforms:{...m},vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 w;uniform sampler2D uFg;uniform float uFk,uTime;${g_}void main(){float a=vn2(w.xz*1.3+uTime*.35),b=vn2(w.xz*2.1-uTime*.3);float s=pow(1.-abs(a-b),14.);vec3 c=mix(vec3(.02,.2,.25),vec3(.05,.42,.42),a)+s*.32;float f=texture2D(uFg,(w.xz+102.4)/204.8).r;c=mix(c,c*vec3(.35,.5,.48),(1.-smoothstep(.15,.7,f))*.6*uFk);gl_FragColor=vec4(c,.8);}`}));C.position.y=.02,n.add(C);let w=e.q.tier===`dusuk`,T={};for(let n=1;n<128;n+=w?3:2)for(let r=1;r<128;r+=w?3:2){let i=0;for(let a of g0(t,r,n,e.props.avoid))!o0[a.t].big||i>1||(i++,(T[a.t]||=[]).push(a))}let E=new U,D=new dn,O=new B(0,1,0),k=new B;this.trees=[];for(let t in T){let r=o0[t],i=X.models.has(r.m+`_l`)?r.m+`_l`:r.m,a=T[t],o=e.props.sets[t],s=(e,t)=>{let r=new fc(e,t,a.length);a.forEach((e,t)=>{D.setFromAxisAngle(O,e.r),E.compose(_4.set(e.x*h4,this.y(e.x,e.z)-.03,e.z*h4),D,k.setScalar(e.s*h4*2.7)),r.setMatrixAt(t,E)}),r.castShadow=!0,r.frustumCulled=!1,n.add(r),this.trees.push(r)};s(X.models.geometry(i),m1({detail:X.models.geometry(i).userData.detail,glowK:1.4})),o?.lm?s(o.lm.geometry,e.props.leafMid):o?.ln&&s(o.ln.geometry,e.props.leafM)}let A=(e,t,r,i,a=0,o={})=>{let s=X.models.geometry(e),c=X.models.skeleton(e),l=m1({detail:s.userData.detail,glowK:1.6,rimK:.7,rim:`#a8ffe6`,...o}),u,d=new si;return c?(u=new Ts(s,l),c.roots.forEach(e=>d.add(e)),u.bind(c.skeleton,new U),u.frustumCulled=!1,d.sk=c):u=new K(s,l),u.castShadow=!0,d.add(u),d.position.set(t*h4,this.y(t,r),r*h4),d.rotation.y=a,d.scale.setScalar(i),n.add(d),d.mt=l,d};this.obj=[];for(let t of e.pois){let r;if(t.t===`sunak`){let e=t.bi;if(r=A(t.id,t.x,t.z,{sahruk:1.05,iskaryn:2.3,kharzul:2.7}[t.id]||2.5,.4),t.id===`kharzul`&&(r.position.y+=6),t.id===`sahruk`){r.position.y+=1.6;for(let e=0;e<14;e++)r.sk.map[`seg`+e].rotation.set(Math.sin(e*.9)*.3,.3,0);r.sk.map.head.rotation.x=-.25}t.id===`prizmark`&&(r.position.y+=.8);let i=new K(new il(t.rad*h4,.13,6,60).rotateX(Math.PI/2),new wo({color:y4(xv[e]).multiplyScalar(1.6)}));i.position.set(t.x*h4,this.y(t.x,t.z)+.35,t.z*h4),n.add(i)}else if(t.t===`portal`){r=A(`p_portal`,t.x,t.z,.75,t.r);let n=e.portalDisc(0,0,0,0,1,nv[t.bi].g);r.add(n)}else t.t===`yol`?r=A(`p_yoltasi`,t.x,t.z,1.25):t.t===`kamp`?r=A(`p_cadir`,t.x,t.z,.95,t.r):t.t===`harabe`?r=A(`p_kemer`,t.x,t.z,.6,t.r):t.t===`sandik`?r=A(`s_sandik`,t.x,t.z,1.5,t.r):t.t===`ada`&&(r=A(`p_ada`,t.x,t.z,.42,t.i),r.position.y+=2.4);this.obj.push([t,r])}let te=new fl({transparent:!0,depthWrite:!1,uniforms:{...m,uH:{value:0}},vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform sampler2D uFg;uniform float uFk,uTime;${g_}void main(){vec2 p=w.xz*.11;float n=vn2(p+uTime*.03)*.55+vn2(p*2.3-uTime*.04+w.y)*.3+vn2(p*5.1+uTime*.06)*.15;float f=texture2D(uFg,(w.xz+102.4)/204.8).r;float e=smoothstep(102.,90.,max(abs(w.x),abs(w.z)));float a=smoothstep(.42,.72,n)*(1.-smoothstep(.05,.5,f))*e*uFk*.3;if(a<.01)discard;gl_FragColor=vec4(mix(vec3(.35,.55,.52),vec3(.85,1.,.95),n),a);}`});this.fogM=[];for(let e=0;e<4;e++){let t=new K(new tl(206,206).rotateX(-Math.PI/2),te);t.position.y=11+e*1.4,t.renderOrder=8+e,n.add(t),this.fogM.push(t)}this.dyn=new si,n.add(this.dyn)}show(){let e=this.ui.g,t=e.player;this.on=!0,e.view=this,this.ui.root.append(this.el),this.ui.h.classList.add(`hid`);let n=e.ret&&e.ctx?{x:e.ret[0],z:e.ret[1]}:t;this.c.set(n.x*h4,0,n.z*h4),this.dist=26,this.pitch=.5,this.yaw=e.dc.yaw,this.go(n.x,n.z,78),this.tp=.82,this.refresh(),this.el.querySelector(`.ust p`).textContent=`Keşfedilen: %${Math.min(100,Math.round(e.fog.pct()*100))} · Muhafız: ${Object.keys(e.C.beaten).length}/7`,e.audio.sfx(`harita_`,1),e.audio.sfx(`gec`,.8,.7)}hide(){this.on=!1,this.ui.g.view=null,this.el.remove(),this.ui.h?.classList.remove(`hid`),this.sel(null)}go(e,t,n){this.tx=v4(e*h4,-100,100),this.tz=v4(t*h4,-100,100),this.td=n}refresh(){let e=this.ui.g,t=this.f,n=e.player,r=this.fogT.image.data;for(let t=0;t<4096;t++)r[t]=e.fog.a[t]*255;this.fogT.needsUpdate=!0,this.fu.uFk.value=t.sis,this.fogM.forEach(e=>e.visible=!!t.sis),this.pins.forEach(e=>e.n.remove()),this.pins=[];let i=(t,n,r,i,a,o,s,c)=>{let l=u4(`ign `+(s||``),`<i style="--c:${i}">${s4(a)}</i>${o?`<span>${l4(o)}</span>`:``}`,`button`);l.onclick=r=>{r.stopPropagation(),e.audio.sfx(`tik`),this.sel(c,t,n)},this.pb.append(l);let u={n:l,x:t*h4,y:this.y(t,n)+r,z:n*h4,l:l.querySelector(`span`),big:/bs|ben|grvi/.test(s||``),src:c?.src};return this.pins.push(u),u};for(let[n,r]of this.obj){let a=n.t,o=e.fog.at(n.x,n.z)||!t.sis,s=a===`sunak`?`boss`:a===`yol`?`yol`:a===`portal`?`portal`:`yer`,c=t[s]&&(s!==`yer`||o);if(r.visible=!!c,c){if(s===`boss`){let t=e.C.beaten[n.id];r.mt.userData.u.uTint.value.set(t?`#ffdf9a`:`#ffffff`),i(n.x,n.z,n.bi===6?17:11,xv[n.bi],t?`tac`:`boss`,Sv[n.bi].ad,`bs`+(t?` kpl`:``),{p:n,t:`boss`})}s===`yol`&&i(n.x,n.z,4.6,e.C.ws[n.id]?`#1fae8f`:`#51655e`,`yol`,n.ad,e.C.ws[n.id]?``:`kpl`,{p:n,t:`yol`}),s===`portal`&&i(n.x,n.z,5,`#2b7fa8`,`portal`,nv[n.bi].ad,``,{p:n,t:`portal`}),s===`yer`&&e.chestOk(n)&&i(n.x,n.z,a===`ada`?5:2.4,`#b9812a`,a===`kamp`?`alev`:a===`ada`?`kanat`:`sandik`,``,``,{p:n,t:`yer`})}}let a=this.dyn;for(let e of[...a.children])a.remove(e);if(t.yapi)for(let t of e.build.items.values()){let n=new K(X.models.geometry(t.t),e.build.mat(t.t));n.position.set(t.x*h4,this.y(t.x,t.z)+Math.max(0,t.y-e.W.height(t.x,t.z))*h4*2.2,t.z*h4),n.rotation.y=t.r,n.scale.setScalar(h4*2.2),n.castShadow=!0,a.add(n),t.t===`s_yatak`&&i(t.x,t.z,2,`#8a5a2a`,`yatak`,`Yatak`,``,{t:`yapi`,o:t})}if(t.kisi){let t=e.ctx?{x:e.ret[0],z:e.ret[1]}:n,r=i(t.x,t.z,2.2,`#ff7a2f`,`isaret`,e.C.name,`ben`,{t:`ben`});r.src=e.ctx?null:n;for(let t of e.rem.values()){let e=i(t.x,t.z,2.2,`#1fae8f`,`arkadas`,t.name,``,{t:`kisi`,o:t});e.src=t}}let o=e.questPos();o&&i(o.x,o.z,7.5,`#ffc94d`,`gunluk`,``,`grvi`,{t:`gorev`,l:o.l}),this.ui.mark&&i(this.ui.mark.x,this.ui.mark.z,3,`#ff8a4a`,`isaret`,`İşaretin`,``,{t:`isaret`}),e.boss&&(i(e.boss.x,e.boss.z,9,`#ff3a1a`,`boss`,e.boss.D.ad+` uyanık!`,`bs ben`,{t:`aktif`}).src=e.boss)}sel(e,t,n){let r=this.info,i=this.ui.g;if(r.classList.toggle(`hid`,!e),!e)return;this.go(t,n,Math.min(this.td,e.t===`boss`?62:48));let a=``,o=``,s=``,c=Math.round(Math.hypot(t-i.player.x,n-i.player.z))+` m uzakta`,l=i.W.biome(t,n);if(e.t===`boss`){let t=Sv[e.p.bi],n=i.C.beaten[e.p.id];a=t.ad,o=`<b style="color:${xv[e.p.bi]}">${t.un}</b><br>${t.d}<br>${n?n+` kez yendin. `:``}Çağırmak için: ${$[`anahtar`+e.p.bi].ad}`}if(e.t===`yol`){a=e.p.ad;let t=i.C.ws[e.p.id];o=t?`Uyandırdın. Buraya ışınlanabilirsin.`:`Uyumuş. Yanına gidip dokun.`,t&&(s=`<button class="btn ates" data-g="${e.p.id}">Işınlan</button>`)}if(e.t===`portal`){let t=nv[e.p.bi];a=t.ad,o=`${{"2d":`2D`,"25d":`2.5D`,"3d":`3D`}[t.k]} diyar. Üç Boyut Parçası saklar.`}e.t===`yer`&&(a={kamp:`Gölge Kampı`,harabe:`Eski Harabe`,sandik:`Gömülü Sandık`,ada:`Yüzen Ada`}[e.p.t],o={kamp:`Muhafızlar bekliyor, sandık onların.`,harabe:`Ortasında açılmamış bir sandık var.`,sandik:`Biri burada bir şey bırakmış.`,ada:`Basamakları yalnız 2D görünümde belirir.`}[e.p.t]),e.t===`kisi`&&(a=e.o.name,o=`Seviye `+e.o.lv),e.t===`ben`&&(a=i.C.name,o=`Buradasın.`),e.t===`gorev`&&(a=e.l,o=`Görev hedefi.`),e.t===`nokta`&&(a=bv[l],o=`Yükseklik ${Math.max(0,Math.round(i.W.height(t,n)))} m`),e.t===`isaret`&&(a=`İşaretin`,o=``,s=`<button class="btn" data-x>İşareti kaldır</button>`),e.t===`yapi`&&(a=`Yatağın`),e.t===`aktif`&&(a=i.boss?.D.ad),r.innerHTML=`<h3>${l4(a)}</h3><p>${o}</p><p>${c}</p><div class="sat">${s}${e.t!==`ben`&&e.t!==`isaret`?`<button class="btn" data-i>İşaretle</button>`:``}</div>`;let u=e=>r.querySelector(e);u(`[data-g]`)&&(u(`[data-g]`).onclick=()=>{i.travel(e.p.id)?this.ui.close():this.ui.toast(`Şu an ışınlanamazsın`,`uyari`)}),u(`[data-i]`)&&(u(`[data-i]`).onclick=()=>{this.ui.mark={x:t,z:n},this.sel(null),this.refresh(),i.audio.sfx(`gorev`,.5)}),u(`[data-x]`)&&(u(`[data-x]`).onclick=()=>{this.ui.mark=null,this.sel(null),this.refresh()})}input(){let e=this.el,t=new Map,n=0;e.style.pointerEvents=`auto`,e.style.touchAction=`none`,e.addEventListener(`pointerdown`,r=>{r.target.closest(`.yz,.ign`)||(t.set(r.pointerId,[r.clientX,r.clientY]),n=0,e.setPointerCapture(r.pointerId))}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId);if(!r)return;let i=e.clientX-r[0],a=e.clientY-r[1];if(n+=Math.abs(i)+Math.abs(a),t.size===1){if(e.buttons&2||e.shiftKey)this.rot(i*.006,a*.005);else{let e=this.dist*.0011*(900/innerHeight),t=Math.cos(this.yaw),n=Math.sin(this.yaw);this.tx=v4(this.tx-(i*t+a*n)*e,-104,104),this.tz=v4(this.tz-(a*t-i*n)*e,-104,104),this.c.x+=(this.tx-this.c.x)*.6,this.c.z+=(this.tz-this.c.z)*.6}}else{let n=[...t.entries()].find(t=>t[0]!==e.pointerId)[1],i=Math.atan2(r[1]-n[1],r[0]-n[0]),o=Math.atan2(e.clientY-n[1],e.clientX-n[0]),s=Math.hypot(r[0]-n[0],r[1]-n[1]),c=Math.hypot(e.clientX-n[0],e.clientY-n[1]);this.td=v4(this.td*s/Math.max(20,c),14,240);let l=o-i;l=Math.atan2(Math.sin(l),Math.cos(l)),this.yaw+=l,this.tp=v4((this.tp??this.pitch)+a*.002,.3,1.5)}r[0]=e.clientX,r[1]=e.clientY});let r=e=>{if(t.delete(e.pointerId)&&n<8&&e.type===`pointerup`){let t=this.ray(e.clientX,e.clientY);t?this.sel({t:`nokta`},t.x/h4,t.z/h4):this.sel(null)}};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`wheel`,e=>{this.td=v4(this.td*(e.deltaY>0?1.13:.885),14,240),e.stopPropagation()},{passive:!0})}rot(e,t){this.yaw-=e,this.tp=v4((this.tp??this.pitch)+t,.3,1.5)}ray(e,t){_4.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(this.cam);let n=this.cam.position,r=_4.sub(n).normalize().clone();for(let e=5;e<500;e+=.4){let t=n.x+r.x*e,i=n.y+r.y*e,a=n.z+r.z*e;if(Math.abs(t)<102&&Math.abs(a)<102&&i<this.y(t/h4,a/h4))return{x:t,z:a};if(i<-2)break}return null}tick(e){if(!this.on)return;this.t+=e;let t=1-Math.exp(-e*6),n=this.ui.app.input.keys,r=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),i=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0);if(r||i){let t=Math.cos(this.yaw),n=Math.sin(this.yaw),a=this.dist*e*.8;this.tx=v4(this.tx+(r*t-i*n)*a,-104,104),this.tz=v4(this.tz-(i*t+r*n)*a,-104,104)}this.c.x+=(this.tx-this.c.x)*t,this.c.z+=(this.tz-this.c.z)*t,this.c.y+=(this.y(this.c.x/h4,this.c.z/h4)-this.c.y)*t,this.dist+=(this.td-this.dist)*t,this.pitch+=((this.tp??this.pitch)-this.pitch)*t;for(let[e,t]of this.obj)e.t===`sunak`&&(t.rotation.y=.4+Math.sin(this.t*.3+e.bi)*.5,e.id===`kharzul`&&(t.position.y=this.y(e.x,e.z)+6.5+Math.sin(this.t)*.5)),e.t===`ada`&&(t.position.y=this.y(e.x,e.z)+2.4+Math.sin(this.t+e.i)*.25);for(let e of this.pins){e.src&&(e.x=e.src.x*h4,e.z=e.src.z*h4,e.y=this.y(e.src.x,e.src.z)+2.2),_4.set(e.x,e.y,e.z).project(this.cam);let t=_4.z<1&&Math.abs(_4.x)<1.1&&Math.abs(_4.y)<1.1;e.n.style.display=t?``:`none`,t&&(e.n.style.transform=`translate(${((_4.x*.5+.5)*innerWidth).toFixed(1)}px,${((.5-_4.y*.5)*innerHeight).toFixed(1)}px) translate(-50%,-100%)`),e.l&&(e.l.style.display=e.big||this.dist<95?``:`none`)}}render(e){let t=this.cam,n=Math.cos(this.pitch),r=Math.sin(this.pitch);t.aspect=e.w/e.h,t.fov=t.aspect<1?50:34,t.near=Math.max(.5,this.dist*.1),t.far=this.dist+330,t.updateProjectionMatrix(),t.position.set(this.c.x+Math.sin(this.yaw)*n*this.dist,this.c.y+r*this.dist,this.c.z+Math.cos(this.yaw)*n*this.dist),t.lookAt(this.c),t.updateMatrixWorld();let i=Y.uFogRange.value,a=[i.x,i.w,i.z,Y.uToCam.value.w,Y.uCamBack.value,Y.uFlat.value,Y.uNight.value,Y.uGust.value];i.x=1e6,i.w=.001,i.z=-1e4,Y.uToCam.value.w=0,Y.uCamBack.value=this.dist-7,Y.uFlat.value=0,Y.uNight.value=0,Y.uGust.value=0;let o=e.fxu,s=o.uInk.value,c=o.uShift.value,l=e.rayK,u=o.uTilt.value;o.uInk.value=0,o.uShift.value=0,o.uTilt.value=.55,e.rayK=0,e.render(this.scene,t),o.uInk.value=s,o.uShift.value=c,o.uTilt.value=u,e.rayK=l,[i.x,i.w,i.z,Y.uToCam.value.w,Y.uCamBack.value,Y.uFlat.value,Y.uNight.value,Y.uGust.value]=a}},S4=`DrabornEagle/DraBornCraft`,C4=`https://raw.githubusercontent.com/${S4}/HEAD/dist/`,w4=`https://raw.githubusercontent.com/${S4}/HEAD/dist-packs/fullhd/`,T4=`dbc-meta`,E4=globalThis.DBC,e3=e=>[...new Uint8Array(e)].map(e=>e.toString(16).padStart(2,`0`)).join(``),t3=!!E4,n3=(e,t)=>{if(!t)return!0;let n=e=>(e||`0`).split(`.`).map(Number),r=n(e.version),i=n(t.version);for(let e=0;e<3;e++)if((r[e]||0)!==(i[e]||0))return(r[e]||0)>(i[e]||0);return(e.build||``)>(t.build||``)},r3=async(e,t=9e3)=>{let n=new AbortController,r=setTimeout(()=>n.abort(),t);try{let t=await fetch(e,{cache:`no-store`,signal:n.signal});if(!t.ok)throw Error(t.status);return await t.json()}finally{clearTimeout(r)}},i3=(e,t)=>{let n=new Map((t?.files||[]).map(e=>[e.p,e.h]));return e.files.filter(e=>n.get(e.p)!==e.h)};async function a3(e,t,n,r){let i=e.reduce((e,t)=>e+t.s,0),a=0,o=0,s=performance.now();await Promise.all([0,1,2,3].map(async()=>{for(;o<e.length;){let c=e[o++],l=0,u;for(let e=0;e<3&&!l;e++){let o=0;try{let u=await fetch(t(c.p,e),{cache:`no-store`});if(!u.ok)throw Error(c.p+` `+u.status);let d=u.body.getReader(),f=[];for(;;){let{done:e,value:t}=await d.read();if(e)break;f.push(t),o+=t.length,a+=t.length,r(Math.min(a,i),i,a/Math.max(.2,(performance.now()-s)/1e3),c.p)}let p=new Uint8Array(await new Blob(f).arrayBuffer());if(globalThis.crypto?.subtle&&e3(await crypto.subtle.digest(`SHA-256`,p))!==c.h)throw Error(`Doğrulama tutmadı: `+c.p);await n(c.p,p),l=1}catch(t){a-=o,u=t,await new Promise(t=>setTimeout(t,500*(e+1)))}}if(!l)throw u}}))}var o3=e=>({html:`text/html; charset=utf-8`,js:`text/javascript`,css:`text/css`,json:`application/json`,webp:`image/webp`,png:`image/png`,jpg:`image/jpeg`,mp3:`audio/mpeg`,woff2:`font/woff2`,bin:`application/octet-stream`,webmanifest:`application/manifest+json`})[e.split(`.`).pop()]||`application/octet-stream`,s3=class{constructor(){this.local=null,this.remote=null,this.dev=location.port===`5199`,E4&&(globalThis.__dbc=(e,t)=>this.onNat?.(e,t))}async init(){if(!this.dev){try{this.local=await r3(`./manifest.json`,4e3)}catch{}if(!E4&&`serviceWorker`in navigator&&isSecureContext){try{await navigator.serviceWorker.register(`./sw.js`)}catch{}if(this.local&&!await this.active())try{let e=await caches.open(T4),t=this.local.version+this.local.build;if(await(await e.match(`/site`))?.text()!==t){let n=await caches.open(`dbc-net`);for(let e of await n.keys())/\.mp3$/.test(e.url)&&await n.delete(e);await e.put(`/site`,new Response(t))}}catch{}if(await this.active())try{n3(await r3(`./manifest.json?site=1`,5e3),this.local)&&(await(await caches.open(T4)).delete(`/aktif`),location.reload(),await new Promise(()=>{}))}catch{}}}}async check(){if(this.dev)return{state:`guncel`};try{this.remote=await r3(C4+`manifest.json?t=`+Math.floor(Date.now()/6e4))}catch{return{state:`cevrimdisi`}}if(!n3(this.remote,this.local))return{state:`guncel`};let e=i3(this.remote,this.local);return E4&&this.remote.minShell>E4.shell()?{state:`kabuk`,apk:this.remote.apk}:{state:`yeni`,files:e,bytes:e.reduce((e,t)=>e+t.s,0)}}async update(e,t){if(E4)return new Promise((n,r)=>{this.onNat=(e,i)=>{e===`p`&&t(i[0],i[1],i[2],i[3]),e===`ok`&&n(!0),e===`er`&&r(Error(i))},E4.update(JSON.stringify(this.remote),JSON.stringify(e))});let n=this.remote,r=`dbc-`+n.version+`-`+n.build,i=await caches.open(r),a=new URL(`./`,location.href).href,o=await this.active();if(await a3(e,(e,t)=>C4+e+`?v=`+n.build+(t||``),(e,t)=>i.put(a+e,new Response(t,{headers:{"Content-Type":o3(e)}})),t),o!==r){let t=await caches.open(o||`dbc-net`),r=new Set(e.map(e=>e.p));for(let e of n.files)if(!r.has(e.p)){let n=await t.match(a+e.p);n&&await i.put(a+e.p,n)}}await i.put(a+`manifest.json`,new Response(JSON.stringify(n),{headers:{"Content-Type":`application/json`}})),await(await caches.open(T4)).put(`/aktif`,new Response(r));for(let e of await caches.keys())e.startsWith(`dbc-`)&&![r,T4,`dbc-fullhd`].includes(e)&&await caches.delete(e);return!0}async active(){try{return await(await(await caches.open(T4)).match(`/aktif`))?.text()}catch{return null}}restart(){E4?E4.reload():location.reload()}apk(){return`https://raw.githubusercontent.com/${S4}/HEAD/apk/DraBornCraft.apk`}async hdState(){try{let e=await(await caches.open(`dbc-fullhd`)).match(`/pack.json`);return e?await e.json():null}catch{return null}}async hdInfo(){try{return await r3(this.dev?`/dist-packs/fullhd/pack.json`:w4+`pack.json`)}catch{return null}}async hdGet(e){let t=await this.hdInfo();if(!t)throw Error(`Paket bilgisine ulaşılamadı`);let n=await caches.open(`dbc-fullhd`);return await a3(t.files,e=>(this.dev?`/dist-packs/fullhd/`:w4)+e,(e,t)=>n.put(`/`+e,new Response(t,{headers:{"Content-Type":o3(e)}})),e),await n.put(`/pack.json`,new Response(JSON.stringify(t))),t}async hdDel(){await caches.delete(`dbc-fullhd`)}hdFile(){let e;return async t=>{e||=await caches.open(`dbc-fullhd`);let n=await e.match(`/`+t);if(!n)throw Error(`paket eksik `+t);return n.blob()}}},c3=(e,t=0,n=1)=>e<t?t:e>n?n:e,l3=new B,u3={view:`3d`,tier:`auto`,m:.7,s:.9,shake:1,sens:1,fps:0,lock:1,run:1,dmg:1,hd:0,left:0,yon:0},d3=()=>{try{return{...u3,...JSON.parse(localStorage.dbc_ayar||`{}`)}}catch{return{...u3}}},f3=class{constructor(e){this.app=e,this.root=document.getElementById(`ui`),this.set=d3(),this.fl=[],this.pn=null,this.tab=`canta`}get g(){return this.app.game}get C(){return this.g.C}saveSet(){try{localStorage.dbc_ayar=JSON.stringify(this.set)}catch{}}hud(){this.root.querySelector(`#hud`)?.remove();let e=this.app.input.touch,t=this.h=u4(``,``,`div`);t.id=`hud`;let n=this.g;t.innerHTML=`<div class="hd-k"><button class="sev" data-a="yetenek" aria-label="Seviye ve yetenekler" style="pointer-events:auto"><i></i><b></b></button><div class="cub"><div class="ad"><span class="nm">${l4(n.C.name)}</span><span class="ihd"><span class="fd">${s4(`ye`)}<b></b></span><span class="wt">${s4(`su`)}<b></b></span><span class="tm">${s4(`alev`)}<b></b></span></span></div><div class="bar c"><i></i><b></b></div><div class="bar s"><i></i></div><div class="bar p"><i></i></div></div></div>
    <button class="hd-g" data-a="gunluk"></button><div class="hd-u"><div class="pus"></div><div class="bsb hid"></div><div class="hdf" style="opacity:0"><span></span><div class="bar"><i></i></div></div></div>
    <div class="hd-m"><div class="mnu">${[[`canta`,`canta`,`Çanta`],[`insa`,`insa`,`İnşa`],[`gunluk`,`gunluk`,`Günlük`],[`arkadas`,`arkadas`,`Arkadaşlar`],[`sohbet`,`sohbet`,`Sohbet`],[`ayar`,`ayar`,`Ayarlar`]].map(e=>`<button class="btn" data-a="${e[0]}" aria-label="${e[2]}" title="${e[2]}">${s4(e[1])}</button>`).join(``)}</div><button class="mm" data-a="harita" aria-label="Haritayı aç"><canvas width="236" height="236"></canvas></button></div>
    <div class="hd-y"></div><div class="tst"></div><div class="shb"></div>${e?`<div class="jst"><div class="t"><div class="k"></div></div></div><div class="tus"><button class="vr" data-t="vur" aria-label="Vur">${s4(`kilic`)}</button><button class="zp" data-t="zipla" aria-label="Zıpla">${s4(`zipla`)}</button><button class="yu" data-t="yuvar" aria-label="Yuvarlan">${s4(`yuvar`)}</button><button class="by" data-t="boyut" aria-label="Boyutu kır">${s4(`prizma`)}</button><button class="yk" data-t="gorunum" aria-label="Görünümü değiştir">${s4(`goz`)}</button></div>`:``}`,this.root.prepend(t);let r=e=>t.querySelector(e);this.e={lv:r(`.sev b`),xp:r(`.sev i`),hp:r(`.cub .c i`),hpt:r(`.cub .c b`),st:r(`.cub .s i`),en:r(`.cub .p i`),fd:r(`.fd`),wt:r(`.wt`),tm:r(`.tm`),pus:r(`.pus`),bs:r(`.bsb`),hdf:r(`.hdf`),mm:r(`.mm canvas`),hot:r(`.hd-y`),q:r(`.hd-g`),tst:r(`.tst`),shb:r(`.shb`),by:r(`.tus .by`),sk:r(`.sev`)},p4(t,`click`,`[data-a]`,e=>{n.audio.sfx(`tik`),this.open(e.dataset.a)}),p4(t,`click`,`.hd-y .yv`,e=>this.hot(+e.dataset.i)),e&&this.touch(t),this.inv(),this.quest(),this.app.input.onAct=e=>this.key(e),this.pusP=[],this.mmB=null}touch(e){let t=this.app.input,n=e.querySelector(`.jst`),r=n.querySelector(`.t`),i=n.querySelector(`.k`),a=null,o=0,s=0,c=e=>{let n=(e.clientX-o)/50,r=(e.clientY-s)/50,a=Math.hypot(n,r);a>1&&(n/=a,r/=a),i.style.transform=`translate(${n*50}px,${r*50}px)`,t.st.x=Math.abs(n)<.12?0:n,t.st.y=Math.abs(r)<.12?0:-r,t.autoRun=this.set.run};n.addEventListener(`pointerdown`,e=>{if(a!==null)return;a=e.pointerId,n.setPointerCapture(a);let t=n.getBoundingClientRect();o=e.clientX,s=e.clientY,r.style.left=o-t.left-59+`px`,r.style.bottom=t.bottom-s-59+`px`,c(e)}),n.addEventListener(`pointermove`,e=>{e.pointerId===a&&c(e)});for(let e of[`pointerup`,`pointercancel`])n.addEventListener(e,e=>{e.pointerId===a&&(a=null,t.st.x=t.st.y=0,i.style.transform=``,r.style.left=r.style.bottom=``)});for(let n of e.querySelectorAll(`.tus button`)){let e=n.dataset.t;n.addEventListener(`pointerdown`,r=>{r.preventDefault(),n.setPointerCapture(r.pointerId),n.classList.add(`bas_`),t.press(e),n._x=r.clientX,n._y=r.clientY,navigator.vibrate?.(8)}),n.addEventListener(`pointermove`,e=>{n._x!==void 0&&(t.look[0]+=(e.clientX-n._x)*.0058*t.sens,t.look[1]+=(e.clientY-n._y)*.005*t.sens,n._x=e.clientX,n._y=e.clientY)});for(let r of[`pointerup`,`pointercancel`])n.addEventListener(r,()=>{n.classList.remove(`bas_`),t.release(e),n._x=void 0})}}key(e){let t=this.g;t?.active&&(e===`kapat`?this.pn?this.close():t.build.sel?this.buildOff():this.open(`ayar`):[`canta`,`harita`,`yetenek`,`gunluk`,`arkadas`,`sohbet`,`insa`].includes(e)&&(this.pn&&(this.pnN===e||e===`canta`)?this.close():this.pn&&e===`sohbet`||this.open(e)))}tick(e){let t=this.g,n=t.player,r=t.C,i=this.e;if(!i)return;let a=(e,t)=>{let n=c3(t).toFixed(3);e._v!==n&&(e._v=n,e.style.transform=`scaleX(${n})`)},o=(e,t)=>{e._t!==t&&(e._t=t,e.textContent=t)};a(i.hp,n.hp/n.maxHp),o(i.hpt,Math.max(0,Math.ceil(n.hp))+` / `+n.maxHp),a(i.st,n.stam/100),a(i.en,n.en/n.maxEn),o(i.lv,r.lv);let s=(r.xp/iy(r.lv)*100).toFixed(0)+`%`;i.xp._h!==s&&(i.xp.style.height=i.xp._h=s);let c=(e,t,n)=>{o(e.lastElementChild,t),e.classList.toggle(`az`,n)};c(i.fd,Math.round(r.food),r.food<20),c(i.wt,Math.round(r.water),r.water<20);let l=n.temp||0;c(i.tm,l<-.3?`Soğuk`:l>.35?`Sıcak`:`Ilık`,l<-.55||l>.65),i.by?.classList.toggle(`bos`,n.en<35),r.sp!==this._sp&&(this._sp=r.sp,i.sk.toggleAttribute(`data-n`,r.sp>0),i.sk.style.filter=r.sp?`drop-shadow(0 0 7px #ffc94d)`:``),this.h.classList.toggle(`sinema`,t.cine>.4),this.compass(),this.mmT=(this.mmT||0)-e,this.mmT<0&&(this.mmT=.12,this.mini()),this.tgT>0&&(this.tgT-=e,this.tgT<=0&&(i.hdf.style.opacity=0)),this.names();for(let t of this.fl)if(t.on){if(t.t+=e,t.t>.95){t.on=!1,t.n.style.opacity=0;continue}this.proj(t.x,t.y+t.t*1.5,t.z);let n=t.t<.1?.6+t.t*6:1.15-Math.min(.15,(t.t-.1)*2);t.n.style.transform=`translate(${l3.x}px,${l3.y}px) translate(-50%,-50%) scale(${n})`,t.n.style.opacity=l3.z>1?0:t.t>.6?(.95-t.t)/.35:1}if(this.map&&this.map.tick(e),this.bossB){let e=this.bossB;a(this.bsI,e.hp/e.max)}}proj(e,t,n){return l3.set(e,t,n).project(this.g.dc.cam),l3.x=(l3.x*.5+.5)*innerWidth,l3.y=(-l3.y*.5+.5)*innerHeight,l3}float(e,t,n,r,i=``){if(!this.set.dmg||!this.h)return;let a=this.fl.find(e=>!e.on);if(!a){if(this.fl.length>26)return;a={n:u4(`ds`)},this.h.append(a.n),this.fl.push(a)}Object.assign(a,{on:!0,t:0,x:e+(Math.random()-.5)*.5,y:t,z:n}),a.n.className=`ds `+i,a.n.textContent=r}names(){let e=this.g;for(let t of e.rem.values()){t.tag||(t.tag=u4(`isim`),this.h.append(t.tag));let n=!t.away&&!e.ctx&&Math.hypot(t.x-e.player.x,t.z-e.player.z)<90;if(n){this.proj(t.x,t.y+2.25,t.z),t.tag.style.transform=`translate(${l3.x}px,${l3.y}px) translate(-50%,-100%)`;let e=`<small>${t.lv}</small> ${l4(t.name)}<div class="bar"><i style="transform:scaleX(${c3(t.hp)})"></i></div>`;t._s!==e&&(t.tag.innerHTML=t._s=e)}t.tag.style.display=n&&l3.z<1?``:`none`}}compass(){let e=this.g,t=this.e,n=e.dc,r=e.player,i=Math.atan2(n.fwd.x,n.fwd.z),a=[[`K`,Math.PI],[`D`,Math.PI/2],[`G`,0],[`B`,-Math.PI/2]],o=(e,t)=>Math.atan2(e-r.x,t-r.z),s=e.questPos();if(e.ctx){t.pus.style.opacity=0;return}t.pus.style.opacity=1,s&&a.push([`◆ ${Math.round(Math.hypot(s.x-r.x,s.z-r.z))} m`,o(s.x,s.z),`#ffc94d`]),this.mark&&a.push([`▼ ${Math.round(Math.hypot(this.mark.x-r.x,this.mark.z-r.z))} m`,o(this.mark.x,this.mark.z),`#ff8a4a`]),e.boss&&a.push([`▲ `+Math.round(Math.hypot(e.boss.x-r.x,e.boss.z-r.z))+` m`,o(e.boss.x,e.boss.z),`#ff6a4a`]);for(let t of e.rem.values())t.away||a.push([`● `+t.name,o(t.x,t.z),`#4dffd0`]);for(;this.pusP.length<a.length;){let e=document.createElement(`span`);t.pus.append(e),this.pusP.push(e)}let c=t.pus.clientWidth||260;this.pusP.forEach((e,t)=>{let n=a[t];if(!n){e.style.display=`none`;return}let r=i-n[1];r=Math.atan2(Math.sin(r),Math.cos(r));let o=Math.abs(r)<1.3;e.style.display=o||n[2]?``:`none`,e._t!==n[0]&&(e.textContent=e._t=n[0]),e.style.color=n[2]||``;let s=c3(r/1.3,-.93,.93)*c/2;e.style.transform=`translateX(${s.toFixed(1)}px) translateX(-50%)`})}base(){let e=this.g.W,t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=n.createImageData(512,512),i=[[92,140,62],[200,122,72],[214,230,238],[92,66,62],[82,104,66],[108,196,172],[58,72,84]];for(let t=0;t<512;t++)for(let n=0;n<512;n++){let a=n*4-1022,o=t*4-1022,s=e.height(a,o),c=(t*512+n)*4,l=0,u=0,d=0;if(s<0){let e=Math.exp(s*.12);l=14+38*e,u=62+90*e,d=82+74*e}else{for(let t=0;t<7;t++){let n=e.weight(t,a,o);l+=i[t][0]*n,u+=i[t][1]*n,d+=i[t][2]*n}let t=.82+c3((e.height(a-3,o-3)-e.height(a+3,o+3))*.09,-.4,.4),n=e.road(a,o)*.7;l=(l*(1-n)+214*n)*t,u=(u*(1-n)+184*n)*t,d=(d*(1-n)+132*n)*t}r.data[c]=l,r.data[c+1]=u,r.data[c+2]=d,r.data[c+3]=255}return n.putImageData(r,0,0),t}mini(){let e=this.g,t=e.player,n=this.e.mm.getContext(`2d`),r=236/210;if(this.mmB||=this.base(),n.setTransform(1,0,0,1,0,0),n.fillStyle=`#0d3a45`,n.fillRect(0,0,236,236),e.ctx){n.fillStyle=`#4dffd0`,n.font=`700 40px "Exo 2 Variable"`,n.textAlign=`center`,n.fillText(e.ctx.got+`/3`,118,132);return}let i=Math.atan2(e.dc.fwd.x,-e.dc.fwd.z);n.translate(118,118),n.rotate(-i),n.scale(r,r),n.drawImage(this.mmB,-t.x-1024,-t.z-1024,2048,2048);let a=(e,r,i,a=5)=>{let o=e-t.x,s=r-t.z;Math.abs(o)+Math.abs(s)>170||(n.fillStyle=`#04110d`,n.beginPath(),n.arc(o,s,a+1.6,0,7),n.fill(),n.fillStyle=i,n.beginPath(),n.arc(o,s,a,0,7),n.fill())};for(let t of e.pois)t.t===`yol`?a(t.x,t.z,p3(e.C.ws[t.id],`#4dffd0`,`#8aa69c`),5):t.t===`portal`?a(t.x,t.z,`#5fd0ff`,5):t.t===`sunak`?a(t.x,t.z,`#ff6a4a`,6):t.t!==`ada`&&e.chestOk(t)&&e.fog.at(t.x,t.z)&&a(t.x,t.z,`#ffc94d`,3.4);for(let t of e.mobs.values())t.T.ai===`av`&&a(t.x,t.z,`#ff4a3a`,2.4);for(let r of e.build.around(t.x,t.z,100))$[r.t].sn===`temel`&&(n.fillStyle=`#e8d6b0`,n.fillRect(r.x-t.x-1.5,r.z-t.z-1.5,3,3));for(let t of e.rem.values())t.away||a(t.x,t.z,`#4dffd0`,5);e.boss&&a(e.boss.x,e.boss.z,`#ff3a1a`,9);let o=e.questPos();if(o){let e=o.x-t.x,r=o.z-t.z,i=Math.min(1,84/Math.hypot(e,r));n.fillStyle=`#ffc94d`,n.save(),n.translate(e*i,r*i),n.rotate(Math.PI/4),n.fillRect(-5,-5,10,10),n.restore()}n.setTransform(1,0,0,1,118,118),n.rotate(-i-t.ry+Math.PI),n.fillStyle=`#fff`,n.strokeStyle=`#04110d`,n.lineWidth=3,n.beginPath(),n.moveTo(0,-13),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.closePath(),n.stroke(),n.fill()}toast(e,t=``){let n=this.e?.tst;if(!n||[...n.children].some(t=>t._s===e&&t._t>Date.now()-1300))return;let r=u4(t,l4(e));for(r._s=e,r._t=Date.now(),n.append(r);n.children.length>6;)n.firstChild.remove();setTimeout(()=>r.remove(),3e3)}gain(e,t){let n=this.e?.tst;if(!n)return;let r=[...n.children].find(t=>t._id===e&&Date.now()-t._t<2200);if(r)r._n+=t,r.lastChild.textContent=` +`+r._n;else{for(r=u4(``,d4(e)+l4($[e].ad)+`<b></b>`),r._id=e,r._n=t,r._t=Date.now(),r.lastChild.textContent=` +`+t,n.append(r);n.children.length>6;)n.firstChild.remove();setTimeout(()=>r.remove(),3e3),this.g.audio&&this.g.audio.sfx(`esya`,.5)}}target(e,t){let n=this.e.hdf;n.style.opacity=1,n.firstElementChild.textContent=e,n.querySelector(`i`).style.transform=`scaleX(${c3(t)})`,this.tgT=2.2}banner(e,t,n){this.bn?.remove();let r=this.bn=u4(`bnr`,`<h1${n?` style="color:${n}"`:``}>${l4(e)}</h1><p>${l4(t||``)}</p>`);this.root.append(r),setTimeout(()=>r.remove(),3600)}region(e){Date.now()-(this.rgT||0)<6e3||(this.rgT=Date.now(),this.banner(bv[e],[`Kök salan her şeyin evi`,`Güneşin çatlattığı topraklar`,`Nefesin bile donar`,`Yer altında bir ocak yanıyor`,`Her su birikintisi bir şey saklar`,`Işığın üçe ayrıldığı yer`,`Dünyanın eksik parçası`][e]))}level(e){this.banner(`Seviye `+e,`Yetenek puanı kazandın`,`#ffc94d`)}mode(e){if(!this.h)return;clearTimeout(this.mdT),this.md?.remove();let t=this.md=u4(`byt`);t.innerHTML=`<div class="bnr" style="position:static;animation-duration:1.5s"><h1 style="color:#8dffe2">${{"2d":`2D`,"25d":`2.5D`,"3d":`3D`}[e]}</h1></div>`,this.h.append(t),this.mdT=setTimeout(()=>t.remove(),1500)}kir(e){e<=0?(this.kr?.remove(),this.kr=null):(this.kr||(this.kr=u4(`kmb`,`Boyut kırık<div class="bar"><i></i></div>`),this.h.append(this.kr)),this.kr.querySelector(`i`).style.transform=`scaleX(${c3(e)})`)}prompt(e){let t=e&&!this.pn&&!this.dt?e.l+ +!!e.bad:``;if(t===this._pr||(this._pr=t,this.pr?.remove(),this.pr=null,!t))return;let n=this.pr=u4(`ets`+(e.bad?` kt`:``),(this.app.input.touch?``:`<kbd>E</kbd>`)+s4(e.ic)+`<span>${l4(e.l)}</span>`,`button`);n.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.app.input.press(`etki`)}),this.h.append(n)}hot(e){this.C.hot=e,this.g.player.combo=0,this.g.build.sel&&this.buildOff(),this.inv(),this.g.audio.sfx(`tik`,.6)}inv(){if(!this.e)return;let e=this.C;this.e.hot.innerHTML=e.inv.slice(0,8).map((t,n)=>f4(t,n,{on:n===e.hot,k:this.app.input.touch?``:n+1})).join(``),this.pn&&[`canta`,`uretim`,`sandik`].includes(this.pnN)&&this.redraw(),this.bl&&this.buildBar()}quest(){if(!this.e)return;let e=this.C,t=ry[e.q];this.e.q.innerHTML=t?`<b>${l4(t.ad)}</b><ul>${t.g.map((t,n)=>{let r=e.qp[n]||0;return`<li class="${r>=t[2]?`ok`:``}">${_3(t)} ${t[2]>1?`${r}/${t[2]}`:``}</li>`}).join(``)}</ul>`:`<b>Dünya onarıldı</b>`}questDone(e){this.toast(`Görev tamam: `+e.ad,`iyi`),this.banner(e.ad,`Görev tamamlandı`,`#4dffd0`)}bossIntro(e){let t=u4(`sin`,`<div><h1 style="color:${e.c}">${e.D.ad}</h1><h2>${e.D.un}</h2><p>${e.D.d}</p></div>`);this.root.append(t),setTimeout(()=>t.remove(),3300)}bossBar(e){let t=this.e?.bs;t&&this.bossB!==e&&(this.bossB=e,t.classList.toggle(`hid`,!e),this.h.classList.toggle(`bossda`,!!e),e&&(t.innerHTML=`<b>${e.D.ad}</b><span>${e.D.un}</span><div class="bar"><i></i>${e.k.ph.map(e=>`<u style="left:${e*100}%"></u>`).join(``)}</div>`,this.bsI=t.querySelector(`.bar i`),this.bsI._v=``))}bossPhase(e){this.banner([``,``,`İkinci Evre`,`Üçüncü Evre`,`Dördüncü Evre`,`Son Evre`][e.phase],e.D.ad+` öfkelendi`,e.c)}bossEnd(e){this.flash()}flash(){let e=u4(``);e.style.cssText=`inset:0;background:#fff;transition:opacity 1.1s;opacity:.9;z-index:14`,this.root.append(e),requestAnimationFrame(()=>requestAnimationFrame(()=>e.style.opacity=0)),setTimeout(()=>e.remove(),1200)}bossWin(e,t){this.banner(e.D.ad+` yenildi`,t?`Özü artık senin. Yeni tarifler açıldı.`:`Özü çantanda`,e.c)}ending(){this.prompt(null);let e=this.C,t=u4(`olu`,`<h1 style="color:#8dffe2">Gök onarıldı</h1><p style="max-width:46ch">Kharzul yuttuğu dünyayı geri verdi. Ağaçlar köklerine, kayalar yerlerine döndü. Kırık kapanmadı ama artık senin.</p><p class="sat" style="justify-content:center">${m4(e.stat.t)} oynadın · ${e.stat.m} yaratık · ${e.stat.b} muhafız · ${e.stat.d} ölüm</p><button class="btn ates">Dünyada kal</button>`);t.style.background=`radial-gradient(circle,rgba(6,50,40,.5),rgba(2,12,9,.92))`,this.root.append(t),t.querySelector(`button`).onclick=()=>t.remove(),this.g.audio.sfx(`gir`)}death(e){if(this.dt?.remove(),this.dt=null,e===null)return;this.closeAll();let t=this.dt=u4(`olu`,`<h1>Dağıldın</h1><p>${l4(e||`Dünya`)} seni parçaladı. Eşyaların yanında.</p><button class="btn ates" disabled>Yeniden doğ <span></span></button>`);this.root.append(t),document.exitPointerLock?.(),t.querySelector(`button`).onclick=()=>this.g.respawn()}deathT(e){let t=this.dt?.querySelector(`button`);t&&(t.disabled=e>0,t.lastElementChild.textContent=e>0?Math.ceil(e):``)}fade(e,t){let n=this.kr_||=this.root.appendChild(u4(`kar`));n.classList.add(`on`),setTimeout(()=>{e(),setTimeout(()=>{n.classList.remove(`on`),t?.()},260)},340)}chat(e,t){let n=u4(``,`<b>${l4(e)}</b> ${l4(t)}`,`p`);for(this.e.shb.append(n);this.e.shb.children.length>6;)this.e.shb.firstChild.remove();setTimeout(()=>n.remove(),12e3),this.g.audio.sfx(`bildir`,.4)}setView(e){this.set.view=e,this.saveSet(),this.g.dc.setPref(e)}open(e,t){let n=this.g;if(n.player.dead)return;if(e===`yetenek`?(t=e,e=`canta`,this.tab=`yetenek`):e===`gunluk`?(this.tab=e,e=`canta`):e===`uretim`?(this.tab=e,this.stn=t,e=`canta`):e===`canta`&&t!==`k`&&(this.tab=`canta`),e===`insa`)return this.buildOn();if(e===`sohbet`)return this.chatOpen();if(this.close(!0),this.buildOff(),document.exitPointerLock?.(),n.input.active=!1,n.input.down={},n.input.st.x=n.input.st.y=0,this.pnN=e,this.prompt(null),e===`harita`){this.map||=new x4(this),this.map.show(),this.pn=this.map.el;return}let r=this.pn=u4(`pnc`);this.root.append(r),r.addEventListener(`pointerdown`,e=>{e.target===r&&this.close()}),n.audio.sfx(`gec`,.7),this.arg=t,this.redraw()}close(e){this.pn&&(this.pnN===`harita`?this.map.hide():this.pn.remove(),this.pn=null,this.fig?.stop(),this.pnN===`sandik`&&this.g.net?.ev({k:`sn`,id:this.arg,c:this.g.build.chests.get(this.arg)}),this.pnN=null,this.g.input.active=this.g.active,e||this.g.audio.sfx(`tik`,.5))}closeAll(){this.close(!0),this.sb?.remove(),this.sb=null,this.buildOff()}redraw(){let e=this.pn,t=this.pnN;if(!e||t===`harita`)return;let n=e.querySelector(`.scr`)?.scrollTop;this.fig?.stop(),t===`canta`?this.pCanta(e):t===`sandik`?this.pSandik(e):t===`ayar`?this.pAyar(e):t===`arkadas`&&this.app.launcher.friendsPanel(e,()=>this.close());let r=e.querySelector(`.scr`);r&&n&&(r.scrollTop=n);let i=e.querySelector(`.kpt`);i&&(i.onclick=()=>this.close())}frame(e,t,n,r,i){e.innerHTML=`<div class="pan kut${i?` dar`:``}"><div class="bas"><h2>${t}</h2>${n||``}<button class="btn ikon kpt" aria-label="Kapat">${s4(`kapat`)}</button></div>${r}</div>`}pCanta(e){let t=[[`canta`,`canta`,`Çanta`],[`uretim`,`uretim`,`Üretim`],[`yetenek`,`yetenek`,`Yetenek`],[`gunluk`,`gunluk`,`Günlük`]],n=this.C,r=this.tab,i=this.g,a=`<div class="sek">${t.map(e=>`<button class="${e[0]===r?`on`:``}" data-tab="${e[0]}">${s4(e[1])}<span>${e[2]}</span></button>`).join(``)}</div>`,o=``;if(r===`canta`){let e=this.sel??-1,t=n.inv[e],r=t&&$[t.id];o=`<div class="gvd can"><div class="kkl"><div class="fig"></div><div class="tkm">${[[`helm`,`kask`],[`armor`,`zirh`],[`glide`,`kanat`],[`pet`,`yumurta`]].map(([e,t])=>f4(n.eq[e]?{id:n.eq[e],n:1}:null,e,{ic:s4(t)})).join(``)}</div><div style="text-align:center"><b style="font:600 21px/1 var(--disp)">${l4(n.name)}</b><div style="color:var(--dim);font-size:13px">Seviye ${n.lv} · Zırh ${i.player.def}</div></div></div><div class="scr izg">${n.inv.map((t,n)=>f4(t,n,{on:n===e,c:n<8?`ht`:``})).join(``)}</div><div class="bil scr">${r?`<div class="buy">${d4(t.id)}</div><h3>${r.ad}</h3><p>${r.d||m3[r.k]||``}</p><dl>${h3(r)}</dl>${g3(r)}<button class="btn kck" data-e="bol">Yarısını ayır</button><button class="btn kck" data-e="at">Bırak</button>`:`<p style="margin-top:20px">Bir eşya seç. Üst sıra hızlı erişim çubuğundur.</p>`}</div></div>`}if(r===`uretim`){let e=i.build.station(i.player.x,i.player.z,i.player.y),t=this.stn||`hep`,r=Tv.map((t,r)=>({r:t,i:r,st:e.has(t.st),ok:cy(n.inv,t.i)})).filter(e=>t===`hep`||e.r.st===t).sort((e,t)=>(t.st&&t.ok)-(e.st&&e.ok)||t.st-e.st),a=r.find(e=>e.i===this.rc)||r[0],s=a&&$[a.r.o];o=`<div class="gvd ure"><div style="display:grid;grid-template-rows:auto 1fr;gap:9px;min-height:0"><div class="scr sat" style="flex-wrap:nowrap;touch-action:pan-x">${[`hep`,...Object.keys(Ev)].map(n=>`<button class="btn kck" style="flex:none;${t===n?`background:var(--mint2)`:e.has(n)||n===`hep`?``:`opacity:.55`}" data-st="${n}">${n===`hep`?`Tümü`:Ev[n]}</button>`).join(``)}</div><div class="scr trf">${r.map(e=>`<button class="tr ${e.st&&e.ok?`var`:e.st?``:`yok`} ${e===a?`on`:``}" data-r="${e.i}">${d4(e.r.o)}<div><b>${$[e.r.o].ad}${e.r.n>1?` ×`+e.r.n:``}</b><span>${Ev[e.r.st]}</span></div></button>`).join(``)}</div></div>${a?`<div class="bil scr pan"><div class="buy">${d4(a.r.o)}</div><h3>${s.ad}</h3><p>${s.d||m3[s.k]||``}</p><dl>${h3(s)}</dl><div class="mlz">${Object.entries(a.r.i).map(([e,t])=>{let r=oy(n.inv,e);return`<div>${d4(e)}${$[e].ad}<em class="${r<t?`az`:``}">${r}/${t}</em></div>`}).join(``)}</div>${a.st?`<div class="sat"><button class="btn ates" data-u="1" ${a.ok?``:`disabled`}>Üret</button><button class="btn" data-u="5" ${a.ok?``:`disabled`}>×5</button></div>`:`<p style="color:var(--ember2)">Yakında ${Ev[a.r.st]} gerekli</p>`}</div>`:``}</div>`}r===`yetenek`&&(o=`<div class="gvd ytk scr">${[`Öfke`,`Kök`,`Prizma`].map((e,t)=>`<div class="dl pan"><h3>${e}</h3>${ny.filter(e=>e.dal===t).map(e=>{let t=n.sk[e.id]||0;return`<div class="yt"><div><b>${e.ad}</b><span style="display:block">${e.d}</span></div><button class="btn kck" data-y="${e.id}" ${n.sp>0&&t<e.max?``:`disabled`} aria-label="${e.ad} yükselt">${s4(`artı`)}</button><div class="pip">${Array.from({length:e.max},(e,n)=>`<i class="${n<t?`d`:``}"></i>`).join(``)}</div></div>`}).join(``)}</div>`).join(``)}<p style="grid-column:1/-1;font-weight:650;color:${n.sp?`var(--gold)`:`var(--dim)`}">${n.sp?n.sp+` yetenek puanın var`:`Her seviyede bir puan kazanırsın`}</p></div>`),r===`gunluk`&&(o=`<div class="gvd scr grv">${ry.map((e,t)=>[e,t]).filter(([,e])=>e<=n.q+1).reverse().map(([e,t])=>t>n.q?`<div class="gr bit"><h3>Sıradaki: ${e.ad}</h3></div>`:`<div class="gr ${t===n.q?`on`:`bit`}"><h3>${e.ad}</h3><p>${e.d}</p>${t===n.q?`<ul>${e.g.map((e,t)=>`<li>${s4((n.qp[t]||0)>=e[2]?`onay`:`ileri`)}${_3(e)} ${n.qp[t]||0}/${e[2]}</li>`).join(``)}</ul>`:``}</div>`).join(``)}</div>`),this.frame(e,`Gezgin`,a,o),p4(e.firstChild,`click`,`[data-tab]`,e=>{this.tab=e.dataset.tab,i.audio.sfx(`gec`,.5),this.redraw()}),r===`canta`&&(this.fig=this.app.figure(e.querySelector(`.fig`),n.look,i.player.eqLv()),this.drag(e),p4(e.firstChild,`click`,`.tkm .yv`,e=>{i.unequip(e.dataset.i),this.redraw()}),p4(e.firstChild,`click`,`[data-e]`,e=>this.itemAct(e.dataset.e))),r===`uretim`&&(p4(e.firstChild,`click`,`[data-st]`,e=>{this.stn=e.dataset.st,this.rc=null,this.redraw()}),p4(e.firstChild,`click`,`[data-r]`,e=>{this.rc=+e.dataset.r,i.audio.sfx(`tik`,.5),this.redraw()}),p4(e.firstChild,`click`,`[data-u]`,t=>{let n=Tv[this.rc??+e.querySelector(`.tr.on`).dataset.r];i.craft(n,+t.dataset.u),this.redraw()})),r===`yetenek`&&p4(e.firstChild,`click`,`[data-y]`,e=>{let t=e.dataset.y;n.sp>0&&(n.sp--,n.sk[t]=(n.sk[t]||0)+1,i.player.recalc(),i.audio.sfx(`seviye`,.6),this.redraw())})}drag(e,t=()=>this.C.inv){let n=null,r=null,i=0,a,o,s=e.firstChild;s.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.izg .yv`);t&&(n=t,i=0,a=e.clientX,o=e.clientY,t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId))}),s.addEventListener(`pointermove`,e=>{n&&(!i&&Math.hypot(e.clientX-a,e.clientY-o)>9&&n.querySelector(`.ikn`)&&(i=1,r=n.querySelector(`.ikn`).cloneNode(),r.style.cssText+=`;position:fixed;width:${n.offsetWidth}px;height:${n.offsetHeight}px;left:0;top:0;z-index:99`,document.body.append(r)),r&&(r.style.transform=`translate(${e.clientX-n.offsetWidth/2}px,${e.clientY-n.offsetHeight/2}px)`))}),s.addEventListener(`pointerup`,e=>{if(!n)return;let a=n;if(n=null,r?.remove(),r=null,i){let n=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.izg .yv`);if(n&&n!==a){let e=t(a),r=t(n),i=+a.dataset.i,o=+n.dataset.i,s=e[i],c=r[o];if(s&&c&&s.id===c.id&&$[s.id].st>1){let t=Math.min(s.n,$[s.id].st-c.n);c.n+=t,s.n-=t,s.n||(e[i]=null)}else e[i]=c,r[o]=s;this.sel=o,this.g.audio.sfx(`tik`),this.inv()}}else this.sel=+a.dataset.i,this.tapped?.(a),this.g.audio.sfx(`tik`,.5),this.redraw()}),s.addEventListener(`pointercancel`,()=>{n=null,r?.remove(),r=null})}itemAct(e){let t=this.C,n=this.sel,r=t.inv[n],i=this.g;if(r){if(e===`kullan`&&(i.player.at=0,i.player.eat(n)),e===`giy`&&i.equip(n),e===`kur`)return this.close(),this.buildFrom(r.id);if(e===`ele`){let e=t.inv[t.hot];t.inv[t.hot]=r,t.inv[n]=e,this.sel=t.hot}if(e===`bol`&&r.n>1){let e=t.inv.findIndex(e=>!e);if(e>=0){let n=r.n>>1;r.n-=n,t.inv[e]={id:r.id,n}}}if(e===`at`){if($[r.id].ra>=2&&!this.atC){this.atC=1,this.toast(`Nadir eşya. Bırakmak için bir kez daha dokun.`,`uyari`),setTimeout(()=>this.atC=0,2500);return}t.inv[n]=null,i.audio.sfx(`sok`,.6)}this.inv(),this.redraw()}}pSandik(e){let t=this.arg,n=this.g.build,r=n.chests.get(t)||Array(16).fill(null);n.chests.set(t,r),this.frame(e,`Sandık`,``,`<div class="gvd snd"><div class="scr izg s1">${r.map((e,t)=>f4(e,t)).join(``)}</div><div class="scr izg s2">${this.C.inv.map((e,t)=>f4(e,t,{c:t<8?`ht`:``})).join(``)}</div></div>`);let i=e=>e.closest(`.s1`)?r:this.C.inv;this.tapped=e=>{let t=i(e),n=t===r?this.C.inv:r,a=+e.dataset.i,o=t[a];if(!o)return;let s=ay(n,o.id,o.n);t[a]=s?{id:o.id,n:s}:null,this.inv()},this.drag(e,i)}chest(e){this.pnN===`sandik`&&this.arg===e&&this.redraw()}pAyar(e){let t=this.set,n=(e,n)=>`<div class="seg">${n.map(([n,r])=>`<button class="${t[e]===n?`on`:``}" data-k="${e}" data-v='${JSON.stringify(n)}'>${r}</button>`).join(``)}</div>`,r=(e,n,r)=>`<input type="range" min="${n}" max="${r}" step=".05" value="${t[e]}" data-k="${e}" aria-label="${e}">`,i=this.g?.active;this.frame(e,`Ayarlar`,``,`<div class="gvd scr"><div class="ayr"><div class="ay"><span>Ana görünüm<small>Bosslar ve portallar geçici değiştirir</small></span>${n(`view`,[[`3d`,`3D`],[`25d`,`2.5D`]])}</div><div class="ay"><span>Görüntü</span>${n(`tier`,[[`auto`,`Oto`],[`dusuk`,`Hız`],[`orta`,`Orta`],[`yuksek`,`HD`],[`ultra`,`Ultra`]])}</div><div class="ay"><span>Müzik</span>${r(`m`,0,1)}</div><div class="ay"><span>Efekt sesi</span>${r(`s`,0,1)}</div><div class="ay"><span>Kamera hızı</span>${r(`sens`,.3,2.2)}</div><div class="ay"><span>Boss kamerası<small>3D’de muhafıza kendiliğinden döner</small></span>${n(`lock`,[[1,`Açık`],[0,`Kapalı`]])}</div><div class="ay"><span>Sarsıntı</span>${r(`shake`,0,1)}</div><div class="ay"><span>Çubuk sonuna itince koş</span>${n(`run`,[[1,`Açık`],[0,`Kapalı`]])}</div><div class="ay"><span>Hasar sayıları</span>${n(`dmg`,[[1,`Açık`],[0,`Kapalı`]])}</div><div class="ay"><span>Kare sayacı</span>${n(`fps`,[[1,`Açık`],[0,`Kapalı`]])}</div>${t3?`<div class="ay"><span>Ekran yönü</span>${n(`yon`,[[0,`Yatay`],[1,`Dikey`],[2,`Oto`]])}</div>`:`<div class="ay"><span>Tam ekran</span><button class="btn kck" data-f>${s4(`ekran`)} Değiştir</button></div>`}${!i&&this.app.acc.user?`<div class="ay"><span>Hesap<small>${l4(this.app.acc.user.ad)}</small></span><button class="btn kck" data-sil>Hesabı sil</button></div>`:``}</div>${i?`<div class="sat" style="margin-top:12px">${this.g.ctx?`<button class="btn" data-c="diyar">Diyardan çık</button>`:``}${[`wave`,`dance`,`cheer`,`bow_`].map((e,t)=>`<button class="btn" data-em="${e}">${[`El salla`,`Dans et`,`Sevin`,`Selam ver`][t]}</button>`).join(``)}<button class="btn ates" data-c="cik">${s4(`cikis`)} Launcher'a dön</button></div>`:``}</div>`);let a=e.firstChild;p4(a,`click`,`[data-v]`,n=>{t[n.dataset.k]=JSON.parse(n.dataset.v),n.dataset.k===`yon`&&globalThis.DBC?.orient(t.yon),this.apply(),this.redrawAny(e)}),a.addEventListener(`input`,e=>{let n=e.target.dataset.k;n&&(t[n]=+e.target.value,this.apply(!0))}),p4(a,`click`,`[data-f]`,()=>this.app.full()),p4(a,`click`,`[data-sil]`,t=>{let n=t.parentElement;n.innerHTML=`<form class="sat" style="flex:1"><input class="fld" type="password" maxlength="64" placeholder="Silmek için şifreni yaz" aria-label="Şifre" autocomplete="current-password" style="flex:1"><button class="btn kck ates">Kalıcı sil</button></form>`;let r=n.firstChild;r.firstChild.focus(),r.onsubmit=async t=>{t.preventDefault();try{await this.app.acc.erase(r.firstChild.value),e.remove(),this.toast(`Hesabın ve dünyan silindi`,`iyi`)}catch(e){this.toast(e.message,`uyari`)}}}),p4(a,`click`,`[data-em]`,e=>{this.close(),this.g.emote(e.dataset.em)}),p4(a,`click`,`[data-c]`,e=>{this.close(),e.dataset.c===`cik`?this.app.exit():this.g.leaveRealm(!1)})}redrawAny(e){this.pn===e?this.redraw():(this.pAyar(e),e.querySelector(`.kpt`).onclick=()=>e.remove())}apply(e){let t=this.set,n=this.app;this.saveSet(),n.audio.setVol(t.m,t.s),n.input.sens=t.sens,e||(n.applyTier(),n.game?.active&&n.game.dc.pref!==t.view&&n.game.dc.setPref(t.view))}buildOn(){let e=this.g;if(e.ctx||e.boss)return this.toast(`Burada inşa edilemez`,`uyari`);if(this.close(!0),this.bl)return this.buildOff();if(!oy(this.C.inv,`hammer`))return this.toast(`Önce Yapı Çekici üret`,`uyari`);this.bl=u4(`pan ins`),this.h.append(this.bl),this.e.hot.classList.add(`hid`),e.build.select(this.bt||`b_temel0`),this.bt=e.build.sel,this.buildBar()}buildBar(){let e=this.g,t=this.C,n=this.bl.querySelector(`.scr`)?.scrollLeft,r=$[e.build.sel];this.bl.innerHTML=`<button class="btn ikon" data-b="don" aria-label="Döndür">${s4(`don`)}</button><div><div class="scr">${wv.map(n=>f4({id:n,n:1},n,{on:n===e.build.sel,c:cy(t.inv,$[n].c)?``:`yok`})).join(``)}</div><div style="font-weight:650;font-size:12.5px;padding-top:4px">${r?r.ad+` · `+Object.entries(r.c).map(([e,n])=>`${$[e].ad} ${oy(t.inv,e)}/${n}`).join(`, `):``}</div></div><button class="btn ikon" data-b="sok" aria-label="Sök">${s4(`sok`)}</button><button class="btn ikon" data-b="kapat" aria-label="Kapat">${s4(`kapat`)}</button>`;let i=this.bl.querySelector(`.scr`);n&&(i.scrollLeft=n),this.bl._b||(this.bl._b=1,p4(this.bl,`click`,`.yv`,t=>{e.build.select(t.dataset.i),this.bt=t.dataset.i,e.audio.sfx(`tik`),this.buildBar()}),p4(this.bl,`click`,`[data-b]`,t=>{let n=t.dataset.b;n===`kapat`&&this.buildOff(),n===`don`&&(e.build.rot=(e.build.rot+1)%4,e.audio.sfx(`tik`)),n===`sok`&&e.dismantle()}))}buildOff(){this.bl&&(this.bl.remove(),this.bl=null,this.e.hot.classList.remove(`hid`),this.g.build.select(null))}buildFrom(e){this.bt=e,this.buildOn()}chatOpen(){if(this.sb)return;document.exitPointerLock?.();let e=this.g;if(!e.net)return this.toast(`Sohbet çevrimiçi dünyada açılır`,`uyari`);e.input.active=!1;let t=this.sb=u4(`shg`,`<input class="fld" maxlength="140" placeholder="Mesaj yaz" aria-label="Mesaj"><button class="btn ates">Gönder</button>`);this.root.append(t);let n=t.firstChild;n.focus();let r=r=>{r&&n.value.trim()&&e.net.chat(n.value.trim()),t.remove(),this.sb=null,e.input.active=e.active};n.onkeydown=e=>{e.stopPropagation(),e.key===`Enter`&&r(1),e.key===`Escape`&&r(0)},t.lastChild.onclick=()=>r(1),n.onblur=()=>setTimeout(()=>this.sb===t&&!t.contains(document.activeElement)&&r(0),200)}gone(){this.closeAll(),this.h?.remove(),this.h=this.e=null,this.fl=[],this.bossB=void 0,this._pr=this._sp=void 0,this.kr=null,this.dt?.remove(),this.dt=null,this.bl=null}},p3=(e,t,n)=>e?t:n,m3={mat:`Üretim malzemesi.`,food:`Yemek için eline alıp vur ya da Kullan.`,tool:`Kaynak toplar, sıkışınca dövüşür.`,weapon:`Üç vuruşluk kombo yapar.`,place:`İnşa listesinden kurulur.`,armor:`Hasarı azaltır.`,helm:`Hasarı azaltır.`,torch:`Işık ve biraz sıcaklık verir.`,bow:`Basılı tut, gerginlik arttıkça güçlenir.`},h3=e=>[e.dmg&&[`Hasar`,e.dmg],e.pw&&e.k===`tool`&&[`Toplama gücü`,e.pw],e.def&&[`Zırh`,e.def],e.f&&[`Tokluk`,`+`+e.f],e.w&&[`Su`,`+`+e.w],e.hp&&e.k!==`place`&&[`Can`,(e.hp>0?`+`:``)+e.hp],e.en&&[`Prizma`,`+`+e.en],e.cold&&[`Soğuk koruması`,`Var`]].filter(Boolean).map(e=>`<dt>${e[0]}</dt><dd>${e[1]}</dd>`).join(``),g3=e=>[`food`,`potion`].includes(e.k)?`<button class="btn ates" data-e="kullan">Kullan</button>`:[`armor`,`helm`,`glide`,`pet`].includes(e.k)?`<button class="btn ates" data-e="giy">Kuşan</button>`:e.k===`place`?`<button class="btn ates" data-e="kur">Kur</button>`:e.k===`mat`||e.k===`key`?``:`<button class="btn ates" data-e="ele">Ele al</button>`,_3=e=>({topla:()=>$[e[1]].ad+` topla`,uret:()=>$[e[1]].ad+` üret`,kur:()=>({b_temel:`Zemin`,b_duvar:`Duvar`,b_kapi:`Kapı`}[e[1]]||$[e[1]]?.ad)+` kur`,kirma:()=>`Boyutu kır`,yoltasi:()=>`Yol taşı uyandır`,diyar:()=>`Bir diyarı aş`,boss:()=>Sv.find(t=>t.id===e[1]).ad+` muhafızını yen`})[e[0]](),v3=[[`Gökyüzü kırıldı`,`Yedi muhafız uyandı. Her biri kendi bölgesini kilitledi, en sonuncusu dünyayı yutuyor.`],[`Boyut Kırma`,`Prizmanla dünyayı 2D düzleme indir. Derinlik kaybolur, aynı hattaki her şeye tek vuruşla ulaşırsın.`],[`Birlikte onarın`,`Arkadaşının yanında Katıl’a bas, aynı dünyada beş kişiye kadar inşa edin ve muhafız avlayın.`],[`Full HD doku paketi`,`Üstteki Full HD düğmesiyle 1024 piksel dokuları cihazına kur.`]],y3=e=>(e/1048576).toFixed(+(e<1e7)).replace(`.`,`,`),b3=class{constructor(e){let t=this.el=u4(``);t.id=`sahne`;let n=document.createElement(`canvas`);t.append(n),e.prepend(t);let r=this.g=n.getContext(`webgl`,{antialias:!1,alpha:!1});if(this.c=n,!r)return;let i=(e,t)=>{let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)||console.warn(r.getShaderInfoLog(n)),n},a=r.createProgram();r.attachShader(a,i(r.VERTEX_SHADER,`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`)),r.attachShader(a,i(r.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t,k;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float f(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=n(p)*w;p=p*2.03+7.;w*=.5;}return a;}
      void main(){vec2 u=(gl_FragCoord.xy-.5*r)/r.y;vec2 c=u-vec2(.32*min(1.6,r.x/r.y)/1.78,.13);float y=u.y;vec3 col=mix(vec3(.98,.47,.2),vec3(.09,.36,.36),smoothstep(-.32,.14,y));col=mix(col,vec3(.015,.075,.09),smoothstep(.05,.62,y));float cl=f(vec2(u.x*2.+t*.02,y*6.));col=mix(col,col*1.5+vec3(.22,.09,.03),smoothstep(.45,.8,cl)*smoothstep(.45,-.1,y));
      float au=f(vec2(u.x*3.+t*.05,t*.04))*.25;float cu=smoothstep(.02,.0,abs(y-.27-au+.12*sin(u.x*2.+t*.1))-.03)*.5+smoothstep(.17,0.,abs(y-.35-au))*.35;col+=vec3(.08,.75,.55)*cu*(.6+.4*n(vec2(u.x*22.,t*.7)));
      float R=length(c),A=atan(c.y,c.x);float AA=fract(A/6.28318+.5+t*.008)*20.;float seg=floor(AA);float jr=h(vec2(seg,3.))*.035*(1.+.5*sin(t+seg));float ring=smoothstep(.02,.0,abs(R-.235-jr)-.011)*step(.09,fract(AA));col+=ring*mix(vec3(.4,1.,.85),vec3(1.,.72,.3),h(vec2(seg,9.)))*1.5;float sp=f(vec2(cos(A*2.+4.6/(R+.12)-t*.55)*1.7+4.,sin(A*2.+4.6/(R+.12)-t*.55)*1.7+R*7.));col=mix(col,vec3(.35,1.,.85)*sp*1.3+vec3(1.,.6,.25)*pow(sp,4.)*3.,smoothstep(.235,.05,R)*.85);col+=vec3(.25,.95,.75)*.05/(abs(R-.235)+.045);
      for(int i=0;i<4;i++){float d=float(i),z=1.+d*.7;float m=f(vec2(u.x*(2.6-d*.35)+d*9.+t*.006*(d+1.),d*3.))*.42-.3-d*.075+.1*abs(u.x)*(3.-d)*.4;if(d>1.)m+=.02*abs(sin(u.x*70.*(1.+d*.2)+n(vec2(u.x*20.,d))*4.));float e=smoothstep(.004,-.004,y-m);col=mix(col,mix(vec3(.13,.34,.33),vec3(.008,.035,.03),d/3.)+vec3(.9,.42,.15)*smoothstep(.05,0.,m-y)*.16*(3.-d)/3.,e);}
      for(int i=0;i<3;i++){float d=float(i)+1.;vec2 q=u*vec2(9.*d,7.*d)+vec2(sin(t*.4+d)*.6,-t*(.35+.12*d));vec2 g=floor(q);float s=h(g+d*17.);vec2 o=fract(q)-.5-(vec2(h(g),h(g+3.))-.5)*.6;col+=step(.8,s)*smoothstep(.09,.0,length(o))*mix(vec3(1.,.5,.15),vec3(.35,1.,.8),step(.92,s))*(.6+.4*sin(t*3.+s*60.))*1.4;}
      col*=1.-.3*dot(u,u);gl_FragColor=vec4(pow(col/(1.+col*.35),vec3(.92)),1.);}`)),r.linkProgram(a),r.useProgram(a);let o=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,o),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.bindAttribLocation(a,0,`a`),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),this.ur=r.getUniformLocation(a,`r`),this.ut=r.getUniformLocation(a,`t`),this.t0=performance.now(),this.on=!0;let s=()=>{if(!this.on)return;let e=Math.round(innerWidth*.7),t=Math.round(innerHeight*.7);(n.width!==e||n.height!==t)&&(n.width=e,n.height=t,r.viewport(0,0,e,t)),r.uniform2f(this.ur,e,t),r.uniform1f(this.ut,(performance.now()-this.t0)/1e3+20),r.drawArrays(r.TRIANGLES,0,3),setTimeout(()=>requestAnimationFrame(s),24)};s()}hide(){this.el.classList.add(`git`),setTimeout(()=>{this.on=!1,this.g?.getExtension(`WEBGL_lose_context`)?.loseContext(),this.el.remove()},1500)}},x3=class{constructor(e){this.app=e,this.ui=e.ui,this.acc=e.acc,this.tab=`haber`,this.mode=`giris`,this.ready=!1;let t=this.el=u4(``);t.id=`lnc`,e.ui.root.append(t),t.innerHTML=`<div class="l-ust"><div class="dur"><i class="nk"></i><span></span></div>${t3?``:`<a class="btn kck apk" href="https://raw.githubusercontent.com/DrabornEagle/DraBornCraft/HEAD/apk/DraBornCraft.apk">${s4(`indir`)} Android</a>`}<button class="btn kck" data-a="hd">${s4(`indir`)} Full HD</button><button class="btn ikon kck" data-a="ses" aria-label="Müziği aç ya da kapat" style="width:38px">${s4(`ses`)}</button>${t3?``:`<button class="btn ikon kck" data-a="ekran" aria-label="Tam ekran" style="width:38px">${s4(`ekran`)}</button>`}<button class="btn ikon kck" data-a="ayar" aria-label="Ayarlar" style="width:38px">${s4(`ayar`)}</button></div><div class="l-sol"><div class="logo"><img src="${S3}" alt="DraBornCraft"></div><p class="slg">Dünya üç boyuta bölündü. <b>Boyutları kır</b>, yedi muhafızı yen, yuttukları dünyayı geri al.</p><div class="pan kart"></div></div><div></div><div class="l-sag"></div><div class="l-alt"><div class="gun"><div class="yz"><b></b><span></span></div><div class="bar"><i style="transform:scaleX(0)"></i></div></div><button class="oyna" disabled><span>Oyna</span></button></div>`,t.querySelector(`.logo`).style.setProperty(`--lg`,`url(${S3})`);let n=e=>t.querySelector(e);this.e={st:n(`.gun b`),sp:n(`.gun span`),bar:n(`.gun i`),play:n(`.oyna`),card:n(`.kart`),right:n(`.l-sag`),dot:n(`.nk`),dt:n(`.dur span`),hd:n(`[data-a=hd]`)},p4(t,`click`,`[data-a]`,e=>this.act(e.dataset.a,e)),p4(t,`click`,`button`,()=>e.audio.sfx(`tik`,.5)),this.e.play.onclick=()=>e.play(),t.addEventListener(`keydown`,e=>e.stopPropagation()),this.card(),this.right(),this.status(`Başlatılıyor`,0)}status(e,t,n=``){this.e.st.textContent=e,this.e.sp.textContent=n,t!==void 0&&(this.e.bar.style.transform=`scaleX(${t})`)}net(){let e=this.acc.online;this.e.dot.classList.toggle(`on`,e),this.e.dt.textContent=e?this.acc.user?`Çevrimiçi`:`Sunucu açık`:`Çevrimdışı`}setReady(){this.ready=!0;let e=this.e.play;e.disabled=!1,this.status(`Hazır`,1,`v0.1`)}act(e,t){let n=this.app;if(e===`ayar`){let e=u4(`pnc`);this.ui.root.append(e),e.addEventListener(`pointerdown`,t=>{t.target===e&&e.remove()}),this.ui.pAyar(e),e.querySelector(`.kpt`).onclick=()=>e.remove()}if(e===`ekran`&&n.full(),e===`ses`){let e=this.ui.set;e.m=e.m>0?0:.7,t.innerHTML=s4(e.m?`ses`:`sessiz`),this.ui.apply(!0)}e===`hd`&&this.hd()}card(e=``){let t=this.e.card,n=this.acc,r=this.app.char;if(n.user||this.guest&&r){let i=n.user;t.innerHTML=`<div class="kisi"><div class="yz"></div><div><b>${l4(i?.ad||r.name)}</b><span>${r?`Seviye ${r.lv} ${ty[r.look.kok].ad} · ${Object.keys(r.beaten).length}/7 muhafız`:`Henüz karakterin yok`}</span></div></div><div class="sat">${i?``:`<button class="btn kck" data-g="kayit">Hesap aç</button>`}<button class="btn kck" data-g="gorunum">${r?`Görünüm`:`Karakter yarat`}</button><button class="btn kck" data-g="cik">Çıkış</button></div><p class="hata">${l4(e)}</p>`,r&&this.app.game&&(this.pf?.stop(),this.pf=this.app.figure(t.querySelector(`.yz`),r.look,{},!0))}else t.innerHTML=`<form style="display:grid;gap:10px"><h2>${this.mode===`giris`?`Gezgin girişi`:`Yeni gezgin`}</h2><div class="gfr"><input class="fld" name="ad" autocomplete="username" placeholder="Kullanıcı adı" aria-label="Kullanıcı adı" maxlength="16" spellcheck="false"><input class="fld" name="sifre" type="password" autocomplete="${this.mode===`giris`?`current-password`:`new-password`}" placeholder="Şifre (en az 6 karakter)" aria-label="Şifre" maxlength="64"></div><p class="hata" role="alert">${l4(e)}</p><div class="sat"><button class="btn ates" type="submit">${this.mode===`giris`?`Giriş yap`:`Hesap aç`}</button></div><div class="sat" style="justify-content:space-between"><button type="button" class="lnk" data-g="mod">${this.mode===`giris`?`Hesap aç`:`Giriş yap`}</button><button type="button" class="lnk" data-g="misafir">Çevrimdışı oyna</button></div>${this.mode===`giris`?``:`<p style="text-align:center;font-size:12px"><a class="lnk" href="./gizlilik.html" style="font-size:12px">Ne saklanır, nasıl silinir?</a></p>`}</form>`;let i=t.querySelector(`form`);i&&(i.onsubmit=async e=>{e.preventDefault();let t=i.ad.value.trim(),r=i.sifre.value,a=i.querySelector(`.hata`),o=i.querySelector(`[type=submit]`);if(!/^[A-Za-z0-9ÇçĞğİıÖöŞşÜü_]{3,16}$/.test(t))return a.textContent=`Ad 3-16 harf, rakam ya da _ olmalı.`;if(r.length<6)return a.textContent=`Şifre en az 6 karakter olmalı.`;o.disabled=!0,a.textContent=``;try{await(this.mode===`giris`?n.login(t,r):n.register(t,r)),this.app.audio.sfx(`gir`),await this.app.afterLogin()}catch(e){a.textContent=e.message,this.app.audio.sfx(`hata`),o.disabled=!1}}),this._on||=p4(t,`click`,`[data-g]`,e=>{let t=e.dataset.g;t===`mod`&&(this.mode=this.mode===`giris`?`kayit`:`giris`,this.card()),t===`kayit`&&(this.guest=!1,this.mode=`kayit`,this.app.keepGuest=!0,this.card()),t===`misafir`&&(this.guest=!0,this.app.guest()),t===`gorunum`&&this.app.create(),t===`cik`&&(this.guest=!1,n.user&&n.logout(),this.app.char=null,this.card(),this.right(),this.net())})||1,this.net()}right(){let e=this.e.right,t=this.acc,n=[[`haber`,`Haberler`],[`muhafiz`,`Muhafızlar`],[`arkadas`,`Arkadaşlar`]],r=e.querySelector(`.scr`)?.scrollTop;e.innerHTML=`<div class="sek">${n.map(e=>`<button data-t="${e[0]}" class="${this.tab===e[0]?`on`:``}">${e[1]}${e[0]===`arkadas`&&t.reqs.length?` (${t.reqs.length})`:``}</button>`).join(``)}</div><div class="pan l-ic scr"></div>`;let i=e.lastChild;this.tab===`haber`&&(i.innerHTML=(this.app.upd?.remote?.news||v3).map(e=>`<div class="hbr"><b>${l4(e[0])}</b><span>${l4(e[1])}</span></div>`).join(``)),this.tab===`muhafiz`&&(i.innerHTML=Sv.map((e,t)=>`<div class="muh"><i class="bi" style="background:url(${C3}) ${t/6*100}% 0/700% 100%"></i><div><b style="color:${xv[t]}">${e.ad}</b><span>${e.un}${this.app.char?.beaten[e.id]?` · yenildi`:``}</span></div></div>`).join(``)),this.tab===`arkadas`&&this.friends(i),r&&(i.scrollTop=r),this._r||(this._r=1,p4(e,`click`,`[data-t]`,e=>{this.tab=e.dataset.t,this.right()}))}friends(e,t){let n=this.acc;if(!n.user){e.innerHTML=`<p style="color:var(--dim)">Arkadaş eklemek ve dünyalarına katılmak için giriş yap.</p>`;return}e.innerHTML=`<form class="sat" style="flex-wrap:nowrap"><input class="fld" placeholder="Kullanıcı adı" aria-label="Eklenecek kullanıcı adı" maxlength="16" value="${l4(e.querySelector?.(`input`)?.value||``)}"><button class="btn" style="flex:none">Ekle</button></form><p class="hata"></p>${n.reqs.map(e=>`<div class="ark"><div><b>${l4(e.ad)}</b><span>Arkadaşlık isteği</span></div><button class="btn kck ates" data-o="kabul" data-n="${l4(e.ad)}">Kabul</button><button class="btn kck" data-o="sil" data-n="${l4(e.ad)}" aria-label="Reddet">${s4(`kapat`)}</button></div>`).join(``)}${n.friends.map(e=>((e,t)=>`<div class="ark"><i class="nk ${e.on?`on`:``}"></i><div><b>${l4(e.ad)}</b><span>${e.on?e.w?`Oyunda`:`Launcherda`:e.s?m4((Date.now()-e.s)/1e3)+` önce`:`Çevrimdışı`}${e.lv?` · Sv `+e.lv:``}</span></div>${t}</div>`)(e,`${e.w&&e.w!==this.app.room?.w?`<button class="btn kck ates" data-j="${l4(e.w)}">Katıl</button>`:``}<button class="btn kck" data-o="sil" data-n="${l4(e.ad)}" aria-label="${l4(e.ad)} arkadaşlıktan çıkar">${s4(`kapat`)}</button>`)).join(``)||(n.reqs.length?``:`<p style="color:var(--dim)">Arkadaşının kullanıcı adını yazıp ekle. Kabul edince Katıl düğmesi burada belirir.</p>`)}`;let r=e.querySelector(`.hata`),i=async(i,a,o)=>{if(i===`sil`&&o&&!o.dataset.c&&n.friends.some(e=>e.ad===a))o.dataset.c=1,o.textContent=`Sil?`;else try{await n.friend(i,a),this.app.audio.sfx(`bildir`,.6),this.friends(e,t),i===`ekle`&&(e.querySelector(`.hata`).innerHTML=`<span style="color:var(--mint)">İstek gönderildi.</span>`)}catch(e){r.textContent=e.message,this.app.audio.sfx(`hata`)}},a=e.querySelector(`form`);a.onsubmit=e=>{e.preventDefault();let t=a.firstChild.value.trim();t&&(a.firstChild.value=``,i(`ekle`,t))},e._o||(e._o=1,p4(e,`click`,`[data-o]`,t=>e._go(t.dataset.o,t.dataset.n,t)),p4(e,`click`,`[data-j]`,e=>{t?.(),this.app.join(e.dataset.j)})),e._go=i}friendsPanel(e,t){e.innerHTML=`<div class="pan kut dar"><div class="bas"><h2>Arkadaşlar</h2><button class="btn ikon kpt" aria-label="Kapat">${s4(`kapat`)}</button></div><div class="gvd scr" style="align-content:start"></div></div>`;let n=e.querySelector(`.gvd`);this.friends(n,t),n.addEventListener(`keydown`,e=>e.stopPropagation()),this.acc.user&&this.acc.poll(this.app.room?.w).then(()=>n.isConnected&&!n.contains(document.activeElement)&&this.friends(n,t)).catch(()=>{})}async hdLabel(){let e=await this.app.upd.hdState();return this.e.hd.innerHTML=e?`${s4(`onay`)} Full HD ${this.ui.set.hd?`açık`:`kapalı`}`:`${s4(`indir`)} Full HD`,e}async hd(){let e=this.app.upd,t=this.ui.set;if(!this.hdB){if(await e.hdState())t.hd=+!t.hd,this.ui.saveSet(),this.hdLabel(),await this.app.textures();else{this.hdB=1;try{await e.hdGet((e,t,n)=>this.status(`Full HD doku paketi iniyor`,e/t,`${y3(e)} / ${y3(t)} MB · ${y3(n)} MB/sn`)),t.hd=1,this.ui.saveSet(),this.status(`Full HD dokular yükleniyor`,1),await this.app.textures(),this.status(`Hazır`,1,`v0.1 · Full HD`),this.app.audio.sfx(`gorev`)}catch(e){this.status(`Paket indirilemedi: `+e.message,0)}this.hdB=0,this.hdLabel()}}}show(){this.el.classList.remove(`git`),this.card(),this.right(),this.net()}hide(){this.el.classList.add(`git`),this.pf?.stop(),this.pf=null}},S3=new URL(new URL(`../css/logo.webp`,import.meta.url).href,``+import.meta.url).href,C3=new URL(new URL(`../css/muhafiz.webp`,import.meta.url).href,``+import.meta.url).href,w3=[`Kısa`,`Dağınık`,`Uzun`,`Topuz`,`Örgü`,`Yele`,`Kıvırcık`,`Mohawk`],T3=e=>e[Math.random()*e.length|0],E3=globalThis.DBC_API||(location.port===`5199`?`http://127.0.0.1:8787`:`https://draborncraft-online.draborneagle.workers.dev`),e6=class{constructor(){try{let e=JSON.parse(localStorage.dbc_oturum||`null`);this.tok=e?.t,this.user=e?.u}catch{}this.friends=[],this.reqs=[],this.online=!1,this.char=null}async api(e,t,n=9e3){let r=new AbortController,i=setTimeout(()=>r.abort(),n);try{let n=await fetch(E3+e,{method:t===void 0?`GET`:`POST`,headers:{...t===void 0?{}:{"Content-Type":`application/json`},...this.tok?{Authorization:`Bearer `+this.tok}:{}},body:t===void 0?void 0:JSON.stringify(t),signal:r.signal}),i=await n.json().catch(()=>({}));if(n.status===401&&this.tok&&e!==`/giris`&&this.logout(!0),!n.ok)throw Error(i.hata||`Sunucu yanıt vermedi`);return this.online=!0,i}catch(e){throw e.name===`AbortError`||e instanceof TypeError?(this.online=!1,Error(`Sunucuya ulaşılamadı. Bağlantını denetle.`)):e}finally{clearTimeout(i)}}_in(e){return this.tok=e.t,this.user=e.u,this.char=e.k||null,localStorage.dbc_oturum=JSON.stringify({t:e.t,u:e.u}),e}async register(e,t){return this._in(await this.api(`/kayit`,{ad:e,sifre:t}))}async login(e,t){return this._in(await this.api(`/giris`,{ad:e,sifre:t}))}async me(){let e=await this.api(`/ben`);return this.user=e.u,this.char=e.k||null,this.setF(e),e}setF(e){this.friends=e.f||[],this.reqs=e.i||[]}logout(e){e||this.api(`/cikis`,{}).catch(()=>{}),this.tok=this.user=this.char=null,this.friends=[],this.reqs=[],delete localStorage.dbc_oturum,this.onOut?.()}async poll(e){let t=await this.api(`/nabiz`,{w:e||null});return this.setF(t),t}async friend(e,t){let n=await this.api(`/arkadas`,{op:e,ad:t});return this.setF(n),n}async erase(e){await this.api(`/sil`,{sifre:e});let t=this.user?.id;delete localStorage[`dbc_k_`+t],delete localStorage[`dbc_d_`+t],this.logout(!0)}saveChar(e){return this.api(`/kaydet`,{k:e})}},t6=class{constructor(e,t){this.app=e,this.w=t,this.me=null,this.st=0,this.sT=0,this.mT=0,this.q=[],this.dead=!1,this.tries=0}get g(){return this.app.game}open(){return new Promise((e,t)=>{this.res=e,this.rej=t,this._c(),setTimeout(()=>{this.ok||(this.close(),t(Error(`Dünyaya bağlanılamadı`)))},12e3)})}async _c(){try{let{b:e}=await this.app.acc.api(`/bilet`,{w:this.w}),t=this.ws=new WebSocket(E3.replace(/^http/,`ws`)+`/oda/`+encodeURIComponent(this.w)+`?b=`+encodeURIComponent(e));t.onmessage=e=>this.on(JSON.parse(e.data)),t.onclose=e=>{this.dead||t!==this.ws||(e.code===4001?(this.dead=!0,this.ok?this.app.kicked(`Hesabın başka cihazda açıldı`):this.rej?.(Error(`Hesabın başka cihazda açıldı`))):!this.ok||e.code===4003||e.code===4004?this.rej?.(Error(e.code===4004?`Dünya dolu (5 oyuncu)`:`Bu dünyaya girme iznin yok`)):this.re())},t.onerror=()=>{}}catch(e){this.ok?this.re():this.rej?.(e)}}re(){if(!(this.dead||this.rt)){if(++this.tries>8){this.app.ui.toast(`Bağlantı koptu. Çevrimdışı devam ediyorsun.`,`uyari`),this.dead=!0,this.g.setHost(!0),this.g.net=null;for(let e of this.g.rem.values())e.dispose(),e.tag?.remove();this.g.rem.clear()}else this.app.ui.toast(`Yeniden bağlanıyor…`,`uyari`),this.rt=setTimeout(()=>{this.rt=0,this._c()},Math.min(9e3,700*1.7**this.tries))}}send(e){this.ws?.readyState===1&&this.ws.send(JSON.stringify(e))}hello(){let e=this.app.game?.C||this.app.char,t=this.g?.player,n=t?t.eqLv():{};return{ad:e.name,look:e.look,lv:e.lv,eq:{a:n.armor??-1,h:n.helm??-1},pet:e.eq.pet}}on(e){let t=this.g;if(e.t===`merhaba`){if(this.me=e.id,this.first=!this.ok,this.tries=0,this.first)this.ok=!0,this.world=e.w,this.host=e.host===e.id,this.peers=e.p,this.boss0=e.b,this.res(this);else{t.setHost(e.host===e.id);for(let t of e.p)this.peer(t)}this.send({t:`ben`,d:this.hello()})}else if(!t?.active||t.net!==this)this.q.push(e);else switch(e.t){case`gel`:this.peer(e.p),this.app.ui.toast(e.p.name+` dünyaya geldi`,`iyi`),t.audio.sfx(`bildir`),this._ds=0;break;case`git`:{let n=t.rem.get(e.id);n&&(this.app.ui.toast(n.name+` ayrıldı`),n.dispose(),n.tag?.remove(),t.rem.delete(e.id));break}case`bilgi`:t.rem.get(e.id)?.info(e.d);break;case`host`:t.setHost(e.id===this.me);break;case`d`:t.rem.get(e.id)?.set(e.a);break;case`m`:if(t.onMobs(e.l),e.s!==void 0&&!t.isHost){let n=e.s-t.sky.time;Math.abs(n)>.01&&(t.sky.time=e.s)}break;case`v`:if(e.i===`boss`){let n=t.boss;n&&n.damage(e.d)}else{let n=t.mobs.get(e.i),r=t.rem.get(e.id);n&&n.hit(e.d,r?.x??n.x,r?.z??n.z)}break;case`gone`:t.onGone(e.p,e.ms,e.by);break;case`ev`:t.onEvent(e.e);break;case`boss`:t.bossMsg(e.b);break;case`fx`:this.fxIn(e);break;case`c`:this.app.ui.chat(e.n,e.s);{let n=t.rem.get(e.id);n&&this.app.ui.float(n.x,n.y+2.6,n.z,e.s.slice(0,40),``)}}}peer(e){let t=this.g;t.rem.has(e.id)?t.rem.get(e.id).info(e):t.rem.set(e.id,new this.app.Remote(t,e))}start(){let e=this.g;e.net=this,e.isHost=this.host;for(let e of this.peers)this.peer(e);for(let e of this.q)this.on(e);this.q=[],this.boss0&&e.bossMsg({...this.boss0,late:1})}fxIn(e){let t=this.g,n=t.rem.get(e.id),r=e.d;n&&!n.away&&(e.k===`ok`&&(n.av.play(`shoot`,.3),t.arrow({x:r[0][0],y:r[0][1],z:r[0][2]},r[1]),t.audio.sfx(`ok`,.6,1,n)),e.k===`isin`&&(n.av.play(`thrust`,.36),t.bolt({x:r[0][0],y:r[0][1],z:r[0][2]},r[1]),t.audio.sfx(`isin`,.5,1,n)),e.k===`vur`&&(n.av.play(r[0],r[1]),t.audio.sfx(`savur`,.4,1,n)),e.k===`ifade`&&n.av.play(r,r===`dance`?4:1.8))}tick(e){let t=this.g,n=t.player,r=e=>Math.round(e*100)/100;if(this.sT-=e,this.sT<=0){this.sT=t.rem.size?.1:.6;let e=+!!n.ground|(n.swim?2:0)|(n.glide?4:0)|(n.aim?8:0)|(n.dead?16:0)|(t.ctx?32:0),i=[r(n.x),r(n.y),r(n.z),r(n.ry),e,r(n.hp/n.maxHp),n.av.hold||0],a=i.join();(a!==this._ds||(this.kT=(this.kT||0)+1)>20)&&(this._ds=a,this.kT=0,this.send({t:`d`,a:i}))}let i=n.av.act;i&&i!==this._ac&&/swing|roll|gather|cast|eat/.test(i)&&this.fx(`vur`,[i,n.av.ad]),this._ac=i;let a=JSON.stringify(this.hello());a!==this._h&&(this._h=a,this.send({t:`ben`,d:JSON.parse(a)})),t.isHost&&(this.mT-=e,t.rem.size&&this.mT>.16&&(this.mT=0),this.mT<=0&&(this.mT=t.rem.size?.16:5,t.rem.size?this.send({t:`m`,l:[...t.mobs.values()].map(e=>e.snap()),s:Math.round(t.sky.time*1e4)/1e4}):this.send({t:`saat`,s:t.sky.time})))}dirty(){this._ds=``,this.sT=0}hit(e,t){this.send({t:`v`,i:e,d:Math.round(t*10)/10})}gone(e,t,n){this.send({t:`gone`,p:e,ms:t,by:n?`boss`:void 0})}ev(e){this.send({t:`ev`,e})}fx(e,t){(e===`ok`||e===`isin`)&&(t=[[t[0].x,t[0].y,t[0].z].map(e=>Math.round(e*100)/100),t[1].map(e=>Math.round(e*100)/100)]),this.send({t:`fx`,k:e,d:t})}mobAct(){}boss(e,t){this.send({t:`boss`,b:e,all:t?1:void 0})}chat(e){this.send({t:`c`,s:e})}close(){this.dead=!0,clearTimeout(this.rt);try{this.ws?.close()}catch{}}},n6=e=>(e/1048576).toFixed(+(e<1e7)).replace(`.`,`,`),r6=(e,t)=>{try{return JSON.parse(localStorage[e])??t}catch{return t}},i6=(e,t)=>{try{localStorage[e]=JSON.stringify(t)}catch{}},a6=globalThis.app=new class{constructor(){this.canvas=document.querySelector(`#c`),this.audio=new h1,this.input=new y1(this.canvas),this.acc=new e6,this.upd=new s3,this.ui=new f3(this),this.char=null,this.room=null,this.Remote=l2,this.figs=new Set,this.back=new b3(this.ui.root),this.launcher=new x3(this);let e=this.ui.set;this.audio.setVol(e.m,e.s),this.input.sens=e.sens,this.input.wantLock=()=>!this.input.touch&&this.game?.active&&!this.ui.pn&&!this.ui.sb&&this.game.dc.mode===`3d`;let t=()=>{this.audio.wake(),this.game?.active||(this.audio.want=null),this.game?.active||this.audio.music(`launcher`,1.2)};for(let e of[`pointerdown`,`keydown`])addEventListener(e,t,{once:!0,capture:!0});this.acc.onOut=()=>{this.char=null,this.launcher.card(),this.launcher.right()},document.addEventListener(`visibilitychange`,()=>{this.hidden=document.hidden,document.hidden?(this.game?.save(),this.audio.pause?.(!0)):(this.audio.pause?.(!1),this.last=performance.now())}),addEventListener(`pagehide`,()=>this.game?.save()),globalThis.__geri=()=>this.game?.active?(this.ui.key(`kapat`),!0):!1}async boot(){let e=this.launcher;try{e.status(`Güncelleme denetleniyor`,.03);let t=this.session();await this.upd.init();let n=await this.upd.check();if(n.state===`yeni`&&n.files.length){await this.patch(n);return}if(n.state===`kabuk`){e.status(`Yeni sürüm için uygulamayı güncelle`,1),e.e.play.disabled=!1,e.e.play.firstChild.textContent=`APK indir`,e.e.play.onclick=()=>{e.e.play.disabled=!0,this.upd.onNat=(t,n)=>{t===`p`?e.status(`Uygulama iniyor`,n[0]/n[1],`${n6(n[0])} / ${n6(n[1])} MB · ${n6(n[2])} MB/sn`):(e.e.play.disabled=!1,e.status(t===`ok`?`Kurulum ekranını onayla`:n,+(t===`ok`)))},globalThis.DBC.apk(this.upd.apk())};return}this.offline=n.state===`cevrimdisi`,await this.load(),await t,e.card(),e.right(),e.setReady(),this.offline&&e.status(`Çevrimdışı hazır`,1,`v0.1`)}catch(t){console.error(t),e.status(`Başlatılamadı: `+(t.message||t),0);let n=e.e.play;n.disabled=!1,n.firstChild.textContent=`Yeniden dene`,n.onclick=()=>location.reload()}}async patch(e){let t=this.launcher,n=this.upd.remote.version;t.status(`v${n} güncellemesi bulundu`,0,n6(e.bytes)+` MB`);try{await this.upd.update(e.files,(e,r,i,a)=>t.status(`v${n} GitHub’dan iniyor`,e/r,`${n6(e)} / ${n6(r)} MB · ${n6(i)} MB/sn`)),t.status(`v${n} kuruldu, yeniden başlıyor`,1),setTimeout(()=>this.upd.restart(),700)}catch(e){console.warn(e),t.status(`Güncelleme inemedi, yüklü sürüm açılıyor`,0),this.offline=!0,await this.load(),t.card(),t.setReady()}}tier(){let e=this.ui.set.tier;if(e!==`auto`)return e;let t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||4;return matchMedia(`(pointer:coarse)`).matches?this.autoT||(t<=3||n<=4?`dusuk`:`orta`):this.autoT||(t<=4?`orta`:`yuksek`)}applyTier(){if(!this.eng)return;let e=this.tier();e!==this.eng.tier&&(this.eng.scale=1,this.eng.applyTier(e))}async load(){let e=this.launcher,t=this.eng=new S_(this.canvas,this.tier());t.onLost=()=>{this.game?.save(),e.status(`Görüntü birimi yeniden başlıyor`,0),setTimeout(()=>location.reload(),600)},await d1(t=>e.status(`Dünya yükleniyor`,.05+t*.5,Math.round(t*100)+`%`)),await this.textures(t=>e.status(`Dokular yükleniyor`,.55+t*.35,Math.round(t*100)+`%`)),e.status(`Kıta kuruluyor`,.92),await new Promise(e=>setTimeout(e,30)),this.dc=new e1,this.dc.pref=this.dc.mode=this.ui.set.view,this.game=new i4(t,this.dc,this.audio,this.input,this.ui),this.game.onSave=(e,t)=>this.persist(e,t),this.stage(),e.status(`Gölgelendiriciler hazırlanıyor`,.97),await new Promise(e=>setTimeout(e,30));let n=t.render;t.render=()=>{},this.last=performance.now(),this.frame(this.last),t.render=n,await t.warm(this.game.scene,this.dc.cam,t=>e.status(`Gölgelendiriciler hazırlanıyor`,.97+t*.03,Math.round(t*100)+`%`)),this.last=performance.now(),this.frame(this.last),this.back.hide(),requestAnimationFrame(this.loop=e=>{requestAnimationFrame(this.loop),this.frame(e)}),e.hdLabel(),setInterval(()=>this.beat(),25e3)}async textures(e){let t=this.ui.set.hd&&await this.upd.hdState(),n=this.eng.tier===`dusuk`&&!t;try{await p1(this.eng.r,{color:t?1024:n?256:512,normal:t?1024:n?256:512,get:t?this.upd.hdFile():null,onProg:e})}catch(n){if(!t)throw n;console.warn(n),await p1(this.eng.r,{onProg:e})}}stage(){let e=X.world,t=this.game;this.sp={x:-352,z:0},t.clearing={x:-352,z:0,fx:1,fz:0},t.props.cells.clear(),t.props.avoid=(e,n)=>t.avoid(e,n),t.sky.freeze=!0,t.sky.time=.738,t.sky.rift=new B(1,.5,.16).normalize();let n=e=>new W(e);t.sky.preset={k:1,top:n(`#06384a`),hor:n(`#f08a4a`),fog:n(`#4d7f7c`),sun:n(`#ffc890`),sunK:3.6,amb:1.2,sky:n(`#a8e6de`),ground:n(`#5a4028`),fogM:3.4};for(let n=0;n<7;n++)t.sky.mix[n]=e.weight(n,this.sp.x,this.sp.z);if(this.st=0,this.sa||(this.sa=new gv(this.char?.look||{},{}),t.scene.add(this.sa.root)),this.sa.root.visible=!0,!this.kz){let e=this.kz=new si,n=X.models.geometry(`kharzul`),r=X.models.skeleton(`kharzul`),i=new Ts(n,m1({detail:n.userData.detail,glowK:3.4,rimK:1.1,rim:`#ffb070`}));r.roots.forEach(t=>e.add(t)),e.add(i),i.bind(r.skeleton,new U),i.frustumCulled=!1,e.sk=r;let a=n.boundingBox;e.scale.setScalar(120/(a.max.y-a.min.y)),e.position.set(10,118,-14),t.scene.add(e);let o=X.models.geometry(`rock1`),s=this.kr=new fc(o,m1({detail:o.userData.detail,tint:`#8a8078`,glowK:1}),90);s.frustumCulled=!1,t.scene.add(s),this.krd=Array.from({length:90},()=>[Math.random()*6.28,62+Math.random()*85,(Math.random()-.5)*70,1.2+Math.random()**3*7,Math.random()*6])}this.kz.visible=this.kr.visible=!0}stageAvatar(e){return this.creating=!0,this.sa.set(e,{}),this.sa}menu(e){this.game;let t=this.dc,n=X.world,r=t.cam,i=this.eng,a=this.sa,o=n.height(this.sp.x,this.sp.z);this.st+=e;let s=this.st,c=this.cr=(this.cr||0)+(+!!this.creating-(this.cr||0))*Math.min(1,e*3),l=i.w/i.h,u=l>1,d=-Math.PI/2+Math.sin(s*.11)*.16*(1-c)+.1;a.root.position.set(this.sp.x,o,this.sp.z),a.root.rotation.y=Math.PI/2-(1-c)*.25+c*(Math.PI+.1+(this.spin||0)),a.update(e,{speed:0,ground:!0,look:[Math.sin(s*.4)*.2,0]});let f=this.kz,p=Math.sin(s*.5);f.position.y=118+p*3,f.rotation.set(Math.sin(s*.23)*.05,-Math.PI/2+Math.sin(s*.17)*.2,Math.sin(s*.31)*.06);for(let e in f.sk.map){let t=f.sk.map[e],n=t.userData.r0||=[t.rotation.x,t.rotation.y,t.rotation.z],r=e.length*1.7+e.charCodeAt(e.length-1);e!==`root`&&!/eye|goz/.test(e)&&(t.rotation.x=n[0]+Math.sin(s*.7+r)*.09,t.rotation.z=n[2]+Math.cos(s*.6+r*1.3)*.09)}let m=this._m||=new U,h=this._q||=new dn,g=this._e||=new mr,_=this._p||=new B,v=this._s||=new B;this.krd.forEach((e,t)=>{let n=e[1]*(1-.25*Math.sin(s*.1+e[4])),r=e[0]+s*9/e[1];_.set(10+Math.cos(r)*n,112+e[2]*n/110+Math.sin(r*2+e[4])*5,-14+Math.sin(r)*n),h.setFromEuler(g.set(s*.3+e[4],s*.2+e[0],0)),m.compose(_,h,v.setScalar(e[3])),this.kr.setMatrixAt(t,m)}),this.kr.instanceMatrix.needsUpdate=!0;let y=(u?6.2:9)*(1-c)+(u?3.7:5.8)*c,b=t.focus.set(this.sp.x,o+1.5-c*.42+(u?0:-.9*c),this.sp.z),x=Math.cos(d),S=-Math.sin(d),C=u?.55*(1-c):0;r.fov=44-c*4,r.aspect=l,r.near=.15,r.far=2200,r.position.set(b.x+Math.sin(d)*y-x*C,Math.max(b.y+.35*(1-c)+.1,n.height(b.x+Math.sin(d)*y,b.z+Math.cos(d)*y)+.7),b.z+Math.cos(d)*y-S*C),r.lookAt(b.x-x*C,b.y+(1-c)*(u?.72:1.3),b.z-S*C),r.updateProjectionMatrix(),r.updateMatrixWorld(),t.fwd.set(-Math.sin(d),0,-Math.cos(d)),t.right.set(x,0,S),t.p.flat=0,t.p.fov=r.fov,t.mode=`3d`,t.dist=y,this.audio.want&&this.audio.want!==`launcher`&&this.audio.music(`launcher`,1.5)}frame(e){let t=Math.min(.05,Math.max(.001,(e-this.last)/1e3)),n=e-this.last;if(this.last=e,this.hidden)return;let r=this.game;if(this.perf(n),r.active||this.menu(t),r.view){let e=r.draw;r.draw=()=>{},r.update(t),r.draw=e,this.ui.tick(t),this.eng.resize(),r.view?.render(this.eng)}else r.update(t),r.active&&this.ui.tick(t);for(let e of this.figs)e.tick(t);this.ui.set.fps?(this.fpsN||=this.ui.root.appendChild(Object.assign(document.createElement(`div`),{style:`right:8px;bottom:4px;font-weight:700;font-size:12px;text-shadow:0 1px 2px #000;z-index:90`})),(this.fc=(this.fc||0)+1)%20==0&&(this.fpsN.textContent=`${Math.round(1e3/this.avg)} kare · %${Math.round(this.eng.scale*100)}`)):this.fpsN&&=(this.fpsN.remove(),null)}perf(e){if(e>400||(this.avg=(this.avg||16)*.96+e*.04,this.pt=(this.pt||0)+e,this.pt<1600||globalThis.DBC_TEST))return;this.pt=0;let t=this.eng;if(this.avg>27){if(t.scale>.62)t.scale=Math.max(.6,t.scale-.12),t.resize();else if(this.ui.set.tier===`auto`&&this.avg>36){let e=[`dusuk`,`orta`,`yuksek`,`ultra`],n=e.indexOf(t.tier);n>0&&(this.autoT=e[n-1],t.scale=.8,t.applyTier(this.autoT))}}else this.avg<17.6&&t.scale<1&&(t.scale=Math.min(1,t.scale+.06),t.resize())}figure(e,t,n,r){let i=this.eng,a=r?160:300,o=r?160:380,s=this.fs||=(()=>{let e=new hi;e.add(new du(`#dff8f0`,`#5b4a35`,2.4));let t=new td(`#fff0d6`,3.6);t.position.set(-2,3,3),e.add(t);let n=new td(`#5fffd8`,2.4);return n.position.set(2,2,-3),e.add(n),e})(),c=new nr(a,o,{type:_,samples:4}),l=new nr(a,o,{depthBuffer:!1}),u=new gv(t,n),d=new Cu(24,a/o,.1,50),f=Object.assign(document.createElement(`canvas`),{width:a,height:o}),p=f.getContext(`2d`),m=p.createImageData(a,o),h=this.fm||=i.M(`uniform sampler2D t;varying vec2 vUv;void main(){vec4 c=texture2D(t,vec2(vUv.x,1.-vUv.y));vec3 x=c.rgb*.95;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);gl_FragColor=vec4(pow(x,vec3(.4545)),c.a);}`,{t:{value:null}});u.shadow=!1,f.style.cssText=`height:100%;margin:auto;display:block;max-width:100%;object-fit:contain`,e.innerHTML=``,e.append(f);let g={t:9,a:0,rd:!1,tick:e=>{if(g.t+=e,g.a+=e,!f.isConnected)return g.stop();if(g.t<.066||g.rd)return;u.update(g.t,{speed:0,ground:!0}),g.t=0,u.root.rotation.y=r?.35:.4+Math.sin(g.a*.5)*.5;let t=r?1.62:.95,n=r?1.75:5.1;d.position.set(0,t+.06,n),d.lookAt(0,t,0),s.add(u.root);let _=i.r,v=Y.uFogRange.value,y=[v.x,v.w,v.z],b=_.getClearAlpha(),x=_.shadowMap.enabled;v.x=1e6,v.w=.001,v.z=-1e4;let S=Y.uFlat.value;Y.uFlat.value=0,_.shadowMap.enabled=!1,_.setClearAlpha(0),_.setRenderTarget(c),_.clear(),_.render(s,d),h.uniforms.t.value=c.texture,i.pass(h,l),_.setClearAlpha(b),_.shadowMap.enabled=x,[v.x,v.w,v.z]=y,Y.uFlat.value=S,s.remove(u.root),g.rd=!0;let C=g.buf||=new Uint8Array(a*o*4);_.readRenderTargetPixelsAsync(l,0,0,a,o,C).then(()=>{m.data.set(C),p.putImageData(m,0,0),g.rd=!1}).catch(()=>g.rd=!1),_.setRenderTarget(null)},stop:()=>{this.figs.delete(g),c.dispose(),l.dispose()}};return this.figs.add(g),g}key(){return this.acc.user?`dbc_k_`+this.acc.user.id:`dbc_k_misafir`}async session(){if(this.acc.tok){try{await this.acc.me()}catch{}this.pickChar()}else try{await this.acc.api(`/durum`,void 0,6e3)}catch{}!this.acc.user&&!this.acc.tok&&!this.char&&r6(`dbc_k_misafir`,null)&&(this.launcher.guest=!0,this.char=r6(`dbc_k_misafir`,null),this.sa?.set(this.char.look,{})),this.launcher.net()}pickChar(){let e=r6(this.key(),null),t=this.acc.char;this.char=e&&t?(e.ts||0)>(t.ts||0)?e:t:e||t||null,this.char&&this.acc.user&&(this.char.name=this.acc.user.ad),this.char&&this.sa&&this.sa.set(this.char.look,{})}async afterLogin(){if(this.pickChar(),!this.char&&this.keepGuest){let e=r6(`dbc_k_misafir`,null);e&&(this.char={...e,name:this.acc.user.ad,pos:null,bed:null},this.persist(this.char))}this.keepGuest=!1,this.char&&this.sa&&this.sa.set(this.char.look,{}),this.launcher.card(),this.launcher.right(),this.launcher.net(),this.acc.poll().then(()=>this.launcher.right()).catch(()=>{}),!this.char&&this.game&&this.create()}guest(){this.char=r6(`dbc_k_misafir`,null),this.char?(this.sa?.set(this.char.look,{}),this.launcher.card(),this.launcher.right()):this.game&&this.create()}create(e){if(!this.game)return;let t=this.launcher;t.hide(),this.lastLook=this.char?.look,this.spin=0;let n=()=>{this.creating=!1},r=function(e,t,n,r){let i={...dv,...e.lastLook||{}},a=u4(``);a.id=`yar`;let o=t||``,s=e.stageAvatar(i),c=(e,t,n)=>`<div class="sec"><label>${t}</label><div class="rnk">${n.map(n=>`<button data-c="${e}" data-v="${n}" style="background:${n}" class="${i[e]===n?`on`:``}" aria-label="${t} ${n}"></button>`).join(``)}</div></div>`,l=(e,t,n)=>`<div class="sec"><label>${t}</label><div class="sci"><button class="btn ikon" data-s="${e}" data-d="-1" aria-label="Önceki">${s4(`geri`)}</button><b>${n}</b><button class="btn ikon" data-s="${e}" data-d="1" aria-label="Sonraki">${s4(`ileri`)}</button></div></div>`,u=()=>{let e=[...a.querySelectorAll(`.scr`)].map(e=>e.scrollTop);a.innerHTML=`<div class="kol"><h1>Gezginini yarat</h1><div class="pan scr">${l(`body`,`Beden`,[`Geniş`,`İnce`][i.body])}${l(`hair`,`Saç`,i.hair<0?`Yok`:w3[i.hair])}${l(`beard`,`Sakal`,i.beard?`Var`:`Yok`)}${l(`cape`,`Pelerin`,i.cape?`Var`:`Yok`)}${c(`skin`,`Ten`,fv.skin)}${c(`hairC`,`Saç rengi`,fv.hairC)}${c(`eye`,`Göz`,fv.eye)}${c(`c1`,`Giysi`,fv.cloth)}${c(`c2`,`Kuşak ve deri`,fv.cloth)}${i.cape?c(`capeC`,`Pelerin rengi`,fv.cloth):``}</div></div><div class="kol"><div class="pan scr"><div class="sec"><label for="yad">Gezgin adı</label><input id="yad" class="fld" maxlength="16" value="${l4(o)}" placeholder="Adın" autocomplete="off" spellcheck="false" ${t?`readonly`:``}></div><div class="sec"><label>Köken</label><div class="kkn">${ty.map((e,t)=>`<button class="kk ${i.kok===t?`on`:``}" data-k="${t}" style="--c:${e.c}">${s4(e.ic)}<div><b>${e.ad}</b><span>${e.d}</span></div></button>`).join(``)}</div></div><p class="hata"></p></div><div class="sat"><button class="btn" data-b="geri">${s4(`geri`)} Geri</button><button class="btn" data-b="zar">Rastgele</button><button class="btn ates" data-b="tamam">Dünyaya in</button></div></div>`,a.querySelectorAll(`.scr`).forEach((t,n)=>t.scrollTop=e[n]||0),a.querySelector(`#yad`).oninput=e=>o=e.target.value},d=()=>{s.set(i,{}),u(),e.audio.sfx(`tik`,.6)};return u(),p4(a,`click`,`[data-c]`,e=>{i[e.dataset.c]=e.dataset.v,d()}),p4(a,`click`,`[data-s]`,e=>{let t=e.dataset.s,n=+e.dataset.d;t===`body`?i.body^=1:t===`hair`?(i.hair+=n,i.hair>7&&(i.hair=-1),i.hair<-1&&(i.hair=7)):i[t]^=1,d()}),p4(a,`click`,`[data-k]`,e=>{i.kok=+e.dataset.k,s.act=null,s.play([`bow_`,`swing3`,`shoot`,`cast`][i.kok],1),d()}),p4(a,`click`,`[data-b]`,t=>{let s=t.dataset.b;if(s===`zar`){i.body=Math.random()*2|0,i.hair=Math.random()*8|0,i.beard=i.body?0:Math.random()*2|0,i.cape=+(Math.random()<.7);for(let[e,t]of[[`skin`,fv.skin],[`hairC`,fv.hairC],[`eye`,fv.eye],[`c1`,fv.cloth],[`c2`,fv.cloth],[`capeC`,fv.cloth]])i[e]=T3(t);i.kok=Math.random()*4|0,d()}if(s===`geri`&&(a.remove(),r()),s===`tamam`){let t=o.trim().replace(/\s+/g,` `);if(t.length<2){a.querySelector(`.hata`).textContent=`En az iki harfli bir ad yaz.`,e.audio.sfx(`hata`);return}e.audio.sfx(`gir`),a.remove(),n(t,{...i})}}),e.ui.root.append(a),a}(this,this.acc.user?.ad||this.char?.name||``,(r,i)=>{n(),this.char?this.char.look={...i,kok:this.char.look.kok}:this.char=r4(r,i),this.persist(this.char),this.sa.set(this.char.look,{}),t.guest=!this.acc.user,e?e():t.show()},()=>{n(),this.char?this.sa.set(this.char.look,{}):this.acc.user||(t.guest=!1),t.show()}),i=null;r.style.pointerEvents=`auto`,r.addEventListener(`pointerdown`,e=>{e.target===r&&(i=e.clientX)}),r.addEventListener(`pointermove`,e=>{i!==null&&(this.spin+=(e.clientX-i)*.012,i=e.clientX)}),addEventListener(`pointerup`,()=>i=null)}persist(e,t){e.ts=Date.now(),i6(this.key(),e),t&&!this.room&&i6(`dbc_d_`+(this.acc.user?.id||`misafir`),t),this.acc.user&&this.acc.online&&(clearTimeout(this.svT),this.svT=setTimeout(()=>this.acc.saveChar(e).catch(()=>{}),this.leaving?0:1500))}join(e){this.game?.active&&this.exit(),this.play(e)}async play(e){let t=this.launcher;if(this.busy)return;if(!this.char&&(!this.acc.user&&!t.guest&&(t.guest=!0,this.char=r6(`dbc_k_misafir`,null)),!this.char))return this.create(()=>this.play(e));this.busy=!0,t.e.play.disabled=!0;let n=null,r=null;if(this.acc.user){let i=e||this.acc.user.id;t.status(e?`Arkadaşının dünyasına bağlanıyor`:`Dünyana bağlanıyor`,1);try{if(r=await new t6(this,i).open(),n=r.world,i===this.acc.user.id&&!n.time){let e=r6(`dbc_d_`+i,null);e&&(n.time=e.time)}}catch(n){if(e){t.status(n.message,1),t.show(),this.busy=!1,t.e.play.disabled=!1;return}r=null,this.ui.set.offl=1}}this.room=r,r||(n=r6(`dbc_d_`+(this.acc.user?.id||`misafir`),null)),e&&e!==this.acc.user?.id&&(this.char.pos=null),this.audio.wake(),this.audio.sfx(`gir`),this.full(!0),this.ui.fade(()=>{t.hide(),this.sa.root.visible=this.kz.visible=this.kr.visible=!1;let e=this.game;e.sky.freeze=!1,e.sky.rift=e.sky.preset=null,this.dc.mode=this.dc.want,e.net=null,e.isHost=!0,this.dc.pref=this.ui.set.view,this.dc.mode=this.ui.set.view,this.dc.t=1,{"3d":[60,7.6],"25d":null}[this.dc.mode],e.start(this.char,n),this.dc._go(),this.dc.snap=!0,this.dc.pitch=this.dc.mode===`3d`?.22:.62,this.dc.mode!==`3d`&&(this.dc.mode=`3d`,this.dc.t=1,this.dc.p={fov:60,H:7.6,flat:0},this.dc._go()),this.ui.hud(),r?.start(),this.ui.region(e.W.biome(e.player.x,e.player.z)),this.acc.user&&!r&&this.ui.toast(`Sunucuya ulaşılamadı, çevrimdışı dünyandasın`,`uyari`),this.beat(),this.busy=!1,t.setReady()})}exit(){let e=this.game;e?.active&&(document.exitPointerLock?.(),this.leaving=1,e.stopPlay(),e.net=null,this.leaving=0,this.room?.close(),this.room=null,this.ui.gone(),e.view=null,this.stage(),this.char&&this.sa.set(this.char.look,{}),this.launcher.show(),this.audio.music(`launcher`,1.5),this.beat())}kicked(e){this.exit(),this.launcher.status(e,1),this.ui.toast(e,`uyari`)}beat(){this.acc.user&&this.acc.poll(this.game?.active?this.room?.w:null).then(e=>{this.launcher.net(),!this.game?.active&&!this.launcher.e.right.contains(document.activeElement)&&this.launcher.right();let t=this.acc.reqs.length;t>(this.rq||0)&&(this.ui.toast(`Yeni arkadaşlık isteği`,`iyi`),this.audio.sfx(`bildir`)),this.rq=t;let n=document.querySelector(`.mnu [data-a=arkadas]`);n&&(t?n.dataset.n=t:delete n.dataset.n)}).catch(()=>this.launcher.net())}full(e){if(t3)return;let t=document;(!e||this.input.touch&&!t.fullscreenElement)&&(t.fullscreenElement?t.exitFullscreen?.():t.documentElement.requestFullscreen?.({navigationUI:`hide`})?.then(()=>screen.orientation?.lock?.(`landscape`).catch(()=>{})).catch(()=>{}))}};a6.A=X,a6.boot();