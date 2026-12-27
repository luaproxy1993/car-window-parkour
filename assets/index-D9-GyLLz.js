(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wo="174",sc=0,na=1,oc=2,hl=1,dl=2,bn=3,Hn=0,Fe=1,un=2,On=0,bi=1,Os=2,ia=3,ra=4,ac=5,ti=100,lc=101,cc=102,uc=103,fc=104,hc=200,dc=201,pc=202,mc=203,zs=204,ks=205,gc=206,_c=207,xc=208,vc=209,Mc=210,Sc=211,yc=212,Ec=213,Tc=214,Hs=0,Gs=1,Vs=2,wi=3,Ws=4,Xs=5,Ys=6,qs=7,pl=0,bc=1,Ac=2,zn=0,wc=1,Cc=2,Rc=3,ml=4,Pc=5,Lc=6,Dc=7,gl=300,Ci=301,Ri=302,Zs=303,Ks=304,jr=306,Js=1e3,ni=1001,$s=1002,Je=1003,Ic=1004,dr=1005,He=1006,ns=1007,ii=1008,dn=1009,_l=1010,xl=1011,er=1012,Co=1013,Rn=1014,mn=1015,rr=1016,Ro=1017,Po=1018,Pi=1020,vl=35902,Ml=1021,Sl=1022,Ke=1023,yl=1024,El=1025,kn=1026,Li=1027,Lo=1028,Do=1029,Tl=1030,Io=1031,Uo=1033,zr=33776,kr=33777,Hr=33778,Gr=33779,js=35840,Qs=35841,to=35842,eo=35843,no=36196,io=37492,ro=37496,so=37808,oo=37809,ao=37810,lo=37811,co=37812,uo=37813,fo=37814,ho=37815,po=37816,mo=37817,go=37818,_o=37819,xo=37820,vo=37821,Vr=36492,Mo=36494,So=36495,bl=36283,yo=36284,Eo=36285,To=36286,Uc=3200,Nc=3201,Al=0,Bc=1,Fn="",Ze="srgb",Di="srgb-linear",Xr="linear",le="srgb",ai=7680,sa=519,Fc=512,Oc=513,zc=514,wl=515,kc=516,Hc=517,Gc=518,Vc=519,oa=35044,aa="300 es",wn=2e3,Yr=2001;class Ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let la=1234567;const Ki=Math.PI/180,nr=180/Math.PI;function Bi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function No(i,t){return(i%t+t)%t}function Wc(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Xc(i,t,e){return i!==t?(e-i)/(t-i):0}function Ji(i,t,e){return(1-e)*i+e*t}function Yc(i,t,e,n){return Ji(i,t,1-Math.exp(-e*n))}function qc(i,t=1){return t-Math.abs(No(i,t*2)-t)}function Zc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jc(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $c(i,t){return i+Math.random()*(t-i)}function jc(i){return i*(.5-Math.random())}function Qc(i){i!==void 0&&(la=i);let t=la+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tu(i){return i*Ki}function eu(i){return i*nr}function nu(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function su(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),f=s((t-n)/2),h=a((t-n)/2),p=s((n-t)/2),x=a((n-t)/2);switch(r){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ou={DEG2RAD:Ki,RAD2DEG:nr,generateUUID:Bi,clamp:Zt,euclideanModulo:No,mapLinear:Wc,inverseLerp:Xc,lerp:Ji,damp:Yc,pingpong:qc,smoothstep:Zc,smootherstep:Kc,randInt:Jc,randFloat:$c,randFloatSpread:jc,seededRandom:Qc,degToRad:tu,radToDeg:eu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:ru,setQuaternionFromProperEuler:su,normalize:Ue,denormalize:yi};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,r,s,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],g=r[0],m=r[3],d=r[6],M=r[1],v=r[4],_=r[7],A=r[2],b=r[5],w=r[8];return s[0]=a*g+o*M+l*A,s[3]=a*m+o*v+l*b,s[6]=a*d+o*_+l*w,s[1]=c*g+u*M+f*A,s[4]=c*m+u*v+f*b,s[7]=c*d+u*_+f*w,s[2]=h*g+p*M+x*A,s[5]=h*m+p*v+x*b,s[8]=h*d+p*_+x*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*s,p=c*s-a*l,x=e*f+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=f*g,t[1]=(r*c-u*n)*g,t[2]=(o*n-r*a)*g,t[3]=h*g,t[4]=(u*e-r*l)*g,t[5]=(r*s-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(is.makeScale(t,e)),this}rotate(t){return this.premultiply(is.makeRotation(-t)),this}translate(t,e){return this.premultiply(is.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const is=new Xt;function Cl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){const i=qr("canvas");return i.style.display="block",i}const ca={};function $n(i){i in ca||(ca[i]=!0,console.warn(i))}function lu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function cu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ua=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fa=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){const i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===le&&(r.r=Cn(r.r),r.g=Cn(r.g),r.b=Cn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fn?Xr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:ua,fromXYZ:fa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ua,fromXYZ:fa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}const ne=fu();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let li;class hu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=qr("canvas")),li.width=t.width,li.height=t.height;const n=li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=li}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Cn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let du=0;class Bo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rs(r[a].image)):s.push(rs(r[a]))}else s=rs(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function rs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;class Oe extends Ni{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=ni,r=ni,s=He,a=ii,o=Ke,l=dn,c=Oe.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Bi(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case $s:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case $s:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=gl;Oe.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,r=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(p+1)/2,A=(d+1)/2,b=(u+h)/4,w=(f+g)/4,L=(x+m)/4;return v>_&&v>A?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=b/n,s=w/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=L/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=L/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-g)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Oe(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends mu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rl extends Oe{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends Oe{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3];const h=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==h||c!==p||u!==x){let m=1-o;const d=l*h+c*p+u*x+f*g,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const A=Math.sqrt(v),b=Math.atan2(A,d*M);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A}const _=o*M;if(l=l*m+h*_,c=c*m+p*_,u=u*m+x*_,f=f*m+g*_,m===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],h=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-o*p,t[e+2]=c*x+u*p+o*h-l*f,t[e+3]=u*x-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),h=l(n/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ha.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ha.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ss.copy(this).projectOnVector(t),this.sub(ss)}reflect(t){return this.sub(ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ss=new B,ha=new sr;class si{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),mr.subVectors(this.max,zi),ci.subVectors(t.a,zi),ui.subVectors(t.b,zi),fi.subVectors(t.c,zi),Ln.subVectors(ui,ci),Dn.subVectors(fi,ui),Wn.subVectors(ci,fi);let e=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-Wn.z,Wn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,Wn.z,0,-Wn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-Wn.y,Wn.x,0];return!os(e,ci,ui,fi,mr)||(e=[1,0,0,0,1,0,0,0,1],!os(e,ci,ui,fi,mr))?!1:(gr.crossVectors(Ln,Dn),e=[gr.x,gr.y,gr.z],os(e,ci,ui,fi,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new B,new B,new B,new B,new B,new B,new B,new B],on=new B,pr=new si,ci=new B,ui=new B,fi=new B,Ln=new B,Dn=new B,Wn=new B,zi=new B,mr=new B,gr=new B,Xn=new B;function os(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Xn.fromArray(i,s);const o=r.x*Math.abs(Xn.x)+r.y*Math.abs(Xn.y)+r.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),u=n.dot(Xn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const _u=new si,ki=new B,as=new B;class or{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_u.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);const e=ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ki,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(as.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(as)),this.expandByPoint(ki.copy(t.center).sub(as))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new B,ls=new B,_r=new B,In=new B,cs=new B,xr=new B,us=new B;class xu{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ls.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),In.copy(this.origin).sub(ls);const s=t.distanceTo(e)*.5,a=-this.direction.dot(_r),o=In.dot(this.direction),l=-In.dot(_r),c=In.lengthSq(),u=Math.abs(1-a*a);let f,h,p,x;if(u>0)if(f=a*l-o,h=a*o-l,x=s*u,f>=0)if(h>=-x)if(h<=x){const g=1/u;f*=g,h*=g,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ls).addScaledVector(_r,h),p}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),r=Sn.dot(Sn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,r,s){cs.subVectors(e,t),xr.subVectors(n,t),us.crossVectors(cs,xr);let a=this.direction.dot(us),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,t);const l=o*this.direction.dot(xr.crossVectors(In,xr));if(l<0)return null;const c=o*this.direction.dot(cs.cross(In));if(c<0||l+c>a)return null;const u=-o*In.dot(us);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,r,s,a,o,l,c,u,f,h,p,x,g,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,f,h,p,x,g,m)}set(t,e,n,r,s,a,o,l,c,u,f,h,p,x,g,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/hi.setFromMatrixColumn(t,0).length(),s=1/hi.setFromMatrixColumn(t,1).length(),a=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=a*u,p=a*f,x=o*u,g=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-g*c,e[9]=-o*l,e[2]=g-h*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,p=l*f,x=c*u,g=c*f;e[0]=h+g*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=g+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,p=l*f,x=c*u,g=c*f;e[0]=h-g*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=g-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,p=a*f,x=o*u,g=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*u,e[4]=g-h*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-g*f}else if(t.order==="XZY"){const h=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+g,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,Mu)}lookAt(t,e,n){const r=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Un.crossVectors(n,Xe),Un.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Un.crossVectors(n,Xe)),Un.normalize(),vr.crossVectors(Xe,Un),r[0]=Un.x,r[4]=vr.x,r[8]=Xe.x,r[1]=Un.y,r[5]=vr.y,r[9]=Xe.y,r[2]=Un.z,r[6]=vr.z,r[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],M=n[3],v=n[7],_=n[11],A=n[15],b=r[0],w=r[4],L=r[8],E=r[12],S=r[1],C=r[5],H=r[9],O=r[13],Y=r[2],V=r[6],U=r[10],N=r[14],I=r[3],Z=r[7],nt=r[11],$=r[15];return s[0]=a*b+o*S+l*Y+c*I,s[4]=a*w+o*C+l*V+c*Z,s[8]=a*L+o*H+l*U+c*nt,s[12]=a*E+o*O+l*N+c*$,s[1]=u*b+f*S+h*Y+p*I,s[5]=u*w+f*C+h*V+p*Z,s[9]=u*L+f*H+h*U+p*nt,s[13]=u*E+f*O+h*N+p*$,s[2]=x*b+g*S+m*Y+d*I,s[6]=x*w+g*C+m*V+d*Z,s[10]=x*L+g*H+m*U+d*nt,s[14]=x*E+g*O+m*N+d*$,s[3]=M*b+v*S+_*Y+A*I,s[7]=M*w+v*C+_*V+A*Z,s[11]=M*L+v*H+_*U+A*nt,s[15]=M*E+v*O+_*N+A*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],g=t[7],m=t[11],d=t[15];return x*(+s*l*f-r*c*f-s*o*h+n*c*h+r*o*p-n*l*p)+g*(+e*l*p-e*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+e*c*f-e*o*p-s*a*f+n*a*p+s*o*u-n*c*u)+d*(-r*o*u-e*l*f+e*o*h+r*a*f-n*a*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],g=t[13],m=t[14],d=t[15],M=f*m*c-g*h*c+g*l*p-o*m*p-f*l*d+o*h*d,v=x*h*c-u*m*c-x*l*p+a*m*p+u*l*d-a*h*d,_=u*g*c-x*f*c+x*o*p-a*g*p-u*o*d+a*f*d,A=x*f*l-u*g*l-x*o*h+a*g*h+u*o*m-a*f*m,b=e*M+n*v+r*_+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=M*w,t[1]=(g*h*s-f*m*s-g*r*p+n*m*p+f*r*d-n*h*d)*w,t[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*d+n*l*d)*w,t[3]=(f*l*s-o*h*s-f*r*c+n*h*c+o*r*p-n*l*p)*w,t[4]=v*w,t[5]=(u*m*s-x*h*s+x*r*p-e*m*p-u*r*d+e*h*d)*w,t[6]=(x*l*s-a*m*s-x*r*c+e*m*c+a*r*d-e*l*d)*w,t[7]=(a*h*s-u*l*s+u*r*c-e*h*c-a*r*p+e*l*p)*w,t[8]=_*w,t[9]=(x*f*s-u*g*s-x*n*p+e*g*p+u*n*d-e*f*d)*w,t[10]=(a*g*s-x*o*s+x*n*c-e*g*c-a*n*d+e*o*d)*w,t[11]=(u*o*s-a*f*s-u*n*c+e*f*c+a*n*p-e*o*p)*w,t[12]=A*w,t[13]=(u*g*r-x*f*r+x*n*h-e*g*h-u*n*m+e*f*m)*w,t[14]=(x*o*r-a*g*r-x*n*l+e*g*l+a*n*m-e*o*m)*w,t[15]=(a*f*r-u*o*r+u*n*l-e*f*l-a*n*h+e*o*h)*w,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,f=o+o,h=s*c,p=s*u,x=s*f,g=a*u,m=a*f,d=o*f,M=l*c,v=l*u,_=l*f,A=n.x,b=n.y,w=n.z;return r[0]=(1-(g+d))*A,r[1]=(p+_)*A,r[2]=(x-v)*A,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(h+d))*b,r[6]=(m+M)*b,r[7]=0,r[8]=(x+v)*w,r[9]=(m-M)*w,r[10]=(1-(h+g))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=hi.set(r[0],r[1],r[2]).length();const a=hi.set(r[4],r[5],r[6]).length(),o=hi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],an.copy(this);const c=1/s,u=1/a,f=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=wn){const l=this.elements,c=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r);let p,x;if(o===wn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Yr)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=wn){const l=this.elements,c=1/(e-t),u=1/(n-r),f=1/(a-s),h=(e+t)*c,p=(n+r)*u;let x,g;if(o===wn)x=(a+s)*f,g=-2*f;else if(o===Yr)x=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hi=new B,an=new fe,vu=new B(0,0,0),Mu=new B(1,1,1),Un=new B,vr=new B,Xe=new B,da=new fe,pa=new sr;class _n{constructor(t=0,e=0,n=0,r=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return da.makeRotationFromQuaternion(t),this.setFromRotationMatrix(da,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pa.setFromEuler(this),this.setFromQuaternion(pa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Su=0;const ma=new B,di=new sr,yn=new fe,Mr=new B,Hi=new B,yu=new B,Eu=new sr,ga=new B(1,0,0),_a=new B(0,1,0),xa=new B(0,0,1),va={type:"added"},Tu={type:"removed"},pi={type:"childadded",child:null},fs={type:"childremoved",child:null};class de extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new B,e=new _n,n=new sr,r=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new fe},normalMatrix:{value:new Xt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(ga,t)}rotateY(t){return this.rotateOnAxis(_a,t)}rotateZ(t){return this.rotateOnAxis(xa,t)}translateOnAxis(t,e){return ma.copy(t).applyQuaternion(this.quaternion),this.position.add(ma.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ga,t)}translateY(t){return this.translateOnAxis(_a,t)}translateZ(t){return this.translateOnAxis(xa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(Hi,Mr,this.up):yn.lookAt(Mr,Hi,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),di.setFromRotationMatrix(yn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(va),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tu),fs.child=t,this.dispatchEvent(fs),fs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(va),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}de.DEFAULT_UP=new B(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new B,En=new B,hs=new B,Tn=new B,mi=new B,gi=new B,Ma=new B,ds=new B,ps=new B,ms=new B,gs=new xe,_s=new xe,xs=new xe;class fn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ln.subVectors(t,e),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ln.subVectors(r,e),En.subVectors(n,e),hs.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(En),l=ln.dot(hs),c=En.dot(En),u=En.dot(hs),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-o*u)*h,x=(a*u-o*l)*h;return s.set(1-p-x,x,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return gs.setScalar(0),_s.setScalar(0),xs.setScalar(0),gs.fromBufferAttribute(t,e),_s.fromBufferAttribute(t,n),xs.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(gs,s.x),a.addScaledVector(_s,s.y),a.addScaledVector(xs,s.z),a}static isFrontFacing(t,e,n,r){return ln.subVectors(n,e),En.subVectors(t,e),ln.cross(En).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ln.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;mi.subVectors(r,n),gi.subVectors(s,n),ds.subVectors(t,n);const l=mi.dot(ds),c=gi.dot(ds);if(l<=0&&c<=0)return e.copy(n);ps.subVectors(t,r);const u=mi.dot(ps),f=gi.dot(ps);if(u>=0&&f<=u)return e.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(mi,a);ms.subVectors(t,s);const p=mi.dot(ms),x=gi.dot(ms);if(x>=0&&p<=x)return e.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(gi,o);const m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Ma.subVectors(s,r),o=(f-u)/(f-u+(p-x)),e.copy(r).addScaledVector(Ma,o);const d=1/(m+g+h);return a=g*d,o=h*d,e.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function vs(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=ne.workingColorSpace){if(t=No(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=vs(a,s,t+1/3),this.g=vs(a,s,t),this.b=vs(a,s,t-1/3)}return ne.toWorkingColorSpace(this,r),this}setStyle(t,e=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=Ll[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ne.fromWorkingColorSpace(Le.copy(this),t),Math.round(Zt(Le.r*255,0,255))*65536+Math.round(Zt(Le.g*255,0,255))*256+Math.round(Zt(Le.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,r=Le.g,s=Le.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ze){ne.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,r=Le.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Sr);const n=Ji(Nn.h,Sr.h,e),r=Ji(Nn.s,Sr.s,e),s=Ji(Nn.l,Sr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new qt;qt.NAMES=Ll;let bu=0;class ar extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=bi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zs,this.blendDst=ks,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zs&&(n.blendSrc=this.blendSrc),this.blendDst!==ks&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ri extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new B,yr=new Lt;let Au=0;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oa,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),r=Ue(r,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oa&&(t.usage=this.usage),t}}class Dl extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Il extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wu=0;const Qe=new fe,Ms=new de,_i=new B,Ye=new si,Gi=new si,Ae=new B;class nn extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cl(t)?Il:Dl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Ms.lookAt(t),Ms.updateMatrix(),this.applyMatrix4(Ms.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ye.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ye.min,Gi.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,Gi.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(Gi.min),Ye.expandByPoint(Gi.max))}Ye.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ae.fromBufferAttribute(o,c),l&&(_i.fromBufferAttribute(t,c),Ae.add(_i)),r=Math.max(r,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new B,l[L]=new B;const c=new B,u=new B,f=new B,h=new Lt,p=new Lt,x=new Lt,g=new B,m=new B;function d(L,E,S){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),h.fromBufferAttribute(s,L),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,S),u.sub(c),f.sub(c),p.sub(h),x.sub(h);const C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(C),o[L].add(g),o[E].add(g),o[S].add(g),l[L].add(m),l[E].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,E=M.length;L<E;++L){const S=M[L],C=S.start,H=S.count;for(let O=C,Y=C+H;O<Y;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new B,_=new B,A=new B,b=new B;function w(L){A.fromBufferAttribute(r,L),b.copy(A);const E=o[L];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),_.crossVectors(b,E);const C=_.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,C)}for(let L=0,E=M.length;L<E;++L){const S=M[L],C=S.start,H=S.count;for(let O=C,Y=C+H;O<Y;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let h=0,p=t.count;h<p;h+=3){const x=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new hn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new fe,Yn=new xu,Er=new or,ya=new B,Tr=new B,br=new B,Ar=new B,Ss=new B,wr=new B,Ea=new B,Cr=new B;class Wt extends de{constructor(t=new nn,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){wr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(Ss.fromBufferAttribute(f,t),a?wr.addScaledVector(Ss,u):wr.addScaledVector(Ss.sub(e),u))}e.add(wr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Yn.copy(t.ray).recast(t.near),!(Er.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Er,ya)===null||Yn.origin.distanceToSquared(ya)>(t.far-t.near)**2))&&(Sa.copy(s).invert(),Yn.copy(t.ray).applyMatrix4(Sa),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){const m=h[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=v;_<A;_+=3){const b=o.getX(_),w=o.getX(_+1),L=o.getX(_+2);r=Rr(this,d,t,n,c,u,f,b,w,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const M=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);r=Rr(this,a,t,n,c,u,f,M,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){const m=h[x],d=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=v;_<A;_+=3){const b=_,w=_+1,L=_+2;r=Rr(this,d,t,n,c,u,f,b,w,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const M=m,v=m+1,_=m+2;r=Rr(this,a,t,n,c,u,f,M,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Cu(i,t,e,n,r,s,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Hn,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:i}}function Rr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Tr),i.getVertexPosition(l,br),i.getVertexPosition(c,Ar);const u=Cu(i,t,e,n,Tr,br,Ar,Ea);if(u){const f=new B;fn.getBarycoord(Ea,Tr,br,Ar,f),r&&(u.uv=fn.getInterpolatedAttribute(r,o,l,c,f,new Lt)),s&&(u.uv1=fn.getInterpolatedAttribute(s,o,l,c,f,new Lt)),a&&(u.normal=fn.getInterpolatedAttribute(a,o,l,c,f,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};fn.getNormal(Tr,br,Ar,h.normal),u.face=h,u.barycoord=f}return u}class ke extends nn{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function x(g,m,d,M,v,_,A,b,w,L,E){const S=_/w,C=A/L,H=_/2,O=A/2,Y=b/2,V=w+1,U=L+1;let N=0,I=0;const Z=new B;for(let nt=0;nt<U;nt++){const $=nt*C-O;for(let st=0;st<V;st++){const lt=st*S-H;Z[g]=lt*M,Z[m]=$*v,Z[d]=Y,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[m]=0,Z[d]=b>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(st/w),f.push(1-nt/L),N+=1}}for(let nt=0;nt<L;nt++)for(let $=0;$<w;$++){const st=h+$+V*nt,lt=h+$+V*(nt+1),G=h+($+1)+V*(nt+1),J=h+($+1)+V*nt;l.push(st,lt,J),l.push(lt,G,J),I+=6}o.addGroup(p,I,E),p+=I,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ne(i){const t={};for(let e=0;e<i.length;e++){const n=Ii(i[e]);for(const r in n)t[r]=n[r]}return t}function Ru(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Pu={clone:Ii,merge:Ne};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nl extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new B,Ta=new Lt,ba=new Lt;class en extends Nl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ki*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Ta,ba),e.subVectors(ba,Ta)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ki*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xi=-90,vi=1;class Iu extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(xi,vi,t,e);r.layers=this.layers,this.add(r);const s=new en(xi,vi,t,e);s.layers=this.layers,this.add(s);const a=new en(xi,vi,t,e);a.layers=this.layers,this.add(a);const o=new en(xi,vi,t,e);o.layers=this.layers,this.add(o);const l=new en(xi,vi,t,e);l.layers=this.layers,this.add(l);const c=new en(xi,vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Bl extends Oe{constructor(t,e,n,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Bl(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ke(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:On});s.uniforms.tEquirect.value=e;const a=new Wt(r,s),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=He),new Iu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class De extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nu={type:"move"};class ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Fo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zr extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bu extends Oe{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Je,u=Je,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Aa extends hn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Mi=new fe,wa=new fe,Pr=[],Ca=new si,Fu=new fe,Vi=new Wt,Wi=new or;class Re extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),Ca.copy(t.boundingBox).applyMatrix4(Mi),this.boundingBox.union(Ca)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),Wi.copy(t.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(Wi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Vi.geometry=this.geometry,Vi.material=this.material,Vi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wi.copy(this.boundingSphere),Wi.applyMatrix4(n),t.ray.intersectsSphere(Wi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mi),wa.multiplyMatrices(n,Mi),Vi.matrixWorld=wa,Vi.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=s,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(r*this.count),r,this.count,Lo,mn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Es=new B,Ou=new B,zu=new Xt;class jn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Es.subVectors(n,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Es),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zu.getNormalMatrix(t),r=this.coplanarPoint(Es).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new or,Lr=new B;class Oo{constructor(t=new jn,e=new jn,n=new jn,r=new jn,s=new jn,a=new jn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],p=r[8],x=r[9],g=r[10],m=r[11],d=r[12],M=r[13],v=r[14],_=r[15];if(n[0].setComponents(l-s,h-c,m-p,_-d).normalize(),n[1].setComponents(l+s,h+c,m+p,_+d).normalize(),n[2].setComponents(l+a,h+u,m+x,_+M).normalize(),n[3].setComponents(l-a,h-u,m-x,_-M).normalize(),n[4].setComponents(l-o,h-f,m-g,_-v).normalize(),e===wn)n[5].setComponents(l+o,h+f,m+g,_+v).normalize();else if(e===Yr)n[5].setComponents(o,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Lr.x=r.normal.x>0?t.max.x:t.min.x,Lr.y=r.normal.y>0?t.max.y:t.min.y,Lr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kr extends Oe{constructor(t,e,n,r,s,a,o,l,c,u=kn){if(u!==kn&&u!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===kn&&(n=Rn),n===void 0&&u===Li&&(n=Pi),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(a-u)/h;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Lt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,r=[],s=[],a=[],o=new B,l=new fe;for(let p=0;p<=t;p++){const x=p/t;r[p]=this.getTangentAt(x,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Zt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Zt(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zo extends vn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ku extends zo{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ko(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,p*=u,r(a,o,h,p)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const Dr=new B,Ts=new ko,bs=new ko,As=new ko;class Fl extends vn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new B){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Dr.subVectors(r[0],r[1]).add(r[0]),c=Dr);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Dr.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Ts.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,g,m),bs.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,g,m),As.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(Ts.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),bs.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),As.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Ts.calc(l),bs.calc(l),As.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ra(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Hu(i,t){const e=1-i;return e*e*t}function Gu(i,t){return 2*(1-i)*i*t}function Vu(i,t){return i*i*t}function $i(i,t,e,n){return Hu(i,t)+Gu(i,e)+Vu(i,n)}function Wu(i,t){const e=1-i;return e*e*e*t}function Xu(i,t){const e=1-i;return 3*e*e*i*t}function Yu(i,t){return 3*(1-i)*i*i*t}function qu(i,t){return i*i*i*t}function ji(i,t,e,n,r){return Wu(i,t)+Xu(i,e)+Yu(i,n)+qu(i,r)}class Ol extends vn{constructor(t=new Lt,e=new Lt,n=new Lt,r=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Lt){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ji(t,r.x,s.x,a.x,o.x),ji(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends vn{constructor(t=new B,e=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new B){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ji(t,r.x,s.x,a.x,o.x),ji(t,r.y,s.y,a.y,o.y),ji(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zl extends vn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends vn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kl extends vn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set($i(t,r.x,s.x,a.x),$i(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hl extends vn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set($i(t,r.x,s.x,a.x),$i(t,r.y,s.y,a.y),$i(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gl extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(Ra(o,l.x,c.x,u.x,f.x),Ra(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Lt().fromArray(r))}return this}}var bo=Object.freeze({__proto__:null,ArcCurve:ku,CatmullRomCurve3:Fl,CubicBezierCurve:Ol,CubicBezierCurve3:Zu,EllipseCurve:zo,LineCurve:zl,LineCurve3:Ku,QuadraticBezierCurve:kl,QuadraticBezierCurve3:Hl,SplineCurve:Gl});class Ju extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new bo[r.type]().fromJSON(r))}return this}}class $u extends Ju{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zl(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new kl(this.currentPoint.clone(),new Lt(t,e),new Lt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new Ol(this.currentPoint.clone(),new Lt(t,e),new Lt(n,r),new Lt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new zo(t,e,n,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ho extends nn{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Zt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/e,f=new B,h=new Lt,p=new B,x=new B,g=new B;let m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let M=0;M<=e;M++){const v=n+M*u*r,_=Math.sin(v),A=Math.cos(v);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*_,f.y=t[b].y,f.z=t[b].x*A,a.push(f.x,f.y,f.z),h.x=M/e,h.y=b/(t.length-1),o.push(h.x,h.y);const w=l[3*b+0]*_,L=l[3*b+1],E=l[3*b+0]*A;c.push(w,L,E)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const _=v+M*t.length,A=_,b=_+t.length,w=_+t.length+1,L=_+1;s.push(A,b,L),s.push(w,L,b)}this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.points,t.segments,t.phiStart,t.phiLength)}}class Jr extends Ho{constructor(t=1,e=1,n=4,r=8){const s=new $u;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:r}}static fromJSON(t){return new Jr(t.radius,t.length,t.capSegments,t.radialSegments)}}class ge extends nn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=t/o,h=e/l,p=[],x=[],g=[],m=[];for(let d=0;d<u;d++){const M=d*h-a;for(let v=0;v<c;v++){const _=v*f-s;x.push(_,-M,0),g.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const v=M+c*d,_=M+c*(d+1),A=M+1+c*(d+1),b=M+1+c*d;p.push(v,_,b),p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(g,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Go extends nn{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/r,p=new B,x=new Lt;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){const d=s+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=h}for(let g=0;g<r;g++){const m=g*(n+1);for(let d=0;d<n;d++){const M=d+m,v=M,_=M+n+1,A=M+n+2,b=M+1;o.push(v,_,b),o.push(_,A,b)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class lr extends nn{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new B,h=new B,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){const M=[],v=d/n;let _=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const b=A/e;f.x=-t*Math.cos(r+b*s)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(r+b*s)*Math.sin(a+v*o),x.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),m.push(b+_,1-v),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const v=u[d][M+1],_=u[d][M],A=u[d+1][M],b=u[d+1][M+1];(d!==0||a>0)&&p.push(v,_,b),(d!==n-1||l<Math.PI)&&p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(g,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vo extends nn{constructor(t=new Hl(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new Lt;let u=new B;const f=[],h=[],p=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(p,2));function g(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),M(),d()}function m(v){u=t.getPointAt(v/e,u);const _=a.normals[v],A=a.binormals[v];for(let b=0;b<=r;b++){const w=b/r*Math.PI*2,L=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+L*A.x,l.y=E*_.y+L*A.y,l.z=E*_.z+L*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=e;v++)for(let _=1;_<=r;_++){const A=(r+1)*(v-1)+(_-1),b=(r+1)*v+(_-1),w=(r+1)*v+_,L=(r+1)*(v-1)+_;x.push(A,b,L),x.push(b,w,L)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=r;_++)c.x=v/e,c.y=_/r,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vo(new bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ye extends ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ju extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qu extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Vl extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wo extends Vl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ws=new fe,Pa=new B,La=new B;class tf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pa),La.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(La),e.updateMatrixWorld(),ws.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ws),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ws)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Xo extends Nl{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ef extends tf{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ir extends Vl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nf extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Da(i,t,e,n){const r=rf(n);switch(e){case Ml:return i*t;case yl:return i*t;case El:return i*t*2;case Lo:return i*t/r.components*r.byteLength;case Do:return i*t/r.components*r.byteLength;case Tl:return i*t*2/r.components*r.byteLength;case Io:return i*t*2/r.components*r.byteLength;case Sl:return i*t*3/r.components*r.byteLength;case Ke:return i*t*4/r.components*r.byteLength;case Uo:return i*t*4/r.components*r.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qs:case eo:return Math.max(i,16)*Math.max(t,8)/4;case js:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vr:case Mo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rf(i){switch(i){case dn:case _l:return{byteLength:1,components:1};case er:case xl:case rr:return{byteLength:2,components:1};case Ro:case Po:return{byteLength:2,components:4};case Rn:case Co:case mn:return{byteLength:4,components:1};case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function sf(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){const x=f[h],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,f[h]=g)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){const g=f[p];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ih=`PhysicalMaterial material;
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
#endif`,rh=`struct PhysicalMaterial {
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
}`,sh=`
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
#endif`,oh=`#if defined( RE_IndirectDiffuse )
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
#endif`,ah=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ch=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ph=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mh=`#if defined( USE_POINTS_UV )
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
#endif`,gh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_h=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sh=`#ifdef USE_MORPHTARGETS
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
#endif`,yh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Th=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ah=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ch=`#ifdef USE_NORMALMAP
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
#endif`,Rh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ph=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ih=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wh=`float getShadowMask() {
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
}`,Xh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,qh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zh=`#ifdef USE_SKINNING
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
#endif`,Kh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$h=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qh=`#ifdef USE_TRANSMISSION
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
#endif`,td=`#ifdef USE_TRANSMISSION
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
#endif`,ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,od=`uniform sampler2D t2D;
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ld=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ud=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`#include <common>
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
}`,hd=`#if DEPTH_PACKING == 3200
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
}`,dd=`#define DISTANCE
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
}`,pd=`#define DISTANCE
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
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`uniform float scale;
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
}`,xd=`uniform vec3 diffuse;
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
}`,vd=`#include <common>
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
}`,Md=`uniform vec3 diffuse;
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
}`,Sd=`#define LAMBERT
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
}`,yd=`#define LAMBERT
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
}`,Ed=`#define MATCAP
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
}`,Td=`#define MATCAP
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
}`,bd=`#define NORMAL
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
}`,Ad=`#define NORMAL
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
}`,wd=`#define PHONG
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
}`,Cd=`#define PHONG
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
}`,Rd=`#define STANDARD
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
}`,Pd=`#define STANDARD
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
}`,Ld=`#define TOON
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
}`,Dd=`#define TOON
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
}`,Id=`uniform float size;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Nd=`#include <common>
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
}`,Bd=`uniform vec3 color;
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
}`,Fd=`uniform float rotation;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:of,alphahash_pars_fragment:af,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:uf,alphatest_pars_fragment:ff,aomap_fragment:hf,aomap_pars_fragment:df,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:_f,bsdfs:xf,iridescence_fragment:vf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Tf,color_fragment:bf,color_pars_fragment:Af,color_pars_vertex:wf,color_vertex:Cf,common:Rf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:If,emissivemap_fragment:Uf,emissivemap_pars_fragment:Nf,colorspace_fragment:Bf,colorspace_pars_fragment:Ff,envmap_fragment:Of,envmap_common_pars_fragment:zf,envmap_pars_fragment:kf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:jf,envmap_vertex:Gf,fog_vertex:Vf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:Yf,gradientmap_pars_fragment:qf,lightmap_pars_fragment:Zf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:Jf,lights_pars_begin:$f,lights_toon_fragment:Qf,lights_toon_pars_fragment:th,lights_phong_fragment:eh,lights_phong_pars_fragment:nh,lights_physical_fragment:ih,lights_physical_pars_fragment:rh,lights_fragment_begin:sh,lights_fragment_maps:oh,lights_fragment_end:ah,logdepthbuf_fragment:lh,logdepthbuf_pars_fragment:ch,logdepthbuf_pars_vertex:uh,logdepthbuf_vertex:fh,map_fragment:hh,map_pars_fragment:dh,map_particle_fragment:ph,map_particle_pars_fragment:mh,metalnessmap_fragment:gh,metalnessmap_pars_fragment:_h,morphinstance_vertex:xh,morphcolor_vertex:vh,morphnormal_vertex:Mh,morphtarget_pars_vertex:Sh,morphtarget_vertex:yh,normal_fragment_begin:Eh,normal_fragment_maps:Th,normal_pars_fragment:bh,normal_pars_vertex:Ah,normal_vertex:wh,normalmap_pars_fragment:Ch,clearcoat_normal_fragment_begin:Rh,clearcoat_normal_fragment_maps:Ph,clearcoat_pars_fragment:Lh,iridescence_pars_fragment:Dh,opaque_fragment:Ih,packing:Uh,premultiplied_alpha_fragment:Nh,project_vertex:Bh,dithering_fragment:Fh,dithering_pars_fragment:Oh,roughnessmap_fragment:zh,roughnessmap_pars_fragment:kh,shadowmap_pars_fragment:Hh,shadowmap_pars_vertex:Gh,shadowmap_vertex:Vh,shadowmask_pars_fragment:Wh,skinbase_vertex:Xh,skinning_pars_vertex:Yh,skinning_vertex:qh,skinnormal_vertex:Zh,specularmap_fragment:Kh,specularmap_pars_fragment:Jh,tonemapping_fragment:$h,tonemapping_pars_fragment:jh,transmission_fragment:Qh,transmission_pars_fragment:td,uv_pars_fragment:ed,uv_pars_vertex:nd,uv_vertex:id,worldpos_vertex:rd,background_vert:sd,background_frag:od,backgroundCube_vert:ad,backgroundCube_frag:ld,cube_vert:cd,cube_frag:ud,depth_vert:fd,depth_frag:hd,distanceRGBA_vert:dd,distanceRGBA_frag:pd,equirect_vert:md,equirect_frag:gd,linedashed_vert:_d,linedashed_frag:xd,meshbasic_vert:vd,meshbasic_frag:Md,meshlambert_vert:Sd,meshlambert_frag:yd,meshmatcap_vert:Ed,meshmatcap_frag:Td,meshnormal_vert:bd,meshnormal_frag:Ad,meshphong_vert:wd,meshphong_frag:Cd,meshphysical_vert:Rd,meshphysical_frag:Pd,meshtoon_vert:Ld,meshtoon_frag:Dd,points_vert:Id,points_frag:Ud,shadow_vert:Nd,shadow_frag:Bd,sprite_vert:Fd,sprite_frag:Od},vt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},pn={basic:{uniforms:Ne([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ne([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ne([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ne([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ne([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ne([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ne([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ne([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ne([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ne([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ne([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ne([vt.common,vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ne([vt.lights,vt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};pn.physical={uniforms:Ne([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Ir={r:0,b:0,g:0},Zn=new _n,zd=new fe;function kd(i,t,e,n,r,s,a){const o=new qt(0);let l=s===!0?0:1,c,u,f=null,h=0,p=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function g(v){let _=!1;const A=x(v);A===null?d(o,l):A&&A.isColor&&(d(A,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const A=x(_);A&&(A.isCubeTexture||A.mapping===jr)?(u===void 0&&(u=new Wt(new ke(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ii(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zn.copy(_.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zd.makeRotationFromEuler(Zn)),u.material.toneMapped=ne.getTransfer(A.colorSpace)!==le,(f!==A||h!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Wt(new ge(2,2),new xn({name:"BackgroundMaterial",uniforms:Ii(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(A.colorSpace)!==le,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(Ir,Ul(i)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,_,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:g,addToRenderList:m,dispose:M}}function Hd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(S,C,H,O,Y){let V=!1;const U=f(O,H,C);s!==U&&(s=U,c(s.object)),V=p(S,O,H,Y),V&&x(S,O,H,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(S,C,H,O),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,C,H){const O=H.wireframe===!0;let Y=n[S.id];Y===void 0&&(Y={},n[S.id]=Y);let V=Y[C.id];V===void 0&&(V={},Y[C.id]=V);let U=V[O];return U===void 0&&(U=h(l()),V[O]=U),U}function h(S){const C=[],H=[],O=[];for(let Y=0;Y<e;Y++)C[Y]=0,H[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,C,H,O){const Y=s.attributes,V=C.attributes;let U=0;const N=H.getAttributes();for(const I in N)if(N[I].location>=0){const nt=Y[I];let $=V[I];if($===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),nt===void 0||nt.attribute!==$||$&&nt.data!==$.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function x(S,C,H,O){const Y={},V=C.attributes;let U=0;const N=H.getAttributes();for(const I in N)if(N[I].location>=0){let nt=V[I];nt===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));const $={};$.attribute=nt,nt&&nt.data&&($.data=nt.data),Y[I]=$,U++}s.attributes=Y,s.attributesNum=U,s.index=O}function g(){const S=s.newAttributes;for(let C=0,H=S.length;C<H;C++)S[C]=0}function m(S){d(S,0)}function d(S,C){const H=s.newAttributes,O=s.enabledAttributes,Y=s.attributeDivisors;H[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),Y[S]!==C&&(i.vertexAttribDivisor(S,C),Y[S]=C)}function M(){const S=s.newAttributes,C=s.enabledAttributes;for(let H=0,O=C.length;H<O;H++)C[H]!==S[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function v(S,C,H,O,Y,V,U){U===!0?i.vertexAttribIPointer(S,C,H,Y,V):i.vertexAttribPointer(S,C,H,O,Y,V)}function _(S,C,H,O){g();const Y=O.attributes,V=H.getAttributes(),U=C.defaultAttributeValues;for(const N in V){const I=V[N];if(I.location>=0){let Z=Y[N];if(Z===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const nt=Z.normalized,$=Z.itemSize,st=t.get(Z);if(st===void 0)continue;const lt=st.buffer,G=st.type,J=st.bytesPerElement,et=G===i.INT||G===i.UNSIGNED_INT||Z.gpuType===Co;if(Z.isInterleavedBufferAttribute){const j=Z.data,it=j.stride,Et=Z.offset;if(j.isInstancedInterleavedBuffer){for(let dt=0;dt<I.locationSize;dt++)d(I.location+dt,j.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let dt=0;dt<I.locationSize;dt++)m(I.location+dt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let dt=0;dt<I.locationSize;dt++)v(I.location+dt,$/I.locationSize,G,nt,it*J,(Et+$/I.locationSize*dt)*J,et)}else{if(Z.isInstancedBufferAttribute){for(let j=0;j<I.locationSize;j++)d(I.location+j,Z.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<I.locationSize;j++)m(I.location+j);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let j=0;j<I.locationSize;j++)v(I.location+j,$/I.locationSize,G,nt,$*J,$/I.locationSize*j*J,et)}}else if(U!==void 0){const nt=U[N];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(I.location,nt);break;case 3:i.vertexAttrib3fv(I.location,nt);break;case 4:i.vertexAttrib4fv(I.location,nt);break;default:i.vertexAttrib1fv(I.location,nt)}}}}M()}function A(){L();for(const S in n){const C=n[S];for(const H in C){const O=C[H];for(const Y in O)u(O[Y].object),delete O[Y];delete C[H]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const H in C){const O=C[H];for(const Y in O)u(O[Y].object),delete O[Y];delete C[H]}delete n[S.id]}function w(S){for(const C in n){const H=n[C];if(H[S.id]===void 0)continue;const O=H[S.id];for(const Y in O)u(O[Y].object),delete O[Y];delete H[S.id]}}function L(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Gd(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,n,1)}function l(c,u,f,h){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g]*h[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vd(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==Ke&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const L=w===rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==mn&&!L)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function Wd(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new jn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){const x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{const M=s?0:n,v=M*4;let _=d.clippingState||null;l.value=_,_=u(x,h,v,p);for(let A=0;A!==v;++A)_[A]=e[A];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,x!==!0||m===null){const d=p+g*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==g;++v,_+=4)a.copy(f[v]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Xd(i){let t=new WeakMap;function e(a,o){return o===Zs?a.mapping=Ci:o===Ks&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Zs||o===Ks)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Uu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Ti=4,Ia=[.125,.215,.35,.446,.526,.582],ei=20,Cs=new Xo,Ua=new qt;let Rs=null,Ps=0,Ls=0,Ds=!1;const Qn=(1+Math.sqrt(5))/2,Si=1/Qn,Na=[new B(-Qn,Si,0),new B(Qn,Si,0),new B(-Si,0,Qn),new B(Si,0,Qn),new B(0,Qn,-Si),new B(0,Qn,Si),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Yd=new B;class Ba{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Yd}=s;Rs=this._renderer.getRenderTarget(),Ps=this._renderer.getActiveCubeFace(),Ls=this._renderer.getActiveMipmapLevel(),Ds=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=za(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rs,Ps,Ls),this._renderer.xr.enabled=Ds,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rs=this._renderer.getRenderTarget(),Ps=this._renderer.getActiveCubeFace(),Ls=this._renderer.getActiveMipmapLevel(),Ds=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:rr,format:Ke,colorSpace:Di,depthBuffer:!1},r=Fa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fa(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qd(s)),this._blurMaterial=Zd(s,t,e)}return r}_compileMaterial(t){const e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,Cs)}_sceneToCubeUV(t,e,n,r,s){const l=new en(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Ua),f.toneMapping=zn,f.autoClear=!1;const x=new ri({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new Wt(new ke,x);let m=!1;const d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,m=!0):(x.color.copy(Ua),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const _=this._cubeSize;Ur(r,v*_,M>2?_:0,_,_),f.setRenderTarget(r),m&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Ci||t.mapping===Ri;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=za()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oa());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Cs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Na[(r-s-1)%Na.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Wt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ei-1),g=s/x,m=isFinite(s)?1+Math.floor(u*g):ei;m>ei&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ei}`);const d=[];let M=0;for(let w=0;w<ei;++w){const L=w/g,E=Math.exp(-L*L/2);d.push(E),w===0?M+=E:w<m&&(M+=2*E)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:v}=this;h.dTheta.value=x,h.mipInt.value=v-n;const _=this._sizeLods[r],A=3*_*(r>v-Ti?r-v+Ti:0),b=4*(this._cubeSize-_);Ur(e,A,b,3*_,2*_),l.setRenderTarget(e),l.render(f,Cs)}}function qd(i){const t=[],e=[],n=[];let r=i;const s=i-Ti+1+Ia.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Ti?l=Ia[a-i+Ti-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,g=3,m=2,d=1,M=new Float32Array(g*x*p),v=new Float32Array(m*x*p),_=new Float32Array(d*x*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,L=b>2?0:-1,E=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];M.set(E,g*x*b),v.set(h,m*x*b);const S=[b,b,b,b,b,b];_.set(S,d*x*b)}const A=new nn;A.setAttribute("position",new hn(M,g)),A.setAttribute("uv",new hn(v,m)),A.setAttribute("faceIndex",new hn(_,d)),t.push(A),r>Ti&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fa(i,t,e){const n=new Pn(i,t,e);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Zd(i,t,e){const n=new Float32Array(ei),r=new B(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Oa(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function za(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Yo(){return`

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
	`}function Kd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zs||l===Ks,u=l===Ci||l===Ri;if(c||u){let f=t.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Ba(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new Ba(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jd(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&$n("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $d(i,t,e,n){const r={},s=new WeakMap;function a(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,x=f.attributes.position;let g=0;if(p!==null){const M=p.array;g=p.version;for(let v=0,_=M.length;v<_;v+=3){const A=M[v+0],b=M[v+1],w=M[v+2];h.push(A,b,b,w,w,A)}}else if(x!==void 0){const M=x.array;g=x.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const A=v+0,b=v+1,w=v+2;h.push(A,b,b,w,w,A)}}else return;const m=new(Cl(h)?Il:Dl)(h,1);m.version=g;const d=s.get(f);d&&t.remove(d),s.set(f,m)}function u(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function jd(i,t,e){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*a),e.update(p,n,1)}function c(h,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,h*a,x),e.update(p,n,x))}function u(h,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function f(h,p,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/a,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,g,0,x);let d=0;for(let M=0;M<x;M++)d+=p[M]*g[M];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Qd(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function tp(i,t,e){const n=new WeakMap,r=new xe;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let S=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;x===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const w=new Float32Array(A*b*4*f),L=new Rl(w,A,b,f);L.type=mn,L.needsUpdate=!0;const E=_*4;for(let C=0;C<f;C++){const H=d[C],O=M[C],Y=v[C],V=A*b*4*C;for(let U=0;U<H.count;U++){const N=U*E;x===!0&&(r.fromBufferAttribute(H,U),w[V+N+0]=r.x,w[V+N+1]=r.y,w[V+N+2]=r.z,w[V+N+3]=0),g===!0&&(r.fromBufferAttribute(O,U),w[V+N+4]=r.x,w[V+N+5]=r.y,w[V+N+6]=r.z,w[V+N+7]=0),m===!0&&(r.fromBufferAttribute(Y,U),w[V+N+8]=r.x,w[V+N+9]=r.y,w[V+N+10]=r.z,w[V+N+11]=Y.itemSize===4?r.w:1)}}h={count:f,texture:L,size:new Lt(A,b)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function ep(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Xl=new Oe,ka=new Kr(1,1),Yl=new Rl,ql=new gu,Zl=new Bl,Ha=[],Ga=[],Va=new Float32Array(16),Wa=new Float32Array(9),Xa=new Float32Array(4);function Fi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Ha[r];if(s===void 0&&(s=new Float32Array(r),Ha[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qr(i,t){let e=Ga[t];e===void 0&&(e=new Int32Array(t),Ga[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function op(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Xa.set(n),i.uniformMatrix2fv(this.addr,!1,Xa),Te(e,n)}}function ap(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Wa.set(n),i.uniformMatrix3fv(this.addr,!1,Wa),Te(e,n)}}function lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Va.set(n),i.uniformMatrix4fv(this.addr,!1,Va),Te(e,n)}}function cp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function dp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function _p(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ka.compareFunction=wl,s=ka):s=Xl,e.setTexture2D(t||s,r)}function xp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ql,r)}function vp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Zl,r)}function Mp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Yl,r)}function Sp(i){switch(i){case 5126:return np;case 35664:return ip;case 35665:return rp;case 35666:return sp;case 35674:return op;case 35675:return ap;case 35676:return lp;case 5124:case 35670:return cp;case 35667:case 35671:return up;case 35668:case 35672:return fp;case 35669:case 35673:return hp;case 5125:return dp;case 36294:return pp;case 36295:return mp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return Mp}}function yp(i,t){i.uniform1fv(this.addr,t)}function Ep(i,t){const e=Fi(t,this.size,2);i.uniform2fv(this.addr,e)}function Tp(i,t){const e=Fi(t,this.size,3);i.uniform3fv(this.addr,e)}function bp(i,t){const e=Fi(t,this.size,4);i.uniform4fv(this.addr,e)}function Ap(i,t){const e=Fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wp(i,t){const e=Fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cp(i,t){const e=Fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rp(i,t){i.uniform1iv(this.addr,t)}function Pp(i,t){i.uniform2iv(this.addr,t)}function Lp(i,t){i.uniform3iv(this.addr,t)}function Dp(i,t){i.uniform4iv(this.addr,t)}function Ip(i,t){i.uniform1uiv(this.addr,t)}function Up(i,t){i.uniform2uiv(this.addr,t)}function Np(i,t){i.uniform3uiv(this.addr,t)}function Bp(i,t){i.uniform4uiv(this.addr,t)}function Fp(i,t,e){const n=this.cache,r=t.length,s=Qr(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Xl,s[a])}function Op(i,t,e){const n=this.cache,r=t.length,s=Qr(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||ql,s[a])}function zp(i,t,e){const n=this.cache,r=t.length,s=Qr(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Zl,s[a])}function kp(i,t,e){const n=this.cache,r=t.length,s=Qr(e,r);Ee(n,s)||(i.uniform1iv(this.addr,s),Te(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Yl,s[a])}function Hp(i){switch(i){case 5126:return yp;case 35664:return Ep;case 35665:return Tp;case 35666:return bp;case 35674:return Ap;case 35675:return wp;case 35676:return Cp;case 5124:case 35670:return Rp;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Dp;case 5125:return Ip;case 36294:return Up;case 36295:return Np;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}class Gp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sp(e.type)}}class Vp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hp(e.type)}}class Wp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Is=/(\w+)(\])?(\[|\.)?/g;function Ya(i,t){i.seq.push(t),i.map[t.id]=t}function Xp(i,t,e){const n=i.name,r=n.length;for(Is.lastIndex=0;;){const s=Is.exec(n),a=Is.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ya(e,c===void 0?new Gp(o,i,t):new Vp(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Wp(o),Ya(e,f)),e=f}}}class Wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Xp(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function qa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Yp=37297;let qp=0;function Zp(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Za=new Xt;function Kp(i){ne._getMatrix(Za,ne.workingColorSpace,i);const t=`mat3( ${Za.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ka(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Zp(i.getShaderSource(t),a)}else return r}function Jp(i,t){const e=Kp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $p(i,t){let e;switch(t){case wc:e="Linear";break;case Cc:e="Reinhard";break;case Rc:e="Cineon";break;case ml:e="ACESFilmic";break;case Lc:e="AgX";break;case Dc:e="Neutral";break;case Pc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new B;function jp(){ne.getLuminanceCoefficients(Nr);const i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function tm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function em(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zi(i){return i!==""}function Ja(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $a(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(nm,rm)}const im=new Map;function rm(i,t){let e=Yt[t];if(e===void 0){const n=im.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ao(e)}const sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ja(i){return i.replace(sm,om)}function om(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qa(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function am(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function lm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function um(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case bc:t="ENVMAP_BLENDING_MIX";break;case Ac:t="ENVMAP_BLENDING_ADD";break}return t}function fm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hm(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=am(e),c=lm(e),u=cm(e),f=um(e),h=fm(e),p=Qp(e),x=tm(s),g=r.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zi).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zi).join(`
`),d.length>0&&(d+=`
`)):(m=[Qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),d=[Qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==zn?$p("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Jp("linearToOutputTexel",e.outputColorSpace),jp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Ao(a),a=Ja(a,e),a=$a(a,e),o=Ao(o),o=Ja(o,e),o=$a(o,e),a=ja(a),o=ja(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=M+m+a,_=M+d+o,A=qa(r,r.VERTEX_SHADER,v),b=qa(r,r.FRAGMENT_SHADER,_);r.attachShader(g,A),r.attachShader(g,b),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){const H=r.getProgramInfoLog(g).trim(),O=r.getShaderInfoLog(A).trim(),Y=r.getShaderInfoLog(b).trim();let V=!0,U=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,A,b);else{const N=Ka(r,A,"vertex"),I=Ka(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+N+`
`+I)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||Y==="")&&(U=!1);U&&(C.diagnostics={runnable:V,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(A),r.deleteShader(b),L=new Wr(r,g),E=em(r,g)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,Yp)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=b,this}let dm=0;class pm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mm(t),e.set(t,n)),n}}class mm{constructor(t){this.id=dm++,this.code=t,this.usedTimes=0}}function gm(i,t,e,n,r,s,a){const o=new Pl,l=new pm,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,C,H,O){const Y=H.fog,V=O.geometry,U=E.isMeshStandardMaterial?H.environment:null,N=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),I=N&&N.mapping===jr?N.image.height:null,Z=x[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$=nt!==void 0?nt.length:0;let st=0;V.morphAttributes.position!==void 0&&(st=1),V.morphAttributes.normal!==void 0&&(st=2),V.morphAttributes.color!==void 0&&(st=3);let lt,G,J,et;if(Z){const re=pn[Z];lt=re.vertexShader,G=re.fragmentShader}else lt=E.vertexShader,G=E.fragmentShader,l.update(E),J=l.getVertexShaderID(E),et=l.getFragmentShaderID(E);const j=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),Et=O.isInstancedMesh===!0,dt=O.isBatchedMesh===!0,k=!!E.map,ut=!!E.matcap,gt=!!N,P=!!E.aoMap,zt=!!E.lightMap,Ht=!!E.bumpMap,Ot=!!E.normalMap,_t=!!E.displacementMap,ue=!!E.emissiveMap,Dt=!!E.metalnessMap,R=!!E.roughnessMap,y=E.anisotropy>0,W=E.clearcoat>0,rt=E.dispersion>0,at=E.iridescence>0,Q=E.sheen>0,It=E.transmission>0,Mt=y&&!!E.anisotropyMap,bt=W&&!!E.clearcoatMap,$t=W&&!!E.clearcoatNormalMap,ht=W&&!!E.clearcoatRoughnessMap,wt=at&&!!E.iridescenceMap,Bt=at&&!!E.iridescenceThicknessMap,ot=Q&&!!E.sheenColorMap,ct=Q&&!!E.sheenRoughnessMap,Ct=!!E.specularMap,Rt=!!E.specularColorMap,St=!!E.specularIntensityMap,D=It&&!!E.transmissionMap,pt=It&&!!E.thicknessMap,K=!!E.gradientMap,tt=!!E.alphaMap,xt=E.alphaTest>0,mt=!!E.alphaHash,Ft=!!E.extensions;let pe=zn;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=i.toneMapping);const be={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:lt,fragmentShader:G,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:et,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:dt,batchingColor:dt&&O._colorsTexture!==null,instancing:Et,instancingColor:Et&&O.instanceColor!==null,instancingMorph:Et&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Di,alphaToCoverage:!!E.alphaToCoverage,map:k,matcap:ut,envMap:gt,envMapMode:gt&&N.mapping,envMapCubeUVHeight:I,aoMap:P,lightMap:zt,bumpMap:Ht,normalMap:Ot,displacementMap:h&&_t,emissiveMap:ue,normalMapObjectSpace:Ot&&E.normalMapType===Bc,normalMapTangentSpace:Ot&&E.normalMapType===Al,metalnessMap:Dt,roughnessMap:R,anisotropy:y,anisotropyMap:Mt,clearcoat:W,clearcoatMap:bt,clearcoatNormalMap:$t,clearcoatRoughnessMap:ht,dispersion:rt,iridescence:at,iridescenceMap:wt,iridescenceThicknessMap:Bt,sheen:Q,sheenColorMap:ot,sheenRoughnessMap:ct,specularMap:Ct,specularColorMap:Rt,specularIntensityMap:St,transmission:It,transmissionMap:D,thicknessMap:pt,gradientMap:K,opaque:E.transparent===!1&&E.blending===bi&&E.alphaToCoverage===!1,alphaMap:tt,alphaTest:xt,alphaHash:mt,combine:E.combine,mapUv:k&&g(E.map.channel),aoMapUv:P&&g(E.aoMap.channel),lightMapUv:zt&&g(E.lightMap.channel),bumpMapUv:Ht&&g(E.bumpMap.channel),normalMapUv:Ot&&g(E.normalMap.channel),displacementMapUv:_t&&g(E.displacementMap.channel),emissiveMapUv:ue&&g(E.emissiveMap.channel),metalnessMapUv:Dt&&g(E.metalnessMap.channel),roughnessMapUv:R&&g(E.roughnessMap.channel),anisotropyMapUv:Mt&&g(E.anisotropyMap.channel),clearcoatMapUv:bt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:$t&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:ct&&g(E.sheenRoughnessMap.channel),specularMapUv:Ct&&g(E.specularMap.channel),specularColorMapUv:Rt&&g(E.specularColorMap.channel),specularIntensityMapUv:St&&g(E.specularIntensityMap.channel),transmissionMapUv:D&&g(E.transmissionMap.channel),thicknessMapUv:pt&&g(E.thicknessMap.channel),alphaMapUv:tt&&g(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ot||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(k||tt),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:it,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:k&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===le,decodeVideoTextureEmissive:ue&&E.emissiveMap.isVideoTexture===!0&&ne.getTransfer(E.emissiveMap.colorSpace)===le,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===un,flipSided:E.side===Fe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ft&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&E.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function d(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)S.push(C),S.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(M(S,E),v(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function v(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){const S=x[E.type];let C;if(S){const H=pn[S];C=Pu.clone(H.uniforms)}else C=E.uniforms;return C}function A(E,S){let C;for(let H=0,O=u.length;H<O;H++){const Y=u[H];if(Y.cacheKey===S){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new hm(i,S,E,s),u.push(C)),C}function b(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function w(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:L}}function _m(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function el(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,h,p,x,g,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=g,d.group=m),t++,d}function o(f,h,p,x,g,m){const d=a(f,h,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(f,h,p,x,g,m){const d=a(f,h,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,h){e.length>1&&e.sort(f||xm),n.length>1&&n.sort(h||tl),r.length>1&&r.sort(h||tl)}function u(){for(let f=t,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function vm(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new el,i.set(n,[a])):r>=s.length?(a=new el,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new qt};break;case"SpotLight":e={position:new B,direction:new B,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Sm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ym=0;function Em(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tm(i){const t=new Mm,e=Sm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const r=new B,s=new fe,a=new fe;function o(c){let u=0,f=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,M=0,v=0,_=0,A=0,b=0,w=0;c.sort(Em);for(let E=0,S=c.length;E<S;E++){const C=c[E],H=C.color,O=C.intensity,Y=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=H.r*O,f+=H.g*O,h+=H.b*O;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],O);w++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const N=C.shadow,I=e.get(C);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,n.directionalShadow[p]=I,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=C.shadow.matrix,M++}n.directional[p]=U,p++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(H).multiplyScalar(O),U.distance=Y,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[g]=U;const N=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,N.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[g]=N.matrix,C.castShadow){const I=e.get(C);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=V,_++}g++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(H).multiplyScalar(O),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const N=C.shadow,I=e.get(C);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,I.shadowCameraNear=N.camera.near,I.shadowCameraFar=N.camera.far,n.pointShadow[x]=I,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=C.shadow.matrix,v++}n.point[x]=U,x++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(O),U.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[d]=U,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const L=n.hash;(L.directionalLength!==p||L.pointLength!==x||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==M||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,L.directionalLength=p,L.pointLength=x,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=M,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=w,n.version=ym++)}function l(c,u){let f=0,h=0,p=0,x=0,g=0;const m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const v=c[d];if(v.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const _=n.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function nl(i){const t=new Tm(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function bm(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new nl(i),t.set(r,[o])):s>=a.length?(o=new nl(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wm=`uniform sampler2D shadow_pass;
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
}`;function Cm(i,t,e){let n=new Oo;const r=new Lt,s=new Lt,a=new xe,o=new ju({depthPacking:Nc}),l=new Qu,c={},u=e.maxTextureSize,f={[Hn]:Fe,[Fe]:Hn,[un]:un},h=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Am,fragmentShader:wm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new nn;x.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Wt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let d=this.type;this.render=function(b,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(On),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=d!==bn&&this.type===bn,Y=d===bn&&this.type!==bn;for(let V=0,U=b.length;V<U;V++){const N=b[V],I=N.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const Z=I.getFrameExtents();if(r.multiply(Z),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,I.mapSize.y=s.y)),I.map===null||O===!0||Y===!0){const $=this.type!==bn?{minFilter:Je,magFilter:Je}:{};I.map!==null&&I.map.dispose(),I.map=new Pn(r.x,r.y,$),I.map.texture.name=N.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const nt=I.getViewportCount();for(let $=0;$<nt;$++){const st=I.getViewport($);a.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),H.viewport(a),I.updateMatrices(N,$),n=I.getFrustum(),_(w,L,I.camera,N,this.type)}I.isPointLightShadow!==!0&&this.type===bn&&M(I,L),I.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,C)};function M(b,w){const L=t.update(g);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Pn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,L,h,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,L,p,g,null)}function v(b,w,L,E){let S=null;const C=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=L.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const H=S.uuid,O=w.uuid;let Y=c[H];Y===void 0&&(Y={},c[H]=Y);let V=Y[O];V===void 0&&(V=S.clone(),Y[O]=V,w.addEventListener("dispose",A)),S=V}if(S.visible=w.visible,S.wireframe=w.wireframe,E===bn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=i.properties.get(S);H.light=L}return S}function _(b,w,L,E,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===bn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const O=t.update(b),Y=b.material;if(Array.isArray(Y)){const V=O.groups;for(let U=0,N=V.length;U<N;U++){const I=V[U],Z=Y[I.materialIndex];if(Z&&Z.visible){const nt=v(b,Z,E,S);b.onBeforeShadow(i,b,w,L,O,nt,I),i.renderBufferDirect(L,null,O,nt,b,I),b.onAfterShadow(i,b,w,L,O,nt,I)}}}else if(Y.visible){const V=v(b,Y,E,S);b.onBeforeShadow(i,b,w,L,O,V,null),i.renderBufferDirect(L,null,O,V,b,null),b.onAfterShadow(i,b,w,L,O,V,null)}}const H=b.children;for(let O=0,Y=H.length;O<Y;O++)_(H[O],w,L,E,S)}function A(b){b.target.removeEventListener("dispose",A);for(const L in c){const E=c[L],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Rm={[Hs]:Gs,[Vs]:Ys,[Ws]:qs,[wi]:Xs,[Gs]:Hs,[Ys]:Vs,[qs]:Ws,[Xs]:wi};function Pm(i,t){function e(){let D=!1;const pt=new xe;let K=null;const tt=new xe(0,0,0,0);return{setMask:function(xt){K!==xt&&!D&&(i.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){D=xt},setClear:function(xt,mt,Ft,pe,be){be===!0&&(xt*=pe,mt*=pe,Ft*=pe),pt.set(xt,mt,Ft,pe),tt.equals(pt)===!1&&(i.clearColor(xt,mt,Ft,pe),tt.copy(pt))},reset:function(){D=!1,K=null,tt.set(-1,0,0,0)}}}function n(){let D=!1,pt=!1,K=null,tt=null,xt=null;return{setReversed:function(mt){if(pt!==mt){const Ft=t.get("EXT_clip_control");pt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const pe=xt;xt=null,this.setClear(pe)}pt=mt},getReversed:function(){return pt},setTest:function(mt){mt?j(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(mt){K!==mt&&!D&&(i.depthMask(mt),K=mt)},setFunc:function(mt){if(pt&&(mt=Rm[mt]),tt!==mt){switch(mt){case Hs:i.depthFunc(i.NEVER);break;case Gs:i.depthFunc(i.ALWAYS);break;case Vs:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case Ws:i.depthFunc(i.EQUAL);break;case Xs:i.depthFunc(i.GEQUAL);break;case Ys:i.depthFunc(i.GREATER);break;case qs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){xt!==mt&&(pt&&(mt=1-mt),i.clearDepth(mt),xt=mt)},reset:function(){D=!1,K=null,tt=null,xt=null,pt=!1}}}function r(){let D=!1,pt=null,K=null,tt=null,xt=null,mt=null,Ft=null,pe=null,be=null;return{setTest:function(re){D||(re?j(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(re){pt!==re&&!D&&(i.stencilMask(re),pt=re)},setFunc:function(re,we,rn){(K!==re||tt!==we||xt!==rn)&&(i.stencilFunc(re,we,rn),K=re,tt=we,xt=rn)},setOp:function(re,we,rn){(mt!==re||Ft!==we||pe!==rn)&&(i.stencilOp(re,we,rn),mt=re,Ft=we,pe=rn)},setLocked:function(re){D=re},setClear:function(re){be!==re&&(i.clearStencil(re),be=re)},reset:function(){D=!1,pt=null,K=null,tt=null,xt=null,mt=null,Ft=null,pe=null,be=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,v=null,_=null,A=null,b=null,w=new qt(0,0,0),L=0,E=!1,S=null,C=null,H=null,O=null,Y=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,N=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=N>=1):I.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=N>=2);let Z=null,nt={};const $=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),lt=new xe().fromArray($),G=new xe().fromArray(st);function J(D,pt,K,tt){const xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(D,mt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<K;Ft++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(pt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}const et={};et[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(wi),Ht(!1),Ot(na),j(i.CULL_FACE),P(On);function j(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function it(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Et(D,pt){return f[D]!==pt?(i.bindFramebuffer(D,pt),f[D]=pt,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function dt(D,pt){let K=p,tt=!1;if(D){K=h.get(pt),K===void 0&&(K=[],h.set(pt,K));const xt=D.textures;if(K.length!==xt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ft=xt.length;mt<Ft;mt++)K[mt]=i.COLOR_ATTACHMENT0+mt;K.length=xt.length,tt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,tt=!0);tt&&i.drawBuffers(K)}function k(D){return x!==D?(i.useProgram(D),x=D,!0):!1}const ut={[ti]:i.FUNC_ADD,[lc]:i.FUNC_SUBTRACT,[cc]:i.FUNC_REVERSE_SUBTRACT};ut[uc]=i.MIN,ut[fc]=i.MAX;const gt={[hc]:i.ZERO,[dc]:i.ONE,[pc]:i.SRC_COLOR,[zs]:i.SRC_ALPHA,[Mc]:i.SRC_ALPHA_SATURATE,[xc]:i.DST_COLOR,[gc]:i.DST_ALPHA,[mc]:i.ONE_MINUS_SRC_COLOR,[ks]:i.ONE_MINUS_SRC_ALPHA,[vc]:i.ONE_MINUS_DST_COLOR,[_c]:i.ONE_MINUS_DST_ALPHA,[Sc]:i.CONSTANT_COLOR,[yc]:i.ONE_MINUS_CONSTANT_COLOR,[Ec]:i.CONSTANT_ALPHA,[Tc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(D,pt,K,tt,xt,mt,Ft,pe,be,re){if(D===On){g===!0&&(it(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),D!==ac){if(D!==m||re!==E){if((d!==ti||_!==ti)&&(i.blendEquation(i.FUNC_ADD),d=ti,_=ti),re)switch(D){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ra:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ra:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,v=null,A=null,b=null,w.set(0,0,0),L=0,m=D,E=re}return}xt=xt||pt,mt=mt||K,Ft=Ft||tt,(pt!==d||xt!==_)&&(i.blendEquationSeparate(ut[pt],ut[xt]),d=pt,_=xt),(K!==M||tt!==v||mt!==A||Ft!==b)&&(i.blendFuncSeparate(gt[K],gt[tt],gt[mt],gt[Ft]),M=K,v=tt,A=mt,b=Ft),(pe.equals(w)===!1||be!==L)&&(i.blendColor(pe.r,pe.g,pe.b,be),w.copy(pe),L=be),m=D,E=!1}function zt(D,pt){D.side===un?it(i.CULL_FACE):j(i.CULL_FACE);let K=D.side===Fe;pt&&(K=!K),Ht(K),D.blending===bi&&D.transparent===!1?P(On):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const tt=D.stencilWrite;o.setTest(tt),tt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Ot(D){D!==sc?(j(i.CULL_FACE),D!==C&&(D===na?i.cullFace(i.BACK):D===oc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),C=D}function _t(D){D!==H&&(U&&i.lineWidth(D),H=D)}function ue(D,pt,K){D?(j(i.POLYGON_OFFSET_FILL),(O!==pt||Y!==K)&&(i.polygonOffset(pt,K),O=pt,Y=K)):it(i.POLYGON_OFFSET_FILL)}function Dt(D){D?j(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function R(D){D===void 0&&(D=i.TEXTURE0+V-1),Z!==D&&(i.activeTexture(D),Z=D)}function y(D,pt,K){K===void 0&&(Z===null?K=i.TEXTURE0+V-1:K=Z);let tt=nt[K];tt===void 0&&(tt={type:void 0,texture:void 0},nt[K]=tt),(tt.type!==D||tt.texture!==pt)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(D,pt||et[D]),tt.type=D,tt.texture=pt)}function W(){const D=nt[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $t(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(D){lt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),lt.copy(D))}function ct(D){G.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),G.copy(D))}function Ct(D,pt){let K=c.get(pt);K===void 0&&(K=new WeakMap,c.set(pt,K));let tt=K.get(D);tt===void 0&&(tt=i.getUniformBlockIndex(pt,D.name),K.set(D,tt))}function Rt(D,pt){const tt=c.get(pt).get(D);l.get(pt)!==tt&&(i.uniformBlockBinding(pt,tt,D.__bindingPointIndex),l.set(pt,tt))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,nt={},f={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,v=null,_=null,A=null,b=null,w=new qt(0,0,0),L=0,E=!1,S=null,C=null,H=null,O=null,Y=null,lt.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:it,bindFramebuffer:Et,drawBuffers:dt,useProgram:k,setBlending:P,setMaterial:zt,setFlipSided:Ht,setCullFace:Ot,setLineWidth:_t,setPolygonOffset:ue,setScissorTest:Dt,activeTexture:R,bindTexture:y,unbindTexture:W,compressedTexImage2D:rt,compressedTexImage3D:at,texImage2D:wt,texImage3D:Bt,updateUBOMapping:Ct,uniformBlockBinding:Rt,texStorage2D:$t,texStorage3D:ht,texSubImage2D:Q,texSubImage3D:It,compressedTexSubImage2D:Mt,compressedTexSubImage3D:bt,scissor:ot,viewport:ct,reset:St}}function Lm(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,y){return p?new OffscreenCanvas(R,y):qr("canvas")}function g(R,y,W){let rt=1;const at=Dt(R);if((at.width>W||at.height>W)&&(rt=W/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(rt*at.width),It=Math.floor(rt*at.height);f===void 0&&(f=x(Q,It));const Mt=y?x(Q,It):f;return Mt.width=Q,Mt.height=It,Mt.getContext("2d").drawImage(R,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+It+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,y,W,rt,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=y;if(y===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),y===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),y===i.RGBA){const It=at?Xr:ne.getTransfer(rt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=It===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,y){let W;return R?y===null||y===Rn||y===Pi?W=i.DEPTH24_STENCIL8:y===mn?W=i.DEPTH32F_STENCIL8:y===er&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Rn||y===Pi?W=i.DEPTH_COMPONENT24:y===mn?W=i.DEPTH_COMPONENT32F:y===er&&(W=i.DEPTH_COMPONENT16),W}function A(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Je&&R.minFilter!==He?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function b(R){const y=R.target;y.removeEventListener("dispose",b),L(y),y.isVideoTexture&&u.delete(y)}function w(R){const y=R.target;y.removeEventListener("dispose",w),S(y)}function L(R){const y=n.get(R);if(y.__webglInit===void 0)return;const W=R.source,rt=h.get(W);if(rt){const at=rt[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(R),Object.keys(rt).length===0&&h.delete(W)}n.remove(R)}function E(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const W=R.source,rt=h.get(W);delete rt[y.__cacheKey],a.memory.textures--}function S(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(y.__webglFramebuffer[rt]))for(let at=0;at<y.__webglFramebuffer[rt].length;at++)i.deleteFramebuffer(y.__webglFramebuffer[rt][at]);else i.deleteFramebuffer(y.__webglFramebuffer[rt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[rt])}else{if(Array.isArray(y.__webglFramebuffer))for(let rt=0;rt<y.__webglFramebuffer.length;rt++)i.deleteFramebuffer(y.__webglFramebuffer[rt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let rt=0;rt<y.__webglColorRenderbuffer.length;rt++)y.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[rt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=R.textures;for(let rt=0,at=W.length;rt<at;rt++){const Q=n.get(W[rt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(W[rt])}n.remove(R)}let C=0;function H(){C=0}function O(){const R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function Y(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function V(R,y){const W=n.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const rt=R.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,R,y);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function U(R,y){const W=n.get(R);if(R.version>0&&W.__version!==R.version){G(W,R,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function N(R,y){const W=n.get(R);if(R.version>0&&W.__version!==R.version){G(W,R,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function I(R,y){const W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}const Z={[Js]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[$s]:i.MIRRORED_REPEAT},nt={[Je]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[ns]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},$={[Fc]:i.NEVER,[Vc]:i.ALWAYS,[Oc]:i.LESS,[wl]:i.LEQUAL,[zc]:i.EQUAL,[Gc]:i.GEQUAL,[kc]:i.GREATER,[Hc]:i.NOTEQUAL};function st(R,y){if(y.type===mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===He||y.magFilter===ns||y.magFilter===dr||y.magFilter===ii||y.minFilter===He||y.minFilter===ns||y.minFilter===dr||y.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Z[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Z[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Z[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,nt[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,nt[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,$[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Je||y.minFilter!==dr&&y.minFilter!==ii||y.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function lt(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",b));const rt=y.source;let at=h.get(rt);at===void 0&&(at={},h.set(rt,at));const Q=Y(y);if(Q!==R.__cacheKey){at[Q]===void 0&&(at[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[Q].usedTimes++;const It=at[R.__cacheKey];It!==void 0&&(at[R.__cacheKey].usedTimes--,It.usedTimes===0&&E(y)),R.__cacheKey=Q,R.__webglTexture=at[Q].texture}return W}function G(R,y,W){let rt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=i.TEXTURE_3D);const at=lt(R,y),Q=y.source;e.bindTexture(rt,R.__webglTexture,i.TEXTURE0+W);const It=n.get(Q);if(Q.version!==It.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const Mt=ne.getPrimaries(ne.workingColorSpace),bt=y.colorSpace===Fn?null:ne.getPrimaries(y.colorSpace),$t=y.colorSpace===Fn||Mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ht=g(y.image,!1,r.maxTextureSize);ht=ue(y,ht);const wt=s.convert(y.format,y.colorSpace),Bt=s.convert(y.type);let ot=v(y.internalFormat,wt,Bt,y.colorSpace,y.isVideoTexture);st(rt,y);let ct;const Ct=y.mipmaps,Rt=y.isVideoTexture!==!0,St=It.__version===void 0||at===!0,D=Q.dataReady,pt=A(y,ht);if(y.isDepthTexture)ot=_(y.format===Li,y.type),St&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,ot,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,ot,ht.width,ht.height,0,wt,Bt,null));else if(y.isDataTexture)if(Ct.length>0){Rt&&St&&e.texStorage2D(i.TEXTURE_2D,pt,ot,Ct[0].width,Ct[0].height);for(let K=0,tt=Ct.length;K<tt;K++)ct=Ct[K],Rt?D&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ct.width,ct.height,wt,Bt,ct.data):e.texImage2D(i.TEXTURE_2D,K,ot,ct.width,ct.height,0,wt,Bt,ct.data);y.generateMipmaps=!1}else Rt?(St&&e.texStorage2D(i.TEXTURE_2D,pt,ot,ht.width,ht.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,wt,Bt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,ot,ht.width,ht.height,0,wt,Bt,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Rt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ot,Ct[0].width,Ct[0].height,ht.depth);for(let K=0,tt=Ct.length;K<tt;K++)if(ct=Ct[K],y.format!==Ke)if(wt!==null)if(Rt){if(D)if(y.layerUpdates.size>0){const xt=Da(ct.width,ct.height,y.format,y.type);for(const mt of y.layerUpdates){const Ft=ct.data.subarray(mt*xt/ct.data.BYTES_PER_ELEMENT,(mt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,mt,ct.width,ct.height,1,wt,Ft)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ct.width,ct.height,ht.depth,wt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,ot,ct.width,ct.height,ht.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ct.width,ct.height,ht.depth,wt,Bt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,ot,ct.width,ct.height,ht.depth,0,wt,Bt,ct.data)}else{Rt&&St&&e.texStorage2D(i.TEXTURE_2D,pt,ot,Ct[0].width,Ct[0].height);for(let K=0,tt=Ct.length;K<tt;K++)ct=Ct[K],y.format!==Ke?wt!==null?Rt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,ct.width,ct.height,wt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,K,ot,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?D&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ct.width,ct.height,wt,Bt,ct.data):e.texImage2D(i.TEXTURE_2D,K,ot,ct.width,ct.height,0,wt,Bt,ct.data)}else if(y.isDataArrayTexture)if(Rt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ot,ht.width,ht.height,ht.depth),D)if(y.layerUpdates.size>0){const K=Da(ht.width,ht.height,y.format,y.type);for(const tt of y.layerUpdates){const xt=ht.data.subarray(tt*K/ht.data.BYTES_PER_ELEMENT,(tt+1)*K/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ht.width,ht.height,1,wt,Bt,xt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,wt,Bt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,ht.width,ht.height,ht.depth,0,wt,Bt,ht.data);else if(y.isData3DTexture)Rt?(St&&e.texStorage3D(i.TEXTURE_3D,pt,ot,ht.width,ht.height,ht.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,wt,Bt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,ot,ht.width,ht.height,ht.depth,0,wt,Bt,ht.data);else if(y.isFramebufferTexture){if(St)if(Rt)e.texStorage2D(i.TEXTURE_2D,pt,ot,ht.width,ht.height);else{let K=ht.width,tt=ht.height;for(let xt=0;xt<pt;xt++)e.texImage2D(i.TEXTURE_2D,xt,ot,K,tt,0,wt,Bt,null),K>>=1,tt>>=1}}else if(Ct.length>0){if(Rt&&St){const K=Dt(Ct[0]);e.texStorage2D(i.TEXTURE_2D,pt,ot,K.width,K.height)}for(let K=0,tt=Ct.length;K<tt;K++)ct=Ct[K],Rt?D&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,wt,Bt,ct):e.texImage2D(i.TEXTURE_2D,K,ot,wt,Bt,ct);y.generateMipmaps=!1}else if(Rt){if(St){const K=Dt(ht);e.texStorage2D(i.TEXTURE_2D,pt,ot,K.width,K.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Bt,ht)}else e.texImage2D(i.TEXTURE_2D,0,ot,wt,Bt,ht);m(y)&&d(rt),It.__version=Q.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function J(R,y,W){if(y.image.length!==6)return;const rt=lt(R,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const Q=n.get(at);if(at.version!==Q.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);const It=ne.getPrimaries(ne.workingColorSpace),Mt=y.colorSpace===Fn?null:ne.getPrimaries(y.colorSpace),bt=y.colorSpace===Fn||It===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const $t=y.isCompressedTexture||y.image[0].isCompressedTexture,ht=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let tt=0;tt<6;tt++)!$t&&!ht?wt[tt]=g(y.image[tt],!0,r.maxCubemapSize):wt[tt]=ht?y.image[tt].image:y.image[tt],wt[tt]=ue(y,wt[tt]);const Bt=wt[0],ot=s.convert(y.format,y.colorSpace),ct=s.convert(y.type),Ct=v(y.internalFormat,ot,ct,y.colorSpace),Rt=y.isVideoTexture!==!0,St=Q.__version===void 0||rt===!0,D=at.dataReady;let pt=A(y,Bt);st(i.TEXTURE_CUBE_MAP,y);let K;if($t){Rt&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ct,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){K=wt[tt].mipmaps;for(let xt=0;xt<K.length;xt++){const mt=K[xt];y.format!==Ke?ot!==null?Rt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,mt.width,mt.height,ot,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,mt.width,mt.height,ot,ct,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Ct,mt.width,mt.height,0,ot,ct,mt.data)}}}else{if(K=y.mipmaps,Rt&&St){K.length>0&&pt++;const tt=Dt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ct,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ht){Rt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,wt[tt].width,wt[tt].height,ot,ct,wt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ct,wt[tt].width,wt[tt].height,0,ot,ct,wt[tt].data);for(let xt=0;xt<K.length;xt++){const Ft=K[xt].image[tt].image;Rt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Ft.width,Ft.height,ot,ct,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Ct,Ft.width,Ft.height,0,ot,ct,Ft.data)}}else{Rt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ot,ct,wt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ct,ot,ct,wt[tt]);for(let xt=0;xt<K.length;xt++){const mt=K[xt];Rt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,ot,ct,mt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Ct,ot,ct,mt.image[tt])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),Q.__version=at.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function et(R,y,W,rt,at,Q){const It=s.convert(W.format,W.colorSpace),Mt=s.convert(W.type),bt=v(W.internalFormat,It,Mt,W.colorSpace),$t=n.get(y),ht=n.get(W);if(ht.__renderTarget=y,!$t.__hasExternalTextures){const wt=Math.max(1,y.width>>Q),Bt=Math.max(1,y.height>>Q);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,bt,wt,Bt,y.depth,0,It,Mt,null):e.texImage2D(at,Q,bt,wt,Bt,0,It,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,at,ht.__webglTexture,0,Ht(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,at,ht.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(R,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const rt=y.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,Q=_(y.stencilBuffer,at),It=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Ht(y);Ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Q,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,R)}else{const rt=y.textures;for(let at=0;at<rt.length;at++){const Q=rt[at],It=s.convert(Q.format,Q.colorSpace),Mt=s.convert(Q.type),bt=v(Q.internalFormat,It,Mt,Q.colorSpace),$t=Ht(y);W&&Ot(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,bt,y.width,y.height):Ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,bt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,bt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(y.depthTexture);rt.__renderTarget=y,(!rt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);const at=rt.__webglTexture,Q=Ht(y);if(y.depthTexture.format===kn)Ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(y.depthTexture.format===Li)Ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Et(R){const y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){const at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=rt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");it(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=i.createRenderbuffer(),j(y.__webglDepthbuffer[rt],R,!1);else{const at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),j(y.__webglDepthbuffer,R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(R,y,W){const rt=n.get(R);y!==void 0&&et(rt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Et(R)}function k(R){const y=R.texture,W=n.get(R),rt=n.get(y);R.addEventListener("dispose",w);const at=R.textures,Q=R.isWebGLCubeRenderTarget===!0,It=at.length>1;if(It||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=y.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let bt=0;bt<y.mipmaps.length;bt++)W.__webglFramebuffer[Mt][bt]=i.createFramebuffer()}else W.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(It)for(let Mt=0,bt=at.length;Mt<bt;Mt++){const $t=n.get(at[Mt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ot(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<at.length;Mt++){const bt=at[Mt];W.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);const $t=s.convert(bt.format,bt.colorSpace),ht=s.convert(bt.type),wt=v(bt.internalFormat,$t,ht,bt.colorSpace,R.isXRRenderTarget===!0),Bt=Ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,wt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),j(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),st(i.TEXTURE_CUBE_MAP,y);for(let Mt=0;Mt<6;Mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let bt=0;bt<y.mipmaps.length;bt++)et(W.__webglFramebuffer[Mt][bt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,bt);else et(W.__webglFramebuffer[Mt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(y)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,bt=at.length;Mt<bt;Mt++){const $t=at[Mt],ht=n.get($t);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),st(i.TEXTURE_2D,$t),et(W.__webglFramebuffer,R,$t,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m($t)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,rt.__webglTexture),st(Mt,y),y.mipmaps&&y.mipmaps.length>0)for(let bt=0;bt<y.mipmaps.length;bt++)et(W.__webglFramebuffer[bt],R,y,i.COLOR_ATTACHMENT0,Mt,bt);else et(W.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,Mt,0);m(y)&&d(Mt),e.unbindTexture()}R.depthBuffer&&Et(R)}function ut(R){const y=R.textures;for(let W=0,rt=y.length;W<rt;W++){const at=y[W];if(m(at)){const Q=M(R),It=n.get(at).__webglTexture;e.bindTexture(Q,It),d(Q),e.unbindTexture()}}}const gt=[],P=[];function zt(R){if(R.samples>0){if(Ot(R)===!1){const y=R.textures,W=R.width,rt=R.height;let at=i.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(R),Mt=y.length>1;if(Mt)for(let bt=0;bt<y.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let bt=0;bt<y.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);const $t=n.get(y[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,at,i.NEAREST),l===!0&&(gt.length=0,P.length=0,gt.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(gt.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let bt=0;bt<y.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,It.__webglColorRenderbuffer[bt]);const $t=n.get(y[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ht(R){return Math.min(r.maxSamples,R.samples)}function Ot(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _t(R){const y=a.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function ue(R,y){const W=R.colorSpace,rt=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Di&&W!==Fn&&(ne.getTransfer(W)===le?(rt!==Ke||at!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function Dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=V,this.setTexture2DArray=U,this.setTexture3D=N,this.setTextureCube=I,this.rebindTextures=dt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Ot}function Dm(i,t){function e(n,r=Fn){let s;const a=ne.getTransfer(r);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===rr)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===Ke)return i.RGBA;if(n===yl)return i.LUMINANCE;if(n===El)return i.LUMINANCE_ALPHA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===Tl)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Hr||n===Gr)if(a===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===js||n===Qs||n===to||n===eo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===js)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===ro)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===no||n===io)return a===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ro)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===oo||n===ao||n===lo||n===co||n===uo||n===fo||n===ho||n===po||n===mo||n===go||n===_o||n===xo||n===vo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===so)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vr||n===Mo||n===So)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Vr)return a===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===yo||n===Eo||n===To)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Im=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Um=`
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

}`;class Nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Oe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xn({vertexShader:Im,fragmentShader:Um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bm extends Ni{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null;const g=new Nm,m=e.getContextAttributes();let d=null,M=null;const v=[],_=[],A=new Lt;let b=null;const w=new en;w.viewport=new xe;const L=new en;L.viewport=new xe;const E=[w,L],S=new nf;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=v[G];return J===void 0&&(J=new ys,v[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=v[G];return J===void 0&&(J=new ys,v[G]=J),J.getGripSpace()},this.getHand=function(G){let J=v[G];return J===void 0&&(J=new ys,v[G]=J),J.getHandSpace()};function O(G){const J=_.indexOf(G.inputSource);if(J===-1)return;const et=v[J];et!==void 0&&(et.update(G.inputSource,G.frame,c||a),et.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",V);for(let G=0;G<v.length;G++){const J=_[G];J!==null&&(_[G]=null,v[G].disconnect(J))}C=null,H=null,g.reset(),t.setRenderTarget(d),p=null,h=null,f=null,r=null,M=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,j=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Li:kn,j=m.stencil?Pi:Rn);const Et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};f=new XRWebGLBinding(r,e),h=f.createProjectionLayer(Et),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Pn(h.textureWidth,h.textureHeight,{format:Ke,type:dn,depthTexture:new Kr(h.textureWidth,h.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,et),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Pn(p.framebufferWidth,p.framebufferHeight,{format:Ke,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(G){for(let J=0;J<G.removed.length;J++){const et=G.removed[J],j=_.indexOf(et);j>=0&&(_[j]=null,v[j].disconnect(et))}for(let J=0;J<G.added.length;J++){const et=G.added[J];let j=_.indexOf(et);if(j===-1){for(let Et=0;Et<v.length;Et++)if(Et>=_.length){_.push(et),j=Et;break}else if(_[Et]===null){_[Et]=et,j=Et;break}if(j===-1)break}const it=v[j];it&&it.connect(et)}}const U=new B,N=new B;function I(G,J,et){U.setFromMatrixPosition(J.matrixWorld),N.setFromMatrixPosition(et.matrixWorld);const j=U.distanceTo(N),it=J.projectionMatrix.elements,Et=et.projectionMatrix.elements,dt=it[14]/(it[10]-1),k=it[14]/(it[10]+1),ut=(it[9]+1)/it[5],gt=(it[9]-1)/it[5],P=(it[8]-1)/it[0],zt=(Et[8]+1)/Et[0],Ht=dt*P,Ot=dt*zt,_t=j/(-P+zt),ue=_t*-P;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ue),G.translateZ(_t),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),it[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Dt=dt+_t,R=k+_t,y=Ht-ue,W=Ot+(j-ue),rt=ut*k/R*Dt,at=gt*k/R*Dt;G.projectionMatrix.makePerspective(y,W,rt,at,Dt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Z(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let J=G.near,et=G.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(et=g.depthFar)),S.near=L.near=w.near=J,S.far=L.far=w.far=et,(C!==S.near||H!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,H=S.far),w.layers.mask=G.layers.mask|2,L.layers.mask=G.layers.mask|4,S.layers.mask=w.layers.mask|L.layers.mask;const j=G.parent,it=S.cameras;Z(S,j);for(let Et=0;Et<it.length;Et++)Z(it[Et],j);it.length===2?I(S,w,L):S.projectionMatrix.copy(w.projectionMatrix),nt(G,S,j)};function nt(G,J,et){et===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(et.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=nr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let $=null;function st(G,J){if(u=J.getViewerPose(c||a),x=J,u!==null){const et=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let j=!1;et.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let dt=0;dt<et.length;dt++){const k=et[dt];let ut=null;if(p!==null)ut=p.getViewport(k);else{const P=f.getViewSubImage(h,k);ut=P.viewport,dt===0&&(t.setRenderTargetTextures(M,P.colorTexture,h.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let gt=E[dt];gt===void 0&&(gt=new en,gt.layers.enable(dt),gt.viewport=new xe,E[dt]=gt),gt.matrix.fromArray(k.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(k.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ut.x,ut.y,ut.width,ut.height),dt===0&&(S.matrix.copy(gt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push(gt)}const it=r.enabledFeatures;if(it&&it.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const dt=f.getDepthInformation(et[0]);dt&&dt.isValid&&dt.texture&&g.init(t,dt,r.renderState)}}for(let et=0;et<v.length;et++){const j=_[et],it=v[et];j!==null&&it!==void 0&&it.update(j,J,c||a)}$&&$(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}const lt=new Wl;lt.setAnimationLoop(st),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}}const Kn=new _n,Fm=new fe;function Om(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ul(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Fe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Fe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Kn.copy(_),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Kn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Fe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function zm(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=r[M.id];_===void 0&&(x(M),_=u(M),r[M.id]=_,M.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(M,A);const b=t.render.frame;s[M.id]!==b&&(h(M),s[M.id]=b)}function u(M){const v=f();M.__bindingPointIndex=v;const _=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const v=r[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,w=_.length;b<w;b++){const L=Array.isArray(_[b])?_[b]:[_[b]];for(let E=0,S=L.length;E<S;E++){const C=L[E];if(p(C,b,E,A)===!0){const H=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let V=0;V<O.length;V++){const U=O[V],N=g(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,H+Y,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,Y),Y+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,v,_,A){const b=M.value,w=v+"_"+_;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:A[w]=b.clone(),!0;{const L=A[w];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return A[w]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function x(M){const v=M.uniforms;let _=0;const A=16;for(let w=0,L=v.length;w<L;w++){const E=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,C=E.length;S<C;S++){const H=E[S],O=Array.isArray(H.value)?H.value:[H.value];for(let Y=0,V=O.length;Y<V;Y++){const U=O[Y],N=g(U),I=_%A,Z=I%N.boundary,nt=I+Z;_+=Z,nt!==0&&A-nt<N.storage&&(_+=A-nt),H.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=N.storage}}}const b=_%A;return b>0&&(_+=A-b),M.__size=_,M.__cache={},this}function g(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}class km{constructor(t={}){const{canvas:e=au(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,d=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=zn,this.toneMappingExposure=1;const _=this;let A=!1,b=0,w=0,L=null,E=-1,S=null;const C=new xe,H=new xe;let O=null;const Y=new qt(0);let V=0,U=e.width,N=e.height,I=1,Z=null,nt=null;const $=new xe(0,0,U,N),st=new xe(0,0,U,N);let lt=!1;const G=new Oo;let J=!1,et=!1;this.transmissionResolutionScale=1;const j=new fe,it=new fe,Et=new B,dt=new xe,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function gt(){return L===null?I:1}let P=n;function zt(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),P===null){const F="webgl2";if(P=zt(F,T),P===null)throw zt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ht,Ot,_t,ue,Dt,R,y,W,rt,at,Q,It,Mt,bt,$t,ht,wt,Bt,ot,ct,Ct,Rt,St,D;function pt(){Ht=new Jd(P),Ht.init(),Rt=new Dm(P,Ht),Ot=new Vd(P,Ht,t,Rt),_t=new Pm(P,Ht),Ot.reverseDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),ue=new Qd(P),Dt=new _m,R=new Lm(P,Ht,_t,Dt,Ot,Rt,ue),y=new Xd(_),W=new Kd(_),rt=new sf(P),St=new Hd(P,rt),at=new $d(P,rt,ue,St),Q=new ep(P,at,rt,ue),ot=new tp(P,Ot,R),ht=new Wd(Dt),It=new gm(_,y,W,Ht,Ot,St,ht),Mt=new Om(_,Dt),bt=new vm,$t=new bm(Ht),Bt=new kd(_,y,W,_t,Q,p,l),wt=new Cm(_,Q,Ot),D=new zm(P,ue,Ot,_t),ct=new Gd(P,Ht,ue),Ct=new jd(P,Ht,ue),ue.programs=It.programs,_.capabilities=Ot,_.extensions=Ht,_.properties=Dt,_.renderLists=bt,_.shadowMap=wt,_.state=_t,_.info=ue}pt();const K=new Bm(_,P);this.xr=K,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(T){T!==void 0&&(I=T,this.setSize(U,N,!1))},this.getSize=function(T){return T.set(U,N)},this.setSize=function(T,F,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,N=F,e.width=Math.floor(T*I),e.height=Math.floor(F*I),X===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(U*I,N*I).floor()},this.setDrawingBufferSize=function(T,F,X){U=T,N=F,I=X,e.width=Math.floor(T*X),e.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy($)},this.setViewport=function(T,F,X,q){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,F,X,q),_t.viewport(C.copy($).multiplyScalar(I).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,F,X,q){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,F,X,q),_t.scissor(H.copy(st).multiplyScalar(I).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){_t.setScissorTest(lt=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let q=0;if(T){let z=!1;if(L!==null){const ft=L.texture.format;z=ft===Uo||ft===Io||ft===Do}if(z){const ft=L.texture.type,yt=ft===dn||ft===Rn||ft===er||ft===Pi||ft===Ro||ft===Po,At=Bt.getClearColor(),Pt=Bt.getClearAlpha(),kt=At.r,Gt=At.g,Ut=At.b;yt?(x[0]=kt,x[1]=Gt,x[2]=Ut,x[3]=Pt,P.clearBufferuiv(P.COLOR,0,x)):(g[0]=kt,g[1]=Gt,g[2]=Ut,g[3]=Pt,P.clearBufferiv(P.COLOR,0,g))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Bt.dispose(),bt.dispose(),$t.dispose(),Dt.dispose(),y.dispose(),W.dispose(),Q.dispose(),St.dispose(),D.dispose(),It.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ko),K.removeEventListener("sessionend",Jo),Gn.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=ue.autoReset,F=wt.enabled,X=wt.autoUpdate,q=wt.needsUpdate,z=wt.type;pt(),ue.autoReset=T,wt.enabled=F,wt.autoUpdate=X,wt.needsUpdate=q,wt.type=z}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){const F=T.target;F.removeEventListener("dispose",Ft),pe(F)}function pe(T){be(T),Dt.remove(T)}function be(T){const F=Dt.get(T).programs;F!==void 0&&(F.forEach(function(X){It.releaseProgram(X)}),T.isShaderMaterial&&It.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,q,z,ft){F===null&&(F=k);const yt=z.isMesh&&z.matrixWorld.determinant()<0,At=Ql(T,F,X,q,z);_t.setMaterial(q,yt);let Pt=X.index,kt=1;if(q.wireframe===!0){if(Pt=at.getWireframeAttribute(X),Pt===void 0)return;kt=2}const Gt=X.drawRange,Ut=X.attributes.position;let jt=Gt.start*kt,oe=(Gt.start+Gt.count)*kt;ft!==null&&(jt=Math.max(jt,ft.start*kt),oe=Math.min(oe,(ft.start+ft.count)*kt)),Pt!==null?(jt=Math.max(jt,0),oe=Math.min(oe,Pt.count)):Ut!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,Ut.count));const Me=oe-jt;if(Me<0||Me===1/0)return;St.setup(z,q,At,X,Pt);let _e,ee=ct;if(Pt!==null&&(_e=rt.get(Pt),ee=Ct,ee.setIndex(_e)),z.isMesh)q.wireframe===!0?(_t.setLineWidth(q.wireframeLinewidth*gt()),ee.setMode(P.LINES)):ee.setMode(P.TRIANGLES);else if(z.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),_t.setLineWidth(Nt*gt()),z.isLineSegments?ee.setMode(P.LINES):z.isLineLoop?ee.setMode(P.LINE_LOOP):ee.setMode(P.LINE_STRIP)}else z.isPoints?ee.setMode(P.POINTS):z.isSprite&&ee.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)$n("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ee.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Nt=z._multiDrawStarts,Ce=z._multiDrawCounts,ae=z._multiDrawCount,sn=Pt?rt.get(Pt).bytesPerElement:1,oi=Dt.get(q).currentProgram.getUniforms();for(let We=0;We<ae;We++)oi.setValue(P,"_gl_DrawID",We),ee.render(Nt[We]/sn,Ce[We])}else if(z.isInstancedMesh)ee.renderInstances(jt,Me,z.count);else if(X.isInstancedBufferGeometry){const Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,Nt);ee.renderInstances(jt,Me,Ce)}else ee.render(jt,Me)};function re(T,F,X){T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=Fe,T.needsUpdate=!0,hr(T,F,X),T.side=Hn,T.needsUpdate=!0,hr(T,F,X),T.side=un):hr(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),d=$t.get(X),d.init(F),v.push(d),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ft=z.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const At=ft[yt];re(At,X,z),q.add(At)}else re(ft,X,z),q.add(ft)}),d=v.pop(),q},this.compileAsync=function(T,F,X=null){const q=this.compile(T,F,X);return new Promise(z=>{function ft(){if(q.forEach(function(yt){Dt.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){z(T);return}setTimeout(ft,10)}Ht.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let we=null;function rn(T){we&&we(T)}function Ko(){Gn.stop()}function Jo(){Gn.start()}const Gn=new Wl;Gn.setAnimationLoop(rn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(T){we=T,K.setAnimationLoop(T),T===null?Gn.stop():Gn.start()},K.addEventListener("sessionstart",Ko),K.addEventListener("sessionend",Jo),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,L),d=$t.get(T,v.length),d.init(F),v.push(d),it.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),G.setFromProjectionMatrix(it),et=this.localClippingEnabled,J=ht.init(this.clippingPlanes,et),m=bt.get(T,M.length),m.init(),M.push(m),K.enabled===!0&&K.isPresenting===!0){const ft=_.xr.getDepthSensingMesh();ft!==null&&ts(ft,F,-1/0,_.sortObjects)}ts(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,nt),ut=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ut&&Bt.addToRenderList(m,T),this.info.render.frame++,J===!0&&ht.beginShadows();const X=d.state.shadowsArray;wt.render(X,T,F),J===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(d.setupLights(),F.isArrayCamera){const ft=F.cameras;if(z.length>0)for(let yt=0,At=ft.length;yt<At;yt++){const Pt=ft[yt];jo(q,z,T,Pt)}ut&&Bt.render(T);for(let yt=0,At=ft.length;yt<At;yt++){const Pt=ft[yt];$o(m,T,Pt,Pt.viewport)}}else z.length>0&&jo(q,z,T,F),ut&&Bt.render(T),$o(m,T,F);L!==null&&w===0&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(_,T,F),St.resetDefaultState(),E=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],J===!0&&ht.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ts(T,F,X,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){q&&dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);const yt=Q.update(T),At=T.material;At.visible&&m.push(T,yt,At,X,dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){const yt=Q.update(T),At=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),dt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),dt.copy(yt.boundingSphere.center)),dt.applyMatrix4(T.matrixWorld).applyMatrix4(it)),Array.isArray(At)){const Pt=yt.groups;for(let kt=0,Gt=Pt.length;kt<Gt;kt++){const Ut=Pt[kt],jt=At[Ut.materialIndex];jt&&jt.visible&&m.push(T,yt,jt,X,dt.z,Ut)}}else At.visible&&m.push(T,yt,At,X,dt.z,null)}}const ft=T.children;for(let yt=0,At=ft.length;yt<At;yt++)ts(ft[yt],F,X,q)}function $o(T,F,X,q){const z=T.opaque,ft=T.transmissive,yt=T.transparent;d.setupLightsView(X),J===!0&&ht.setGlobalState(_.clippingPlanes,X),q&&_t.viewport(C.copy(q)),z.length>0&&fr(z,F,X),ft.length>0&&fr(ft,F,X),yt.length>0&&fr(yt,F,X),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function jo(T,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Pn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?rr:dn,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ft=d.state.transmissionRenderTarget[q.id],yt=q.viewport||C;ft.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);const At=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(Y),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ut&&Bt.render(X);const Pt=_.toneMapping;_.toneMapping=zn;const kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),J===!0&&ht.setGlobalState(_.clippingPlanes,q),fr(T,X,q),R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ut=0,jt=F.length;Ut<jt;Ut++){const oe=F[Ut],Me=oe.object,_e=oe.geometry,ee=oe.material,Nt=oe.group;if(ee.side===un&&Me.layers.test(q.layers)){const Ce=ee.side;ee.side=Fe,ee.needsUpdate=!0,Qo(Me,X,q,_e,ee,Nt),ee.side=Ce,ee.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft))}_.setRenderTarget(At),_.setClearColor(Y,V),kt!==void 0&&(q.viewport=kt),_.toneMapping=Pt}function fr(T,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ft=T.length;z<ft;z++){const yt=T[z],At=yt.object,Pt=yt.geometry,kt=q===null?yt.material:q,Gt=yt.group;At.layers.test(X.layers)&&Qo(At,F,X,Pt,kt,Gt)}}function Qo(T,F,X,q,z,ft){T.onBeforeRender(_,F,X,q,z,ft),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,F,X,q,T,ft),z.transparent===!0&&z.side===un&&z.forceSinglePass===!1?(z.side=Fe,z.needsUpdate=!0,_.renderBufferDirect(X,F,q,z,T,ft),z.side=Hn,z.needsUpdate=!0,_.renderBufferDirect(X,F,q,z,T,ft),z.side=un):_.renderBufferDirect(X,F,q,z,T,ft),T.onAfterRender(_,F,X,q,z,ft)}function hr(T,F,X){F.isScene!==!0&&(F=k);const q=Dt.get(T),z=d.state.lights,ft=d.state.shadowsArray,yt=z.state.version,At=It.getParameters(T,z.state,ft,F,X),Pt=It.getProgramCacheKey(At);let kt=q.programs;q.environment=T.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(T.isMeshStandardMaterial?W:y).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",Ft),kt=new Map,q.programs=kt);let Gt=kt.get(Pt);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===yt)return ea(T,At),Gt}else At.uniforms=It.getUniforms(T),T.onBeforeCompile(At,_),Gt=It.acquireProgram(At,Pt),kt.set(Pt,Gt),q.uniforms=At.uniforms;const Ut=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),ea(T,At),q.needsLights=ec(T),q.lightsStateVersion=yt,q.needsLights&&(Ut.ambientLightColor.value=z.state.ambient,Ut.lightProbe.value=z.state.probe,Ut.directionalLights.value=z.state.directional,Ut.directionalLightShadows.value=z.state.directionalShadow,Ut.spotLights.value=z.state.spot,Ut.spotLightShadows.value=z.state.spotShadow,Ut.rectAreaLights.value=z.state.rectArea,Ut.ltc_1.value=z.state.rectAreaLTC1,Ut.ltc_2.value=z.state.rectAreaLTC2,Ut.pointLights.value=z.state.point,Ut.pointLightShadows.value=z.state.pointShadow,Ut.hemisphereLights.value=z.state.hemi,Ut.directionalShadowMap.value=z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ut.spotShadowMap.value=z.state.spotShadowMap,Ut.spotLightMatrix.value=z.state.spotLightMatrix,Ut.spotLightMap.value=z.state.spotLightMap,Ut.pointShadowMap.value=z.state.pointShadowMap,Ut.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function ta(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Wr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function ea(T,F){const X=Dt.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ql(T,F,X,q,z){F.isScene!==!0&&(F=k),R.resetTextureUnits();const ft=F.fog,yt=q.isMeshStandardMaterial?F.environment:null,At=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Di,Pt=(q.isMeshStandardMaterial?W:y).get(q.envMap||yt),kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,oe=!!X.morphAttributes.color;let Me=zn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Me=_.toneMapping);const _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ee=_e!==void 0?_e.length:0,Nt=Dt.get(q),Ce=d.state.lights;if(J===!0&&(et===!0||T!==S)){const Ie=T===S&&q.id===E;ht.setState(q,T,Ie)}let ae=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ce.state.version||Nt.outputColorSpace!==At||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Pt||q.fog===!0&&Nt.fog!==ft||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==Gt||Nt.morphTargets!==Ut||Nt.morphNormals!==jt||Nt.morphColors!==oe||Nt.toneMapping!==Me||Nt.morphTargetsCount!==ee)&&(ae=!0):(ae=!0,Nt.__version=q.version);let sn=Nt.currentProgram;ae===!0&&(sn=hr(q,F,z));let oi=!1,We=!1,Oi=!1;const me=sn.getUniforms(),$e=Nt.uniforms;if(_t.useProgram(sn.program)&&(oi=!0,We=!0,Oi=!0),q.id!==E&&(E=q.id,We=!0),oi||S!==T){_t.buffers.depth.getReversed()?(j.copy(T.projectionMatrix),cu(j),uu(j),me.setValue(P,"projectionMatrix",j)):me.setValue(P,"projectionMatrix",T.projectionMatrix),me.setValue(P,"viewMatrix",T.matrixWorldInverse);const ze=me.map.cameraPosition;ze!==void 0&&ze.setValue(P,Et.setFromMatrixPosition(T.matrixWorld)),Ot.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,We=!0,Oi=!0)}if(z.isSkinnedMesh){me.setOptional(P,z,"bindMatrix"),me.setOptional(P,z,"bindMatrixInverse");const Ie=z.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),me.setValue(P,"boneTexture",Ie.boneTexture,R))}z.isBatchedMesh&&(me.setOptional(P,z,"batchingTexture"),me.setValue(P,"batchingTexture",z._matricesTexture,R),me.setOptional(P,z,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",z._indirectTexture,R),me.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",z._colorsTexture,R));const je=X.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&ot.update(z,X,sn),(We||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,me.setValue(P,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&($e.envMap.value=Pt,$e.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&($e.envMapIntensity.value=F.environmentIntensity),We&&(me.setValue(P,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&tc($e,Oi),ft&&q.fog===!0&&Mt.refreshFogUniforms($e,ft),Mt.refreshMaterialUniforms($e,q,I,N,d.state.transmissionRenderTarget[T.id]),Wr.upload(P,ta(Nt),$e,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Wr.upload(P,ta(Nt),$e,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(P,"center",z.center),me.setValue(P,"modelViewMatrix",z.modelViewMatrix),me.setValue(P,"normalMatrix",z.normalMatrix),me.setValue(P,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ie=q.uniformsGroups;for(let ze=0,es=Ie.length;ze<es;ze++){const Vn=Ie[ze];D.update(Vn,sn),D.bind(Vn,sn)}}return sn}function tc(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function ec(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,F,X){Dt.get(T.texture).__webglTexture=F,Dt.get(T.depthTexture).__webglTexture=X;const q=Dt.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const X=Dt.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const nc=P.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){L=T,b=F,w=X;let q=!0,z=null,ft=!1,yt=!1;if(T){const Pt=Dt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Pt.__hasExternalTextures)R.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(Pt.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(yt=!0);const Gt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?z=Gt[F][X]:z=Gt[F],ft=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?z=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?z=Gt[X]:z=Gt,C.copy(T.viewport),H.copy(T.scissor),O=T.scissorTest}else C.copy($).multiplyScalar(I).floor(),H.copy(st).multiplyScalar(I).floor(),O=lt;if(X!==0&&(z=nc),_t.bindFramebuffer(P.FRAMEBUFFER,z)&&q&&_t.drawBuffers(T,z),_t.viewport(C),_t.scissor(H),_t.setScissorTest(O),ft){const Pt=Dt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pt.__webglTexture,X)}else if(yt){const Pt=Dt.get(T.texture),kt=F;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,X,kt)}else if(T!==null&&X!==0){const Pt=Dt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,X)}E=-1},this.readRenderTargetPixels=function(T,F,X,q,z,ft,yt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){_t.bindFramebuffer(P.FRAMEBUFFER,At);try{const Pt=T.texture,kt=Pt.format,Gt=Pt.type;if(!Ot.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&X>=0&&X<=T.height-z&&P.readPixels(F,X,q,z,Rt.convert(kt),Rt.convert(Gt),ft)}finally{const Pt=L!==null?Dt.get(L).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,q,z,ft,yt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){const Pt=T.texture,kt=Pt.format,Gt=Pt.type;if(!Ot.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-q&&X>=0&&X<=T.height-z){_t.bindFramebuffer(P.FRAMEBUFFER,At);const Ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(F,X,q,z,Rt.convert(kt),Rt.convert(Gt),0);const jt=L!==null?Dt.get(L).__webglFramebuffer:null;_t.bindFramebuffer(P.FRAMEBUFFER,jt);const oe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await lu(P,oe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(Ut),P.deleteSync(oe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,X=0){T.isTexture!==!0&&($n("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(T.image.width*q),ft=Math.floor(T.image.height*q),yt=F!==null?F.x:0,At=F!==null?F.y:0;R.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,yt,At,z,ft),_t.unbindTexture()};const ic=P.createFramebuffer(),rc=P.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,q=null,z=0,ft=null){T.isTexture!==!0&&($n("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],F=arguments[2],ft=arguments[3]||0,X=null),ft===null&&(z!==0?($n("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=z,z=0):ft=0);let yt,At,Pt,kt,Gt,Ut,jt,oe,Me;const _e=T.isCompressedTexture?T.mipmaps[ft]:T.image;if(X!==null)yt=X.max.x-X.min.x,At=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,kt=X.min.x,Gt=X.min.y,Ut=X.isBox3?X.min.z:0;else{const je=Math.pow(2,-z);yt=Math.floor(_e.width*je),At=Math.floor(_e.height*je),T.isDataArrayTexture?Pt=_e.depth:T.isData3DTexture?Pt=Math.floor(_e.depth*je):Pt=1,kt=0,Gt=0,Ut=0}q!==null?(jt=q.x,oe=q.y,Me=q.z):(jt=0,oe=0,Me=0);const ee=Rt.convert(F.format),Nt=Rt.convert(F.type);let Ce;F.isData3DTexture?(R.setTexture3D(F,0),Ce=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Ce=P.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Ce=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const ae=P.getParameter(P.UNPACK_ROW_LENGTH),sn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),oi=P.getParameter(P.UNPACK_SKIP_PIXELS),We=P.getParameter(P.UNPACK_SKIP_ROWS),Oi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ut);const me=T.isDataArrayTexture||T.isData3DTexture,$e=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const je=Dt.get(T),Ie=Dt.get(F),ze=Dt.get(je.__renderTarget),es=Dt.get(Ie.__renderTarget);_t.bindFramebuffer(P.READ_FRAMEBUFFER,ze.__webglFramebuffer),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let Vn=0;Vn<Pt;Vn++)me&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,z,Ut+Vn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,ft,Me+Vn)),P.blitFramebuffer(kt,Gt,yt,At,jt,oe,yt,At,P.DEPTH_BUFFER_BIT,P.NEAREST);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Dt.has(T)){const je=Dt.get(T),Ie=Dt.get(F);_t.bindFramebuffer(P.READ_FRAMEBUFFER,ic),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,rc);for(let ze=0;ze<Pt;ze++)me?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,je.__webglTexture,z,Ut+ze):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,je.__webglTexture,z),$e?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,ft,Me+ze):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ie.__webglTexture,ft),z!==0?P.blitFramebuffer(kt,Gt,yt,At,jt,oe,yt,At,P.COLOR_BUFFER_BIT,P.NEAREST):$e?P.copyTexSubImage3D(Ce,ft,jt,oe,Me+ze,kt,Gt,yt,At):P.copyTexSubImage2D(Ce,ft,jt,oe,kt,Gt,yt,At);_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else $e?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ce,ft,jt,oe,Me,yt,At,Pt,ee,Nt,_e.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ce,ft,jt,oe,Me,yt,At,Pt,ee,_e.data):P.texSubImage3D(Ce,ft,jt,oe,Me,yt,At,Pt,ee,Nt,_e):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,jt,oe,yt,At,ee,Nt,_e.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,jt,oe,_e.width,_e.height,ee,_e.data):P.texSubImage2D(P.TEXTURE_2D,ft,jt,oe,yt,At,ee,Nt,_e);P.pixelStorei(P.UNPACK_ROW_LENGTH,ae),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,sn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,oi),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Oi),ft===0&&F.generateMipmaps&&P.generateMipmap(Ce),_t.unbindTexture()},this.copyTextureToTexture3D=function(T,F,X=null,q=null,z=0){return T.isTexture!==!0&&($n("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],F=arguments[3],z=arguments[4]||0),$n('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,X,q,z)},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){b=0,w=0,L=null,_t.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const il="01-suburban-drive",Kt=19930407,Ei=28,Hm=1.75,Vt=0,qe={pos:[0,1.58,0],lookAt:[0,3.65,-24],fov:64,near:.2,far:550,suspensionAmpY:.011,suspensionFreqHz:2.8},ce={guardrail:{id:"guardrail",label:"GUARDRAIL",z:-4.2,surfaceY:1.05,width:.42},powerline:{id:"powerline",label:"POWERLINE",z:-12,surfaceY:5.2,width:.14},rooftop:{id:"rooftop",label:"ROOFTOP",z:-28,surfaceY:4.9,width:5.6}},he={visibleHalfSpanX:190,barrierSegmentM:8,delineatorSpacingM:12,utilityPoleSpacingM:32,powerlineSagM:.58,latticeTowerZ:-18.5,latticeTowerSpacingM:72,mountainZ:-255,mountainLengthX:960};function $r(i,t=0){const e=he.utilityPoleSpacingM,r=(i%e+e)%e/e,s=4*r*(1-r)*he.powerlineSagM;return ce.powerline.surfaceY-s+t}const Xi=[{tStart:0,tEnd:.55,fromTrack:"powerline",toTrack:"powerline",action:"run",arcHeight:0,xOffsetStart:-1.1,xOffsetEnd:-.4},{tStart:.55,tEnd:1.15,fromTrack:"powerline",toTrack:"rooftop",action:"vault",arcHeight:1.5,xOffsetStart:-.4,xOffsetEnd:.6},{tStart:1.15,tEnd:2.05,fromTrack:"rooftop",toTrack:"rooftop",action:"run",arcHeight:0,xOffsetStart:.6,xOffsetEnd:.2},{tStart:2.05,tEnd:2.65,fromTrack:"rooftop",toTrack:"guardrail",action:"dive",arcHeight:.9,xOffsetStart:.2,xOffsetEnd:-.45},{tStart:2.65,tEnd:3.55,fromTrack:"guardrail",toTrack:"guardrail",action:"skim",arcHeight:0,xOffsetStart:-.45,xOffsetEnd:-.05},{tStart:3.55,tEnd:4.5,fromTrack:"guardrail",toTrack:"powerline",action:"launch",arcHeight:1.35,xOffsetStart:-.05,xOffsetEnd:-.8}];function rl(i){const t=Math.max(0,i),e=Xi[Xi.length-1].tEnd,n=t%e,r=t*Ei;let s=Xi[Xi.length-1];for(const _ of Xi)if(n>=_.tStart&&n<=_.tEnd){s=_;break}const a=Math.max(.001,s.tEnd-s.tStart),o=Math.min(1,Math.max(0,(n-s.tStart)/a)),l=o*o*(3-2*o),c=ce[s.fromTrack],u=ce[s.toTrack],f=s.xOffsetStart+(s.xOffsetEnd-s.xOffsetStart)*l,h=r+f,p=c.z+(u.z-c.z)*l,x=s.fromTrack==="powerline"?$r(h):c.surfaceY,g=s.toTrack==="powerline"?$r(h):u.surfaceY,m=4*o*(1-o)*s.arcHeight,d=x+(g-x)*l+m,M=s.action==="vault"||s.action==="dive"||s.action==="launch",v=o<.5?s.fromTrack:s.toTrack;return{worldX:h,xOffset:f,y:d,z:p,track:v,action:s.action,airborne:M,phase:o}}function Jt(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Gm=`
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Vm=`
varying vec3 vWorldDir;
uniform vec3 uSunDir;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vWorldDir);
  float h = clamp(dir.y, 0.0, 1.0);

  // Photo 3 sunlit daytime sky: crisp cerulean zenith -> airy cyan-blue -> warm pale horizon haze
  vec3 zenithColor = vec3(0.16, 0.44, 0.76);
  vec3 midSkyColor = vec3(0.40, 0.66, 0.89);
  vec3 horizonColor = vec3(0.84, 0.90, 0.94);
  vec3 warmHazeColor = vec3(0.95, 0.92, 0.85);

  vec3 sky = mix(horizonColor, midSkyColor, smoothstep(0.0, 0.14, h));
  sky = mix(sky, zenithColor, smoothstep(0.11, 0.45, h));

  float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
  sky = mix(sky, warmHazeColor, pow(1.0 - h, 4.2) * (0.32 + 0.35 * sunDot));
  sky += vec3(1.0, 0.95, 0.84) * pow(sunDot, 16.0) * 0.18;

  // Wispy high-altitude cirrus clouds matching Photo 3
  if (dir.y > 0.02) {
    vec2 cloudUV = dir.xz / (dir.y + 0.18);
    vec2 stretched = vec2(cloudUV.x * 0.55 + cloudUV.y * 0.22, cloudUV.y * 1.35);
    float c1 = fbm(stretched * 1.2 + vec2(3.1, 1.7));
    float c2 = fbm(stretched * 2.7 - vec2(1.4, 2.9));
    float wisps = smoothstep(0.47, 0.82, c1 * 0.72 + c2 * 0.35);
    float band = smoothstep(0.02, 0.09, h) * (1.0 - smoothstep(0.09, 0.22, h)) * 0.40;
    float cloudMask = clamp(wisps * smoothstep(0.03, 0.18, h) * 0.60 + band * smoothstep(0.32, 0.68, c1), 0.0, 0.70);
    vec3 cloudCol = mix(vec3(0.95, 0.96, 0.96), vec3(1.0, 0.97, 0.91), pow(sunDot, 2.0) * 0.5);
    sky = mix(sky, cloudCol, cloudMask);
  }

  if (dir.y < 0.0) {
    sky = mix(horizonColor, vec3(0.68, 0.75, 0.80), clamp(-dir.y * 4.0, 0.0, 1.0));
  }

  gl_FragColor = vec4(sky, 1.0);
}
`;function Wm(i){const t=new B(.58,.54,.61).normalize(),e=new lr(460,32,20),n=new xn({vertexShader:Gm,fragmentShader:Vm,uniforms:{uSunDir:{value:t}},side:Fe,depthWrite:!1,fog:!1}),r=new Wt(e,n);r.frustumCulled=!1,i.add(r),i.fog=new Fo(13229551,.0022);const s=new Wo(10146047,9406584,1.24);i.add(s);const a=new ir(16774106,3.15);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.near=6,a.shadow.camera.far=160,a.shadow.camera.left=-56,a.shadow.camera.right=56,a.shadow.camera.top=38,a.shadow.camera.bottom=-16,a.shadow.bias=-5e-4,a.shadow.normalBias=.045;const o=new de;i.add(o),a.target=o,i.add(a);const l=new ir(11918591,.52);l.position.set(-28,16,-24),i.add(l);const c=u=>{r.position.set(u,0,0);const f=Math.round(u/.5)*.5;a.position.set(f+t.x*68,t.y*68,-16+t.z*68),o.position.set(f,2.5,-20),o.updateMatrixWorld()};return c(0),{skyMesh:r,sunLight:a,sunTarget:o,hemiLight:s,update:c}}const Ve=1280,sl=[{id:"suburbs",label:"SUBURBS",accentColor:"#4ade80",startM:0,endM:360},{id:"commercial",label:"COMMERCIAL",accentColor:"#fbbf24",startM:360,endM:660},{id:"countryside",label:"COUNTRYSIDE",accentColor:"#a3e635",startM:660,endM:960},{id:"bridge",label:"RIVER BRIDGE",accentColor:"#38bdf8",startM:960,endM:1280}],qo=[{startM:210,endM:295},{startM:450,endM:560},{startM:900,endM:1210}],Kl=[{startM:665,endM:1220}],Be={startM:960,endM:1220};function cr(i){const t=i%Ve;return t<0?t+Ve:t}function Xm(i){const t=cr(i);for(const e of sl)if(t>=e.startM&&t<e.endM)return e;return sl[0]}function Zo(i,t){for(const e of t)if(i>=e.startM&&i<e.endM)return!0;return!1}function Qi(i){return!Zo(cr(i),qo)}function tr(i){return!Zo(cr(i),Kl)}function Us(i,t){return t==="guardrail"?!0:t==="powerline"?Qi(i):tr(i)}function An(i){const t=cr(i);return t>=Be.startM&&t<Be.endM}function ol(i,t){if(t==="guardrail")return{endingSoon:!1,metersLeft:1/0,gapActive:!1};const e=t==="powerline"?qo:Kl,n=cr(i);if(Zo(n,e))return{endingSoon:!1,metersLeft:0,gapActive:!0};let r=1/0;for(const s of e){const a=s.startM>=n?s.startM-n:Ve-n+s.startM;a<r&&(r=a)}return{endingSoon:r<=60,metersLeft:r,gapActive:!1}}function Ym(i,t){const e=[],n=Math.floor(i/Ve),r=Math.floor(t/Ve);for(let s=n;s<=r;s++){const a=s*Ve;for(const o of qo){const l=a+o.startM;l>=i&&l<=t&&e.push({x:l,kind:"end"});const c=a+o.endM;c>=i&&c<=t&&e.push({x:c,kind:"start"})}}return e}function qm(i,t){const e=[[-70,210],[295,450],[560,900]],n=[],r=Math.floor(i/Ve)-1,s=Math.floor(t/Ve)+1;for(let a=r;a<=s;a++){const o=a*Ve;for(const[l,c]of e){const u=o+l,f=o+c;f>=i&&u<=t&&n.push({startX:u,endX:f})}}return n}function Ns(i){return i<0?0:i>255?255:Math.round(i)}function Jl(i,t,e){const n=Ns(i)<<16|Ns(t)<<8|Ns(e);return n===0?65793:n}function $l(i){return[i>>>16&255,i>>>8&255,i&255]}function se(i,t){const[e,n,r]=$l(i);return Jl(e*t,n*t,r*t)}function ie(i,t,e=.045){const[n,r,s]=$l(i),a=(t()*2-1)*e,o=(t()*2-1)*(e*.35);return Jl(n*(1+a+o),r*(1+a),s*(1+a-o))}class Qt{nx;ny;nz;data;constructor(t,e,n){this.nx=Math.max(1,Math.floor(t)),this.ny=Math.max(1,Math.floor(e)),this.nz=Math.max(1,Math.floor(n)),this.data=new Uint32Array(this.nx*this.ny*this.nz)}inBounds(t,e,n){return t>=0&&t<this.nx&&e>=0&&e<this.ny&&n>=0&&n<this.nz}index(t,e,n){return t+this.nx*(n+this.nz*e)}get(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]:0}has(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]!==0:!1}set(t,e,n,r){const s=Math.floor(t),a=Math.floor(e),o=Math.floor(n);this.inBounds(s,a,o)&&(this.data[this.index(s,a,o)]=r===0?0:r&16777215||65793)}clear(t,e,n){const r=Math.floor(t),s=Math.floor(e),a=Math.floor(n);this.inBounds(r,s,a)&&(this.data[this.index(r,s,a)]=0)}fillBox(t,e,n,r,s,a,o,l,c=0){const u=Math.max(0,Math.floor(Math.min(t,r))),f=Math.min(this.nx,Math.ceil(Math.max(t,r))),h=Math.max(0,Math.floor(Math.min(e,s))),p=Math.min(this.ny,Math.ceil(Math.max(e,s))),x=Math.max(0,Math.floor(Math.min(n,a))),g=Math.min(this.nz,Math.ceil(Math.max(n,a))),m=typeof o=="function";for(let d=h;d<p;d++)for(let M=x;M<g;M++){let v=this.index(u,d,M);for(let _=u;_<f;_++,v++){let A=m?o(_,d,M):o;A!==0&&l&&c>0&&(A=ie(A,l,c)),this.data[v]=A===0?0:A&16777215||65793}}}fillHollowBox(t,e,n,r,s,a,o,l,c,u=0){this.fillBox(t,e,n,r,s,a,l,c,u);const f=Math.max(1,Math.floor(o));r-t>f*2&&s-e>f*2&&a-n>f*2&&this.fillBox(t+f,e+f,n+f,r-f,s-f,a-f,0)}fillLine(t,e,n,r,s,a,o,l=0){const c=r-t,u=s-e,f=a-n,h=Math.max(1,Math.ceil(Math.max(Math.abs(c),Math.abs(u),Math.abs(f))*1.5)),p=typeof o=="function",x=Math.max(0,Math.floor(l));for(let g=0;g<=h;g++){const m=g/h,d=Math.round(t+c*m),M=Math.round(e+u*m),v=Math.round(n+f*m);if(x===0){const _=p?o(d,M,v):o;this.set(d,M,v,_)}else for(let _=-x;_<=x;_++)for(let A=-x;A<=x;A++)for(let b=-x;b<=x;b++)if(b*b+_*_+A*A<=x*x+.35){const w=d+b,L=M+_,E=v+A,S=p?o(w,L,E):o;this.set(w,L,E,S)}}}fillEllipsoid(t,e,n,r,s,a,o,l,c=0){const u=Math.max(0,Math.floor(t-r-1)),f=Math.min(this.nx,Math.ceil(t+r+1)),h=Math.max(0,Math.floor(e-s-1)),p=Math.min(this.ny,Math.ceil(e+s+1)),x=Math.max(0,Math.floor(n-a-1)),g=Math.min(this.nz,Math.ceil(n+a+1)),m=typeof o=="function";for(let d=h;d<p;d++){const M=(d+.5-e)/Math.max(.5,s);for(let v=x;v<g;v++){const _=(v+.5-n)/Math.max(.5,a);for(let A=u;A<f;A++){const b=(A+.5-t)/Math.max(.5,r),w=b*b+M*M+_*_,L=c>0&&l?1+(l()*2-1)*c:1;if(w<=L){const E=m?o(A,d,v):o;this.set(A,d,v,E)}}}}}fillPitchedRoof(t){const{x0:e,z0:n,x1:r,z1:s,baseY:a,peakHeight:o,overhang:l=2,ridgeAxis:c="x",tileColor:u,tileAltColor:f=se(u,.92),ridgeColor:h,gableWallColor:p,eaveTrimColor:x,rng:g}=t,m=c==="x"?s-n:r-e,d=Math.max(1,m/2);for(let L=0;L<o;L++){const E=Math.floor(L/Math.max(1,o)*d);if(c==="x"){const S=n+E,C=s-E;C>S&&(this.fillBox(e,a+L,S,e+1,a+L+1,C,p,g,.03),this.fillBox(r-1,a+L,S,r,a+L+1,C,p,g,.03))}else{const S=e+E,C=r-E;C>S&&(this.fillBox(S,a+L,n,C,a+L+1,n+1,p,g,.03),this.fillBox(S,a+L,s-1,C,a+L+1,s,p,g,.03))}}const M=e-l,v=r+l,_=n-l,A=s+l,b=c==="x"?(n+s)*.5:(e+r)*.5,w=d+l;for(let L=_;L<A;L++)for(let E=M;E<v;E++){const S=c==="x"?L+.5:E+.5,C=Math.abs(S-b),H=Math.min(1,C/Math.max(1,w)),O=Math.round((1-H)*o),Y=a+O,V=E===M||E===v-1||L===_||L===A-1,U=C<1.1,N=(c==="x"?E:L)%2===0;let I=U?h:N?u:f;g&&!U&&(I=ie(I,g,.04)),this.set(E,Y,L,I),Y-1>=a-1&&this.set(E,Y-1,L,V?x:se(x,.85)),U&&this.set(E,Y+1,L,h)}}carveRecess(t){const{x0:e,y0:n,z0:r,x1:s,y1:a,z1:o,face:l,glassColor:c,frameColor:u,sillColor:f,mullion:h=!0,curtainColor:p}=t;this.fillBox(e,n,r,s,a,o,0);const x=Math.floor((e+s)*.5),g=Math.floor((n+a)*.5),m=Math.floor((r+o)*.5);for(let d=n;d<a;d++)for(let M=r;M<o;M++)for(let v=e;v<s;v++){const _=l==="+z"&&M===r||l==="-z"&&M===o-1||l==="+x"&&v===e||l==="-x"&&v===s-1;(d===n||d===a-1||(l==="+z"||l==="-z")&&(v===e||v===s-1)||(l==="+x"||l==="-x")&&(M===r||M===o-1))&&_?this.set(v,d,M,u):_&&(h&&(d===g||(l==="+z"||l==="-z")&&v===x||(l==="+x"||l==="-x")&&M===m)?this.set(v,d,M,u):p&&d>=a-2?this.set(v,d,M,p):this.set(v,d,M,c))}f&&(l==="+z"?this.fillBox(e-1,n-1,o-1,s+1,n,o+1,f):l==="-z"?this.fillBox(e-1,n-1,r-1,s+1,n,r+1,f):l==="+x"?this.fillBox(s-1,n-1,r-1,s+1,n,o+1,f):l==="-x"&&this.fillBox(e-1,n-1,r-1,e+1,n,o+1,f))}scatterWeathering(t,e){const n=e?.jitter??.032,r=e?.grimeHeight??3,s=e?.grimeStrength??.14,a=e?.topHighlight??.045;for(let o=0;o<this.ny;o++){const l=o<r?1-s*(1-o/Math.max(1,r)):1;for(let c=0;c<this.nz;c++){let u=this.index(0,o,c);for(let f=0;f<this.nx;f++,u++){let h=this.data[u];if(h===0)continue;let p=l;a>0&&!this.has(f,o+1,c)&&(p*=1+a),p!==1&&(h=se(h,p)),n>0&&(h=ie(h,t,n)),this.data[u]=h}}}}countFilled(){let t=0;for(let e=0;e<this.data.length;e++)this.data[e]!==0&&t++;return t}}const Zm=[1,.8,.62,.45],Km=[{axis:0,dir:1,uAxis:2,vAxis:1,normal:[1,0,0],ccw:!1},{axis:0,dir:-1,uAxis:2,vAxis:1,normal:[-1,0,0],ccw:!0},{axis:1,dir:1,uAxis:0,vAxis:2,normal:[0,1,0],ccw:!1},{axis:1,dir:-1,uAxis:0,vAxis:2,normal:[0,-1,0],ccw:!0},{axis:2,dir:1,uAxis:0,vAxis:1,normal:[0,0,1],ccw:!0},{axis:2,dir:-1,uAxis:0,vAxis:1,normal:[0,0,-1],ccw:!1}];function Br(i,t,e){return i&&t?3:(i?1:0)+(t?1:0)+(e?1:0)}function te(i,t){const{voxelSize:e}=t,n=t.aoCurve??Zm,r=[i.nx,i.ny,i.nz],s=t.origin??[i.nx*.5,0,i.nz*.5],a=[],o=[],l=[],c=[],u=new Map,f=new qt,h=M=>{let v=u.get(M);return v||(f.setHex(M).convertSRGBToLinear(),v=[f.r,f.g,f.b],u.set(M,v)),v};let p=0;const x=[0,0,0],g=[0,0,0],m=M=>i.has(M[0],M[1],M[2]);for(const M of Km){const{axis:v,dir:_,uAxis:A,vAxis:b,normal:w,ccw:L}=M,E=r[v],S=r[A],C=r[b],H=new Uint32Array(S*C),O=new Uint8Array(S*C);for(let Y=0;Y<E;Y++){H.fill(0),O.fill(0);for(let U=0;U<C;U++)for(let N=0;N<S;N++){x[v]=Y,x[A]=N,x[b]=U;const I=i.get(x[0],x[1],x[2]);if(I===0||(g[v]=Y+_,g[A]=N,g[b]=U,m(g)))continue;const Z=(Et,dt)=>(g[v]=Y+_,g[A]=N+Et,g[b]=U+dt,m(g)),nt=Z(-1,0),$=Z(1,0),st=Z(0,-1),lt=Z(0,1),G=Br(nt,st,Z(-1,-1)),J=Br($,st,Z(1,-1)),et=Br($,lt,Z(1,1)),j=Br(nt,lt,Z(-1,1)),it=N+U*S;H[it]=I,O[it]=G|J<<2|et<<4|j<<6}const V=Y+(_===1?1:0);for(let U=0;U<C;U++){let N=0;for(;N<S;){const I=N+U*S,Z=H[I];if(Z===0){N++;continue}const nt=O[I];let $=1;for(;N+$<S&&H[I+$]===Z&&O[I+$]===nt;)$++;let st=1;t:for(;U+st<C;){const P=N+(U+st)*S;for(let zt=0;zt<$;zt++)if(H[P+zt]!==Z||O[P+zt]!==nt)break t;st++}for(let P=0;P<st;P++){const zt=N+(U+P)*S;for(let Ht=0;Ht<$;Ht++)H[zt+Ht]=0}const lt=nt&3,G=nt>>>2&3,J=nt>>>4&3,et=nt>>>6&3,j=[n[lt],n[G],n[J],n[et]],[it,Et,dt]=h(Z),k=a.length/3,ut=[[N,U],[N+$,U],[N+$,U+st],[N,U+st]];for(let P=0;P<4;P++){const[zt,Ht]=ut[P],Ot=[0,0,0];Ot[v]=(V-s[v])*e,Ot[A]=(zt-s[A])*e,Ot[b]=(Ht-s[b])*e,a.push(Ot[0],Ot[1],Ot[2]),o.push(w[0],w[1],w[2]);const _t=j[P];l.push(it*_t,Et*_t,dt*_t)}const gt=lt+J>G+et;L?gt?c.push(k+1,k+2,k+3,k+1,k+3,k):c.push(k,k+1,k+2,k,k+2,k+3):gt?c.push(k+1,k+3,k+2,k+1,k,k+3):c.push(k,k+2,k+1,k,k+3,k+2),p++,N+=$}}}}const d=new nn;return d.setAttribute("position",new ve(a,3)),d.setAttribute("normal",new ve(o,3)),d.setAttribute("color",new ve(l,3)),d.setIndex(c),d.computeBoundingSphere(),d.computeBoundingBox(),{geometry:d,stats:{voxels:i.countFilled(),quads:p,triangles:p*2,vertices:a.length/3,voxelSize:e}}}function gn(i){return new ye({vertexColors:!0,roughness:i?.roughness??.85,metalness:i?.metalness??.04})}function Jm(){const i=Jt(Kt+101),t=new Qt(80,11,8),e=14078666;for(let n=0;n<80;n++){const r=n===0||n===79||n===39||n===40;for(let s=0;s<11;s++){let a=0,o=8;s>=2&&s<=4?(a=1,o=7):s>=5&&(a=2,o=6);const l=s<3?.8+s*.06:s>=9?1.04:.96+s*.01;for(let c=a;c<o;c++){if(s===10&&(c===2||c===5)&&i()<.04||r&&(c===a||c===o-1)&&s>=1)continue;let u=se(e,l);(s===2||s===3)&&(u=se(u,.92)),u=ie(u,i,.035),t.set(n,s,c,u)}}}for(const n of[12,32,52,72])t.fillBox(n,9,5,n+2,10,7,16755234),t.fillBox(n,10,3,n+2,11,5,16053488);return te(t,{voxelSize:.1,origin:[40,.5,4]})}function $m(){const i=Jt(Kt+102),t=new Qt(80,10,5),e=12107976,n=9016221,r=7305346;for(const s of[6,26,46,66])t.fillBox(s,0,1,s+2,9,3,r,i,.04),t.fillBox(s,5,2,s+2,8,4,6055021),t.fillBox(s,8,3,s+2,10,4,15749155);for(let s=0;s<80;s++)t.set(s,5,3,ie(e,i,.03)),t.set(s,6,4,ie(n,i,.03)),t.set(s,7,3,ie(e,i,.03)),t.set(s,6,3,ie(e,i,.03));return te(t,{voxelSize:.1,origin:[40,0,2.5]})}function jm(){const i=Jt(Kt+103),t=new Qt(4,17,4);return t.fillBox(1,0,1,3,16,3,15264486,i,.03),t.fillBox(1,0,1,3,3,3,3883078),t.fillBox(1,11,1,3,14,3,16740126),t.fillBox(1,16,1,3,17,3,3093562),te(t,{voxelSize:.08,origin:[2,0,2]})}function Qm(){const i=Jt(Kt+104),t=new Qt(12,42,46),e=10134702,n=7568775;for(let a=0;a<38;a++)t.set(4,a,2,ie(e,i,.04)),t.set(7,a,2,ie(e,i,.04)),t.set(4,a,5,ie(e,i,.04)),t.set(7,a,5,ie(e,i,.04)),a%4===0&&t.fillBox(4,a,2,8,a+1,6,n);t.fillBox(3,0,1,9,4,7,12433840,i,.04),t.fillBox(4,33,2,8,34,44,e,i,.03),t.fillBox(4,37,2,8,38,44,e,i,.03);for(let a=6;a<44;a+=4)t.fillLine(4,33,a,4,37,Math.min(43,a+3),n,0),t.fillLine(7,33,a,7,37,Math.min(43,a+3),n,0);const r=1731395,s=15725551;return t.fillBox(3,28,12,9,40,38,r,i,.025),t.fillBox(2,28,12,10,29,38,s),t.fillBox(2,39,12,10,40,38,s),t.fillBox(2,28,12,10,40,13,s),t.fillBox(2,28,37,10,40,38,s),t.fillBox(2,35,16,10,37,30,s),t.fillBox(2,32,18,10,33,28,s),t.fillBox(2,30,33,10,37,34,s),t.fillBox(2,31,32,10,32,35,s),te(t,{voxelSize:.16,origin:[6,0,4]})}function t0(i){const t=new De;t.name="MicroVoxelHighway",i.add(t);const e=he.visibleHalfSpanX*2.4,n=new ye({color:3027512,roughness:.94,metalness:.02}),r=new Wt(new ge(e,11),n);r.rotation.x=-Math.PI/2,r.position.set(0,Vt,.2),r.receiveShadow=!0,t.add(r);const s=new ye({color:15396072,roughness:.65,metalness:0}),a=new Wt(new ge(e,.22),s);a.rotation.x=-Math.PI/2,a.position.set(0,Vt+.012,ce.guardrail.z+1.05),a.receiveShadow=!0,t.add(a);const o=new Wt(new ge(e,.18),s);o.rotation.x=-Math.PI/2,o.position.set(0,Vt+.012,3.6),t.add(o);const l=12,c=Math.ceil(he.visibleHalfSpanX*2/l)+4,u=new ge(4.2,.16);u.rotateX(-Math.PI/2);const f=new Re(u,s,c);f.frustumCulled=!1,f.receiveShadow=!0,t.add(f);const h=new ye({color:3422270,roughness:.93,metalness:.02}),p=new Wt(new ge(e,5.2),h);p.rotation.x=-Math.PI/2,p.position.set(0,Vt-.02,-10.3),p.receiveShadow=!0,t.add(p);const x=new Wt(new ge(e,.14),s);x.rotation.x=-Math.PI/2,x.position.set(0,Vt-.008,-7.9),t.add(x);const g=new Wt(new ge(e,.14),s);g.rotation.x=-Math.PI/2,g.position.set(0,Vt-.008,-12.7),t.add(g);const m=Jm(),d=gn({roughness:.88,metalness:.03}),M=he.barrierSegmentM,v=Math.ceil(he.visibleHalfSpanX*2/M)+6,_=new Re(m.geometry,d,v);_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,t.add(_);const A=$m(),b=gn({roughness:.58,metalness:.14}),w=new Re(A.geometry,b,v);w.castShadow=!0,w.receiveShadow=!0,w.frustumCulled=!1,t.add(w);const L=jm(),E=he.delineatorSpacingM,S=Math.ceil(he.visibleHalfSpanX*2/E)+6,C=new Re(L.geometry,d,S);C.castShadow=!0,C.frustumCulled=!1,t.add(C);const H=Qm(),O=112,Y=Math.ceil(he.visibleHalfSpanX*2/O)+3,V=new Re(H.geometry,d,Y);V.castShadow=!0,V.receiveShadow=!0,V.frustumCulled=!1,t.add(V);const U=new de,N=I=>{r.position.x=I,p.position.x=I,x.position.x=I,g.position.x=I,a.position.x=I,o.position.x=I;const Z=Math.floor((I-he.visibleHalfSpanX)/l)*l;for(let lt=0;lt<c;lt++)U.position.set(Z+lt*l,Vt+.012,-.3),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.updateMatrix(),f.setMatrixAt(lt,U.matrix);f.instanceMatrix.needsUpdate=!0;const nt=Math.floor((I-he.visibleHalfSpanX)/M)*M;for(let lt=0;lt<v;lt++){const G=nt+lt*M;U.position.set(G,Vt,ce.guardrail.z),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.updateMatrix(),_.setMatrixAt(lt,U.matrix),U.position.set(G,Vt+.04,ce.guardrail.z-1.15),U.updateMatrix(),w.setMatrixAt(lt,U.matrix)}_.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0;const $=Math.floor((I-he.visibleHalfSpanX)/E)*E;for(let lt=0;lt<S;lt++)U.position.set($+lt*E,Vt,ce.guardrail.z-1.85),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.updateMatrix(),C.setMatrixAt(lt,U.matrix);C.instanceMatrix.needsUpdate=!0;const st=Math.floor((I-he.visibleHalfSpanX)/O)*O+24;for(let lt=0;lt<Y;lt++){const G=st+lt*O;An(G)||An(G-8)||An(G+8)?(U.position.set(G,-100,ce.guardrail.z-1.2),U.scale.set(0,0,0)):(U.position.set(G,Vt,ce.guardrail.z-1.2),U.scale.set(1,1,1)),U.rotation.set(0,0,0),U.updateMatrix(),V.setMatrixAt(lt,U.matrix)}V.instanceMatrix.needsUpdate=!0};return N(0),{group:t,stats:{jerseyBarrier:{...m.stats,instances:v},wBeamGuardrail:{...A.stats,instances:v},delineatorPost:{...L.stats,instances:S},highwayGantry:{...H.stats,instances:Y}},update:N}}function e0(){const i=Jt(Kt+201),t=new Qt(22,66,22),e=11,n=11;for(let s=0;s<63;s++){const a=s<18?2:1,o=s<8?10197136:12368305;t.fillBox(e-a,s,n-a,e+a,s+1,n+a,o,i,.04)}t.fillBox(e-2,0,n-2,e+2,3,n+2,9341828,i,.04);for(let s=7;s<13;s++){const a=s%2===0?14989353:2895410;t.fillBox(e-2,s,n-2,e+2,s+1,n+2,a)}const r=[44,55];for(const s of r){t.fillBox(e-1,s,n-9,e+1,s+2,n+10,6055021,i,.04),t.fillLine(e,s-5,n,e,s,n-6,5067868,0),t.fillLine(e,s-5,n,e,s,n+6,5067868,0);for(const a of[n-8,n-3,n+3,n+8])t.set(e,s+2,a,15265006),t.set(e,s+3,a,12568525),t.set(e,s+4,a,15265006)}return t.fillEllipsoid(e+3.5,36,n+1.5,2.5,4.2,2.5,()=>ie(5923176,i,.04)),t.fillBox(e+1,33,n+1,e+3,39,n+2,4738644),t.set(e+3,41,n+1,14476006),t.set(e+4,41,n+2,14476006),t.fillLine(e,50,n+1,e,53,n+8,8094861,0),t.fillBox(e-1,52,n+7,e+1,54,n+10,6449778),t.fillBox(e-1,51,n+8,e+1,52,n+10,16774095),te(t,{voxelSize:.12,origin:[e,0,n]})}function n0(){const i=Jt(Kt+202),t=new Qt(32,98,44),e=16,n=22,r=c=>{if(c>=64){const u=Math.floor((c-64)/6)%2;return ie(u===0?14695726:15922416,i,.025)}return ie(10266804,i,.045)},s=c=>c<=56?10.5-c/56*7.2:3.3-(c-56)/38*1.5,a=Math.round(s(0));for(const c of[-1,1])for(const u of[-1,1]){const f=e+c*a,h=n+u*a;t.fillBox(f-2,0,h-2,f+3,5,h+3,12104875,i,.04)}const o=[4,16,28,40,52,62,72,82,92];for(let c=0;c<o.length-1;c++){const u=o[c],f=o[c+1],h=s(u),p=s(f),x=[[e-h,n-h],[e+h,n-h],[e+h,n+h],[e-h,n+h]],g=[[e-p,n-p],[e+p,n-p],[e+p,n+p],[e-p,n+p]];for(let m=0;m<4;m++)t.fillLine(x[m][0],u,x[m][1],g[m][0],f,g[m][1],(d,M)=>r(M),0),u<28&&t.fillLine(x[m][0]+(m===0||m===3?1:-1),u,x[m][1],g[m][0]+(m===0||m===3?1:-1),f,g[m][1],(d,M)=>r(M),0);for(let m=0;m<4;m++){const d=(m+1)%4;t.fillLine(g[m][0],f,g[m][1],g[d][0],f,g[d][1],(M,v)=>r(v),0),t.fillLine(x[m][0],u,x[m][1],g[d][0],f,g[d][1],(M,v)=>r(v),0),t.fillLine(x[d][0],u,x[d][1],g[m][0],f,g[m][1],(M,v)=>r(v),0)}}t.fillLine(e-2,92,n-2,e,97,n,13776938,0),t.fillLine(e+2,92,n-2,e,97,n,13776938,0),t.fillLine(e+2,92,n+2,e,97,n,13776938,0),t.fillLine(e-2,92,n+2,e,97,n,13776938,0);const l=[{y:58,reach:16},{y:74,reach:18},{y:88,reach:14}];for(const c of l){const u=Math.round(s(c.y)),f=r(c.y);t.fillLine(e-u,c.y,n-c.reach,e-u,c.y,n+c.reach,f,0),t.fillLine(e+u,c.y,n-c.reach,e+u,c.y,n+c.reach,f,0),t.fillLine(e-u,c.y+4,n-u,e,c.y+1,n-c.reach,f,0),t.fillLine(e+u,c.y+4,n-u,e,c.y+1,n-c.reach,f,0),t.fillLine(e-u,c.y+4,n+u,e,c.y+1,n+c.reach,f,0),t.fillLine(e+u,c.y+4,n+u,e,c.y+1,n+c.reach,f,0);for(const h of[n-c.reach,n+c.reach])for(let p=1;p<=5;p++)t.set(e,c.y-p,h,p%2===0?15133678:11187646)}return te(t,{voxelSize:.16,origin:[e,0,n],aoCurve:[1,.88,.76,.64]})}function al(i,t,e){const r=[];for(let a=0;a<=18;a++){const o=a/18,l=o*i,c=-4*o*(1-o)*t;r.push(new B(l,c,0))}const s=new Fl(r);return new Vo(s,18,e,5,!1)}function i0(){const i=Jt(Kt+209),t=new Qt(26,74,26),e=13,n=13;t.fillBox(e-4,0,n-4,e+5,5,n+5,10065293,i,.04),t.fillBox(e-3,5,n-3,e+4,8,n+4,11710118,i,.03);for(let r=8;r<68;r++){const a=Math.floor((r-8)/6)%2===0?15088430:16054004,o=r<26?2:1;t.fillBox(e-o,r,n-o,e+o+1,r+1,n+o+1,a,i,.02)}for(const r of[44,55]){t.fillBox(e-2,r,n-10,e+3,r+3,n+11,3883594,i,.04),t.fillBox(e-1,r+1,n-10,e+2,r+2,n+11,15088430),t.fillLine(e,r-7,n,e,r,n-8,4936540,0),t.fillLine(e,r-7,n,e,r,n+8,4936540,0);for(const s of[n-9,n-3,n+3,n+9])t.fillBox(e-1,r+3,s-1,e+2,r+6,s+2,14170668),t.set(e,r+6,s,16185333)}return t.fillLine(e,8,n-8,e,42,n-1,5397092,0),t.fillLine(e,8,n+8,e,42,n+1,5397092,0),t.fillBox(e-3,28,n+2,e+4,35,n+4,16103206),t.fillBox(e-2,29,n+3,e+3,34,n+4,2237996),t.fillBox(e-1,30,n+3,e+2,33,n+4,16103206),t.fillBox(e-2,68,n-2,e+3,71,n+3,2896442),t.fillBox(e-1,71,n-1,e+2,74,n+2,16734762),te(t,{voxelSize:.12,origin:[e,0,n]})}function r0(i){const t=new De;t.name="MicroVoxelPowerlines",i.add(t);const e=e0(),n=i0(),r=n0(),s=gn({roughness:.86,metalness:.08}),a=gn({roughness:.65,metalness:.12}),o=gn({roughness:.62,metalness:.1}),l=he.utilityPoleSpacingM,c=28,u=new Re(e.geometry,s,c);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const f=10,h=new Re(n.geometry,a,f);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,t.add(h);const p=new ye({color:16729382,emissive:16736800,emissiveIntensity:2.2,roughness:.25,metalness:.1}),x=new Re(new lr(.32,10,8),p,f);x.frustumCulled=!1,t.add(x);const g=he.latticeTowerSpacingM,m=Math.ceil(he.visibleHalfSpanX*2/g)+4,d=new Re(r.geometry,o,m);d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,t.add(d);const M=new ye({color:1975340,roughness:.72,metalness:.35}),v=al(l,he.powerlineSagM,.032),_=[[0,0],[.08,-.95],[1.32,-.95],[1.32,.95]],A=32,b=new Re(v,M,A*_.length);b.frustumCulled=!1,t.add(b);const w=al(g,1.85,.036),L=[[8.5,-2.56],[8.5,2.56],[11,-2.88],[11,2.88],[13.3,-2.24],[13.3,2.24]],E=new Re(w,M,m*L.length);E.frustumCulled=!1,t.add(E);const S=$r(0),C=new de,H=(Y,V)=>{C.position.set(0,-100,0),C.rotation.set(0,0,0),C.scale.set(0,0,0),C.updateMatrix(),Y.setMatrixAt(V,C.matrix)},O=(Y,V=0)=>{const U=Y-he.visibleHalfSpanX-36,N=Y+he.visibleHalfSpanX+36;p.emissiveIntensity=1.6+1.2*Math.sin(V*7.5);const I=qm(U,N);let Z=0,nt=0;const $=A*_.length;for(const j of I){const it=j.endX-j.startX,Et=Math.max(1,Math.round(it/l)),dt=it/Et;for(let k=0;k<Et;k++){const ut=j.startX+k*dt;if(ut+dt<U||ut>N)continue;k>0&&Z<c&&(C.position.set(ut,0,ce.powerline.z),C.rotation.set(0,0,0),C.scale.set(1,1,1),C.updateMatrix(),u.setMatrixAt(Z++,C.matrix));const P=dt/l;for(const[zt,Ht]of _){if(nt>=$)break;C.position.set(ut,S+zt,ce.powerline.z+Ht),C.rotation.set(0,0,0),C.scale.set(P,1,1),C.updateMatrix(),b.setMatrixAt(nt++,C.matrix)}}}for(;Z<c;)H(u,Z++);for(;nt<$;)H(b,nt++);u.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0;const st=Ym(U,N);let lt=0;for(const j of st){if(lt>=f)break;C.position.set(j.x,0,ce.powerline.z),C.rotation.set(0,0,0),C.scale.set(1,1,1),C.updateMatrix(),h.setMatrixAt(lt,C.matrix),C.position.set(j.x,8.95,ce.powerline.z),C.scale.set(1,1,1),C.updateMatrix(),x.setMatrixAt(lt,C.matrix),lt++}for(;lt<f;)H(h,lt),H(x,lt),lt++;h.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0;const G=Math.floor((Y-he.visibleHalfSpanX)/g)*g+14;let J=0;const et=m*L.length;for(let j=0;j<m;j++){const it=G+j*g,Et=Qi(it);Et?(C.position.set(it,0,he.latticeTowerZ),C.rotation.set(0,0,0),C.scale.set(1,1,1),C.updateMatrix(),d.setMatrixAt(j,C.matrix)):H(d,j);const dt=Et&&Qi(it+g)&&Qi(it+g*.5);for(const[k,ut]of L)dt?(C.position.set(it,k,he.latticeTowerZ+ut),C.rotation.set(0,0,0),C.scale.set(1,1,1),C.updateMatrix(),E.setMatrixAt(J++,C.matrix)):H(E,J++)}for(;J<et;)H(E,J++);d.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0};return O(0,0),{group:t,stats:{utilityPole:{...e.stats,instances:c},terminalPylon:{...n.stats,instances:f},latticeTower:{...r.stats,instances:m}},update:O}}function Bs(i){const t=Jt(Kt+(i==="terracotta"?401:i==="slate"?402:407)),e=new Qt(64,42,52),n=i==="terracotta"?15458508:i==="mint"?16117730:15001056,r=9341312,s=i==="terracotta"?13132866:i==="mint"?4167288:5073028,a=i==="terracotta"?10241323:3492706,o=i==="terracotta"?6047286:3817544,l=6449520,c=6,u=58,f=8,h=42,p=24;e.fillHollowBox(c,0,f,u,4,h,2,r,t,.04),e.fillHollowBox(c,4,f,u,p,h,2,n,t,.025),e.fillBox(c-1,13,f,u+1,14,h+1,se(n,.91)),e.fillPitchedRoof({x0:c,z0:f,x1:u,z1:h,baseY:p,peakHeight:11,overhang:3,ridgeAxis:"x",tileColor:s,ridgeColor:a,gableWallColor:n,eaveTrimColor:o,rng:t}),e.fillBox(c-3,p-1,h+2,u+3,p,h+4,l),e.fillBox(c-3,p-1,f-4,u+3,p,f-2,l),e.fillBox(u-2,0,h,u,p,h+2,l);const x=i==="terracotta"?44:16;e.fillBox(x,26,16,x+6,40,22,9325370,t,.05),e.fillBox(x-1,39,15,x+7,41,23,7302246);const g=[[11,15,21,22],[27,15,37,22],[43,15,53,22],[11,5,21,12],[43,5,53,12]];for(const[m,d,M,v]of g)e.carveRecess({x0:m,y0:d,z0:h-2,x1:M,y1:v,z1:h,face:"+z",glassColor:3492444,frameColor:2896440,sillColor:14210510,mullion:!0,curtainColor:i==="terracotta"?15326664:14016230});e.carveRecess({x0:c,y0:15,z0:20,x1:c+2,y1:22,z1:30,face:"-x",glassColor:3492444,frameColor:2896440,sillColor:14210510}),e.carveRecess({x0:u-2,y0:15,z0:20,x1:u,y1:22,z1:30,face:"+x",glassColor:3492444,frameColor:2896440,sillColor:14210510}),e.carveRecess({x0:28,y0:1,z0:h-2,x1:36,y1:12,z1:h,face:"+z",glassColor:7031347,frameColor:3943457,mullion:!1}),e.fillBox(25,12,h,39,14,h+6,s,t,.04),e.fillBox(26,0,h+5,27,12,h+6,6047286),e.fillBox(37,0,h+5,38,12,h+6,6047286),e.fillBox(52,1,h,58,6,h+4,14211798,t,.03),e.fillBox(53,2,h+3,56,5,h+4,2764596),e.fillBox(4,0,h+7,25,4,h+9,13222838,t,.04),e.fillBox(39,0,h+7,60,4,h+9,13222838,t,.04);for(let m=5;m<25;m+=3)e.fillBox(m,4,h+7,m+2,6,h+9,7296834);for(let m=40;m<60;m+=3)e.fillBox(m,4,h+7,m+2,6,h+9,7296834);return e.scatterWeathering(t,{jitter:.025,grimeHeight:3,grimeStrength:.13,topHighlight:.04}),te(e,{voxelSize:.16,origin:[32,0,26]})}function s0(){const i=Jt(Kt+403),t=new Qt(58,40,46),e=15656662,n=6046256,r=3883080,s=6910072,a=4,o=54,l=6,c=40,u=31;t.fillHollowBox(a,0,l,o,u,c,2,e,i,.025),t.fillBox(a,u-1,l,o,u+1,c,s,i,.03),t.fillHollowBox(a-1,u,l-1,o+1,u+3,c+1,2,r,i,.03),t.fillBox(a+1,u+1,l+1,o-1,u+3,c-1,0);for(let f=6;f<24;f+=2)t.fillBox(f,16,c-1,f+1,u,c+1,n,i,.04);t.fillBox(28,17,c-6,51,29,c+1,0),t.fillBox(27,16,c-7,52,18,c+2,13091512),t.fillBox(28,18,c-7,51,29,c-5,e,i,.02),t.carveRecess({x0:31,y0:18,z0:c-7,x1:48,y1:28,z1:c-5,face:"+z",glassColor:3887976,frameColor:2501425,mullion:!0,curtainColor:15394267}),t.fillBox(28,22,c+1,51,23,c+2,2961976);for(let f=28;f<=50;f+=3)t.fillBox(f,18,c+1,f+1,22,c+2,2961976);t.fillBox(30,1,c-2,50,14,c,0);for(let f=1;f<14;f++){const h=f%3===0?10856618:12961994;t.fillBox(30,f,c-2,50,f+1,c-1,h,i,.02)}t.fillBox(29,0,c-1,51,15,c,r),t.fillBox(30,1,c-1,50,14,c,0),t.carveRecess({x0:8,y0:4,z0:c-2,x1:24,y1:13,z1:c,face:"+z",glassColor:3624803,frameColor:2764598,sillColor:14078664,mullion:!0});for(const f of[14,26])for(let h=10;h<48;h+=10){for(let p=0;p<8;p++){const x=u+1+Math.floor((7-p)/2),g=p===0||p===7;t.fillBox(h,x,f+p,h+8,x+1,f+p+1,g?13357784:1979732),t.set(h,x,f+p,13357784),t.set(h+7,x,f+p,13357784)}t.fillBox(h+1,u+1,f+1,h+2,u+4,f+2,8028810),t.fillBox(h+6,u+1,f+1,h+7,u+4,f+2,8028810)}return t.scatterWeathering(i,{jitter:.025,grimeHeight:3,grimeStrength:.12,topHighlight:.04}),te(t,{voxelSize:.16,origin:[29,0,23]})}function o0(){const i=Jt(Kt+404),t=new Qt(62,62,44),e=14275785,n=9407620,r=4,s=58,a=6,o=38,l=46;t.fillHollowBox(r,0,a,s,l,o,2,e,i,.03);for(const f of[10,24,38,50])t.fillBox(f,8,o-1,f+2,l-1,o,se(e,.9),i,.03);const c=[15260868,13228258,14666431,13950664],u=[12,24,36];for(let f=0;f<u.length;f++){const h=u[f];t.fillBox(r-1,h-1,o-1,s+1,h+1,o+4,12104874,i,.03),t.fillBox(r,h+1,o+3,s,h+5,o+4,12960183,i,.03),t.fillBox(r,h+5,o+3,s,h+6,o+4,4936282);for(let p=0;p<3;p++){const x=8+p*16;t.carveRecess({x0:x,y0:h+1,z0:o-2,x1:x+11,y1:h+10,z1:o,face:"+z",glassColor:3557979,frameColor:2896440,mullion:!0,curtainColor:c[(f*3+p)%c.length]}),p<2&&t.fillBox(x+13,h+1,o,x+14,h+10,o+4,n),t.fillBox(x+10,h+1,o,x+13,h+4,o+2,14475485),t.set(x+11,h+2,o+1,2830390)}}t.carveRecess({x0:24,y0:1,z0:o-2,x1:38,y1:10,z1:o,face:"+z",glassColor:4217454,frameColor:2764597,mullion:!0}),t.fillBox(22,10,o,40,11,o+4,5133662),t.fillBox(r,l-1,a,s,l+1,o,8027778,i,.03),t.fillHollowBox(r,l,a,s,l+4,o,2,12433840,i,.03),t.fillBox(r+2,l+1,a+2,s-2,l+4,o-2,0),t.fillBox(10,l+1,14,24,l+11,26,13289148,i,.03),t.fillBox(9,l+11,13,25,l+12,27,6449520);for(const f of[36,46])for(const h of[16,26])t.fillBox(f,l+1,h,f+2,l+7,h+2,5594470);return t.fillEllipsoid(42,l+11,22,6.2,4.8,6.2,()=>ie(14148072,i,.03)),t.fillBox(38,l+15,20,46,l+16,24,9279392),t.scatterWeathering(i,{jitter:.025,grimeHeight:4,grimeStrength:.14,topHighlight:.035}),te(t,{voxelSize:.18,origin:[31,0,22]})}function a0(){const i=Jt(Kt+405),t=new Qt(54,38,44),e=15261648,n=13747374,r=6,s=48,a=6,o=36,l=31;t.fillHollowBox(r,0,a,s,15,o,2,n,i,.03),t.fillHollowBox(r,15,a,s,l,o,2,e,i,.025),t.fillBox(r,l-1,a,s,l+1,o,7304572,i,.03),t.fillHollowBox(r-1,l,a-1,s+1,l+4,o+1,2,4938861,i,.03),t.fillBox(r+1,l+1,a+1,s-1,l+4,o-1,0),t.carveRecess({x0:10,y0:2,z0:o-2,x1:28,y1:12,z1:o,face:"+z",glassColor:16179099,frameColor:3813932,mullion:!0}),t.carveRecess({x0:31,y0:1,z0:o-2,x1:42,y1:12,z1:o,face:"+z",glassColor:15651980,frameColor:3813932,mullion:!1});for(let c=8;c<46;c++){const u=Math.floor((c-8)/3)%2===0?12729904:15920352;for(let f=0;f<7;f++){const h=15-Math.floor(f/2);t.set(c,h,o+f,ie(u,i,.025)),t.set(c,h-1,o+f,se(u,.78))}}for(const c of[11,24,37])t.carveRecess({x0:c,y0:19,z0:o-2,x1:c+8,y1:27,z1:o,face:"+z",glassColor:3689824,frameColor:2896440,sillColor:14210510});return t.fillBox(48,17,o-2,53,33,o+1,2320539,i,.03),t.fillBox(49,19,o,52,31,o+2,15920352),t.fillBox(50,21,o+1,51,29,o+2,14173748),t.fillBox(2,0,o-2,6,11,o+3,14476264,i,.03),t.fillBox(3,5,o+2,5,10,o+4,3769016),t.fillBox(3,2,o+2,5,4,o+4,2830390),t.fillBox(48,0,o-4,52,6,o,8357774,i,.04),t.scatterWeathering(i,{jitter:.025,grimeHeight:3,grimeStrength:.13,topHighlight:.04}),te(t,{voxelSize:.16,origin:[27,0,22]})}function l0(){const i=Jt(Kt+406),t=new Qt(56,38,44),e=10245440,n=12765388,r=6057338,s=5,a=51,o=6,l=38,c=22;t.fillHollowBox(s,0,o,a,11,l,2,e,i,.055),t.fillHollowBox(s,11,o,a,c,l,2,(u,f,h)=>(u+h)%2===0?n:se(n,.93),i,.03),t.fillPitchedRoof({x0:s,z0:o,x1:a,z1:l,baseY:c,peakHeight:9,overhang:2,ridgeAxis:"x",tileColor:r,tileAltColor:se(r,.88),ridgeColor:4543326,gableWallColor:n,eaveTrimColor:4804952,rng:i}),t.fillBox(14,c+9,19,42,c+13,25,3884108),t.fillBox(13,c+13,18,43,c+15,26,5793909,i,.03);for(let u=16;u<40;u+=4)t.fillBox(u,c+10,24,u+2,c+12,26,9349566);t.fillBox(12,1,l-2,32,15,l,0);for(let u=1;u<15;u++)t.fillBox(12,u,l-2,32,u+1,l-1,u%2===0?9081497:7765637);return t.carveRecess({x0:36,y0:12,z0:l-2,x1:47,y1:18,z1:l,face:"+z",glassColor:3886426,frameColor:2896440,mullion:!0}),t.fillBox(38,0,l,44,5,l+5,11043413,i,.05),t.fillBox(44,0,l,49,4,l+4,10056519,i,.05),t.scatterWeathering(i,{jitter:.028,grimeHeight:3,grimeStrength:.14,topHighlight:.04}),te(t,{voxelSize:.16,origin:[28,0,22]})}function ll(i,t,e,n){const r=Jt(Kt+t),s=he.mountainLengthX,a=110,o=10,l=62,c=new ge(s,l,a,o);c.rotateX(-Math.PI/2);const u=c.attributes.position,f=[.0085,.019,.041,.082],h=[22,12.5,5.8,2.4],p=f.map(()=>r()*Math.PI*2);for(let m=0;m<u.count;m++){const d=u.getX(m),M=u.getZ(m),v=1-Math.min(1,Math.abs(M)/(l*.5));let _=0;for(let b=0;b<f.length;b++)_+=Math.sin(d*f[b]+p[b])*h[b];const A=Math.max(-1,(24+_)*v*n);u.setY(m,A)}c.computeVertexNormals();const x=new ye({color:e,roughness:.96,metalness:0,flatShading:!0}),g=new Wt(c,x);return g.position.set(0,-1.5,i),g.frustumCulled=!1,g}function c0(){const i=Jt(Kt+408),t=new Qt(56,50,44),e=11096893,n=15657439,r=4016212,s=5,a=51,o=6,l=36,c=39;t.fillHollowBox(s,0,o,a,4,l,2,8748920,i,.03),t.fillHollowBox(s,4,o,a,c,l,2,e,i,.045),t.fillBox(s-1,18,o-1,a+1,19,l+1,n),t.fillBox(s-1,c-1,o-1,a+1,c+1,l+1,n);for(let u=0;u<7;u++){const f=Math.floor(u*.6);t.fillBox(s+f,c+u,o+f,a-f,c+u+1,l-f,r,i,.025)}t.fillBox(11,c+3,14,16,c+11,19,se(e,.88),i,.03),t.fillBox(10,c+10,13,17,c+11,20,n);for(const u of[8,23])for(const f of[10,24,38])if(t.carveRecess({x0:f,y0:u,z0:l-2,x1:f+8,y1:u+9,z1:l,face:"+z",glassColor:3361632,frameColor:n,sillColor:n,mullion:!0}),u===23){t.fillBox(f-1,u-1,l,f+9,u,l+3,2501168),t.fillBox(f-1,u+2,l+2,f+9,u+3,l+3,2501168);for(let h=f;h<=f+8;h+=2)t.fillBox(h,u,l+2,h+1,u+3,l+3,2501168)}return t.scatterWeathering(i,{jitter:.022,grimeHeight:5,grimeStrength:.13,topHighlight:.03}),te(t,{voxelSize:.16,origin:[28,0,22]})}function u0(i){const t=new De;t.name="MicroVoxelSuburbs",i.add(t);const e=new ye({color:7310162,roughness:.96,metalness:0}),n=new ye({color:8099931,roughness:.95,metalness:0}),r=new ye({color:6975092,roughness:.9,metalness:.04}),s=new ye({color:2919625,emissive:1067640,emissiveIntensity:.28,roughness:.18,metalness:.28}),a=new ye({color:14218239,emissive:10216191,emissiveIntensity:.55,roughness:.12,metalness:.1}),o=new ye({color:10394515,roughness:.92,metalness:.04}),l=()=>{const $=new De,st=[],lt=[[0,Be.startM],[Be.endM,Ve]];for(const[dt,k]of lt){const ut=k-dt,gt=(dt+k)*.5,P=new Wt(new ge(ut,240),e);P.rotation.x=-Math.PI/2,P.position.set(gt,Vt-.06,-124.5),P.receiveShadow=!0,$.add(P);const zt=new Wt(new ge(ut,14.5),n);zt.rotation.x=-Math.PI/2,zt.position.set(gt,Vt-.03,-12.8),zt.receiveShadow=!0,$.add(zt)}const G=[[0,665],[1220,Ve]];for(const[dt,k]of G){const ut=k-dt,gt=new Wt(new ge(ut,5.2),r);gt.rotation.x=-Math.PI/2,gt.position.set((dt+k)*.5,Vt-.015,-22.2),gt.receiveShadow=!0,$.add(gt)}const J=[8955982,13218904,7312454,11049810,8233546,10256978],et=29.6;for(let dt=0;dt<10;dt++){const k=662+dt*et+et*.5,ut=new ye({color:J[dt%J.length],roughness:.94,metalness:0}),gt=new Wt(new ge(et-1.2,46),ut);gt.rotation.x=-Math.PI/2,gt.position.set(k,Vt-.01,-43),gt.receiveShadow=!0,$.add(gt);const P=new ye({color:J[(dt+3)%J.length],roughness:.95,metalness:0}),zt=new Wt(new ge(et-1.4,80),P);zt.rotation.x=-Math.PI/2,zt.position.set(k,Vt+.12,-108),zt.receiveShadow=!0,$.add(zt)}const j=Be.endM-Be.startM,it=(Be.startM+Be.endM)*.5,Et=new Wt(new ge(j+4,232),s);Et.rotation.x=-Math.PI/2,Et.position.set(it,Vt+.65,-126),Et.receiveShadow=!0,$.add(Et);for(let dt=0;dt<16;dt++){const k=Be.startM+12+dt*15.8%(j-24),ut=-22-dt*13.7%130,gt=8+dt%4*3.5,P=new Wt(new ge(gt,.95),a);P.rotation.x=-Math.PI/2,P.position.set(k,Vt+.72,ut),$.add(P),st.push(P)}for(const dt of[Be.startM,Be.endM]){const k=new Wt(new ke(3.2,3.2,220),o);k.position.set(dt,Vt-1.55,-118),k.receiveShadow=!0,$.add(k)}return{tile:$,glints:st}},c=[l(),l()];for(const $ of c)t.add($.tile);const u=ll(he.mountainZ+36,701,7113896,1.55),f=ll(he.mountainZ-10,702,8758462,2.15);t.add(u),t.add(f);const h=Bs("terracotta"),p=Bs("slate"),x=s0(),g=o0(),m=a0(),d=l0(),M=Bs("mint"),v=c0(),_=gn({roughness:.87,metalness:.04}),A=Jt(Kt+399),b=Ve,w={terra:[],slate:[],modern:[],apt:[],shop:[],shed:[],mint:[],brick:[]},L=["terra","modern","mint","slate","brick","terra","shed","modern"],E=["shop","brick","modern","shop","brick","slate"];let S=0;for(let $=4;$<b-4;$+=11.4){if(!tr($)||Math.abs($-468)<13.5)continue;const lt=$>=360&&$<665?E:L,G=lt[S%lt.length];S++,w[G].push({localX:$+(A()-.5)*1.1,y:Vt-.04,z:ce.rooftop.z+(A()-.5)*1.4,rotY:(A()-.5)*.06,scale:.96+A()*.08})}const C=["apt","brick","modern","mint","slate","terra"],H=["apt","apt","brick","shop","modern","apt"];let O=0;for(let $=3;$<b-3;$+=13.5){if(!tr($))continue;const st=$>=360&&$<665,lt=st?H:C,G=lt[O%lt.length];O++,w[G].push({localX:$+(A()-.5)*2,y:Vt-.04,z:-44.5-A()*7,rotY:(A()-.5)*.12,scale:st?1.02+A()*.14:.96+A()*.12})}const Y=["apt","brick","mint","slate","modern","terra","shed"];let V=0;for(let $=6;$<b-6;$+=16.5){if(!tr($))continue;const st=Y[V%Y.length];V++,w[st].push({localX:$+(A()-.5)*3,y:Vt-.04,z:-64-A()*15,rotY:(A()-.5)*.18,scale:1+A()*.16})}const U=($,st)=>{const lt=new Re($,_,Math.max(1,st.length*2));return lt.castShadow=!0,lt.receiveShadow=!0,lt.frustumCulled=!1,t.add(lt),{mesh:lt,list:st}},N=[U(h.geometry,w.terra),U(p.geometry,w.slate),U(x.geometry,w.modern),U(g.geometry,w.apt),U(m.geometry,w.shop),U(d.geometry,w.shed),U(M.geometry,w.mint),U(v.geometry,w.brick)],I=new de;let Z=Number.NaN;const nt=($,st=0)=>{u.position.x=$*.92,f.position.x=$*.96,a.emissiveIntensity=.42+.25*Math.sin(st*3.6);const lt=Math.floor(($-b*.5)/b)*b;if(lt!==Z){Z=lt,c[0].tile.position.x=lt,c[1].tile.position.x=lt+b;for(const G of N){let J=0;for(let et=0;et<2;et++){const j=lt+et*b;for(const it of G.list)I.position.set(j+it.localX,it.y,it.z),I.rotation.set(0,it.rotY,0),I.scale.setScalar(it.scale),I.updateMatrix(),G.mesh.setMatrixAt(J++,I.matrix)}G.mesh.instanceMatrix.needsUpdate=!0}}};return nt(0,0),{group:t,stats:{gabledTerracotta:{...h.stats,instances:w.terra.length*2},gabledSlate:{...p.stats,instances:w.slate.length*2},modernTwoStory:{...x.stats,instances:w.modern.length*2},midRiseApartment:{...g.stats,instances:w.apt.length*2},cornerShop:{...m.stats,instances:w.shop.length*2},suburbanShed:{...d.stats,instances:w.shed.length*2},mintVilla:{...M.stats,instances:w.mint.length*2},brickTownhouse:{...v.stats,instances:w.brick.length*2}},update:nt}}function f0(){const i=Jt(Kt+901),t=new Qt(28,32,44),e=13223356,n=2845864,r=2313333,s=15250733;for(const a of[2,36]){t.fillBox(10,0,a,18,22,a+6,e,i,.03);for(let o=0;o<10;o++){const l=o*2;t.fillBox(2+o,l,a+1,10,l+2,a+5,se(e,.92),i,.025),t.fillBox(2+o,l+2,a+1,3+o,l+5,a+2,n),t.fillBox(2+o,l+2,a+4,3+o,l+5,a+5,n)}t.fillBox(9,28,a,19,30,a+6,se(n,1.08))}t.fillBox(10,21,4,18,23,40,se(e,.96),i,.02),t.fillBox(9,20,4,11,24,40,n,i,.02),t.fillBox(17,20,4,19,24,40,n,i,.02),t.fillBox(9,20,14,10,21,30,s),t.fillBox(18,20,14,19,21,30,s);for(let a=6;a<=38;a+=4)t.fillBox(10,23,a,11,30,a+1,r),t.fillBox(17,23,a,18,30,a+1,r),t.fillBox(10,29,a,18,30,a+1,n);return t.fillBox(10,30,5,18,31,39,12113128,i,.03),t.fillBox(10,26,5,11,27,39,n),t.fillBox(17,26,5,18,27,39,n),t.scatterWeathering(i,{jitter:.015,grimeHeight:6,grimeStrength:.12,topHighlight:.03}),te(t,{voxelSize:.25,origin:[14,0,22]})}function h0(){const i=Jt(Kt+902),t=new Qt(52,26,34),e=1806220,n=15232044,r=15591644,s=12960442,a=3894924,o=8173782;t.fillBox(2,0,2,50,1,32,s,i,.02),t.fillBox(6,1,2,40,15,13,r,i,.02),t.fillBox(5,14,1,41,17,14,e,i,.015),t.fillBox(5,16,1,41,17,14,n);for(let l=9;l<37;l++)if(!(l===18||l===28))for(let c=3;c<12;c++)t.set(l,c,12,c>=10?o:a);t.fillBox(12,17,4,18,20,9,10134186,i,.02),t.fillBox(4,18,16,44,21,31,15922421,i,.012),t.fillBox(3,18,15,45,21,17,e),t.fillBox(3,18,30,45,21,32,e),t.fillBox(3,18,15,5,21,32,e),t.fillBox(43,18,15,45,21,32,e),t.fillBox(3,20,15,45,21,32,n);for(const l of[12,24,36])t.fillBox(l-1,1,22,l+1,18,24,14212320),t.fillBox(l-1,1,22,l+1,5,24,n),t.fillBox(l-3,1,21,l-1,7,25,15265006),t.fillBox(l-3,5,21,l-1,7,25,e),t.fillBox(l+1,1,21,l+3,7,25,15265006),t.fillBox(l+1,5,21,l+3,7,25,e);return t.fillBox(47,1,26,49,25,28,3883596),t.fillBox(45,11,25,51,25,29,e),t.fillBox(45,21,25,51,25,29,n),t.fillBox(46,17,28,50,19,29,16769642),t.fillBox(46,13,28,50,15,29,8322994),t.scatterWeathering(i,{jitter:.015,grimeHeight:4,grimeStrength:.1,topHighlight:.03}),te(t,{voxelSize:.25,origin:[26,0,17]})}function cl(i){const t=Jt(Kt+(i==="sunset"?903:904)),e=new Qt(38,44,10),n=6120558,r=2501427;e.fillBox(16,0,3,22,3,7,12105133,t,.03),e.fillBox(17,3,4,21,26,6,n,t,.02),e.fillBox(4,23,6,34,24,9,4541526);for(let c=5;c<34;c+=6)e.fillBox(c,24,8,c+1,26,9,6976125);e.fillBox(2,25,4,36,43,6,r),e.fillBox(2,25,6,36,26,7,r),e.fillBox(2,42,6,36,43,7,r),e.fillBox(2,25,6,3,43,7,r),e.fillBox(35,25,6,36,43,7,r);const s=i==="sunset"?15888696:1469291,a=i==="sunset"?2063528:2466170,o=i==="sunset"?16769126:16041282,l=16447472;for(let c=26;c<42;c++)for(let u=3;u<35;u++){let f=c>=34?s:a;const h=u-10,p=c-34;h*h+p*p<=20&&(f=o),u>=17&&u<=32&&(c===38||c===37||c===34||c===31)&&u!==22&&u!==28&&(f=l),e.set(u,c,6,f)}for(const c of[9,19,29])e.fillBox(c,43,6,c+2,44,9,3488580),e.set(c,42,8,16774084);return te(e,{voxelSize:.22,origin:[19,0,5]})}function d0(){const i=Jt(Kt+905),t=new Qt(26,56,26),e=7042949,n=14476523,r=2978984,s=5203064,a=13,o=13,l=[[4,4,7,7],[21,4,18,7],[4,21,7,18],[21,21,18,18]];for(const[c,u,f,h]of l)t.fillLine(c,0,u,f,30,h,e),t.fillLine(c+1,0,u,f+1,30,h,e);t.fillBox(a-1,0,o-1,a+2,31,o+2,se(e,.85));for(const c of[10,20,29]){const u=c===10?8:c===20?7:6;t.fillBox(a-u,c,o-u,a+u+1,c+1,o-u+1,e),t.fillBox(a-u,c,o+u,a+u+1,c+1,o+u+1,e),t.fillBox(a-u,c,o-u,a-u+1,c+1,o+u+1,e),t.fillBox(a+u,c,o-u,a+u+1,c+1,o+u+1,e)}for(let c=30;c<48;c++){const u=c>=37&&c<=40;for(let f=2;f<24;f++)for(let h=2;h<24;h++)(f-a)*(f-a)+(h-o)*(h-o)<=64&&t.set(f,c,h,ie(u?r:n,i,.02))}for(let c=1;c<25;c++)for(let u=1;u<25;u++){const f=(c-a)*(c-a)+(u-o)*(u-o);f>=64&&f<=96&&t.set(c,30,u,4542041)}for(let c=48;c<56;c++){const u=Math.max(1,8.5-(c-48)*1.1);for(let f=2;f<24;f++)for(let h=2;h<24;h++)(f-a)*(f-a)+(h-o)*(h-o)<=u*u&&t.set(f,c,h,s)}return te(t,{voxelSize:.32,origin:[13,0,13]})}function p0(){const i=Jt(Kt+906),t=new Qt(14,92,14),e=14235689,n=15922422,r=7,s=7;for(let a=0;a<86;a++){const o=a/86,l=Math.max(1,Math.round(5.5*(1-o*.78))),c=Math.floor(a/11)%2===0?e:n,u=ie(c,i,.02);if(t.set(r-l,a,s-l,u),t.set(r+l,a,s-l,u),t.set(r-l,a,s+l,u),t.set(r+l,a,s+l,u),a%7===0)for(let f=-l;f<=l;f++)t.set(r+f,a,s-l,u),t.set(r+f,a,s+l,u),t.set(r-l,a,s+f,u),t.set(r+l,a,s+f,u)}return t.fillBox(r-3,68,s-1,r-1,72,s+2,15265266),t.fillBox(r+2,74,s-1,r+4,78,s+2,15265266),t.fillBox(r,85,s,r+1,90,s+1,n),t.fillBox(r-1,90,s-1,r+2,92,s+2,16722731),te(t,{voxelSize:.35,origin:[7,0,7]})}function m0(){const i=Jt(Kt+907),t=new Qt(64,72,12),e=15447588,n=13211158,r=15922423,s=9278105,a=3883080,o=18,l=5;for(let c=0;c<65;c++){const u=ie(c%4===0?n:e,i,.02);t.set(o-1,c,l-1,u),t.set(o+2,c,l-1,u),t.set(o-1,c,l+2,u),t.set(o+2,c,l+2,u),c%4===0&&t.fillBox(o-1,c,l-1,o+3,c+1,l+3,u)}t.fillBox(o+2,56,l-1,o+6,61,l+3,r),t.fillBox(o+5,57,l,o+6,60,l+2,3168373);for(let c=4;c<63;c++)t.set(c,61,l-1,e),t.set(c,61,l+2,e),t.set(c,63,l,n),t.set(c,63,l+1,n),c%4===0&&t.fillBox(c,61,l-1,c+1,64,l+3,e);return t.fillLine(o,64,l,o+1,71,l,e),t.fillLine(o+1,71,l,56,63,l,a),t.fillLine(o+1,71,l,5,63,l,a),t.fillBox(4,60,l-1,11,64,l+3,s,i,.03),t.fillBox(45,60,l-1,48,61,l+3,13187115),t.fillBox(46,44,l,47,60,l+1,a),t.fillBox(45,41,l-1,48,44,l+2,13187115),te(t,{voxelSize:.4,origin:[18,0,6]})}function g0(){const i=Jt(Kt+811),t=new Qt(56,22,26);t.fillBox(0,0,0,56,2,26,12105133,i,.03),t.fillBox(2,1,2,54,2,24,6047544,i,.04);for(let r=0;r<3;r++){const s=4+r*7;t.fillBox(4,2,s,52,5,s+4,4753982,i,.06),t.fillBox(5,5,s+1,51,6,s+3,6794573,i,.06)}const e=13,n=12;for(let r=0;r<56;r++){const s=r%8===0||r===55;for(let a=0;a<26;a++){const o=a-e,l=Math.round(Math.sqrt(Math.max(0,n*n-o*o))*1.15),c=Math.min(20,4+l);(a===0||a===25)&&t.fillBox(r,2,a,r+1,6,a+1,s?9279908:14543858,i,.02),t.set(r,c,a,s?9082786:ie(15135479,i,.02)),c>5&&t.set(r,c-1,a,s?10135216:ie(14018800,i,.02))}}for(const r of[0,55]){for(let s=2;s<24;s++){const a=s-e,o=Math.round(Math.sqrt(Math.max(0,n*n-a*a))*1.15),l=Math.min(19,4+o);t.fillBox(r,2,s,r+1,l,s+1,14215922,i,.02)}t.fillBox(r,2,10,r+1,11,16,8161942)}return te(t,{voxelSize:.2,origin:[28,0,13]})}function _0(){const i=Jt(Kt+812),t=new Qt(42,58,30),e=12,n=15;for(let r=0;r<44;r++)for(let s=e-8;s<=e+8;s++)for(let a=n-8;a<=n+8;a++){const o=(s-e)**2+(a-n)**2;if(o<=62&&o>=42){const l=r%7===0,c=r>=28&&r<38,u=l?8226188:c?12729906:15657178;t.set(s,r,a,ie(u,i,.03))}}for(let r=44;r<56;r++){const s=r-44,a=Math.sqrt(Math.max(0,64-s*s*1.45));for(let o=e-8;o<=e+8;o++)for(let l=n-8;l<=n+8;l++){const c=Math.hypot(o-e,l-n);c<=a&&c>=Math.max(0,a-1.8)&&t.set(o,r,l,ie(12897748,i,.03))}}return t.fillBox(e-1,2,n+8,e+2,44,n+10,10134701,i,.03),t.fillBox(19,0,5,40,18,25,12073518,i,.04),t.fillBox(26,0,24,34,11,26,15921386),t.fillBox(27,1,25,33,10,26,10235428),t.fillLine(27,1,25,33,10,25,15921386,0),t.fillLine(33,1,25,27,10,25,15921386,0),t.fillPitchedRoof({x0:18,z0:4,x1:41,z1:26,baseY:18,peakHeight:9,ridgeAxis:"x",tileColor:5397347,ridgeColor:3883592,gableWallColor:12073518,eaveTrimColor:15921386,rng:i}),te(t,{voxelSize:.2,origin:[20,0,15]})}function x0(){const i=Jt(Kt+813),t=new Qt(16,86,20),e=8,n=10;t.fillBox(e-5,0,n-5,e+6,3,n+6,11052446,i,.03);for(let r=3;r<80;r++){const s=r<22?2.6:r<52?2:1.5,o=r>=68&&r<=72?14695726:15791093;for(let l=e-3;l<=e+3;l++)for(let c=n-3;c<=n+3;c++)Math.hypot(l-e,c-n)<=s&&t.set(l,r,c,ie(o,i,.015))}return t.fillBox(e-2,79,n-5,e+3,84,n+5,15265264,i,.02),t.fillBox(e-1,84,n-3,e+2,85,n+2,13950178),te(t,{voxelSize:.28,origin:[e,0,n]})}function v0(){const i=Jt(Kt+814),t=new Qt(66,66,6),e=33,n=33,r=3;t.fillBox(e-2,n-2,1,e+3,n+3,5,15922679),t.fillBox(e-1,n-1,4,e+2,n+2,6,14695726);for(let s=0;s<3;s++){const a=s*Math.PI*2/3,o=Math.cos(a),l=Math.sin(a);for(let c=2;c<=30;c++){const u=Math.round(e+o*c),f=Math.round(n+l*c),h=c>=25?14695726:16054265,p=c<14?1:0;for(let x=-p;x<=p;x++)for(let g=-p;g<=p;g++)t.set(u+x,f+g,r,ie(h,i,.015)),t.set(u+x,f+g,r-1,ie(h,i,.015))}}return te(t,{voxelSize:.28,origin:[e,n,r]})}function M0(){const i=Jt(Kt+815),t=new Qt(92,42,12),e=6059662,n=4545134,r=8033451;t.fillBox(0,0,3,92,2,9,10394515,i,.04),t.fillBox(0,2,3,92,5,9,n,i,.03),t.fillBox(0,4,4,92,6,8,r,i,.03),t.fillBox(0,36,3,92,40,9,e,i,.03),t.fillBox(0,40,4,92,41,8,r,i,.03);for(const a of[0,45,90])t.fillBox(a,6,3,Math.min(92,a+3),38,9,e,i,.03);const s=(a,o,l,c)=>{for(let u=4;u<=7;u++)t.fillLine(a,o,u,l,c,u,()=>ie(e,i,.03),1)};s(2,7,23,37),s(23,37,45,7),s(46,7,68,37),s(68,37,89,7);for(const[a,o]of[[2,8],[23,36],[46,8],[68,36],[89,8]])t.fillBox(a-2,o-2,3,Math.min(92,a+3),Math.min(41,o+3),9,n);return te(t,{voxelSize:.22,origin:[0,0,6],aoCurve:[1,.9,.78,.66]})}function S0(){const i=Jt(Kt+816),t=new Qt(16,22,34);for(let e=0;e<18;e++){const n=e<5?7304562:10723480;t.fillBox(2,e,2,14,e+1,32,n,i,.04)}return t.fillBox(0,18,0,16,22,34,11710375,i,.03),te(t,{voxelSize:.25,origin:[8,22,17]})}function y0(i){const t=new De;t.name="MicroVoxelLandmarks",i.add(t);const e=f0(),n=h0(),r=cl("sunset"),s=cl("emerald"),a=d0(),o=p0(),l=m0(),c=g0(),u=_0(),f=x0(),h=v0(),p=M0(),x=S0(),g=gn({roughness:.82,metalness:.08}),m=Ve,d=[];for(let C=Be.startM;C<Be.endM;C+=20)d.push({localX:C,y:Vt-.15,z:-13.3,rotY:0,scale:1});const M=[];for(let C=Be.startM+20;C<Be.endM;C+=40)M.push({localX:C,y:Vt-.1,z:-12.5,rotY:0,scale:1});const v=[{localX:710,y:Vt-.05,z:-72,rotY:.15,scale:1.05},{localX:775,y:Vt-.05,z:-60,rotY:-.1,scale:1.12},{localX:838,y:Vt-.05,z:-76,rotY:.08,scale:1},{localX:892,y:Vt-.05,z:-64,rotY:-.12,scale:1.08}],_={tower:[{localX:150,y:Vt-.05,z:-72,rotY:0,scale:1.05}],mast:[{localX:315,y:Vt-.05,z:-82,rotY:0,scale:1.05}],billA:[{localX:405,y:Vt-.04,z:-15.5,rotY:-.12,scale:1}],gas:[{localX:468,y:Vt-.04,z:-22.5,rotY:0,scale:1.02}],overpass:[{localX:518,y:Vt-.04,z:-8.5,rotY:0,scale:1}],billB:[{localX:595,y:Vt-.04,z:-16,rotY:.1,scale:.96}],greenhouse:[{localX:702,y:Vt-.04,z:-30,rotY:.04,scale:1},{localX:768,y:Vt-.04,z:-36,rotY:-.05,scale:1.06},{localX:838,y:Vt-.04,z:-31,rotY:.02,scale:.98}],silo:[{localX:735,y:Vt-.04,z:-48,rotY:.15,scale:1.04},{localX:868,y:Vt-.04,z:-50,rotY:-.18,scale:1}],turbine:v,crane:[{localX:925,y:Vt-.05,z:-66,rotY:-.25,scale:1}],bridgeTruss:d,bridgePier:M},A=(C,H)=>{const O=new Re(C,g,Math.max(1,H.length*2));return O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,t.add(O),{mesh:O,list:H}},b=[A(e.geometry,_.overpass),A(n.geometry,_.gas),A(r.geometry,_.billA),A(s.geometry,_.billB),A(a.geometry,_.tower),A(o.geometry,_.mast),A(l.geometry,_.crane),A(c.geometry,_.greenhouse),A(u.geometry,_.silo),A(f.geometry,_.turbine),A(p.geometry,_.bridgeTruss),A(x.geometry,_.bridgePier)],w=new Re(h.geometry,g,v.length*2);w.castShadow=!0,w.frustumCulled=!1,t.add(w);const L=new de;let E=Number.NaN;const S=(C,H=0)=>{const O=Math.floor((C-m*.5)/m)*m;if(O!==E){E=O;for(const V of b){let U=0;for(let N=0;N<2;N++){const I=O+N*m;for(const Z of V.list)L.position.set(I+Z.localX,Z.y,Z.z),L.rotation.set(0,Z.rotY,0),L.scale.setScalar(Z.scale),L.updateMatrix(),V.mesh.setMatrixAt(U++,L.matrix)}V.mesh.instanceMatrix.needsUpdate=!0}}let Y=0;for(let V=0;V<2;V++){const U=O+V*m;for(let N=0;N<v.length;N++){const I=v[N],Z=I.y+81.5*.28*I.scale,nt=I.z+5.2*.28*I.scale;L.position.set(U+I.localX,Z,nt),L.rotation.set(0,I.rotY,-(H*1.15+N*1.3)),L.scale.setScalar(I.scale),L.updateMatrix(),w.setMatrixAt(Y++,L.matrix)}}w.instanceMatrix.needsUpdate=!0};return S(0,0),{group:t,stats:{pedestrianOverpass:{...e.stats,instances:_.overpass.length*2},gasStation:{...n.stats,instances:_.gas.length*2},roadsideBillboardA:{...r.stats,instances:_.billA.length*2},roadsideBillboardB:{...s.stats,instances:_.billB.length*2},waterTower:{...a.stats,instances:_.tower.length*2},radioMast:{...o.stats,instances:_.mast.length*2},constructionCrane:{...l.stats,instances:_.crane.length*2},greenhouse:{...c.stats,instances:_.greenhouse.length*2},farmSilo:{...u.stats,instances:_.silo.length*2},windTurbine:{...f.stats,instances:_.turbine.length*2},bridgeTrussBay:{...p.stats,instances:_.bridgeTruss.length*2},bridgePier:{...x.stats,instances:_.bridgePier.length*2}},update:S}}function E0(){const i=Jt(Kt+301),t=new Qt(20,44,20),e=10,n=10;t.fillBox(e-1,0,n-1,e+1,14,n+1,4929578,i,.06),t.fillBox(e-2,0,n-1,e+2,2,n+1,4337956,i,.05),t.fillBox(e-1,0,n-2,e+1,2,n+2,4337956,i,.05);const r=[{y:12,rx:7.2,ry:4.5,rz:7.2},{y:18,rx:6.2,ry:4.5,rz:6.2},{y:24,rx:5.1,ry:4.2,rz:5.1},{y:30,rx:3.9,ry:4,rz:3.9},{y:35,rx:2.7,ry:3.5,rz:2.7},{y:39,rx:1.5,ry:2.8,rz:1.5}];for(const s of r)t.fillEllipsoid(e+(i()-.5)*.8,s.y,n+(i()-.5)*.8,s.rx,s.ry,s.rz,(a,o,l)=>{const c=(o-s.y)/s.ry,u=(a-e)*.04+(l-n)*.04,f=o/42,h=c+u+f*.35;let p=4025147;return h>.6?p=7774540:h>.18?p=5407299:h<-.3&&(p=3101746),ie(p,i,.06)},i,.22);return te(t,{voxelSize:.15,origin:[e,0,n],aoCurve:[1,.86,.73,.6]})}function T0(){const i=Jt(Kt+302),t=new Qt(32,36,32),e=16,n=16;t.fillLine(e,0,n,e-1,14,n+1,()=>ie(5652528,i,.06),1),t.fillBox(e-2,0,n-2,e+2,2,n+2,4863527,i,.06),t.fillLine(e-1,12,n+1,e-6,20,n-2,5389356,1),t.fillLine(e-1,13,n+1,e+6,21,n+3,5389356,1),t.fillLine(e-1,13,n+1,e+1,22,n-5,5389356,1);const r=[{x:e,y:24,z:n,rx:9.5,ry:6.5,rz:9.5},{x:e-7,y:21,z:n-2,rx:6.8,ry:5.2,rz:6.8},{x:e+7,y:22,z:n+3,rx:6.5,ry:5,rz:6.5},{x:e+2,y:23,z:n-6,rx:6.2,ry:4.8,rz:6.2},{x:e-3,y:28,z:n+2,rx:6.5,ry:4.5,rz:6.5},{x:e+5,y:27,z:n-2,rx:5.5,ry:4.2,rz:5.5}];for(const s of r)t.fillEllipsoid(s.x,s.y,s.z,s.rx,s.ry,s.rz,(a,o,l)=>{const c=(o-18)/14,u=(a-e+(l-n))*.03,f=c+u;let h=5605438;return f>.68?h=9813590:f>.32?h=7249990:f<.08&&(h=3760945),ie(h,i,.065)},i,.26);return te(t,{voxelSize:.16,origin:[e,0,n],aoCurve:[1,.86,.73,.6]})}function b0(){const i=Jt(Kt+303),t=new Qt(26,14,14),e=13,n=7,r=[{x:6,y:4.5,z:7,rx:5.8,ry:4.4,rz:5.2},{x:13,y:5.4,z:6.8,rx:6.5,ry:5.2,rz:5.6},{x:20,y:4.2,z:7.2,rx:5.6,ry:4.2,rz:5}];for(const s of r)t.fillEllipsoid(s.x,s.y,s.z,s.rx,s.ry,s.rz,(a,o,l)=>{const c=o/11,u=(l-n)*.05;let f=5012539;return c+u>.72?f=8826957:c+u>.38?f=6460483:c<.22&&(f=3497006),c>.65&&i()<.025?se(15325579,.96+i()*.08):ie(f,i,.06)},i,.24);return te(t,{voxelSize:.14,origin:[e,0,n],aoCurve:[1,.86,.73,.6]})}function A0(i){const t=new De;t.name="MicroVoxelFoliage",i.add(t);const e=E0(),n=T0(),r=b0(),s=gn({roughness:.9,metalness:.02}),a=Ve,o=Jt(Kt+499),l=[],c=[],u=[];for(let v=3;v<a-3;v+=8.2){if(An(v)||An(v-6)||An(v+6)||Math.abs(v-468)<14||Math.abs(v-518)<10)continue;const _=v>=660&&v<955,A=v>=360&&v<660;(!A||o()<.45)&&u.push({localX:v+(o()-.5)*1.4,y:-.02,z:-14.2-o()*1.8,rotY:(o()-.5)*.2,scale:.85+o()*.3});const b=_?.24:A?.32:.62;if(o()<b){const w=-16.8-o()*3.8;o()<.55?c.push({localX:v+(o()-.5)*2,y:-.04,z:w,rotY:o()*Math.PI*2,scale:.82+o()*.32}):l.push({localX:v+(o()-.5)*2,y:-.04,z:w,rotY:o()*Math.PI*2,scale:.85+o()*.38})}}for(let v=6;v<a-6;v+=14){if(An(v)||An(v-8)||An(v+8)||v>=660&&v<955&&o()<.65)continue;const A=-36.5-o()*24,b=v+(o()-.5)*4;o()<.52?c.push({localX:b,y:-.05,z:A,rotY:o()*Math.PI*2,scale:.95+o()*.42}):l.push({localX:b,y:-.05,z:A,rotY:o()*Math.PI*2,scale:.95+o()*.48})}const f=(v,_)=>{const b=new Re(v,s,Math.max(1,_.length*2));return b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,t.add(b),{mesh:b,placements:_}},h=f(e.geometry,l),p=f(n.geometry,c),x=f(r.geometry,u),g=new de,m=(v,_)=>{let A=0;for(let b=0;b<2;b++){const w=_+b*a;for(const L of v.placements)g.position.set(w+L.localX,L.y,L.z),g.rotation.set(0,L.rotY,0),g.scale.setScalar(L.scale),g.updateMatrix(),v.mesh.setMatrixAt(A++,g.matrix)}v.mesh.instanceMatrix.needsUpdate=!0};let d=Number.NaN;const M=v=>{const _=Math.floor((v-a*.5)/a)*a;_!==d&&(d=_,m(h,_),m(p,_),m(x,_))};return M(0),{group:t,stats:{cedar:{...e.stats,instances:l.length*2},broadLeaf:{...n.stats,instances:c.length*2},hedgerow:{...r.stats,instances:u.length*2}},update:M}}const ur=.1,Tt={tire:1776671,tireSide:2500652,rim:12173511,rimDark:6120556,glass:1911612,glassSheen:7314628,glassMid:3428460,headlight:16774354,tail:14165534,bumper:2895668,trim:2303531,plate:15856106,marker:16757051};function Ge(i,t,e,n,r,s){for(let a=e;a<n;a++){const o=a===e||a===n-1;for(let l=0;l<s+r+1;l++)for(let c=Math.floor(t-r-1);c<=Math.ceil(t+r+1);c++){const u=c+.5-t,f=l+.5-s,h=Math.hypot(u,f);if(h>r)continue;let p=o?Tt.tireSide:Tt.tire;if(h<r*.58){const x=Math.atan2(f,u),g=Math.abs(Math.sin(x*2.5))<.35;p=h<r*.18||g?Tt.rimDark:Tt.rim}l===0&&(p=se(Tt.tire,.8)),i.set(c,l,a,p)}}}function Ui(i,t,e,n,r,s,a){for(let o=Math.floor(t-e-1);o<=Math.ceil(t+e+1);o++)for(let l=a;l<n+e+2;l++){const c=o+.5-t,u=l+.5-n;Math.hypot(c,u)<e+1&&l>=a&&(i.clear(o,l,r),i.clear(o,l,s))}}function Fr(i,t){const e=Jt(t),n=new Qt(46,16,20),r=1,s=19,a=se(i,.78);for(let c=1;c<45;c++){let u=0;(c<=2||c>=43)&&(u=1),n.fillBox(c,3,r+u,c+1,9,s-u,i,e,.02)}n.fillBox(34,9,r+1,44,10,s-1,i,e,.02),n.fillBox(2,9,r+1,11,10,s-1,i,e,.02);for(let c=9;c<15;c++){const u=c-9,f=33-u*2,h=11+u*2;f-h<4||n.fillBox(h,c,r+2,f,c+1,s-2,i,e,.015)}n.fillBox(15,14,r+3,29,15,s-3,se(i,1.04),e,.015);const o=[[s-3,s-2],[r+2,r+3]];for(const[c,u]of o)for(let f=10;f<14;f++){const h=f-9,p=33-h*2,x=11+h*2;for(let g=x;g<p;g++){const m=g===22||g===23;n.set(g,f,c,m?i:f===13?Tt.glassSheen:f===12?Tt.glassMid:Tt.glass)}}for(let c=10;c<14;c++){const u=c-9,f=33-u*2;for(let h=r+3;h<s-3;h++){n.set(f-1,c,h,c>=12?Tt.glassSheen:Tt.glass);const p=11+u*2;n.set(p,c,h,c>=12?Tt.glassSheen:Tt.glass)}}n.fillBox(4,8,s-1,42,9,s,a);for(const c of[14,23,32])for(let u=4;u<9;u++)n.set(c,u,s-1,a);n.fillBox(18,7,s-1,20,8,s,Tt.trim),n.fillBox(27,7,s-1,29,8,s,Tt.trim),n.fillBox(0,3,r+1,2,6,s-1,Tt.bumper),n.fillBox(44,3,r+1,46,6,s-1,Tt.bumper),n.fillBox(44,6,r+2,45,8,r+6,Tt.headlight),n.fillBox(44,6,s-6,45,8,s-2,Tt.headlight),n.fillBox(1,6,r+2,2,8,r+6,Tt.tail),n.fillBox(1,6,s-6,2,8,s-2,Tt.tail),n.fillBox(0,4,8,1,6,12,Tt.plate),n.fillBox(31,9,s-1,33,11,s+1,i),n.fillBox(31,9,0,33,11,r+1,i);const l=3.1;for(const c of[10.5,35.5])Ge(n,c,s-3,s,l,3.1),Ge(n,c,r,r+3,l,3.1),Ui(n,c,l,3.1,s-1,r,3);return n.scatterWeathering(e,{jitter:.012,grimeHeight:4,grimeStrength:.08,topHighlight:.03}),te(n,{voxelSize:ur,origin:[23,0,10]})}function w0(){const i=Jt(Kt+812),t=new Qt(48,19,21),e=13225426,n=1,r=20,s=se(e,.75);for(let o=1;o<47;o++){const l=o<=2||o>=45?1:0;t.fillBox(o,4,n+l,o+1,11,r-l,e,i,.02)}t.fillBox(2,4,n,46,6,r,2829873),t.fillBox(3,6,n,45,7,r,2829873);for(let o=11;o<18;o++){const l=o-11,c=35-Math.floor(l*1.4),u=4+Math.floor(l*.5);t.fillBox(u,o,n+1,c,o+1,r-1,e,i,.015)}t.fillBox(6,17,n+2,31,18,r-2,se(e,1.04));for(const o of[r-2,n+1])for(let l=12;l<17;l++){const c=l-11,u=35-Math.floor(c*1.4),f=4+Math.floor(c*.5);for(let h=f+1;h<u-1;h++){const p=h===15||h===16||h===25||h===26,x=h<15;let g=l===16?Tt.glassSheen:l===15?Tt.glassMid:Tt.glass;x&&(g=se(g,.72)),t.set(h,l,o,p?e:g)}}for(let o=12;o<17;o++){const l=35-Math.floor((o-11)*1.4);for(let c=n+2;c<r-2;c++)t.set(l-1,o,c,o>=15?Tt.glassSheen:Tt.glass)}for(let o=12;o<17;o++){const l=4+Math.floor((o-11)*.5);for(let c=n+2;c<r-2;c++)t.set(l,o,c,se(Tt.glass,.8))}t.fillBox(7,18,n+2,30,19,n+3,3817285),t.fillBox(7,18,r-3,30,19,r-2,3817285),t.fillBox(4,9,r-1,44,10,r,s);for(const o of[17,27])for(let l=6;l<11;l++)t.set(o,l,r-1,s);t.fillBox(0,4,n+1,2,8,r-1,3816770),t.fillBox(46,4,n+1,48,8,r-1,3816770),t.fillBox(46,8,n+2,47,10,n+7,Tt.headlight),t.fillBox(46,8,r-7,47,10,r-2,Tt.headlight),t.fillBox(1,8,n+2,2,11,n+5,Tt.tail),t.fillBox(1,8,r-5,2,11,r-2,Tt.tail),t.fillBox(32,11,r-1,34,13,r+1,e),t.fillBox(32,11,0,34,13,n+1,e);const a=3.8;for(const o of[11,37])Ge(t,o,r-3,r,a,3.8),Ge(t,o,n,n+3,a,3.8),Ui(t,o,a,3.8,r-1,n,4);return t.scatterWeathering(i,{jitter:.012,grimeHeight:5,grimeStrength:.1,topHighlight:.03}),te(t,{voxelSize:ur,origin:[24,0,10.5]})}function C0(){const i=Jt(Kt+813),t=new Qt(54,24,21),e=15328470,n=1,r=20;for(let a=1;a<53;a++){const o=a<=2?1:0;t.fillBox(a,4,n+o,a+1,21,r-o,e,i,.018)}for(let a=12;a<21;a++){const o=Math.floor((a-12)*.6);o>0&&t.fillBox(53-o,a,n,53,a+1,r,0)}t.fillBox(2,21,n+1,48,22,r-1,se(e,1.03));for(let a=13;a<20;a++){const l=52-Math.floor((a-12)*.6);for(let c=n+2;c<r-2;c++)t.set(l,a,c,a>=18?Tt.glassSheen:Tt.glass)}for(const a of[r-1,n]){for(let o=14;o<20;o++){for(let l=38;l<49;l++){const c=Math.floor((o-12)*.6);l>=52-c||t.set(l,o,a,o>=18?Tt.glassSheen:o===17?Tt.glassMid:Tt.glass)}for(let l=24;l<33;l++)t.set(l,o,a,o>=18?Tt.glassSheen:Tt.glass)}for(let o=5;o<20;o++)t.set(35,o,a,12170406),t.set(20,o,a,12170406);for(let o=20;o<36;o++)t.set(o,20,a,12170406);t.fillBox(3,10,a,50,12,a+1,4026268),t.fillBox(32,12,a,34,13,a+1,Tt.trim)}t.fillBox(6,22,n+2,40,23,n+3,4869973),t.fillBox(6,22,r-3,40,23,r-2,4869973);for(let a=8;a<40;a+=7)t.fillBox(a,22,n+2,a+1,23,r-2,4869973);t.fillBox(0,4,n+1,2,7,r-1,3816770),t.fillBox(52,3,n+1,54,7,r-1,3816770),t.fillBox(52,8,n+2,53,11,n+6,Tt.headlight),t.fillBox(52,8,r-6,53,11,r-2,Tt.headlight),t.fillBox(1,9,n+1,2,15,n+3,Tt.tail),t.fillBox(1,9,r-3,2,15,r-1,Tt.tail);for(let a=5;a<20;a++)t.set(1,a,10,12170406);t.fillBox(46,13,r-1,48,16,r+1,2764082),t.fillBox(46,13,0,48,16,n+1,2764082);const s=3.4;for(const a of[11,42])Ge(t,a,r-3,r,s,3.4),Ge(t,a,n,n+3,s,3.4),Ui(t,a,s,3.4,r-1,n,4);return t.scatterWeathering(i,{jitter:.014,grimeHeight:5,grimeStrength:.1,topHighlight:.03}),te(t,{voxelSize:ur,origin:[27,0,10.5]})}function R0(){const i=Jt(Kt+814),t=new Qt(74,34,25),e=15264492,n=14672870,r=1,s=24;t.fillBox(3,5,r+4,71,8,s-4,3027254);for(let o=54;o<73;o++)t.fillBox(o,7,r+1,o+1,27,s-1,e,i,.015);t.fillBox(55,27,r+2,72,28,s-2,se(e,1.03));for(let o=17;o<26;o++)for(let l=r+2;l<s-2;l++)t.set(72,o,l,o>=24?Tt.glassSheen:Tt.glass);for(const o of[s-2,r+1]){for(let l=17;l<26;l++)for(let c=60;c<72;c++){const u=c===65;t.set(c,l,o,u?e:l>=24?Tt.glassSheen:l===23?Tt.glassMid:Tt.glass)}for(let l=8;l<17;l++)t.set(60,l,o,11843772);t.fillBox(62,14,o,64,15,o+1,Tt.trim)}t.fillBox(72,6,r+1,74,10,s-1,3816770),t.fillBox(73,11,r+5,74,15,s-5,4869973),t.fillBox(73,10,r+2,74,13,r+5,Tt.headlight),t.fillBox(73,10,s-5,74,13,s-2,Tt.headlight),t.fillBox(70,18,s-1,72,24,s+1,2764082),t.fillBox(70,18,0,72,24,r+1,2764082);for(let o=1;o<53;o++){const c=o%3===0?se(n,.93):n;t.fillBox(o,9,r,o+1,33,s,c,i,.012)}t.fillBox(1,33,r,53,34,s,se(n,1.03));for(const o of[s-1,r]){for(let l=2;l<52;l++){const c=l%3===0;t.fillBox(l,20,o,l+1,23,o+1,c?se(2844333,.92):2844333),t.fillBox(l,18,o,l+1,20,o+1,c?se(15040815,.92):15040815)}for(const l of[6,26,46])t.fillBox(l,10,o,l+1,11,o+1,Tt.marker)}for(let o=11;o<32;o+=3)t.fillBox(0,o,r+1,1,o+1,s-1,12172994);t.fillBox(0,9,r+1,1,32,r+2,9278361),t.fillBox(0,9,s-2,1,32,s-1,9278361),t.fillBox(0,6,r+2,1,8,r+6,Tt.tail),t.fillBox(0,6,s-6,1,8,s-2,Tt.tail),t.fillBox(0,5,10,1,7,15,Tt.plate),t.fillBox(3,1,r,4,6,r+4,1908514),t.fillBox(3,1,s-4,4,6,s,1908514),t.fillBox(1,4,r+3,3,5,s-3,7041400);const a=4.4;return Ge(t,63,s-3,s,a,4.4),Ge(t,63,r,r+3,a,4.4),Ge(t,14,s-5,s,a,4.4),Ge(t,14,r,r+5,a,4.4),Ui(t,63,a,4.4,s-2,r+1,7),t.scatterWeathering(i,{jitter:.012,grimeHeight:8,grimeStrength:.1,topHighlight:.025}),te(t,{voxelSize:ur,origin:[37,0,12.5]})}function P0(){const i=Jt(Kt+815),t=new Qt(112,34,26),e=15001834,n=1,r=25;for(let a=1;a<111;a++){const o=a<=2||a>=109?1:0;t.fillBox(a,5,n+o,a+1,32,r-o,e,i,.012)}t.fillBox(3,32,n+1,109,33,r-1,se(e,1.03)),t.fillBox(5,33,n+3,107,34,r-3,se(e,1.05));for(const a of[r-1,n]){for(let o=20;o<30;o++)for(let l=6;l<104;l++){const c=(l-6)%12===0||(l-6)%12===1;let u=o>=28?Tt.glassSheen:o>=26?Tt.glassMid:Tt.glass;c&&(u=2764339),t.set(l,o,a,u)}t.fillBox(2,5,a,110,9,a+1,3422786),t.fillBox(2,13,a,110,15,a+1,3108520),t.fillBox(2,15,a,110,16,a+1,14197306);for(const o of[22,40,58,76])for(let l=9;l<13;l++)t.set(o,l,a,11120306)}for(let a=6;a<29;a++)t.set(92,a,r-1,9344411),t.set(101,a,r-1,9344411);for(let a=12;a<28;a++)for(let o=93;o<101;o++)t.set(o,a,r-1,a>=27?Tt.glassSheen:Tt.glass);for(let a=15;a<30;a++)for(let o=n+2;o<r-2;o++)t.set(110,a,o,a>=28?Tt.glassSheen:Tt.glass);t.fillBox(110,30,n+5,111,32,r-5,1711394),t.fillBox(110,30,n+7,111,31,r-7,15774794);for(let a=21;a<29;a++)for(let o=n+3;o<r-3;o++)t.set(1,a,o,Tt.glass);t.fillBox(110,5,n+1,112,9,r-1,3816770),t.fillBox(0,5,n+1,2,9,r-1,3816770),t.fillBox(110,10,n+2,112,13,n+6,Tt.headlight),t.fillBox(110,10,r-6,112,13,r-2,Tt.headlight),t.fillBox(0,10,n+2,1,14,n+5,Tt.tail),t.fillBox(0,10,r-5,1,14,r-2,Tt.tail),t.fillBox(107,20,r-1,109,27,r+1,2764082),t.fillBox(107,20,0,109,27,n+1,2764082);for(const a of[28,70]){t.fillBox(a,33,n+5,a+16,34,r-5,13225682,i,.02);for(let o=a+3;o<a+13;o+=3)t.fillBox(o,33,n+7,o+1,34,r-7,9147033)}const s=4.6;return Ge(t,92,r-3,r,s,4.6),Ge(t,92,n,n+3,s,4.6),Ge(t,22,r-5,r,s,4.6),Ge(t,22,n,n+5,s,4.6),Ui(t,92,s,4.6,r-1,n,5),Ui(t,22,s,4.6,r-1,n,5),t.scatterWeathering(i,{jitter:.01,grimeHeight:7,grimeStrength:.1,topHighlight:.025}),te(t,{voxelSize:ur,origin:[56,0,13]})}const cn=-9.4,tn=-11.1,ul=[{kind:"sedanSilver",relAtZero:-60,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"sedanRed",relAtZero:-48,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"suv",relAtZero:-36,speedMps:34.5,laneZ:cn,lengthM:4.8},{kind:"sedanNavy",relAtZero:-24,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"sedanTeal",relAtZero:-12,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"sedanSilver",relAtZero:-1,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"van",relAtZero:11,speedMps:34.5,laneZ:cn,lengthM:5.4},{kind:"sedanRed",relAtZero:23,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"sedanNavy",relAtZero:35,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"suv",relAtZero:47,speedMps:34.5,laneZ:cn,lengthM:4.8},{kind:"sedanTeal",relAtZero:59,speedMps:34.5,laneZ:cn,lengthM:4.6},{kind:"boxTruck",relAtZero:-60,speedMps:22,laneZ:tn,lengthM:7.4,roofY:3.42},{kind:"suv",relAtZero:-48,speedMps:22,laneZ:tn,lengthM:4.8},{kind:"van",relAtZero:-36,speedMps:22,laneZ:tn,lengthM:5.4},{kind:"coachBus",relAtZero:-21,speedMps:22,laneZ:tn,lengthM:11.2,roofY:3.45},{kind:"sedanSilver",relAtZero:-8,speedMps:22,laneZ:tn,lengthM:4.6},{kind:"boxTruck",relAtZero:3.5,speedMps:22,laneZ:tn,lengthM:7.4,roofY:3.42},{kind:"van",relAtZero:15.5,speedMps:22,laneZ:tn,lengthM:5.4},{kind:"coachBus",relAtZero:28.5,speedMps:22,laneZ:tn,lengthM:11.2,roofY:3.45},{kind:"sedanTeal",relAtZero:41.5,speedMps:22,laneZ:tn,lengthM:4.6},{kind:"boxTruck",relAtZero:52.5,speedMps:22,laneZ:tn,lengthM:7.4,roofY:3.42},{kind:"suv",relAtZero:62.5,speedMps:22,laneZ:tn,lengthM:4.8}],Yi=132;function L0(){const i=new Zr;i.name="MicroVoxelTraffic";const t=new Wo(10146047,9406584,1.24);i.add(t);const e=new ir(16774106,3.15);i.add(e),i.add(e.target);const n=new ir(11918591,.52);n.position.set(-28,16,-24),i.add(n);const r={boxTruck:R0(),sedanSilver:Fr(12370633,Kt+821),sedanNavy:Fr(2243174,Kt+822),sedanRed:Fr(11023404,Kt+823),sedanTeal:Fr(2390652,Kt+824),suv:w0(),van:C0(),coachBus:P0()},s=gn({roughness:.42,metalness:.18}),a=gn({roughness:.62,metalness:.06}),o=new Map;for(const M of ul){const v=o.get(M.kind)??[];v.push(M),o.set(M.kind,v)}const l=new Map,c=new Map,u=new ri({color:329482,transparent:!0,opacity:.36,depthWrite:!1});for(const[M,v]of o){const _=M==="boxTruck"||M==="van"?a:s,A=new Re(r[M].geometry,_,v.length);A.frustumCulled=!1,i.add(A),l.set(M,A);const b=v[0].lengthM,w=new ge(b*.96,1.9);w.rotateX(-Math.PI/2);const L=new Re(w,u,v.length);L.frustumCulled=!1,L.renderOrder=-1,i.add(L),c.set(M,L)}const f=new de;let h=0,p=0;const x=(M,v,_)=>{let A=M.relAtZero+M.speedMps*v-_;return A=((A+Yi/2)%Yi+Yi)%Yi-Yi/2,A},g=(M,v)=>{h=M,p=v;const _=new B(.58,.54,.61).normalize();e.position.set(v+_.x*68,_.y*68,-16+_.z*68),e.target.position.set(v,2.5,-20),e.target.updateMatrixWorld();for(const[A,b]of o){const w=l.get(A),L=c.get(A);b.forEach((E,S)=>{const C=x(E,M,v),H=v+C;f.position.set(H,Vt,E.laneZ),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),w.setMatrixAt(S,f.matrix),f.position.set(H,Vt+.015,E.laneZ),f.updateMatrix(),L.setMatrixAt(S,f.matrix)}),w.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0}},m=(M,v=5.6)=>{let _=null,A=1/0;for(const b of ul){if(b.kind!=="boxTruck"&&b.kind!=="coachBus")continue;const w=p+x(b,h,p),L=b.lengthM*.5,E=Math.max(0,Math.abs(w-M)-L*.65);E<=v&&E<A&&(A=E,_={kind:b.kind,worldX:w,roofY:b.roofY??3.42,z:b.laneZ,halfLength:L,speedMps:b.speedMps})}return _};g(0,0);const d={};return Object.keys(r).forEach(M=>{const v=o.get(M)??[],_=r[M];d[M]={kind:M,voxelSize:_.stats.voxelSize,voxels:_.stats.voxels,triangles:_.stats.triangles,vertices:_.stats.vertices,instances:v.length,speedMps:v[0]?.speedMps??0,laneZ:v[0]?.laneZ??tn}}),{scene:i,stats:d,update:g,getNearbyTallVehicle:m}}function D0(i,t){const e=new De;e.name="CarWindowFrame";const n=new ye({color:1382172,roughness:.86,metalness:.1}),r=new ye({color:724240,roughness:.96}),s=.65,a=ou.degToRad(t.fov),o=Math.tan(a*.5)*s,l=o*t.aspect,c=o*.085,u=new Wt(new ke(l*2.4,c,.12),n);u.position.set(0,-o+c*.36,-s),e.add(u);const f=new Wt(new ke(l*2.4,c*.24,.07),r);f.position.set(0,-o+c*.88,-s+.01),e.add(f);const h=l*.048,p=new Wt(new ke(h,o*2.2,.1),n);p.position.set(-l+h*.28,0,-s),p.rotation.z=-.02,e.add(p);const x=new Wt(new ke(h,o*2.2,.1),n);x.position.set(l-h*.28,0,-s),x.rotation.z=.028,e.add(x);const g=o*.062,m=new Wt(new ke(l*2.4,g,.1),n);m.position.set(0,o-g*.36,-s),e.add(m);const d=new ge(l*.38,o*2.3),M=new ri({color:15135999,transparent:!0,opacity:.022,blending:Os,depthWrite:!1}),v=new Wt(d,M);return v.position.set(-l*.45,.04,-s-.02),v.rotation.z=-.3,e.add(v),i.add(e),e}function I0(i){const t=new De;t.name="StickmanProxy",i.add(t);const e=Hm/1.75;t.scale.setScalar(e);const n=new ye({color:1316638,emissive:658708,roughness:.4,metalness:.25}),r=new ye({color:3490393,emissive:1715268,roughness:.3,metalness:.55}),s=new ye({color:15219500,emissive:6361611,roughness:.48,side:un}),a=(U,N)=>{const I=new De,Z=new Wt(new Jr(U,Math.max(.05,N-U*2),6,8),n);return Z.position.y=-N*.5,I.add(Z),I},o=new De;o.position.y=.92,t.add(o);const l=new De;o.add(l);const c=new Wt(new Jr(.115,.38,6,10),n);c.position.y=.28,l.add(c);const u=new Wt(new lr(.145,14,12),n);u.position.set(.03,.68,0),l.add(u);const f=new Wt(new ke(.13,.04,.15),r);f.position.set(.11,.69,0),l.add(f);const h=new de;h.position.set(-.04,.53,.02),l.add(h);const p=a(.058,.34);p.position.set(0,.48,.16),l.add(p);const x=a(.048,.32);x.position.set(0,-.32,0),p.add(x);const g=a(.058,.34);g.position.set(0,.48,-.16),l.add(g);const m=a(.048,.32);m.position.set(0,-.32,0),g.add(m);const d=a(.072,.46);d.position.set(0,0,.1),o.add(d);const M=a(.058,.46);M.position.set(0,-.44,0),d.add(M);const v=a(.072,.46);v.position.set(0,0,-.1),o.add(v);const _=a(.058,.46);_.position.set(0,-.44,0),v.add(_);const A=12,b=1.95,w=new ge(b,.18,A,1);w.translate(-b*.5,0,0);const L=new Wt(w,s);t.add(L);const E=new B,S=new qt(15219500),C=new qt(6361611),H=new qt(16769366),O=new qt(16750868),Y=new qt(2677247);return{root:t,update:(U,N)=>{t.position.set(N.worldX,N.y,N.z),p.rotation.set(0,0,0),g.rotation.set(0,0,0),x.rotation.set(0,0,0),m.rotation.set(0,0,0),d.rotation.set(0,0,0),v.rotation.set(0,0,0),M.rotation.set(0,0,0),_.rotation.set(0,0,0),o.rotation.set(N.spinPitch,N.spinYaw,N.spinRoll);const I=U*11.5,Z=N.trickAnim;if(Z==="run"){const st=Math.abs(Math.sin(I))*.12;o.position.y=.88+st,l.rotation.z=-.44,d.rotation.z=Math.sin(I)*.98,M.rotation.z=Math.max(0,-Math.cos(I))*-1.25-.12,v.rotation.z=Math.sin(I+Math.PI)*.98,_.rotation.z=Math.max(0,-Math.cos(I+Math.PI))*-1.25-.12,p.rotation.z=Math.sin(I+Math.PI)*.9,x.rotation.z=.72+Math.sin(I+Math.PI)*.25,g.rotation.z=Math.sin(I)*.9,m.rotation.z=.72+Math.sin(I)*.25}else if(Z==="grind_wire"){const st=Math.sin(U*14)*.12;o.position.y=.76,o.rotation.y+=.55,l.rotation.z=-.32+st,d.rotation.z=.55,M.rotation.z=-.95,v.rotation.z=-.45,_.rotation.z=-.65,p.rotation.x=1.15+st,g.rotation.x=-1.15-st,p.rotation.z=.25,g.rotation.z=-.25}else if(Z==="grind_rail"||Z==="grind_vehicle"||Z==="skim")o.position.y=.72,l.rotation.z=-.62,d.rotation.z=.78,M.rotation.z=-1.18,v.rotation.z=-.58,_.rotation.z=-.82,p.rotation.z=-.95,x.rotation.z=.35,g.rotation.z=.65,m.rotation.z=.45;else if(Z==="manual"){const st=Math.sin(U*12)*.14;o.position.y=.88,l.rotation.z=.12+st,d.rotation.z=.28,M.rotation.z=-.42,v.rotation.z=1.05,_.rotation.z=-.35,p.rotation.x=1.25+st,g.rotation.x=-1.25-st,p.rotation.z=.35,g.rotation.z=-.35}else if(Z==="superman")o.position.y=1.02,l.rotation.z=-1.25,d.rotation.z=-1.15,M.rotation.z=-.15,v.rotation.z=-1.05,_.rotation.z=-.2,p.rotation.z=2.65,x.rotation.z=.15,g.rotation.z=2.55,m.rotation.z=.15;else if(Z==="grab")o.position.y=.98,l.rotation.z=-.58,d.rotation.z=1.45,M.rotation.z=-1.65,v.rotation.z=1.2,_.rotation.z=-1.45,p.rotation.z=.95,x.rotation.z=.85,g.rotation.z=-1.15,m.rotation.z=.55;else if(Z==="flip_back"||Z==="flip_front"||Z==="flip_corkscrew"||Z==="flip_kick"||Z==="tuck_roll")o.position.y=.96,l.rotation.z=-.45,d.rotation.z=1.32,M.rotation.z=-1.62,v.rotation.z=1.08,_.rotation.z=-1.42,p.rotation.z=1.25,x.rotation.z=1,g.rotation.z=-.65,m.rotation.z=.9;else if(Z==="special")o.position.y=1.04,l.rotation.z=-.25,d.rotation.z=.85,M.rotation.z=-.55,v.rotation.z=-.75,_.rotation.z=-.35,p.rotation.x=1.1,g.rotation.x=-1.1,p.rotation.z=1.85,g.rotation.z=-1.25;else if(Z==="wipeout"){const st=Math.sin(U*24);l.rotation.z=-.45+st*.4,d.rotation.z=1.25*st,M.rotation.z=-.85,v.rotation.z=-1.25*st,_.rotation.z=-.75,p.rotation.z=2.3+st*.5,x.rotation.z=.4,g.rotation.z=2.3-st*.5,m.rotation.z=.4}else Z==="dive"?(o.position.y=.95,l.rotation.z=-.82,d.rotation.z=-.55,M.rotation.z=-.45,v.rotation.z=-.35,_.rotation.z=-.55,p.rotation.z=-.95,x.rotation.z=.25,g.rotation.z=-.75,m.rotation.z=.35):(o.position.y=.98,l.rotation.z=Z==="launch"?-.25:-.48,d.rotation.z=1.15,M.rotation.z=-1.35,v.rotation.z=-.55,_.rotation.z=-.65,p.rotation.z=1.35,x.rotation.z=.45,g.rotation.z=-.85,m.rotation.z=.55);Z==="special"||N.auraIntensity>.75?(s.color.copy(H),s.emissive.copy(O),r.emissive.setHex(16763200)):N.sparkKind==="electric"?(s.color.copy(S),s.emissive.copy(Y),r.emissive.setHex(4974847)):Z==="grab"?(s.color.lerpColors(S,H,.55),s.emissive.setHex(13920794),r.emissive.setHex(16758861)):(s.color.copy(S),s.emissive.copy(C),r.emissive.setHex(1715268)),t.updateMatrixWorld(!0),h.getWorldPosition(E),t.worldToLocal(E),L.position.copy(E);const nt=w.attributes.position,$=Z==="special"?26:18;for(let st=0;st<nt.count;st++){const lt=nt.getX(st),G=Math.min(1,Math.max(0,-lt/b)),J=Math.sin(U*$-G*6.8)*.14*G,et=Math.cos(U*($*.72)-G*5.2)*.08*G,j=st<A+1?.09:-.09;nt.setY(st,j+J),nt.setZ(st,et)}nt.needsUpdate=!0,w.computeVertexNormals()}}}function U0(i){const t=new De;t.name="TrickVfxSystem",i.add(t);const e=16,n=new ke(.46,.048,.048),r=new ri({color:16770180,transparent:!0,opacity:.95}),s=[];for(let g=0;g<e;g++){const m=new Wt(n,r);m.visible=!1,t.add(m),s.push(m)}const a=[],o=new Go(.45,.68,28);for(let g=0;g<4;g++){const m=new ri({color:8319999,transparent:!0,opacity:0,side:un,depthWrite:!1}),d=new Wt(o,m);d.visible=!1,t.add(d),a.push({mesh:d,age:99,maxAge:.42})}let l=0,c=0;const u=10,f=new ke(.55,.11,.06),h=new ri({color:16769126,transparent:!0,opacity:0,depthWrite:!1}),p=[];for(let g=0;g<u;g++){const m=new Wt(f,h);m.visible=!1,t.add(m),p.push(m)}return{group:t,update:(g,m,d)=>{if(d.burstCount!==c){c=d.burstCount;const _=a[l];l=(l+1)%a.length,_.age=0,_.maxAge=d.trickAnim==="special"?.62:.38,_.mesh.position.set(d.worldX,d.y+.95,d.z+.12),_.mesh.scale.setScalar(.5),_.mesh.material.color.setHex(d.burstColor),_.mesh.visible=!0}for(const _ of a)if(_.age<_.maxAge){_.age+=Math.max(g,.008);const A=Math.min(1,_.age/_.maxAge),b=_.mesh.material;_.mesh.scale.setScalar(.55+A*(d.trickAnim==="special"?4.2:2.5)),b.opacity=(1-A)*.92,_.mesh.visible=A<1}else _.mesh.visible=!1;const M=d.sparkKind!=="none";M&&(d.sparkKind==="electric"?r.color.setHex(8976383):d.sparkKind==="gold"?r.color.setHex(16770652):r.color.setHex(16755002));for(let _=0;_<e;_++){const A=s[_];if(A.visible=M,!M)continue;const b=(m*(d.sparkKind==="electric"?13:9)+_*.19)%1,w=d.sparkKind==="electric"?Math.sin(m*28+_*2.1)*.45+.25:b*.85+Math.sin(_*1.9)*.18;A.position.set(d.worldX-b*2.4-.15,d.y+.08+w,d.z+Math.cos(_*2.3+m*14)*.22),A.rotation.z=d.sparkKind==="electric"?Math.sin(m*30+_)*.8:-.35+b*.6;const L=1.15-b*.8;A.scale.set(L*1.3,L,L)}const v=d.auraIntensity>.25||d.trickAnim==="flip_back"||d.trickAnim==="flip_front"||d.trickAnim==="flip_corkscrew"||d.trickAnim==="flip_kick"||d.trickAnim==="superman"||d.trickAnim==="special";h.color.setHex(d.auraColor),h.opacity=v?Math.max(.55,d.auraIntensity*.88):0;for(let _=0;_<u;_++){const A=p[_];if(A.visible=v,!v)continue;const b=(_+1)/u;A.position.set(d.worldX-b*3.4,d.y+1.05+Math.sin(m*18-b*5)*.18*b,d.z-.06);const w=1.1-b*.78;A.scale.set(w,w,1)}}}}const N0=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,B0=`
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform sampler2D tTrafficColor;
  uniform sampler2D tTrafficDepth;
  uniform float uHasTraffic;
  uniform float uNear;
  uniform float uFar;
  uniform float uBlurStrength;
  varying vec2 vUv;

  float linearizeDepth(float d) {
    float z = d * 2.0 - 1.0;
    return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
  }

  float blurRadiusForDepth(float linearD) {
    // Photo 3 optical falloff:
    // - Concrete barrier & road (d = 3.5..5.5m): strong horizontal shutter streak
    // - Grassy embankment, delineator posts & bushes (d = 6..11m): visible speed streak
    // - Utility poles / lattice towers (d = 12..19m): crisp with whisper of motion
    // - Suburban rooftops (d >= 24m) & distant mountains (d >= 200m): 100% razor sharp
    float norm = clamp((15.0 - linearD) / 11.2, 0.0, 1.0);
    return norm * norm * uBlurStrength;
  }

  vec4 sampleBlurredWorld(vec2 uv, out float outCenterD) {
    float centerD = linearizeDepth(texture2D(tDepth, uv).r);
    outCenterD = centerD;
    float centerBlur = blurRadiusForDepth(centerD);
    vec4 centerCol = texture2D(tColor, uv);

    // Probe horizontal neighbors to detect fast-moving thin foreground objects
    // (like delineator posts or bushes) passing in front of crisp background
    float maxLocalBlur = centerBlur;
    for (int p = -3; p <= 3; p++) {
      if (p == 0) continue;
      vec2 pUv = vec2(clamp(uv.x + float(p) * (uBlurStrength * 0.22), 0.001, 0.999), uv.y);
      float pD = linearizeDepth(texture2D(tDepth, pUv).r);
      if (pD < centerD - 0.5) {
        maxLocalBlur = max(maxLocalBlur, blurRadiusForDepth(pD));
      }
    }

    if (maxLocalBlur <= 0.0006) {
      return centerCol;
    }

    vec4 accum = centerCol * 0.85;
    float totalW = 0.85;

    const int HALF_TAPS = 18;
    for (int i = -HALF_TAPS; i <= HALF_TAPS; i++) {
      if (i == 0) continue;
      float fi = float(i) / float(HALF_TAPS);
      float offset = fi * maxLocalBlur;
      vec2 tapUv = vec2(clamp(uv.x + offset, 0.001, 0.999), uv.y);
      float tapD = linearizeDepth(texture2D(tDepth, tapUv).r);
      float tapBlur = blurRadiusForDepth(tapD);

      float w = 0.0;
      if (abs(tapD - centerD) < 2.2) {
        w = 1.0 - abs(fi) * 0.35;
      } else if (tapD < centerD && abs(offset) <= tapBlur * 1.05) {
        w = (1.0 - abs(fi) * 0.25) * 0.95;
      } else if (centerBlur > 0.002 && tapD > centerD) {
        w = (1.0 - abs(fi) * 0.45) * 0.42;
      }

      if (w > 0.0) {
        accum += texture2D(tColor, tapUv) * w;
        totalW += w;
      }
    }

    return accum / max(totalW, 0.0001);
  }

  void main() {
    float worldD = 0.0;
    vec4 finalCol = sampleBlurredWorld(vUv, worldD);

    // Composite crisp passing traffic with exact depth-buffer occlusion against
    // the near concrete barrier (z = -4.2m), W-beam guardrail, and delineator posts!
    if (uHasTraffic > 0.5) {
      vec4 trafficCol = texture2D(tTrafficColor, vUv);
      if (trafficCol.a > 0.005) {
        float trafficD = linearizeDepth(texture2D(tTrafficDepth, vUv).r);
        // Only draw vehicle pixels that are genuinely in front of world geometry
        // (e.g., behind barrier: worldD ~ 4.2m < trafficD ~ 9.4m -> occluded cleanly!)
        if (trafficD < worldD + 0.03) {
          finalCol.rgb = mix(finalCol.rgb, trafficCol.rgb, trafficCol.a);
        }
      }
    }

    gl_FragColor = vec4(finalCol.rgb, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function F0(i,t){const e=Math.max(1,i),n=Math.max(1,t),r=new Kr(e,n);r.type=Rn,r.format=kn;const s=new Pn(e,n,{minFilter:He,magFilter:He,format:Ke,type:dn,depthBuffer:!0,depthTexture:r}),a=new Kr(e,n);a.type=Rn,a.format=kn;const o=new Pn(e,n,{minFilter:He,magFilter:He,format:Ke,type:dn,depthBuffer:!0,depthTexture:a}),l=new Zr,c=new Xo(-1,1,1,-1,0,1),u=new xn({vertexShader:N0,fragmentShader:B0,uniforms:{tColor:{value:s.texture},tDepth:{value:s.depthTexture},tTrafficColor:{value:o.texture},tTrafficDepth:{value:o.depthTexture},uHasTraffic:{value:0},uNear:{value:.2},uFar:{value:550},uBlurStrength:{value:.115}},depthTest:!1,depthWrite:!1}),f=new Wt(new ge(2,2),u);l.add(f);const h=(g,m)=>{const d=Math.max(1,g),M=Math.max(1,m);s.setSize(d,M),o.setSize(d,M)},p=new qt;return{target:s,trafficTarget:o,resize:h,render:(g,m,d,M,v=.115,_)=>{if(u.uniforms.uNear.value=M.near,u.uniforms.uFar.value=M.far,u.uniforms.uBlurStrength.value=v,g.setRenderTarget(s),g.autoClear=!0,g.render(m,M),_){g.getClearColor(p);const A=g.getClearAlpha();g.setRenderTarget(o),g.setClearColor(0,0),g.autoClear=!0,g.clear(!0,!0,!1),g.render(_,M),g.setClearColor(p,A),u.uniforms.uHasTraffic.value=1}else u.uniforms.uHasTraffic.value=0;g.setRenderTarget(null),g.autoClear=!0,g.render(l,c),g.autoClear=!1,g.clearDepth(),g.render(d,M),g.autoClear=!0}}}const Or=["guardrail","powerline","rooftop"],fl=-26.5,O0=.25,qi=1.4,Fs=1.8,z0=.25,Jn=.28,k0=58;function H0(){let i="powerline",t=ce.powerline.z,e=ce.powerline.z,n=ce.powerline.surfaceY,r=0,s=-.35,a=-.35,o=!0,l=!1,c=!1,u="wire",f=0,h=0,p=0,x=null,g=0,m=0,d=0,M=0,v=Jn,_="run",A=0,b=.45,w=0,L=0,E=0,S=0,C=0,H=0,O=0,Y=16765276,V=!1,U=0,N=null,I=0,Z=!1,nt=0,$=0,st="neutral",lt="neutral",G=0;const J=new Set,et={jump:0,grind:0,flip:0,style:0};let j=[],it=0,Et=0,dt=0,k=0,ut=0,gt=0,P=null,zt=null;const Ht=()=>st!=="neutral"?st:G>0?lt:"neutral",Ot=(ot,ct)=>ot==="powerline"?$r(ct):ot==="rooftop"?ce.rooftop.surfaceY+.12*Math.sin(ct*.22):ce.guardrail.surfaceY,_t=(ot,ct,Ct=1,Rt=14,St=8319999)=>{j.push(ot),j.length>6&&j.shift(),it+=ct,Et=Math.max(1,Et+Ct),d=qi,ut=Math.min(100,ut+Rt),O++,Y=St},ue=()=>{if(Et<=0||it<=0){j=[],it=0,Et=0;return}const ot=Math.round(it*Et);dt+=ot,ot>k&&(k=ot),P={text:Et>=4?"SICK COMBO BANKED!":"COMBO BANKED!",points:ot,timer:1.55},j=[],it=0,Et=0,d=0},Dt=(ot,ct)=>{V||(V=!0,U=0,I=1,$=Math.max(0,Math.floor(ct)),N=ot==="powerline"?"WIRE ENDED — FELL OFF!":"ROOF GAP — FELL OFF!",Z=Et>0&&it>0,j=[],it=0,Et=0,d=0,g=0,P=null,o=!1,c=!1,x=null,p=0,r=Math.min(r,-3.5),E=-2.8,_="wipeout",A=0,b=1.2,O++,Y=16729139)},R=ot=>{if(V)return;const ct=Or.indexOf(i),Ct=Math.max(0,Math.min(Or.length-1,ct+ot));Ct!==ct&&(i=Or[Ct],e=ce[i].z,x=null,p=0,v=Jn,o&&(o=!1,c=!1,g=0,r=Math.max(r,7.6),_="vault",A=0,b=.42))},y=(ot,ct)=>{if(et.jump=0,V)return;const Ct=m>0&&Et>0;if(ct&&(o||c||n<=ct.roofY+2.4)){const Rt=ct.kind==="coachBus";o=!1,c=!1,g=0,x=null,p=0,l=!1,n=Math.max(n,ct.roofY+.15),e=ct.z,r=12.6,_="launch",A=0,b=.55,_t(Rt?"BUS ROOF VAULT":"TRUCK ROOF VAULT",Rt?800:600,1,20,16755259);return}if(o||c||g>0){o=!1,c=!1,g=0,x=null,p=0,l=!1,r=Ct?12:11.2,_=Ct?"launch":"vault",A=0,b=.48,Ct?_t("REVERT HOP",250,1,12,7272370):_t("OLLIE VAULT",150,1,8,10283263),m=0;return}l||(l=!0,r=Math.max(r+4.5,9.2),_="launch",A=0,b=.42,_t("DOUBLE VAULT",200,1,10,8319999))},W=(ot,ct)=>{if(et.grind=0,V)return;if(ct){const St=ct.kind==="coachBus";x=ct,p=1.05,e=ct.z,n=ct.roofY,r=0,o=!0,c=!0,u="vehicle",g=0,l=!1,v=Jn,_="grind_vehicle",A=0,b=.9,_t(St?"BUS SURF":"TRUCK ROOF GRIND",St?800:600,1,22,16751150);return}let Ct="guardrail",Rt=1/0;for(const St of Or){if(!Us(ot,St))continue;const D=Ot(St,ot),pt=Math.abs(ce[St].z-t),K=Math.abs(D-n),tt=pt*.45+K*1.1;tt<Rt&&(Rt=tt,Ct=St)}i=Ct,e=ce[i].z,n=Ot(i,ot),r=0,o=!0,c=!0,g=0,l=!1,x=null,p=0,v=Jn,i==="powerline"?(u="wire",_="grind_wire",_t("WIRE SURF",350,1,15,7271423)):i==="guardrail"?(u="rail",_="grind_rail",_t("50-50 RAIL",300,1,14,16756285)):(u="roof",_="grind_rail",_t("ROOF RIDGE GRIND",300,1,14,16762967)),A=0,b=.9},rt=()=>{if(et.flip=0,V)return;const ot=Ht();if(!o&&!c){r=Math.max(r,3.8),A=0,b=.52,ot==="up"?(_="flip_back",_t("SKY BACKFLIP",450,1,16,14712575)):ot==="down"?(_="flip_front",_t("FRONT SOMERSAULT",450,1,16,16744118)):ot==="left"?(_="flip_corkscrew",_t("360 CORKSCREW",500,1,18,8319999)):ot==="right"?(_="superman",_t("SUPERMAN DIVE",500,1,18,16758861)):(_="flip_kick",_t("KICKFLIP SPIN",350,1,14,13077503));return}c=!1,g=Fs,_="manual",A=0,b=Fs,_t("MANUAL SLIDE",250,1,12,10287044)},at=ot=>{if(et.style=0,!V){if(ut>=100){ut=0,w=.95,L=.045,E=3.2,_="special",A=0,b=.95,o?(o=!1,c=!1,g=0,r=11.8):r=Math.max(r,6.2),i==="powerline"?_t("⚡ LIGHTNING WIRE-SURF",2e3,3,0,16770142):ot||i==="guardrail"?_t("🔥 CONVOY SUPER-VAULT",2200,3,0,16749624):_t("✨ HORIZON CORKSCREW",2500,3,0,16770142);return}if(!o&&!c){_="grab",A=0,b=.65,_t("SCARF GRAB",300,1,14,16766297);return}g=Math.max(g,1.2),_="manual",A=0,b=.7,_t("TAILWHIP POSE",250,1,12,16766297)}};return{pressButton:ot=>{J.add(ot),et[ot]=O0},releaseButton:ot=>{J.delete(ot)},setDirection:ot=>{st=ot,ot!=="neutral"&&(lt=ot,G=.22)},tapDirection:ot=>{V||(lt=ot,G=.22,ot==="up"?R(1):ot==="down"?R(-1):(ot==="left"||ot==="right")&&(c?(f=(f+1)%3,_t(["WIRE SURF","50-50 RAIL","SPARK SKIM"][f],200,1,10,u==="wire"?7271423:16758861)):a=ot==="left"?-1.15:.85))},step:(ot,ct,Ct,Rt)=>{const St=Math.min(Math.max(ot,.001),.05);if(nt=Ct+s,V)return U+=St,I=Math.max(0,I-St*2.1),E=Math.min(0,E+St*4.5),r+=fl*1.15*St,n=Math.max(-7.5,n+r*St),S+=St*13.5,C+=St*9.8,H+=St*7.2,{worldX:Ct+s,xOffset:s,y:n,z:t,track:i,action:"dive",airborne:!0,phase:Math.min(1,U/.9),trickAnim:"wipeout",trickPhase:Math.min(1,U/.9),spinPitch:S,spinRoll:C,spinYaw:H,sparkKind:"none",auraIntensity:0,auraColor:16729139,burstCount:O,burstColor:Y,onVehicleRoof:!1};zt=Rt?Rt.kind==="coachBus"?"BUS ROOF READY [J / SPACE]":"TRUCK ROOF READY [J / SPACE]":null,L>0&&(L=Math.max(0,L-St));const D=_==="grab"&&J.has("style")&&!o?.78:1,pt=L>0?St*.15:St*D;for(const we of["jump","grind","flip","style"])et[we]>0&&(et[we]=Math.max(0,et[we]-St));G>0&&(G=Math.max(0,G-St)),m>0&&(m=Math.max(0,m-St)),M>0&&(M=Math.max(0,M-St)),w>0&&(w=Math.max(0,w-St)),E>0&&(E=Math.max(0,E-St*4.5)),E<0&&(E=Math.min(0,E+St*4.5)),P&&(P.timer-=St,P.timer<=0&&(P=null)),st==="left"?a=-1.1:st==="right"?a=.85:a+=(-.3-a)*Math.min(1,St*2.5),s+=(a-s)*Math.min(1,St*7.5);const K=Ct+s;nt=K,et.style>0&&at(Rt),et.grind>0&&W(K,Rt),et.jump>0&&y(K,Rt),et.flip>0&&rt(),_==="grab"&&J.has("style")&&!o&&(gt+=260*St,gt>=30&&(it+=Math.floor(gt),gt%=30,ut=Math.min(100,ut+1.8)),d=qi),c&&u==="vehicle"&&(p-=St,Rt&&p>0?(x=Rt,e=Rt.z,n=Rt.roofY):(c=!1,o=!1,x=null,r=8.4,e=ce[i].z,_="vault",A=0,b=.45)),c&&(h+=190*St,h>=25&&(it+=Math.floor(h),h%=25,ut=Math.min(100,ut+1.4)),d=qi),g>0&&(g-=St,d=Math.max(d,.9),g<=0&&(g=0,o&&!c&&(_="run"))),t+=(e-t)*Math.min(1,St*11.5);const tt=x!==null||Us(K,i),xt=x?x.roofY:Ot(i,K);if(o)tt?(v=Jn,n=xt,r=0):(v-=St,n=xt,r=0,v<=0&&Dt(i,Ct));else if(r+=fl*pt,n>6.8&&r>0&&(r*=Math.max(.25,1-(n-6.8)*.45)),n=Math.min(8.1,n+r*pt),n<=xt&&r<=0)if(tt){n=xt;const rn=(_==="flip_back"||_==="flip_front"||_==="flip_corkscrew"||_==="superman")&&A<b*.6;r=0,o=!0,l=!1,v=Jn,m=z0,rn?(M=.28,_="tuck_roll",A=0,b=.28):!c&&g<=0&&(_="run")}else(n<=xt-1.15||n<=.25)&&Dt(i,Ct);!V&&Et>0&&(!o||c||g>0||m>0?d=qi:(d-=St,d<=0&&ue())),A+=pt;const mt=Math.min(1,b>0?A/b:1);S=0,C=0,H=0,_==="flip_back"?S=-mt*Math.PI*2:_==="flip_front"?S=mt*Math.PI*2:_==="flip_kick"?(H=mt*Math.PI*2,C=Math.sin(mt*Math.PI)*.55):_==="flip_corkscrew"?(S=-mt*Math.PI*2,H=mt*Math.PI*2):_==="special"?(S=-mt*Math.PI*4,H=mt*Math.PI*2):_==="tuck_roll"&&(S=mt*Math.PI*2),!o&&A>=b&&_!=="grab"&&_!=="special"&&_!=="wipeout"&&(_=r>0?"vault":"dive"),o&&M<=0&&!c&&g<=0&&_==="tuck_roll"&&(_="run");let Ft="none";w>0?Ft="gold":c?Ft=u==="wire"?"electric":"fire":o&&i==="powerline"&&Qi(K)?Ft="electric":o&&i==="guardrail"&&g>0&&(Ft="fire");const pe=w>0?1:_==="grab"?.65:ut>=100?.55:Et>=3?.35:0,be=w>0||ut>=100?16769098:Ft==="electric"?6483199:16747325,re=o?c?"skim":"run":r>=0?"vault":"dive";return{worldX:K,xOffset:s,y:n,z:t,track:i,action:re,airborne:!o,phase:mt,trickAnim:_,trickPhase:mt,spinPitch:S,spinRoll:C,spinYaw:H,sparkKind:Ft,auraIntensity:pe,auraColor:be,burstCount:O,burstColor:Y,onVehicleRoof:x!==null}},fromAutopilot:(ot,ct)=>{nt=ot.worldX,zt=ct?ct.kind==="coachBus"?"BUS ROOF READY [J / SPACE]":"TRUCK ROOF READY [J / SPACE]":null;let Ct=ot.track,Rt=ot.y,St=ot.z,D=ot.action;return Us(ot.worldX,Ct)||(Ct=tr(ot.worldX)?"rooftop":"guardrail",St=ce[Ct].z,Rt=Ot(Ct,ot.worldX),D=Ct==="guardrail"?"skim":"run"),i=Ct,{...ot,track:Ct,y:Rt,z:St,action:D,trickAnim:D,trickPhase:0,spinPitch:0,spinRoll:0,spinYaw:0,sparkKind:D==="skim"?"fire":Ct==="powerline"&&D==="run"?"electric":"none",auraIntensity:D==="launch"?.45:0,auraColor:16769098,burstCount:O,burstColor:Y,onVehicleRoof:!1}},getHud:()=>{const ot=Xm(nt),ct=ol(nt,"powerline"),Ct=ol(nt,"rooftop"),Rt=D=>D.gapActive?"gap":D.endingSoon?"warning":"active";let St=null;if(!V&&!x&&(i==="powerline"||i==="rooftop")){const D=i==="powerline"?ct:Ct;if(D.endingSoon&&D.metersLeft<=k0){const pt=Math.max(1,Math.ceil(D.metersLeft));St={text:`⚠ ${i==="powerline"?"WIRE":"ROOF"} ENDS IN ${pt}m — SHIFT TRACK!`,metersLeft:pt,urgent:pt<=25}}else D.gapActive&&(St={text:`⚠ ${i==="powerline"?"NO WIRE":"NO ROOF"} — SHIFT NOW!`,metersLeft:0,urgent:!0})}return{activeTricks:[...j],basePoints:it,multiplier:Et,currentTotal:Math.round(it*Math.max(1,Et)),score:dt,bestCombo:k,specialMeter:ut,specialReady:ut>=100,specialActive:w>0,graceRatio:Et>0?Math.max(0,Math.min(1,d/qi)):0,manualActive:g>0,manualRatio:Math.max(0,Math.min(1,g/Fs)),bankedBanner:P?{text:P.text,points:P.points,alpha:Math.min(1,P.timer/.45)}:null,nearbyVehicleLabel:zt,trackLabel:c&&u==="vehicle"?"VEHICLE ROOF":ce[i].label,zoneId:ot.id,zoneLabel:ot.label,zoneColor:ot.accentColor,distanceM:V?$:Math.max(0,Math.floor(nt)),trackStatus:{powerline:Rt(ct),rooftop:Rt(Ct),guardrail:"active"},hazardBanner:St,wipedOut:V,wipeoutReason:N,wipeoutFlashAlpha:I,comboLostOnWipeout:Z}},getFovKick:()=>E,isWipedOut:()=>V,reset:()=>{i="powerline",t=ce.powerline.z,e=ce.powerline.z,n=ce.powerline.surfaceY,r=0,s=-.35,a=-.35,o=!0,l=!1,c=!1,x=null,p=0,g=0,m=0,d=0,M=0,v=Jn,_="run",A=0,w=0,L=0,S=0,C=0,H=0,j=[],it=0,Et=0,dt=0,k=0,ut=0,P=null,E=0,V=!1,U=0,N=null,I=0,Z=!1,nt=0,$=0;for(const ot of["jump","grind","flip","style"])et[ot]=0}}}function G0(i){const{engine:t,isAutopilot:e,setAutopilot:n,onRetry:r}=i,s=document.getElementById("mode-toggle"),a=document.getElementById("hud-score-val"),o=document.getElementById("hud-best-val"),l=document.getElementById("combo-ticker"),c=document.getElementById("combo-chain"),u=document.getElementById("combo-math"),f=document.getElementById("combo-grace-fill"),h=document.getElementById("banked-banner"),p=document.getElementById("vehicle-cue"),x=document.getElementById("special-fill"),g=document.getElementById("special-label"),m=document.querySelector('[data-action="style"]'),d=document.getElementById("zone-badge"),M=document.getElementById("hud-dist"),v=document.getElementById("pill-wire"),_=document.getElementById("pill-roof"),A=document.getElementById("pill-rail"),b=document.getElementById("hazard-banner"),w=document.getElementById("wipeout-flash"),L=document.getElementById("wipeout-overlay"),E=document.getElementById("wipeout-reason"),S=document.getElementById("wipeout-combo-lost"),C=document.getElementById("wipeout-dist"),H=document.getElementById("wipeout-score"),O=document.getElementById("wipeout-best"),Y=document.getElementById("wipeout-retry-btn"),V=new Set,U=()=>{e()&&n(!1)},N=()=>{const k=["up","down","left","right"];let ut="neutral";for(const gt of k)if(V.has(gt)){ut=gt;break}t.setDirection(ut)},I=(k,ut)=>{k&&k.classList.toggle("is-pressed",ut)},Z=()=>{n(!e())};s?.addEventListener("click",Z);const nt=k=>{k.preventDefault(),t.isWipedOut()&&(U(),r())};Y?.addEventListener("click",nt),L?.addEventListener("click",nt);const $=Array.from(document.querySelectorAll("[data-dir]")),st=[];for(const k of $){const ut=k.dataset.dir,gt=zt=>{zt.preventDefault(),U(),V.add(ut),t.tapDirection(ut),N(),I(k,!0)},P=zt=>{zt.preventDefault(),V.delete(ut),N(),I(k,!1)};k.addEventListener("pointerdown",gt),k.addEventListener("pointerup",P),k.addEventListener("pointercancel",P),k.addEventListener("pointerleave",P),st.push(()=>{k.removeEventListener("pointerdown",gt),k.removeEventListener("pointerup",P),k.removeEventListener("pointercancel",P),k.removeEventListener("pointerleave",P)})}const lt=Array.from(document.querySelectorAll("[data-action]"));for(const k of lt){const ut=k.dataset.action,gt=zt=>{if(zt.preventDefault(),U(),t.isWipedOut()&&ut==="jump"){r();return}t.pressButton(ut),I(k,!0)},P=zt=>{zt.preventDefault(),t.releaseButton(ut),I(k,!1)};k.addEventListener("pointerdown",gt),k.addEventListener("pointerup",P),k.addEventListener("pointercancel",P),k.addEventListener("pointerleave",P),st.push(()=>{k.removeEventListener("pointerdown",gt),k.removeEventListener("pointerup",P),k.removeEventListener("pointercancel",P),k.removeEventListener("pointerleave",P)})}const G={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},J={Space:"jump",KeyJ:"grind",KeyK:"flip",KeyL:"style"},et=k=>{if(k.repeat)return;if(t.isWipedOut()&&(k.code==="Space"||k.code==="Enter")){k.preventDefault(),U(),r();return}const ut=G[k.code];if(ut){k.preventDefault(),U(),V.add(ut),t.tapDirection(ut),N(),I(document.querySelector(`[data-dir="${ut}"]`),!0);return}const gt=J[k.code];gt&&(k.preventDefault(),U(),t.pressButton(gt),I(document.querySelector(`[data-action="${gt}"]`),!0))},j=k=>{const ut=G[k.code];if(ut){V.delete(ut),N(),I(document.querySelector(`[data-dir="${ut}"]`),!1);return}const gt=J[k.code];gt&&(t.releaseButton(gt),I(document.querySelector(`[data-action="${gt}"]`),!1))};window.addEventListener("keydown",et),window.addEventListener("keyup",j);const it=(k,ut)=>{k&&(k.classList.toggle("is-active",ut==="active"),k.classList.toggle("is-warning",ut==="warning"),k.classList.toggle("is-gap",ut==="gap"))};return{updateHud:(k,ut)=>{if(s&&(s.textContent=ut?"AUTO":"PLAY",s.classList.toggle("is-auto",ut)),a&&(a.textContent=k.score.toLocaleString()),o&&(o.textContent=k.bestCombo.toLocaleString()),d&&(d.textContent=k.zoneLabel,d.style.borderColor=k.zoneColor,d.style.color=k.zoneColor),M&&(M.textContent=`${k.distanceM}m`),it(v,k.trackStatus.powerline),it(_,k.trackStatus.rooftop),it(A,k.trackStatus.guardrail),b&&(k.hazardBanner&&!ut&&!k.wipedOut?(b.textContent=k.hazardBanner.text,b.classList.add("is-visible"),b.classList.toggle("is-urgent",k.hazardBanner.urgent)):b.classList.remove("is-visible","is-urgent")),w&&(w.style.opacity=String(k.wipeoutFlashAlpha)),L){const P=k.wipedOut&&!ut;L.classList.toggle("is-visible",P),P&&(E&&(E.textContent=k.wipeoutReason??"FELL OFF TRACK!"),S&&S.classList.toggle("is-visible",k.comboLostOnWipeout),C&&(C.textContent=`${k.distanceM}m`),H&&(H.textContent=k.score.toLocaleString()),O&&(O.textContent=k.bestCombo.toLocaleString()))}const gt=k.multiplier>0&&k.basePoints>0&&!k.wipedOut;if(l&&(l.classList.toggle("is-active",gt),l.classList.toggle("is-special",k.specialActive)),c&&gt&&(c.textContent=k.activeTricks.join("  +  ")),u&&gt&&(u.textContent=`${k.basePoints.toLocaleString()} × ${k.multiplier}`),f){const P=k.manualActive?k.manualRatio:k.graceRatio;f.style.transform=`scaleX(${Math.max(0,Math.min(1,P))})`,f.classList.toggle("is-manual",k.manualActive)}h&&(k.bankedBanner&&!k.wipedOut?(h.textContent=`+${k.bankedBanner.points.toLocaleString()} BANKED!`,h.style.opacity=String(k.bankedBanner.alpha),h.classList.add("is-visible")):(h.classList.remove("is-visible"),h.style.opacity="0")),p&&(k.nearbyVehicleLabel&&!ut&&!k.wipedOut?(p.textContent=k.nearbyVehicleLabel,p.classList.add("is-visible")):p.classList.remove("is-visible")),x&&(x.style.width=`${Math.round(k.specialMeter)}%`,x.classList.toggle("is-ready",k.specialReady)),g&&(g.textContent=k.specialReady?"⚡ SPECIAL READY! [L]":`SPECIAL ${Math.round(k.specialMeter)}%`,g.classList.toggle("is-ready",k.specialReady)),m&&m.classList.toggle("is-special-ready",k.specialReady)},destroy:()=>{s?.removeEventListener("click",Z),Y?.removeEventListener("click",nt),L?.removeEventListener("click",nt),window.removeEventListener("keydown",et),window.removeEventListener("keyup",j);for(const k of st)k()}}}async function V0(i){const t=new URLSearchParams(window.location.search),e=t.get("capture")==="1";let n=t.get("autopilot")==="1";const r=i.parentElement,s=Math.max(1,r.clientWidth||540),a=Math.max(1,r.clientHeight||634),o=new km({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});o.setPixelRatio(e?1:Math.min(window.devicePixelRatio||1,2)),o.setSize(s,a,!1),o.toneMapping=ml,o.toneMappingExposure=1.12,o.outputColorSpace=Ze,o.shadowMap.enabled=!0,o.shadowMap.type=dl;const l=o.getContext(),u=typeof WebGL2RenderingContext<"u"&&l instanceof WebGL2RenderingContext?"webgl2":"webgl1";console.log(`[render] backend=${u}`);const f=new Zr,h=new Zr,p=new Wo(9356799,8157808,1.15);h.add(p);const x=new ir(16773848,2.35);x.position.set(18,22,16),h.add(x);const g=new en(qe.fov,s/a,qe.near,qe.far),m=Wm(f),d=t0(f),M=r0(f),v=u0(f),_=y0(f),A=A0(f),b=L0(),w=I0(h),L=U0(h),E=D0(h,g),S=H0();let C=()=>st(0,1/60);const H=G0({engine:S,isAutopilot:()=>n,setAutopilot:J=>{n=J,H.updateHud(S.getHud(),n)},onRetry:()=>{C()}}),O=F0(Math.floor(s*o.getPixelRatio()),Math.floor(a*o.getPixelRatio())),Y=document.getElementById("hud-track"),V=document.getElementById("hud-time"),U=document.getElementById("hud-speed");U&&(U.textContent=`${Math.round(Ei*3.6)} km/h`);let N=0,I=S.fromAutopilot(rl(0),null),Z=0,nt=0;const $=()=>({highway:d.stats,powerlines:M.stats,suburbs:v.stats,landmarks:_.stats,foliage:A.stats,traffic:b.stats,drawCalls:Z,trianglesRendered:nt}),st=(J,et=1/60,j=!0)=>{N=Math.max(0,J);const it=N*Ei,Et=Math.sin(N*Math.PI*2*qe.suspensionFreqHz)*qe.suspensionAmpY+Math.sin(N*Math.PI*2*6.3)*(qe.suspensionAmpY*.35);m.update(it),d.update(it),M.update(it,N),v.update(it,N),_.update(it,N),A.update(it),b.update(N,it);const dt=b.getNearbyTallVehicle(it);I=n?S.fromAutopilot(rl(N),dt):S.step(et,N,it,dt);const k=qe.fov+S.getFovKick();Math.abs(g.fov-k)>.01&&(g.fov=k,g.updateProjectionMatrix()),g.position.set(it+qe.pos[0],qe.pos[1]+Et,qe.pos[2]),g.lookAt(it+qe.lookAt[0],qe.lookAt[1]+Et*.5,qe.lookAt[2]),g.updateMatrixWorld(),E.position.copy(g.position),E.quaternion.copy(g.quaternion),w.update(N,I),L.update(et,N,I),x.position.set(it+20,24,18),x.target.position.set(it,2,-12),x.target.updateMatrixWorld();const ut=S.getHud();return Y&&(Y.textContent=n?I.track.toUpperCase():ut.trackLabel),V&&(V.textContent=`${N.toFixed(2)}s`),H.updateHud(ut,n),j&&(o.info.reset(),O.render(o,f,h,g,.115,b.scene),Z=o.info.render.calls,nt=o.info.render.triangles),{section:il,t:N,carX:it,speedMps:Ei,autopilot:n,backend:u,voxelMetrics:$(),pose:I,combo:ut}},lt=()=>{const J=Math.max(1,r.clientWidth||540),et=Math.max(1,r.clientHeight||634);g.aspect=J/et,g.updateProjectionMatrix(),o.setSize(J,et,!1);const j=o.getPixelRatio();O.resize(Math.floor(J*j),Math.floor(et*j)),st(N,1/60)};window.addEventListener("resize",lt);const G={advanceTo(J){return st(J,1/60)},step(J=1,et=1/60){const j=Math.max(1,Math.floor(J));let it=st(N+et,et,j===1);for(let Et=1;Et<j;Et++)it=st(N+et,et,Et===j-1);return it},getState(){return{section:il,t:N,carX:N*Ei,speedMps:Ei,autopilot:n,backend:u,voxelMetrics:$(),pose:I,combo:S.getHud()}},setAutopilot(J){n=J,H.updateHud(S.getHud(),n)},restartRun(){return S.reset(),N=0,st(0,1/60)}};if(C=()=>G.restartRun(),window.__game=G,window.G={step:(J=1,et=1/60)=>G.step(J,et),upd:(J=1/60)=>G.step(1,J),state:()=>G.getState()},st(0,1/60),!e){let J=performance.now();const et=j=>{const it=Math.min((j-J)/1e3,.05);J=j,st(N+it,it),requestAnimationFrame(et)};requestAnimationFrame(et)}return G}const jl=document.getElementById("game-canvas");if(!jl)throw new Error("Missing #game-canvas element");V0(jl);
