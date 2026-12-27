(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vo="174",lc=0,fa=1,cc=2,Sl=1,yl=2,Un=3,On=0,Ge=1,Sn=2,Kn=0,Ii=1,to=2,ha=3,da=4,uc=5,li=100,fc=101,hc=102,dc=103,pc=104,mc=200,gc=201,_c=202,xc=203,eo=204,no=205,vc=206,Mc=207,Sc=208,yc=209,Ec=210,Tc=211,bc=212,Ac=213,wc=214,io=0,ro=1,so=2,Ni=3,oo=4,ao=5,lo=6,co=7,El=0,Rc=1,Cc=2,Jn=0,Pc=1,Lc=2,Dc=3,Tl=4,Ic=5,Uc=6,Nc=7,bl=300,Bi=301,Fi=302,uo=303,fo=304,us=306,ho=1e3,ui=1001,po=1002,nn=1003,Bc=1004,Tr=1005,qe=1006,xs=1007,fi=1008,vn=1009,Al=1010,wl=1011,fr=1012,Wo=1013,zn=1014,yn=1015,pr=1016,Xo=1017,Yo=1018,Oi=1020,Rl=35902,Cl=1021,Pl=1022,en=1023,Ll=1024,Dl=1025,$n=1026,zi=1027,qo=1028,Zo=1029,Il=1030,Ko=1031,Jo=1033,$r=33776,jr=33777,Qr=33778,ts=33779,mo=35840,go=35841,_o=35842,xo=35843,vo=36196,Mo=37492,So=37496,yo=37808,Eo=37809,To=37810,bo=37811,Ao=37812,wo=37813,Ro=37814,Co=37815,Po=37816,Lo=37817,Do=37818,Io=37819,Uo=37820,No=37821,es=36492,Bo=36494,Fo=36495,Ul=36283,Oo=36284,zo=36285,ko=36286,Fc=3200,Oc=3201,Nl=0,zc=1,Zn="",tn="srgb",ki="srgb-linear",is="linear",_e="srgb",mi=7680,pa=519,kc=512,Hc=513,Gc=514,Bl=515,Vc=516,Wc=517,Xc=518,Yc=519,ma=35044,ga="300 es",Bn=2e3,rs=2001;class Vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _a=1234567;const or=Math.PI/180,hr=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function $o(i,t){return(i%t+t)%t}function qc(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Zc(i,t,e){return i!==t?(e-i)/(t-i):0}function ar(i,t,e){return(1-e)*i+e*t}function Kc(i,t,e,n){return ar(i,t,1-Math.exp(-e*n))}function Jc(i,t=1){return t-Math.abs($o(i,t*2)-t)}function $c(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function jc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qc(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tu(i,t){return i+Math.random()*(t-i)}function eu(i){return i*(.5-Math.random())}function nu(i){i!==void 0&&(_a=i);let t=_a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function iu(i){return i*or}function ru(i){return i*hr}function su(i){return(i&i-1)===0&&i!==0}function ou(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lu(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),f=s((t-n)/2),h=a((t-n)/2),p=s((n-t)/2),x=a((n-t)/2);switch(r){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const cu={DEG2RAD:or,RAD2DEG:hr,generateUUID:Wi,clamp:Qt,euclideanModulo:$o,mapLinear:qc,inverseLerp:Zc,lerp:ar,damp:Kc,pingpong:Jc,smoothstep:$c,smootherstep:jc,randInt:Qc,randFloat:tu,randFloatSpread:eu,seededRandom:nu,degToRad:iu,radToDeg:ru,isPowerOfTwo:su,ceilPowerOfTwo:ou,floorPowerOfTwo:au,setQuaternionFromProperEuler:lu,normalize:ze,denormalize:Pi};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,r,s,a,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],g=r[0],m=r[3],d=r[6],E=r[1],v=r[4],_=r[7],A=r[2],b=r[5],C=r[8];return s[0]=a*g+o*E+l*A,s[3]=a*m+o*v+l*b,s[6]=a*d+o*_+l*C,s[1]=c*g+u*E+f*A,s[4]=c*m+u*v+f*b,s[7]=c*d+u*_+f*C,s[2]=h*g+p*E+x*A,s[5]=h*m+p*v+x*b,s[8]=h*d+p*_+x*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*s,p=c*s-a*l,x=e*f+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=f*g,t[1]=(r*c-u*n)*g,t[2]=(o*n-r*a)*g,t[3]=h*g,t[4]=(u*e-r*l)*g,t[5]=(r*s-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vs.makeScale(t,e)),this}rotate(t){return this.premultiply(vs.makeRotation(-t)),this}translate(t,e){return this.premultiply(vs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vs=new Jt;function Fl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){const i=ss("canvas");return i.style.display="block",i}const xa={};function si(i){i in xa||(xa[i]=!0,console.warn(i))}function fu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function hu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function du(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const va=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ma=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pu(){const i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_e&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zn?is:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:t,whitePoint:n,transfer:is,toXYZ:va,fromXYZ:Ma,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:va,fromXYZ:Ma,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const pe=pu();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gi;class mu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gi===void 0&&(gi=ss("canvas")),gi.width=t.width,gi.height=t.height;const n=gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ss("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gu=0;class jo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ms(r[a].image)):s.push(Ms(r[a]))}else s=Ms(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ms(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _u=0;class Ve extends Vi{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=ui,r=ui,s=qe,a=fi,o=en,l=vn,c=Ve.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Wi(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=bl;Ve.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,r=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(p+1)/2,A=(d+1)/2,b=(u+h)/4,C=(f+g)/4,R=(x+m)/4;return v>_&&v>A?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=b/n,s=C/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=R/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=C/s,r=R/s),this.set(n,r,s,e),this}let E=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(f-g)/E,this.z=(h-u)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xu extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ve(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new jo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ol extends Ve{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends Ve{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3];const h=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==h||c!==p||u!==x){let m=1-o;const d=l*h+c*p+u*x+f*g,E=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const A=Math.sqrt(v),b=Math.atan2(A,d*E);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A}const _=o*E;if(l=l*m+h*_,c=c*m+p*_,u=u*m+x*_,f=f*m+g*_,m===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],h=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-o*p,t[e+2]=c*x+u*p+o*h-l*f,t[e+3]=u*x-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),h=l(n/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ss.copy(this).projectOnVector(t),this.sub(Ss)}reflect(t){return this.sub(Ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ss=new O,Sa=new mr;class di{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ki),Ar.subVectors(this.max,Ki),_i.subVectors(t.a,Ki),xi.subVectors(t.b,Ki),vi.subVectors(t.c,Ki),Hn.subVectors(xi,_i),Gn.subVectors(vi,xi),Qn.subVectors(_i,vi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-Qn.z,Qn.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,Qn.z,0,-Qn.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-Qn.y,Qn.x,0];return!ys(e,_i,xi,vi,Ar)||(e=[1,0,0,0,1,0,0,0,1],!ys(e,_i,xi,vi,Ar))?!1:(wr.crossVectors(Hn,Gn),e=[wr.x,wr.y,wr.z],ys(e,_i,xi,vi,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new O,new O,new O,new O,new O,new O,new O,new O],dn=new O,br=new di,_i=new O,xi=new O,vi=new O,Hn=new O,Gn=new O,Qn=new O,Ki=new O,Ar=new O,wr=new O,ti=new O;function ys(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ti.fromArray(i,s);const o=r.x*Math.abs(ti.x)+r.y*Math.abs(ti.y)+r.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),u=n.dot(ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Mu=new di,Ji=new O,Es=new O;class gr{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Mu.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ji.subVectors(t,this.center);const e=Ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ji,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Es.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ji.copy(t.center).add(Es)),this.expandByPoint(Ji.copy(t.center).sub(Es))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new O,Ts=new O,Rr=new O,Vn=new O,bs=new O,Cr=new O,As=new O;class Su{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ts.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Ts);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),o=Vn.dot(this.direction),l=-Vn.dot(Rr),c=Vn.lengthSq(),u=Math.abs(1-a*a);let f,h,p,x;if(u>0)if(f=a*l-o,h=a*o-l,x=s*u,f>=0)if(h>=-x)if(h<=x){const g=1/u;f*=g,h*=g,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ts).addScaledVector(Rr,h),p}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),r=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,r,s){bs.subVectors(e,t),Cr.subVectors(n,t),As.crossVectors(bs,Cr);let a=this.direction.dot(As),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,t);const l=o*this.direction.dot(Cr.crossVectors(Vn,Cr));if(l<0)return null;const c=o*this.direction.dot(bs.cross(Vn));if(c<0||l+c>a)return null;const u=-o*Vn.dot(As);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,r,s,a,o,l,c,u,f,h,p,x,g,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,f,h,p,x,g,m)}set(t,e,n,r,s,a,o,l,c,u,f,h,p,x,g,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Mi.setFromMatrixColumn(t,0).length(),s=1/Mi.setFromMatrixColumn(t,1).length(),a=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const h=a*u,p=a*f,x=o*u,g=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-g*c,e[9]=-o*l,e[2]=g-h*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,p=l*f,x=c*u,g=c*f;e[0]=h+g*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=g+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,p=l*f,x=c*u,g=c*f;e[0]=h-g*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=g-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,p=a*f,x=o*u,g=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*u,e[4]=g-h*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-g*f}else if(t.order==="XZY"){const h=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+g,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,Eu)}lookAt(t,e,n){const r=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Wn.crossVectors(n,$e),Wn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Wn.crossVectors(n,$e)),Wn.normalize(),Pr.crossVectors($e,Wn),r[0]=Wn.x,r[4]=Pr.x,r[8]=$e.x,r[1]=Wn.y,r[5]=Pr.y,r[9]=$e.y,r[2]=Wn.z,r[6]=Pr.z,r[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],E=n[3],v=n[7],_=n[11],A=n[15],b=r[0],C=r[4],R=r[8],S=r[12],M=r[1],w=r[5],k=r[9],B=r[13],Y=r[2],W=r[6],D=r[10],N=r[14],I=r[3],q=r[7],st=r[11],Q=r[15];return s[0]=a*b+o*M+l*Y+c*I,s[4]=a*C+o*w+l*W+c*q,s[8]=a*R+o*k+l*D+c*st,s[12]=a*S+o*B+l*N+c*Q,s[1]=u*b+f*M+h*Y+p*I,s[5]=u*C+f*w+h*W+p*q,s[9]=u*R+f*k+h*D+p*st,s[13]=u*S+f*B+h*N+p*Q,s[2]=x*b+g*M+m*Y+d*I,s[6]=x*C+g*w+m*W+d*q,s[10]=x*R+g*k+m*D+d*st,s[14]=x*S+g*B+m*N+d*Q,s[3]=E*b+v*M+_*Y+A*I,s[7]=E*C+v*w+_*W+A*q,s[11]=E*R+v*k+_*D+A*st,s[15]=E*S+v*B+_*N+A*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],g=t[7],m=t[11],d=t[15];return x*(+s*l*f-r*c*f-s*o*h+n*c*h+r*o*p-n*l*p)+g*(+e*l*p-e*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+e*c*f-e*o*p-s*a*f+n*a*p+s*o*u-n*c*u)+d*(-r*o*u-e*l*f+e*o*h+r*a*f-n*a*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],g=t[13],m=t[14],d=t[15],E=f*m*c-g*h*c+g*l*p-o*m*p-f*l*d+o*h*d,v=x*h*c-u*m*c-x*l*p+a*m*p+u*l*d-a*h*d,_=u*g*c-x*f*c+x*o*p-a*g*p-u*o*d+a*f*d,A=x*f*l-u*g*l-x*o*h+a*g*h+u*o*m-a*f*m,b=e*E+n*v+r*_+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=E*C,t[1]=(g*h*s-f*m*s-g*r*p+n*m*p+f*r*d-n*h*d)*C,t[2]=(o*m*s-g*l*s+g*r*c-n*m*c-o*r*d+n*l*d)*C,t[3]=(f*l*s-o*h*s-f*r*c+n*h*c+o*r*p-n*l*p)*C,t[4]=v*C,t[5]=(u*m*s-x*h*s+x*r*p-e*m*p-u*r*d+e*h*d)*C,t[6]=(x*l*s-a*m*s-x*r*c+e*m*c+a*r*d-e*l*d)*C,t[7]=(a*h*s-u*l*s+u*r*c-e*h*c-a*r*p+e*l*p)*C,t[8]=_*C,t[9]=(x*f*s-u*g*s-x*n*p+e*g*p+u*n*d-e*f*d)*C,t[10]=(a*g*s-x*o*s+x*n*c-e*g*c-a*n*d+e*o*d)*C,t[11]=(u*o*s-a*f*s-u*n*c+e*f*c+a*n*p-e*o*p)*C,t[12]=A*C,t[13]=(u*g*r-x*f*r+x*n*h-e*g*h-u*n*m+e*f*m)*C,t[14]=(x*o*r-a*g*r-x*n*l+e*g*l+a*n*m-e*o*m)*C,t[15]=(a*f*r-u*o*r+u*n*l-e*f*l-a*n*h+e*o*h)*C,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,f=o+o,h=s*c,p=s*u,x=s*f,g=a*u,m=a*f,d=o*f,E=l*c,v=l*u,_=l*f,A=n.x,b=n.y,C=n.z;return r[0]=(1-(g+d))*A,r[1]=(p+_)*A,r[2]=(x-v)*A,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(h+d))*b,r[6]=(m+E)*b,r[7]=0,r[8]=(x+v)*C,r[9]=(m-E)*C,r[10]=(1-(h+g))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Mi.set(r[0],r[1],r[2]).length();const a=Mi.set(r[4],r[5],r[6]).length(),o=Mi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],pn.copy(this);const c=1/s,u=1/a,f=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Bn){const l=this.elements,c=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r);let p,x;if(o===Bn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===rs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Bn){const l=this.elements,c=1/(e-t),u=1/(n-r),f=1/(a-s),h=(e+t)*c,p=(n+r)*u;let x,g;if(o===Bn)x=(a+s)*f,g=-2*f;else if(o===rs)x=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new O,pn=new xe,yu=new O(0,0,0),Eu=new O(1,1,1),Wn=new O,Pr=new O,$e=new O,ya=new xe,Ea=new mr;class Tn{constructor(t=0,e=0,n=0,r=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ya.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ya,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ea.setFromEuler(this),this.setFromQuaternion(Ea,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class zl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tu=0;const Ta=new O,Si=new mr,Pn=new xe,Lr=new O,$i=new O,bu=new O,Au=new mr,ba=new O(1,0,0),Aa=new O(0,1,0),wa=new O(0,0,1),Ra={type:"added"},wu={type:"removed"},yi={type:"childadded",child:null},ws={type:"childremoved",child:null};class Se extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new O,e=new Tn,n=new mr,r=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xe},normalMatrix:{value:new Jt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(ba,t)}rotateY(t){return this.rotateOnAxis(Aa,t)}rotateZ(t){return this.rotateOnAxis(wa,t)}translateOnAxis(t,e){return Ta.copy(t).applyQuaternion(this.quaternion),this.position.add(Ta.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ba,t)}translateY(t){return this.translateOnAxis(Aa,t)}translateZ(t){return this.translateOnAxis(wa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt($i,Lr,this.up):Pn.lookAt(Lr,$i,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),Si.setFromRotationMatrix(Pn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ra),yi.child=t,this.dispatchEvent(yi),yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),ws.child=t,this.dispatchEvent(ws),ws.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ra),yi.child=t,this.dispatchEvent(yi),yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Se.DEFAULT_UP=new O(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new O,Ln=new O,Rs=new O,Dn=new O,Ei=new O,Ti=new O,Ca=new O,Cs=new O,Ps=new O,Ls=new O,Ds=new be,Is=new be,Us=new be;class _n{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),mn.subVectors(t,e),r.cross(mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){mn.subVectors(r,e),Ln.subVectors(n,e),Rs.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Ln),l=mn.dot(Rs),c=Ln.dot(Ln),u=Ln.dot(Rs),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-o*u)*h,x=(a*u-o*l)*h;return s.set(1-p-x,x,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ds.setScalar(0),Is.setScalar(0),Us.setScalar(0),Ds.fromBufferAttribute(t,e),Is.fromBufferAttribute(t,n),Us.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ds,s.x),a.addScaledVector(Is,s.y),a.addScaledVector(Us,s.z),a}static isFrontFacing(t,e,n,r){return mn.subVectors(n,e),Ln.subVectors(t,e),mn.cross(Ln).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),mn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Ei.subVectors(r,n),Ti.subVectors(s,n),Cs.subVectors(t,n);const l=Ei.dot(Cs),c=Ti.dot(Cs);if(l<=0&&c<=0)return e.copy(n);Ps.subVectors(t,r);const u=Ei.dot(Ps),f=Ti.dot(Ps);if(u>=0&&f<=u)return e.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Ei,a);Ls.subVectors(t,s);const p=Ei.dot(Ls),x=Ti.dot(Ls);if(x>=0&&p<=x)return e.copy(s);const g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ti,o);const m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Ca.subVectors(s,r),o=(f-u)/(f-u+(p-x)),e.copy(r).addScaledVector(Ca,o);const d=1/(m+g+h);return a=g*d,o=h*d,e.copy(n).addScaledVector(Ei,a).addScaledVector(Ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ns(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=pe.workingColorSpace){if(t=$o(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ns(a,s,t+1/3),this.g=Ns(a,s,t),this.b=Ns(a,s,t-1/3)}return pe.toWorkingColorSpace(this,r),this}setStyle(t,e=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return pe.fromWorkingColorSpace(Be.copy(this),t),Math.round(Qt(Be.r*255,0,255))*65536+Math.round(Qt(Be.g*255,0,255))*256+Math.round(Qt(Be.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,r=Be.g,s=Be.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=tn){pe.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,r=Be.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Dr);const n=ar(Xn.h,Dr.h,e),r=ar(Xn.s,Dr.s,e),s=ar(Xn.l,Dr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new jt;jt.NAMES=kl;let Ru=0;class _r extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Ii,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=no,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hi extends _r{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new O,Ir=new It;let Cu=0;class xn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),r=ze(r,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ma&&(t.usage=this.usage),t}}class Hl extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gl extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pu=0;const on=new xe,Bs=new Se,bi=new O,je=new di,ji=new di,Ie=new O;class un extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fl(t)?Gl:Hl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Bs.lookAt(t),Bs.updateMatrix(),this.applyMatrix4(Bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];je.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ji.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(je.min,ji.min),je.expandByPoint(Ie),Ie.addVectors(je.max,ji.max),je.expandByPoint(Ie)):(je.expandByPoint(ji.min),je.expandByPoint(ji.max))}je.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ie.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ie));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ie.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(t,c),Ie.add(bi)),r=Math.max(r,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new O,l[R]=new O;const c=new O,u=new O,f=new O,h=new It,p=new It,x=new It,g=new O,m=new O;function d(R,S,M){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(h),x.sub(h);const w=1/(p.x*x.y-x.x*p.y);isFinite(w)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(w),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(w),o[R].add(g),o[S].add(g),o[M].add(g),l[R].add(m),l[S].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,S=E.length;R<S;++R){const M=E[R],w=M.start,k=M.count;for(let B=w,Y=w+k;B<Y;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new O,_=new O,A=new O,b=new O;function C(R){A.fromBufferAttribute(r,R),b.copy(A);const S=o[R];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(b,S);const w=_.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,w)}for(let R=0,S=E.length;R<S;++R){const M=E[R],w=M.start,k=M.count;for(let B=w,Y=w+k;B<Y;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let h=0,p=t.count;h<p;h+=3){const x=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new xn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pa=new xe,ei=new Su,Ur=new gr,La=new O,Nr=new O,Br=new O,Fr=new O,Fs=new O,Or=new O,Da=new O,zr=new O;class Kt extends Se{constructor(t=new un,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Or.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(Fs.fromBufferAttribute(f,t),a?Or.addScaledVector(Fs,u):Or.addScaledVector(Fs.sub(e),u))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),ei.copy(t.ray).recast(t.near),!(Ur.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ur,La)===null||ei.origin.distanceToSquared(La)>(t.far-t.near)**2))&&(Pa.copy(s).invert(),ei.copy(t.ray).applyMatrix4(Pa),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){const m=h[x],d=a[m.materialIndex],E=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,A=v;_<A;_+=3){const b=o.getX(_),C=o.getX(_+1),R=o.getX(_+2);r=kr(this,d,t,n,c,u,f,b,C,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const E=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);r=kr(this,a,t,n,c,u,f,E,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){const m=h[x],d=a[m.materialIndex],E=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,A=v;_<A;_+=3){const b=_,C=_+1,R=_+2;r=kr(this,d,t,n,c,u,f,b,C,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){const E=m,v=m+1,_=m+2;r=kr(this,a,t,n,c,u,f,E,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Lu(i,t,e,n,r,s,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===On,o),l===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:i}}function kr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Nr),i.getVertexPosition(l,Br),i.getVertexPosition(c,Fr);const u=Lu(i,t,e,n,Nr,Br,Fr,Da);if(u){const f=new O;_n.getBarycoord(Da,Nr,Br,Fr,f),r&&(u.uv=_n.getInterpolatedAttribute(r,o,l,c,f,new It)),s&&(u.uv1=_n.getInterpolatedAttribute(s,o,l,c,f,new It)),a&&(u.normal=_n.getInterpolatedAttribute(a,o,l,c,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new O,materialIndex:0};_n.getNormal(Nr,Br,Fr,h.normal),u.face=h,u.barycoord=f}return u}class Ye extends un{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2));function x(g,m,d,E,v,_,A,b,C,R,S){const M=_/C,w=A/R,k=_/2,B=A/2,Y=b/2,W=C+1,D=R+1;let N=0,I=0;const q=new O;for(let st=0;st<D;st++){const Q=st*w-B;for(let it=0;it<W;it++){const ct=it*M-k;q[g]=ct*E,q[m]=Q*v,q[d]=Y,c.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[d]=b>0?1:-1,u.push(q.x,q.y,q.z),f.push(it/C),f.push(1-st/R),N+=1}}for(let st=0;st<R;st++)for(let Q=0;Q<C;Q++){const it=h+Q+W*st,ct=h+Q+W*(st+1),G=h+(Q+1)+W*(st+1),j=h+(Q+1)+W*st;l.push(it,ct,j),l.push(ct,G,j),I+=6}o.addGroup(p,I,S),p+=I,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function ke(i){const t={};for(let e=0;e<i.length;e++){const n=Hi(i[e]);for(const r in n)t[r]=n[r]}return t}function Du(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Iu={clone:Hi,merge:ke};var Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends _r{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=Du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wl extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new O,Ia=new It,Ua=new It;class cn extends Wl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Ia,Ua),e.subVectors(Ua,Ia)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ai=-90,wi=1;class Bu extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(Ai,wi,t,e);r.layers=this.layers,this.add(r);const s=new cn(Ai,wi,t,e);s.layers=this.layers,this.add(s);const a=new cn(Ai,wi,t,e);a.layers=this.layers,this.add(a);const o=new cn(Ai,wi,t,e);o.layers=this.layers,this.add(o);const l=new cn(Ai,wi,t,e);l.layers=this.layers,this.add(l);const c=new cn(Ai,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Xl extends Ve{constructor(t,e,n,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Bi,super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fu extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Xl(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ye(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Kn});s.uniforms.tEquirect.value=e;const a=new Kt(r,s),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=qe),new Bu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Fe extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ou={type:"move"};class Os{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Qo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new Qo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class os extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zu extends Ve{constructor(t=null,e=1,n=1,r,s,a,o,l,c=nn,u=nn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Na extends xn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ri=new xe,Ba=new xe,Hr=[],Fa=new di,ku=new xe,Qi=new Kt,tr=new gr;class Ue extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ku)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),Fa.copy(t.boundingBox).applyMatrix4(Ri),this.boundingBox.union(Fa)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),tr.copy(t.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Qi.geometry=this.geometry,Qi.material=this.material,Qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ri),Ba.multiplyMatrices(n,Ri),Qi.matrixWorld=Ba,Qi.raycast(t,Hr);for(let a=0,o=Hr.length;a<o;a++){const l=Hr[a];l.instanceId=s,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zu(new Float32Array(r*this.count),r,this.count,qo,yn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zs=new O,Hu=new O,Gu=new Jt;class oi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=zs.subVectors(n,e).cross(Hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(zs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gu.getNormalMatrix(t),r=this.coplanarPoint(zs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new gr,Gr=new O;class ta{constructor(t=new oi,e=new oi,n=new oi,r=new oi,s=new oi,a=new oi){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],p=r[8],x=r[9],g=r[10],m=r[11],d=r[12],E=r[13],v=r[14],_=r[15];if(n[0].setComponents(l-s,h-c,m-p,_-d).normalize(),n[1].setComponents(l+s,h+c,m+p,_+d).normalize(),n[2].setComponents(l+a,h+u,m+x,_+E).normalize(),n[3].setComponents(l-a,h-u,m-x,_-E).normalize(),n[4].setComponents(l-o,h-f,m-g,_-v).normalize(),e===Bn)n[5].setComponents(l+o,h+f,m+g,_+v).normalize();else if(e===rs)n[5].setComponents(o,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Gr.x=r.normal.x>0?t.max.x:t.min.x,Gr.y=r.normal.y>0?t.max.y:t.min.y,Gr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class as extends Ve{constructor(t,e,n,r,s,a,o,l,c,u=$n){if(u!==$n&&u!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$n&&(n=zn),n===void 0&&u===zi&&(n=Oi),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(a-u)/h;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new It:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,r=[],s=[],a=[],o=new O,l=new xe;for(let p=0;p<=t;p++){const x=p/t;r[p]=this.getTangentAt(x,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Qt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Qt(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ea extends An{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vu extends ea{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function na(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,p*=u,r(a,o,h,p)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const Vr=new O,ks=new na,Hs=new na,Gs=new na;class Yl extends An{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new O){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Vr.subVectors(r[0],r[1]).add(r[0]),c=Vr);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Vr.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),ks.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,g,m),Hs.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,g,m),Gs.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(ks.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Hs.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Gs.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(ks.calc(l),Hs.calc(l),Gs.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oa(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Wu(i,t){const e=1-i;return e*e*t}function Xu(i,t){return 2*(1-i)*i*t}function Yu(i,t){return i*i*t}function lr(i,t,e,n){return Wu(i,t)+Xu(i,e)+Yu(i,n)}function qu(i,t){const e=1-i;return e*e*e*t}function Zu(i,t){const e=1-i;return 3*e*e*i*t}function Ku(i,t){return 3*(1-i)*i*i*t}function Ju(i,t){return i*i*i*t}function cr(i,t,e,n,r){return qu(i,t)+Zu(i,e)+Ku(i,n)+Ju(i,r)}class ql extends An{constructor(t=new It,e=new It,n=new It,r=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new It){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(cr(t,r.x,s.x,a.x,o.x),cr(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $u extends An{constructor(t=new O,e=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new O){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(cr(t,r.x,s.x,a.x,o.x),cr(t,r.y,s.y,a.y,o.y),cr(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zl extends An{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends An{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends An{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(lr(t,r.x,s.x,a.x),lr(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends An{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(lr(t,r.x,s.x,a.x),lr(t,r.y,s.y,a.y),lr(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(Oa(o,l.x,c.x,u.x,f.x),Oa(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new It().fromArray(r))}return this}}var Ho=Object.freeze({__proto__:null,ArcCurve:Vu,CatmullRomCurve3:Yl,CubicBezierCurve:ql,CubicBezierCurve3:$u,EllipseCurve:ea,LineCurve:Zl,LineCurve3:ju,QuadraticBezierCurve:Kl,QuadraticBezierCurve3:Jl,SplineCurve:$l});class Qu extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ho[r.type]().fromJSON(r))}return this}}class tf extends Qu{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zl(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Kl(this.currentPoint.clone(),new It(t,e),new It(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new ql(this.currentPoint.clone(),new It(t,e),new It(n,r),new It(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new ea(t,e,n,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ia extends un{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Qt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/e,f=new O,h=new It,p=new O,x=new O,g=new O;let m=0,d=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[E+1].x-t[E].x,d=t[E+1].y-t[E].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let E=0;E<=e;E++){const v=n+E*u*r,_=Math.sin(v),A=Math.cos(v);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*_,f.y=t[b].y,f.z=t[b].x*A,a.push(f.x,f.y,f.z),h.x=E/e,h.y=b/(t.length-1),o.push(h.x,h.y);const C=l[3*b+0]*_,R=l[3*b+1],S=l[3*b+0]*A;c.push(C,R,S)}}for(let E=0;E<e;E++)for(let v=0;v<t.length-1;v++){const _=v+E*t.length,A=_,b=_+t.length,C=_+t.length+1,R=_+1;s.push(A,b,R),s.push(C,R,b)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.points,t.segments,t.phiStart,t.phiLength)}}class ls extends ia{constructor(t=1,e=1,n=4,r=8){const s=new tf;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:r}}static fromJSON(t){return new ls(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ee extends un{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=t/o,h=e/l,p=[],x=[],g=[],m=[];for(let d=0;d<u;d++){const E=d*h-a;for(let v=0;v<c;v++){const _=v*f-s;x.push(_,-E,0),g.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){const v=E+c*d,_=E+c*(d+1),A=E+1+c*(d+1),b=E+1+c*d;p.push(v,_,b),p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new Ae(x,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}class ra extends un{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/r,p=new O,x=new It;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){const d=s+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=h}for(let g=0;g<r;g++){const m=g*(n+1);for(let d=0;d<n;d++){const E=d+m,v=E,_=E+n+1,A=E+n+2,b=E+1;o.push(v,_,b),o.push(_,A,b)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xr extends un{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new O,h=new O,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){const E=[],v=d/n;let _=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const b=A/e;f.x=-t*Math.cos(r+b*s)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(r+b*s)*Math.sin(a+v*o),x.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),m.push(b+_,1-v),E.push(c++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){const v=u[d][E+1],_=u[d][E],A=u[d+1][E],b=u[d+1][E+1];(d!==0||a>0)&&p.push(v,_,b),(d!==n-1||l<Math.PI)&&p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new Ae(x,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sa extends un{constructor(t=new Jl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,l=new O,c=new It;let u=new O;const f=[],h=[],p=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(p,2));function g(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),E(),d()}function m(v){u=t.getPointAt(v/e,u);const _=a.normals[v],A=a.binormals[v];for(let b=0;b<=r;b++){const C=b/r*Math.PI*2,R=Math.sin(C),S=-Math.cos(C);l.x=S*_.x+R*A.x,l.y=S*_.y+R*A.y,l.z=S*_.z+R*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=e;v++)for(let _=1;_<=r;_++){const A=(r+1)*(v-1)+(_-1),b=(r+1)*v+(_-1),C=(r+1)*v+_,R=(r+1)*(v-1)+_;x.push(A,b,R),x.push(b,C,R)}}function E(){for(let v=0;v<=e;v++)for(let _=0;_<=r;_++)c.x=v/e,c.y=_/r,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sa(new Ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Re extends _r{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ef extends _r{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nf extends _r{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class jl extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class oa extends jl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vs=new xe,za=new O,ka=new O;class rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;za.setFromMatrixPosition(t.matrixWorld),e.position.copy(za),ka.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ka),e.updateMatrixWorld(),Vs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class aa extends Wl{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sf extends rf{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dr extends jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new sf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class of extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Ha(i,t,e,n){const r=af(n);switch(e){case Cl:return i*t;case Ll:return i*t;case Dl:return i*t*2;case qo:return i*t/r.components*r.byteLength;case Zo:return i*t/r.components*r.byteLength;case Il:return i*t*2/r.components*r.byteLength;case Ko:return i*t*2/r.components*r.byteLength;case Pl:return i*t*3/r.components*r.byteLength;case en:return i*t*4/r.components*r.byteLength;case Jo:return i*t*4/r.components*r.byteLength;case $r:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(t,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(t,8)/2;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case es:case Bo:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function af(i){switch(i){case vn:case Al:return{byteLength:1,components:1};case fr:case wl:case pr:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case zn:case Wo:case yn:return{byteLength:4,components:1};case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ql(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function lf(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){const x=f[h],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,f[h]=g)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){const g=f[p];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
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
#endif`,gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Df=`#define PI 3.141592653589793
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
} // validated`,If=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,th=`uniform bool receiveShadow;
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
#endif`,eh=`#ifdef USE_ENVMAP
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
#endif`,nh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ih=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oh=`PhysicalMaterial material;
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
#endif`,ah=`struct PhysicalMaterial {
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
}`,lh=`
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
#endif`,ch=`#if defined( RE_IndirectDiffuse )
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
#endif`,uh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ph=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_h=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xh=`#if defined( USE_POINTS_UV )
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
#endif`,vh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Th=`#ifdef USE_MORPHTARGETS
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
#endif`,bh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ah=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ch=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ph=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lh=`#ifdef USE_NORMALMAP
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
#endif`,Dh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ih=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qh=`float getShadowMask() {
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
}`,Zh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kh=`#ifdef USE_SKINNING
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
#endif`,Jh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$h=`#ifdef USE_SKINNING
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
#endif`,jh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ed=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nd=`#ifdef USE_TRANSMISSION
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
#endif`,id=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ld=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pd=`#include <common>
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
}`,md=`#if DEPTH_PACKING == 3200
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
}`,gd=`#define DISTANCE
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
}`,_d=`#define DISTANCE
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Md=`uniform float scale;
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
}`,Sd=`uniform vec3 diffuse;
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
}`,yd=`#include <common>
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Td=`#define LAMBERT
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
}`,bd=`#define LAMBERT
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
}`,Ad=`#define MATCAP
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
}`,wd=`#define MATCAP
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
}`,Rd=`#define NORMAL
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
}`,Cd=`#define NORMAL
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
}`,Pd=`#define PHONG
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
}`,Ld=`#define PHONG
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
}`,Dd=`#define STANDARD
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
}`,Id=`#define STANDARD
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
}`,Ud=`#define TOON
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
}`,Nd=`#define TOON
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
}`,Bd=`uniform float size;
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
}`,Fd=`uniform vec3 diffuse;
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
}`,Od=`#include <common>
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
}`,zd=`uniform vec3 color;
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
}`,kd=`uniform float rotation;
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
}`,Hd=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:cf,alphahash_pars_fragment:uf,alphamap_fragment:ff,alphamap_pars_fragment:hf,alphatest_fragment:df,alphatest_pars_fragment:pf,aomap_fragment:mf,aomap_pars_fragment:gf,batching_pars_vertex:_f,batching_vertex:xf,begin_vertex:vf,beginnormal_vertex:Mf,bsdfs:Sf,iridescence_fragment:yf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Af,clipping_planes_vertex:wf,color_fragment:Rf,color_pars_fragment:Cf,color_pars_vertex:Pf,color_vertex:Lf,common:Df,cube_uv_reflection_fragment:If,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Nf,displacementmap_vertex:Bf,emissivemap_fragment:Ff,emissivemap_pars_fragment:Of,colorspace_fragment:zf,colorspace_pars_fragment:kf,envmap_fragment:Hf,envmap_common_pars_fragment:Gf,envmap_pars_fragment:Vf,envmap_pars_vertex:Wf,envmap_physical_pars_fragment:eh,envmap_vertex:Xf,fog_vertex:Yf,fog_pars_vertex:qf,fog_fragment:Zf,fog_pars_fragment:Kf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:$f,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Qf,lights_pars_begin:th,lights_toon_fragment:nh,lights_toon_pars_fragment:ih,lights_phong_fragment:rh,lights_phong_pars_fragment:sh,lights_physical_fragment:oh,lights_physical_pars_fragment:ah,lights_fragment_begin:lh,lights_fragment_maps:ch,lights_fragment_end:uh,logdepthbuf_fragment:fh,logdepthbuf_pars_fragment:hh,logdepthbuf_pars_vertex:dh,logdepthbuf_vertex:ph,map_fragment:mh,map_pars_fragment:gh,map_particle_fragment:_h,map_particle_pars_fragment:xh,metalnessmap_fragment:vh,metalnessmap_pars_fragment:Mh,morphinstance_vertex:Sh,morphcolor_vertex:yh,morphnormal_vertex:Eh,morphtarget_pars_vertex:Th,morphtarget_vertex:bh,normal_fragment_begin:Ah,normal_fragment_maps:wh,normal_pars_fragment:Rh,normal_pars_vertex:Ch,normal_vertex:Ph,normalmap_pars_fragment:Lh,clearcoat_normal_fragment_begin:Dh,clearcoat_normal_fragment_maps:Ih,clearcoat_pars_fragment:Uh,iridescence_pars_fragment:Nh,opaque_fragment:Bh,packing:Fh,premultiplied_alpha_fragment:Oh,project_vertex:zh,dithering_fragment:kh,dithering_pars_fragment:Hh,roughnessmap_fragment:Gh,roughnessmap_pars_fragment:Vh,shadowmap_pars_fragment:Wh,shadowmap_pars_vertex:Xh,shadowmap_vertex:Yh,shadowmask_pars_fragment:qh,skinbase_vertex:Zh,skinning_pars_vertex:Kh,skinning_vertex:Jh,skinnormal_vertex:$h,specularmap_fragment:jh,specularmap_pars_fragment:Qh,tonemapping_fragment:td,tonemapping_pars_fragment:ed,transmission_fragment:nd,transmission_pars_fragment:id,uv_pars_fragment:rd,uv_pars_vertex:sd,uv_vertex:od,worldpos_vertex:ad,background_vert:ld,background_frag:cd,backgroundCube_vert:ud,backgroundCube_frag:fd,cube_vert:hd,cube_frag:dd,depth_vert:pd,depth_frag:md,distanceRGBA_vert:gd,distanceRGBA_frag:_d,equirect_vert:xd,equirect_frag:vd,linedashed_vert:Md,linedashed_frag:Sd,meshbasic_vert:yd,meshbasic_frag:Ed,meshlambert_vert:Td,meshlambert_frag:bd,meshmatcap_vert:Ad,meshmatcap_frag:wd,meshnormal_vert:Rd,meshnormal_frag:Cd,meshphong_vert:Pd,meshphong_frag:Ld,meshphysical_vert:Dd,meshphysical_frag:Id,meshtoon_vert:Ud,meshtoon_frag:Nd,points_vert:Bd,points_frag:Fd,shadow_vert:Od,shadow_frag:zd,sprite_vert:kd,sprite_frag:Hd},_t={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Mn={basic:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new jt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ke([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ke([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new jt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ke([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ke([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ke([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ke([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ke([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ke([_t.lights,_t.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Mn.physical={uniforms:ke([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Wr={r:0,b:0,g:0},ii=new Tn,Gd=new xe;function Vd(i,t,e,n,r,s,a){const o=new jt(0);let l=s===!0?0:1,c,u,f=null,h=0,p=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function g(v){let _=!1;const A=x(v);A===null?d(o,l):A&&A.isColor&&(d(A,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const A=x(_);A&&(A.isCubeTexture||A.mapping===us)?(u===void 0&&(u=new Kt(new Ye(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Hi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ii.copy(_.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gd.makeRotationFromEuler(ii)),u.material.toneMapped=pe.getTransfer(A.colorSpace)!==_e,(f!==A||h!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Kt(new Ee(2,2),new bn({name:"BackgroundMaterial",uniforms:Hi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(A.colorSpace)!==_e,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(Wr,Vl(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,_,a)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:g,addToRenderList:m,dispose:E}}function Wd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(M,w,k,B,Y){let W=!1;const D=f(B,k,w);s!==D&&(s=D,c(s.object)),W=p(M,B,k,Y),W&&x(M,B,k,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(M,w,k,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,w,k){const B=k.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let W=Y[w.id];W===void 0&&(W={},Y[w.id]=W);let D=W[B];return D===void 0&&(D=h(l()),W[B]=D),D}function h(M){const w=[],k=[],B=[];for(let Y=0;Y<e;Y++)w[Y]=0,k[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:k,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,w,k,B){const Y=s.attributes,W=w.attributes;let D=0;const N=k.getAttributes();for(const I in N)if(N[I].location>=0){const st=Y[I];let Q=W[I];if(Q===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),st===void 0||st.attribute!==Q||Q&&st.data!==Q.data)return!0;D++}return s.attributesNum!==D||s.index!==B}function x(M,w,k,B){const Y={},W=w.attributes;let D=0;const N=k.getAttributes();for(const I in N)if(N[I].location>=0){let st=W[I];st===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));const Q={};Q.attribute=st,st&&st.data&&(Q.data=st.data),Y[I]=Q,D++}s.attributes=Y,s.attributesNum=D,s.index=B}function g(){const M=s.newAttributes;for(let w=0,k=M.length;w<k;w++)M[w]=0}function m(M){d(M,0)}function d(M,w){const k=s.newAttributes,B=s.enabledAttributes,Y=s.attributeDivisors;k[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),Y[M]!==w&&(i.vertexAttribDivisor(M,w),Y[M]=w)}function E(){const M=s.newAttributes,w=s.enabledAttributes;for(let k=0,B=w.length;k<B;k++)w[k]!==M[k]&&(i.disableVertexAttribArray(k),w[k]=0)}function v(M,w,k,B,Y,W,D){D===!0?i.vertexAttribIPointer(M,w,k,Y,W):i.vertexAttribPointer(M,w,k,B,Y,W)}function _(M,w,k,B){g();const Y=B.attributes,W=k.getAttributes(),D=w.defaultAttributeValues;for(const N in W){const I=W[N];if(I.location>=0){let q=Y[N];if(q===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){const st=q.normalized,Q=q.itemSize,it=t.get(q);if(it===void 0)continue;const ct=it.buffer,G=it.type,j=it.bytesPerElement,nt=G===i.INT||G===i.UNSIGNED_INT||q.gpuType===Wo;if(q.isInterleavedBufferAttribute){const tt=q.data,ot=tt.stride,xt=q.offset;if(tt.isInstancedInterleavedBuffer){for(let ht=0;ht<I.locationSize;ht++)d(I.location+ht,tt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<I.locationSize;ht++)m(I.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let ht=0;ht<I.locationSize;ht++)v(I.location+ht,Q/I.locationSize,G,st,ot*j,(xt+Q/I.locationSize*ht)*j,nt)}else{if(q.isInstancedBufferAttribute){for(let tt=0;tt<I.locationSize;tt++)d(I.location+tt,q.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let tt=0;tt<I.locationSize;tt++)m(I.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let tt=0;tt<I.locationSize;tt++)v(I.location+tt,Q/I.locationSize,G,st,Q*j,Q/I.locationSize*tt*j,nt)}}else if(D!==void 0){const st=D[N];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(I.location,st);break;case 3:i.vertexAttrib3fv(I.location,st);break;case 4:i.vertexAttrib4fv(I.location,st);break;default:i.vertexAttrib1fv(I.location,st)}}}}E()}function A(){R();for(const M in n){const w=n[M];for(const k in w){const B=w[k];for(const Y in B)u(B[Y].object),delete B[Y];delete w[k]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const w=n[M.id];for(const k in w){const B=w[k];for(const Y in B)u(B[Y].object),delete B[Y];delete w[k]}delete n[M.id]}function C(M){for(const w in n){const k=n[w];if(k[M.id]===void 0)continue;const B=k[M.id];for(const Y in B)u(B[Y].object),delete B[Y];delete k[M.id]}}function R(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:E}}function Xd(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,n,1)}function l(c,u,f,h){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g]*h[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yd(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==en&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yn&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function qd(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new oi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){const x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{const E=s?0:n,v=E*4;let _=d.clippingState||null;l.value=_,_=u(x,h,v,p);for(let A=0;A!==v;++A)_[A]=e[A];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,x!==!0||m===null){const d=p+g*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==g;++v,_+=4)a.copy(f[v]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Zd(i){let t=new WeakMap;function e(a,o){return o===uo?a.mapping=Bi:o===fo&&(a.mapping=Fi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===uo||o===fo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Di=4,Ga=[.125,.215,.35,.446,.526,.582],ci=20,Ws=new aa,Va=new jt;let Xs=null,Ys=0,qs=0,Zs=!1;const ai=(1+Math.sqrt(5))/2,Ci=1/ai,Wa=[new O(-ai,Ci,0),new O(ai,Ci,0),new O(-Ci,0,ai),new O(Ci,0,ai),new O(0,ai,-Ci),new O(0,ai,Ci),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Kd=new O;class Xa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=Kd}=s;Xs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Za(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xs,Ys,qs),this._renderer.xr.enabled=Zs,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:pr,format:en,colorSpace:ki,depthBuffer:!1},r=Ya(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ya(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jd(s)),this._blurMaterial=$d(s,t,e)}return r}_compileMaterial(t){const e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Ws)}_sceneToCubeUV(t,e,n,r,s){const l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Va),f.toneMapping=Jn,f.autoClear=!1;const x=new hi({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new Kt(new Ye,x);let m=!1;const d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,m=!0):(x.color.copy(Va),m=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));const _=this._cubeSize;Xr(r,v*_,E>2?_:0,_,_),f.setRenderTarget(r),m&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Bi||t.mapping===Fi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Za()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qa());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ws)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wa[(r-s-1)%Wa.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Kt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ci-1),g=s/x,m=isFinite(s)?1+Math.floor(u*g):ci;m>ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const d=[];let E=0;for(let C=0;C<ci;++C){const R=C/g,S=Math.exp(-R*R/2);d.push(S),C===0?E+=S:C<m&&(E+=2*S)}for(let C=0;C<d.length;C++)d[C]=d[C]/E;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:v}=this;h.dTheta.value=x,h.mipInt.value=v-n;const _=this._sizeLods[r],A=3*_*(r>v-Di?r-v+Di:0),b=4*(this._cubeSize-_);Xr(e,A,b,3*_,2*_),l.setRenderTarget(e),l.render(f,Ws)}}function Jd(i){const t=[],e=[],n=[];let r=i;const s=i-Di+1+Ga.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Di?l=Ga[a-i+Di-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,g=3,m=2,d=1,E=new Float32Array(g*x*p),v=new Float32Array(m*x*p),_=new Float32Array(d*x*p);for(let b=0;b<p;b++){const C=b%3*2/3-1,R=b>2?0:-1,S=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];E.set(S,g*x*b),v.set(h,m*x*b);const M=[b,b,b,b,b,b];_.set(M,d*x*b)}const A=new un;A.setAttribute("position",new xn(E,g)),A.setAttribute("uv",new xn(v,m)),A.setAttribute("faceIndex",new xn(_,d)),t.push(A),r>Di&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ya(i,t,e){const n=new kn(i,t,e);return n.texture.mapping=us,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function $d(i,t,e){const n=new Float32Array(ci),r=new O(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:la(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function qa(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:la(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Za(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:la(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function la(){return`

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
	`}function jd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===uo||l===fo,u=l===Bi||l===Fi;if(c||u){let f=t.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Xa(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new Xa(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qd(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&si("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function tp(i,t,e,n){const r={},s=new WeakMap;function a(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,x=f.attributes.position;let g=0;if(p!==null){const E=p.array;g=p.version;for(let v=0,_=E.length;v<_;v+=3){const A=E[v+0],b=E[v+1],C=E[v+2];h.push(A,b,b,C,C,A)}}else if(x!==void 0){const E=x.array;g=x.version;for(let v=0,_=E.length/3-1;v<_;v+=3){const A=v+0,b=v+1,C=v+2;h.push(A,b,b,C,C,A)}}else return;const m=new(Fl(h)?Gl:Hl)(h,1);m.version=g;const d=s.get(f);d&&t.remove(d),s.set(f,m)}function u(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ep(i,t,e){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*a),e.update(p,n,1)}function c(h,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,h*a,x),e.update(p,n,x))}function u(h,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function f(h,p,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/a,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,g,0,x);let d=0;for(let E=0;E<x;E++)d+=p[E]*g[E];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function np(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function ip(i,t,e){const n=new WeakMap,r=new be;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var p=M;h!==void 0&&h.texture.dispose();const x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;x===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*b*4*f),R=new Ol(C,A,b,f);R.type=yn,R.needsUpdate=!0;const S=_*4;for(let w=0;w<f;w++){const k=d[w],B=E[w],Y=v[w],W=A*b*4*w;for(let D=0;D<k.count;D++){const N=D*S;x===!0&&(r.fromBufferAttribute(k,D),C[W+N+0]=r.x,C[W+N+1]=r.y,C[W+N+2]=r.z,C[W+N+3]=0),g===!0&&(r.fromBufferAttribute(B,D),C[W+N+4]=r.x,C[W+N+5]=r.y,C[W+N+6]=r.z,C[W+N+7]=0),m===!0&&(r.fromBufferAttribute(Y,D),C[W+N+8]=r.x,C[W+N+9]=r.y,C[W+N+10]=r.z,C[W+N+11]=Y.itemSize===4?r.w:1)}}h={count:f,texture:R,size:new It(A,b)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function rp(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const tc=new Ve,Ka=new as(1,1),ec=new Ol,nc=new vu,ic=new Xl,Ja=[],$a=[],ja=new Float32Array(16),Qa=new Float32Array(9),tl=new Float32Array(4);function Xi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Ja[r];if(s===void 0&&(s=new Float32Array(r),Ja[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fs(i,t){let e=$a[t];e===void 0&&(e=new Int32Array(t),$a[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function cp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;tl.set(n),i.uniformMatrix2fv(this.addr,!1,tl),Le(e,n)}}function up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Qa.set(n),i.uniformMatrix3fv(this.addr,!1,Qa),Le(e,n)}}function fp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;ja.set(n),i.uniformMatrix4fv(this.addr,!1,ja),Le(e,n)}}function hp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Mp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ka.compareFunction=Bl,s=Ka):s=tc,e.setTexture2D(t||s,r)}function Sp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||nc,r)}function yp(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||ic,r)}function Ep(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ec,r)}function Tp(i){switch(i){case 5126:return sp;case 35664:return op;case 35665:return ap;case 35666:return lp;case 35674:return cp;case 35675:return up;case 35676:return fp;case 5124:case 35670:return hp;case 35667:case 35671:return dp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return _p;case 36295:return xp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Mp;case 35679:case 36299:case 36307:return Sp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return Ep}}function bp(i,t){i.uniform1fv(this.addr,t)}function Ap(i,t){const e=Xi(t,this.size,2);i.uniform2fv(this.addr,e)}function wp(i,t){const e=Xi(t,this.size,3);i.uniform3fv(this.addr,e)}function Rp(i,t){const e=Xi(t,this.size,4);i.uniform4fv(this.addr,e)}function Cp(i,t){const e=Xi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pp(i,t){const e=Xi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lp(i,t){const e=Xi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dp(i,t){i.uniform1iv(this.addr,t)}function Ip(i,t){i.uniform2iv(this.addr,t)}function Up(i,t){i.uniform3iv(this.addr,t)}function Np(i,t){i.uniform4iv(this.addr,t)}function Bp(i,t){i.uniform1uiv(this.addr,t)}function Fp(i,t){i.uniform2uiv(this.addr,t)}function Op(i,t){i.uniform3uiv(this.addr,t)}function zp(i,t){i.uniform4uiv(this.addr,t)}function kp(i,t,e){const n=this.cache,r=t.length,s=fs(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||tc,s[a])}function Hp(i,t,e){const n=this.cache,r=t.length,s=fs(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||nc,s[a])}function Gp(i,t,e){const n=this.cache,r=t.length,s=fs(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||ic,s[a])}function Vp(i,t,e){const n=this.cache,r=t.length,s=fs(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||ec,s[a])}function Wp(i){switch(i){case 5126:return bp;case 35664:return Ap;case 35665:return wp;case 35666:return Rp;case 35674:return Cp;case 35675:return Pp;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Ip;case 35668:case 35672:return Up;case 35669:case 35673:return Np;case 5125:return Bp;case 36294:return Fp;case 36295:return Op;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Vp}}class Xp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tp(e.type)}}class Yp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wp(e.type)}}class qp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Ks=/(\w+)(\])?(\[|\.)?/g;function el(i,t){i.seq.push(t),i.map[t.id]=t}function Zp(i,t,e){const n=i.name,r=n.length;for(Ks.lastIndex=0;;){const s=Ks.exec(n),a=Ks.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){el(e,c===void 0?new Xp(o,i,t):new Yp(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new qp(o),el(e,f)),e=f}}}class ns{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Zp(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function nl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Kp=37297;let Jp=0;function $p(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const il=new Jt;function jp(i){pe._getMatrix(il,pe.workingColorSpace,i);const t=`mat3( ${il.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case is:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+$p(i.getShaderSource(t),a)}else return r}function Qp(i,t){const e=jp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tm(i,t){let e;switch(t){case Pc:e="Linear";break;case Lc:e="Reinhard";break;case Dc:e="Cineon";break;case Tl:e="ACESFilmic";break;case Uc:e="AgX";break;case Nc:e="Neutral";break;case Ic:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new O;function em(){pe.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function im(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rr(i){return i!==""}function sl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ol(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(sm,am)}const om=new Map;function am(i,t){let e=$t[t];if(e===void 0){const n=om.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Go(e)}const lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(i){return i.replace(lm,cm)}function cm(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ll(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function um(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function fm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case Fi:t="ENVMAP_TYPE_CUBE";break;case us:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fi:t="ENVMAP_MODE_REFRACTION";break}return t}function dm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case Rc:t="ENVMAP_BLENDING_MIX";break;case Cc:t="ENVMAP_BLENDING_ADD";break}return t}function pm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mm(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=um(e),c=fm(e),u=hm(e),f=dm(e),h=pm(e),p=nm(e),x=im(s),g=r.createProgram();let m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(rr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(rr).join(`
`),d.length>0&&(d+=`
`)):(m=[ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),d=[ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Jn?tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Qp("linearToOutputTexel",e.outputColorSpace),em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=Go(a),a=sl(a,e),a=ol(a,e),o=Go(o),o=sl(o,e),o=ol(o,e),a=al(a),o=al(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=E+m+a,_=E+d+o,A=nl(r,r.VERTEX_SHADER,v),b=nl(r,r.FRAGMENT_SHADER,_);r.attachShader(g,A),r.attachShader(g,b),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(w){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(g).trim(),B=r.getShaderInfoLog(A).trim(),Y=r.getShaderInfoLog(b).trim();let W=!0,D=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,A,b);else{const N=rl(r,A,"vertex"),I=rl(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+N+`
`+I)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||Y==="")&&(D=!1);D&&(w.diagnostics={runnable:W,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:d}})}r.deleteShader(A),r.deleteShader(b),R=new ns(r,g),S=rm(r,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,Kp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=b,this}let gm=0;class _m{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xm(t),e.set(t,n)),n}}class xm{constructor(t){this.id=gm++,this.code=t,this.usedTimes=0}}function vm(i,t,e,n,r,s,a){const o=new zl,l=new _m,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,w,k,B){const Y=k.fog,W=B.geometry,D=S.isMeshStandardMaterial?k.environment:null,N=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),I=N&&N.mapping===us?N.image.height:null,q=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Q=st!==void 0?st.length:0;let it=0;W.morphAttributes.position!==void 0&&(it=1),W.morphAttributes.normal!==void 0&&(it=2),W.morphAttributes.color!==void 0&&(it=3);let ct,G,j,nt;if(q){const oe=Mn[q];ct=oe.vertexShader,G=oe.fragmentShader}else ct=S.vertexShader,G=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),nt=l.getFragmentShaderID(S);const tt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),xt=B.isInstancedMesh===!0,ht=B.isBatchedMesh===!0,mt=!!S.map,H=!!S.matcap,ut=!!N,P=!!S.aoMap,Nt=!!S.lightMap,Ft=!!S.bumpMap,dt=!!S.normalMap,yt=!!S.displacementMap,ee=!!S.emissiveMap,Ut=!!S.metalnessMap,L=!!S.roughnessMap,y=S.anisotropy>0,X=S.clearcoat>0,et=S.dispersion>0,at=S.iridescence>0,K=S.sheen>0,Lt=S.transmission>0,vt=y&&!!S.anisotropyMap,At=X&&!!S.clearcoatMap,qt=X&&!!S.clearcoatNormalMap,ft=X&&!!S.clearcoatRoughnessMap,Rt=at&&!!S.iridescenceMap,zt=at&&!!S.iridescenceThicknessMap,Gt=K&&!!S.sheenColorMap,Ct=K&&!!S.sheenRoughnessMap,ne=!!S.specularMap,Xt=!!S.specularColorMap,se=!!S.specularIntensityMap,F=Lt&&!!S.transmissionMap,gt=Lt&&!!S.thicknessMap,$=!!S.gradientMap,rt=!!S.alphaMap,Mt=S.alphaTest>0,St=!!S.alphaHash,Yt=!!S.extensions;let Vt=Jn;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const De={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:G,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ht,batchingColor:ht&&B._colorsTexture!==null,instancing:xt,instancingColor:xt&&B.instanceColor!==null,instancingMorph:xt&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ki,alphaToCoverage:!!S.alphaToCoverage,map:mt,matcap:H,envMap:ut,envMapMode:ut&&N.mapping,envMapCubeUVHeight:I,aoMap:P,lightMap:Nt,bumpMap:Ft,normalMap:dt,displacementMap:h&&yt,emissiveMap:ee,normalMapObjectSpace:dt&&S.normalMapType===zc,normalMapTangentSpace:dt&&S.normalMapType===Nl,metalnessMap:Ut,roughnessMap:L,anisotropy:y,anisotropyMap:vt,clearcoat:X,clearcoatMap:At,clearcoatNormalMap:qt,clearcoatRoughnessMap:ft,dispersion:et,iridescence:at,iridescenceMap:Rt,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:Ct,specularMap:ne,specularColorMap:Xt,specularIntensityMap:se,transmission:Lt,transmissionMap:F,thicknessMap:gt,gradientMap:$,opaque:S.transparent===!1&&S.blending===Ii&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:Mt,alphaHash:St,combine:S.combine,mapUv:mt&&g(S.map.channel),aoMapUv:P&&g(S.aoMap.channel),lightMapUv:Nt&&g(S.lightMap.channel),bumpMapUv:Ft&&g(S.bumpMap.channel),normalMapUv:dt&&g(S.normalMap.channel),displacementMapUv:yt&&g(S.displacementMap.channel),emissiveMapUv:ee&&g(S.emissiveMap.channel),metalnessMapUv:Ut&&g(S.metalnessMap.channel),roughnessMapUv:L&&g(S.roughnessMap.channel),anisotropyMapUv:vt&&g(S.anisotropyMap.channel),clearcoatMapUv:At&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&g(S.sheenRoughnessMap.channel),specularMapUv:ne&&g(S.specularMap.channel),specularColorMapUv:Xt&&g(S.specularColorMap.channel),specularIntensityMapUv:se&&g(S.specularIntensityMap.channel),transmissionMapUv:F&&g(S.transmissionMap.channel),thicknessMapUv:gt&&g(S.thicknessMap.channel),alphaMapUv:rt&&g(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(dt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(mt||rt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ot,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:mt&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:ee&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Sn,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function d(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)M.push(w),M.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(E(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const M=x[S.type];let w;if(M){const k=Mn[M];w=Iu.clone(k.uniforms)}else w=S.uniforms;return w}function A(S,M){let w;for(let k=0,B=u.length;k<B;k++){const Y=u[k];if(Y.cacheKey===M){w=Y,++w.usedTimes;break}}return w===void 0&&(w=new mm(i,M,S,s),u.push(w)),w}function b(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:R}}function Mm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ul(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,h,p,x,g,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=g,d.group=m),t++,d}function o(f,h,p,x,g,m){const d=a(f,h,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(f,h,p,x,g,m){const d=a(f,h,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,h){e.length>1&&e.sort(f||Sm),n.length>1&&n.sort(h||cl),r.length>1&&r.sort(h||cl)}function u(){for(let f=t,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function ym(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new ul,i.set(n,[a])):r>=s.length?(a=new ul,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Em(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new jt};break;case"SpotLight":e={position:new O,direction:new O,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Tm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let bm=0;function Am(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wm(i){const t=new Em,e=Tm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const r=new O,s=new xe,a=new xe;function o(c){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,E=0,v=0,_=0,A=0,b=0,C=0;c.sort(Am);for(let S=0,M=c.length;S<M;S++){const w=c[S],k=w.color,B=w.intensity,Y=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=k.r*B,f+=k.g*B,h+=k.b*B;else if(w.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(w.sh.coefficients[D],B);C++}else if(w.isDirectionalLight){const D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const N=w.shadow,I=e.get(w);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,n.directionalShadow[p]=I,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=w.shadow.matrix,E++}n.directional[p]=D,p++}else if(w.isSpotLight){const D=t.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(k).multiplyScalar(B),D.distance=Y,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,n.spot[g]=D;const N=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,N.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[g]=N.matrix,w.castShadow){const I=e.get(w);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=W,_++}g++}else if(w.isRectAreaLight){const D=t.get(w);D.color.copy(k).multiplyScalar(B),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=D,m++}else if(w.isPointLight){const D=t.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){const N=w.shadow,I=e.get(w);I.shadowIntensity=N.intensity,I.shadowBias=N.bias,I.shadowNormalBias=N.normalBias,I.shadowRadius=N.radius,I.shadowMapSize=N.mapSize,I.shadowCameraNear=N.camera.near,I.shadowCameraFar=N.camera.far,n.pointShadow[x]=I,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=w.shadow.matrix,v++}n.point[x]=D,x++}else if(w.isHemisphereLight){const D=t.get(w);D.skyColor.copy(w.color).multiplyScalar(B),D.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[d]=D,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==E||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==A||R.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=E,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=A,R.numLightProbes=C,n.version=bm++)}function l(c,u){let f=0,h=0,p=0,x=0,g=0;const m=u.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){const v=c[d];if(v.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(v.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const _=n.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function fl(i){const t=new wm(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Rm(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new fl(i),t.set(r,[o])):s>=a.length?(o=new fl(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Cm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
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
}`;function Lm(i,t,e){let n=new ta;const r=new It,s=new It,a=new be,o=new ef({depthPacking:Oc}),l=new nf,c={},u=e.maxTextureSize,f={[On]:Ge,[Ge]:On,[Sn]:Sn},h=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Cm,fragmentShader:Pm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new un;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Kt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let d=this.type;this.render=function(b,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Kn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=d!==Un&&this.type===Un,Y=d===Un&&this.type!==Un;for(let W=0,D=b.length;W<D;W++){const N=b[W],I=N.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const q=I.getFrameExtents();if(r.multiply(q),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,I.mapSize.y=s.y)),I.map===null||B===!0||Y===!0){const Q=this.type!==Un?{minFilter:nn,magFilter:nn}:{};I.map!==null&&I.map.dispose(),I.map=new kn(r.x,r.y,Q),I.map.texture.name=N.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const st=I.getViewportCount();for(let Q=0;Q<st;Q++){const it=I.getViewport(Q);a.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),k.viewport(a),I.updateMatrices(N,Q),n=I.getFrustum(),_(C,R,I.camera,N,this.type)}I.isPointLightShadow!==!0&&this.type===Un&&E(I,R),I.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,w)};function E(b,C){const R=t.update(g);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new kn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,R,h,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,R,p,g,null)}function v(b,C,R,S){let M=null;const w=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)M=w;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=M.uuid,B=C.uuid;let Y=c[k];Y===void 0&&(Y={},c[k]=Y);let W=Y[B];W===void 0&&(W=M.clone(),Y[B]=W,C.addEventListener("dispose",A)),M=W}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Un?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=R}return M}function _(b,C,R,S,M){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Un)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const B=t.update(b),Y=b.material;if(Array.isArray(Y)){const W=B.groups;for(let D=0,N=W.length;D<N;D++){const I=W[D],q=Y[I.materialIndex];if(q&&q.visible){const st=v(b,q,S,M);b.onBeforeShadow(i,b,C,R,B,st,I),i.renderBufferDirect(R,null,B,st,b,I),b.onAfterShadow(i,b,C,R,B,st,I)}}}else if(Y.visible){const W=v(b,Y,S,M);b.onBeforeShadow(i,b,C,R,B,W,null),i.renderBufferDirect(R,null,B,W,b,null),b.onAfterShadow(i,b,C,R,B,W,null)}}const k=b.children;for(let B=0,Y=k.length;B<Y;B++)_(k[B],C,R,S,M)}function A(b){b.target.removeEventListener("dispose",A);for(const R in c){const S=c[R],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Dm={[io]:ro,[so]:lo,[oo]:co,[Ni]:ao,[ro]:io,[lo]:so,[co]:oo,[ao]:Ni};function Im(i,t){function e(){let F=!1;const gt=new be;let $=null;const rt=new be(0,0,0,0);return{setMask:function(Mt){$!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),$=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,St,Yt,Vt,De){De===!0&&(Mt*=Vt,St*=Vt,Yt*=Vt),gt.set(Mt,St,Yt,Vt),rt.equals(gt)===!1&&(i.clearColor(Mt,St,Yt,Vt),rt.copy(gt))},reset:function(){F=!1,$=null,rt.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,$=null,rt=null,Mt=null;return{setReversed:function(St){if(gt!==St){const Yt=t.get("EXT_clip_control");gt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const Vt=Mt;Mt=null,this.setClear(Vt)}gt=St},getReversed:function(){return gt},setTest:function(St){St?tt(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(St){$!==St&&!F&&(i.depthMask(St),$=St)},setFunc:function(St){if(gt&&(St=Dm[St]),rt!==St){switch(St){case io:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=St}},setLocked:function(St){F=St},setClear:function(St){Mt!==St&&(gt&&(St=1-St),i.clearDepth(St),Mt=St)},reset:function(){F=!1,$=null,rt=null,Mt=null,gt=!1}}}function r(){let F=!1,gt=null,$=null,rt=null,Mt=null,St=null,Yt=null,Vt=null,De=null;return{setTest:function(oe){F||(oe?tt(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(oe){gt!==oe&&!F&&(i.stencilMask(oe),gt=oe)},setFunc:function(oe,We,fn){($!==oe||rt!==We||Mt!==fn)&&(i.stencilFunc(oe,We,fn),$=oe,rt=We,Mt=fn)},setOp:function(oe,We,fn){(St!==oe||Yt!==We||Vt!==fn)&&(i.stencilOp(oe,We,fn),St=oe,Yt=We,Vt=fn)},setLocked:function(oe){F=oe},setClear:function(oe){De!==oe&&(i.clearStencil(oe),De=oe)},reset:function(){F=!1,gt=null,$=null,rt=null,Mt=null,St=null,Yt=null,Vt=null,De=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,E=null,v=null,_=null,A=null,b=null,C=new jt(0,0,0),R=0,S=!1,M=null,w=null,k=null,B=null,Y=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,N=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(I)[1]),D=N>=1):I.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),D=N>=2);let q=null,st={};const Q=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ct=new be().fromArray(Q),G=new be().fromArray(it);function j(F,gt,$,rt){const Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<$;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}const nt={};nt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(Ni),Ft(!1),dt(fa),tt(i.CULL_FACE),P(Kn);function tt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ot(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function xt(F,gt){return f[F]!==gt?(i.bindFramebuffer(F,gt),f[F]=gt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function ht(F,gt){let $=p,rt=!1;if(F){$=h.get(gt),$===void 0&&($=[],h.set(gt,$));const Mt=F.textures;if($.length!==Mt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Yt=Mt.length;St<Yt;St++)$[St]=i.COLOR_ATTACHMENT0+St;$.length=Mt.length,rt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,rt=!0);rt&&i.drawBuffers($)}function mt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}const H={[li]:i.FUNC_ADD,[fc]:i.FUNC_SUBTRACT,[hc]:i.FUNC_REVERSE_SUBTRACT};H[dc]=i.MIN,H[pc]=i.MAX;const ut={[mc]:i.ZERO,[gc]:i.ONE,[_c]:i.SRC_COLOR,[eo]:i.SRC_ALPHA,[Ec]:i.SRC_ALPHA_SATURATE,[Sc]:i.DST_COLOR,[vc]:i.DST_ALPHA,[xc]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[yc]:i.ONE_MINUS_DST_COLOR,[Mc]:i.ONE_MINUS_DST_ALPHA,[Tc]:i.CONSTANT_COLOR,[bc]:i.ONE_MINUS_CONSTANT_COLOR,[Ac]:i.CONSTANT_ALPHA,[wc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,gt,$,rt,Mt,St,Yt,Vt,De,oe){if(F===Kn){g===!0&&(ot(i.BLEND),g=!1);return}if(g===!1&&(tt(i.BLEND),g=!0),F!==uc){if(F!==m||oe!==S){if((d!==li||_!==li)&&(i.blendEquation(i.FUNC_ADD),d=li,_=li),oe)switch(F){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.ONE,i.ONE);break;case ha:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case da:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ha:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case da:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,v=null,A=null,b=null,C.set(0,0,0),R=0,m=F,S=oe}return}Mt=Mt||gt,St=St||$,Yt=Yt||rt,(gt!==d||Mt!==_)&&(i.blendEquationSeparate(H[gt],H[Mt]),d=gt,_=Mt),($!==E||rt!==v||St!==A||Yt!==b)&&(i.blendFuncSeparate(ut[$],ut[rt],ut[St],ut[Yt]),E=$,v=rt,A=St,b=Yt),(Vt.equals(C)===!1||De!==R)&&(i.blendColor(Vt.r,Vt.g,Vt.b,De),C.copy(Vt),R=De),m=F,S=!1}function Nt(F,gt){F.side===Sn?ot(i.CULL_FACE):tt(i.CULL_FACE);let $=F.side===Ge;gt&&($=!$),Ft($),F.blending===Ii&&F.transparent===!1?P(Kn):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const rt=F.stencilWrite;o.setTest(rt),rt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function dt(F){F!==lc?(tt(i.CULL_FACE),F!==w&&(F===fa?i.cullFace(i.BACK):F===cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),w=F}function yt(F){F!==k&&(D&&i.lineWidth(F),k=F)}function ee(F,gt,$){F?(tt(i.POLYGON_OFFSET_FILL),(B!==gt||Y!==$)&&(i.polygonOffset(gt,$),B=gt,Y=$)):ot(i.POLYGON_OFFSET_FILL)}function Ut(F){F?tt(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function L(F){F===void 0&&(F=i.TEXTURE0+W-1),q!==F&&(i.activeTexture(F),q=F)}function y(F,gt,$){$===void 0&&(q===null?$=i.TEXTURE0+W-1:$=q);let rt=st[$];rt===void 0&&(rt={type:void 0,texture:void 0},st[$]=rt),(rt.type!==F||rt.texture!==gt)&&(q!==$&&(i.activeTexture($),q=$),i.bindTexture(F,gt||nt[F]),rt.type=F,rt.texture=gt)}function X(){const F=st[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(F){ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ct.copy(F))}function Ct(F){G.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),G.copy(F))}function ne(F,gt){let $=c.get(gt);$===void 0&&($=new WeakMap,c.set(gt,$));let rt=$.get(F);rt===void 0&&(rt=i.getUniformBlockIndex(gt,F.name),$.set(F,rt))}function Xt(F,gt){const rt=c.get(gt).get(F);l.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,F.__bindingPointIndex),l.set(gt,rt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,st={},f={},h=new WeakMap,p=[],x=null,g=!1,m=null,d=null,E=null,v=null,_=null,A=null,b=null,C=new jt(0,0,0),R=0,S=!1,M=null,w=null,k=null,B=null,Y=null,ct.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:tt,disable:ot,bindFramebuffer:xt,drawBuffers:ht,useProgram:mt,setBlending:P,setMaterial:Nt,setFlipSided:Ft,setCullFace:dt,setLineWidth:yt,setPolygonOffset:ee,setScissorTest:Ut,activeTexture:L,bindTexture:y,unbindTexture:X,compressedTexImage2D:et,compressedTexImage3D:at,texImage2D:Rt,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:Xt,texStorage2D:qt,texStorage3D:ft,texSubImage2D:K,texSubImage3D:Lt,compressedTexSubImage2D:vt,compressedTexSubImage3D:At,scissor:Gt,viewport:Ct,reset:se}}function Um(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,y){return p?new OffscreenCanvas(L,y):ss("canvas")}function g(L,y,X){let et=1;const at=Ut(L);if((at.width>X||at.height>X)&&(et=X/Math.max(at.width,at.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(et*at.width),Lt=Math.floor(et*at.height);f===void 0&&(f=x(K,Lt));const vt=y?x(K,Lt):f;return vt.width=K,vt.height=Lt,vt.getContext("2d").drawImage(L,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+K+"x"+Lt+")."),vt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function m(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,y,X,et,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=y;if(y===i.RED&&(X===i.FLOAT&&(K=i.R32F),X===i.HALF_FLOAT&&(K=i.R16F),X===i.UNSIGNED_BYTE&&(K=i.R8)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.R8UI),X===i.UNSIGNED_SHORT&&(K=i.R16UI),X===i.UNSIGNED_INT&&(K=i.R32UI),X===i.BYTE&&(K=i.R8I),X===i.SHORT&&(K=i.R16I),X===i.INT&&(K=i.R32I)),y===i.RG&&(X===i.FLOAT&&(K=i.RG32F),X===i.HALF_FLOAT&&(K=i.RG16F),X===i.UNSIGNED_BYTE&&(K=i.RG8)),y===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RG8UI),X===i.UNSIGNED_SHORT&&(K=i.RG16UI),X===i.UNSIGNED_INT&&(K=i.RG32UI),X===i.BYTE&&(K=i.RG8I),X===i.SHORT&&(K=i.RG16I),X===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGB8UI),X===i.UNSIGNED_SHORT&&(K=i.RGB16UI),X===i.UNSIGNED_INT&&(K=i.RGB32UI),X===i.BYTE&&(K=i.RGB8I),X===i.SHORT&&(K=i.RGB16I),X===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),X===i.UNSIGNED_INT&&(K=i.RGBA32UI),X===i.BYTE&&(K=i.RGBA8I),X===i.SHORT&&(K=i.RGBA16I),X===i.INT&&(K=i.RGBA32I)),y===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),y===i.RGBA){const Lt=at?is:pe.getTransfer(et);X===i.FLOAT&&(K=i.RGBA32F),X===i.HALF_FLOAT&&(K=i.RGBA16F),X===i.UNSIGNED_BYTE&&(K=Lt===_e?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(L,y){let X;return L?y===null||y===zn||y===Oi?X=i.DEPTH24_STENCIL8:y===yn?X=i.DEPTH32F_STENCIL8:y===fr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zn||y===Oi?X=i.DEPTH_COMPONENT24:y===yn?X=i.DEPTH_COMPONENT32F:y===fr&&(X=i.DEPTH_COMPONENT16),X}function A(L,y){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==qe?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function b(L){const y=L.target;y.removeEventListener("dispose",b),R(y),y.isVideoTexture&&u.delete(y)}function C(L){const y=L.target;y.removeEventListener("dispose",C),M(y)}function R(L){const y=n.get(L);if(y.__webglInit===void 0)return;const X=L.source,et=h.get(X);if(et){const at=et[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(L),Object.keys(et).length===0&&h.delete(X)}n.remove(L)}function S(L){const y=n.get(L);i.deleteTexture(y.__webglTexture);const X=L.source,et=h.get(X);delete et[y.__cacheKey],a.memory.textures--}function M(L){const y=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let at=0;at<y.__webglFramebuffer[et].length;at++)i.deleteFramebuffer(y.__webglFramebuffer[et][at]);else i.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)i.deleteFramebuffer(y.__webglFramebuffer[et]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const X=L.textures;for(let et=0,at=X.length;et<at;et++){const K=n.get(X[et]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(X[et])}n.remove(L)}let w=0;function k(){w=0}function B(){const L=w;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),w+=1,L}function Y(L){const y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function W(L,y){const X=n.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(X,L,y);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function D(L,y){const X=n.get(L);if(L.version>0&&X.__version!==L.version){G(X,L,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function N(L,y){const X=n.get(L);if(L.version>0&&X.__version!==L.version){G(X,L,y);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function I(L,y){const X=n.get(L);if(L.version>0&&X.__version!==L.version){j(X,L,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}const q={[ho]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},st={[nn]:i.NEAREST,[Bc]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[xs]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Q={[kc]:i.NEVER,[Yc]:i.ALWAYS,[Hc]:i.LESS,[Bl]:i.LEQUAL,[Gc]:i.EQUAL,[Xc]:i.GEQUAL,[Vc]:i.GREATER,[Wc]:i.NOTEQUAL};function it(L,y){if(y.type===yn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===qe||y.magFilter===xs||y.magFilter===Tr||y.magFilter===fi||y.minFilter===qe||y.minFilter===xs||y.minFilter===Tr||y.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,q[y.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,q[y.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,q[y.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,st[y.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Q[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==Tr&&y.minFilter!==fi||y.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ct(L,y){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",b));const et=y.source;let at=h.get(et);at===void 0&&(at={},h.set(et,at));const K=Y(y);if(K!==L.__cacheKey){at[K]===void 0&&(at[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),at[K].usedTimes++;const Lt=at[L.__cacheKey];Lt!==void 0&&(at[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(y)),L.__cacheKey=K,L.__webglTexture=at[K].texture}return X}function G(L,y,X){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);const at=ct(L,y),K=y.source;e.bindTexture(et,L.__webglTexture,i.TEXTURE0+X);const Lt=n.get(K);if(K.version!==Lt.__version||at===!0){e.activeTexture(i.TEXTURE0+X);const vt=pe.getPrimaries(pe.workingColorSpace),At=y.colorSpace===Zn?null:pe.getPrimaries(y.colorSpace),qt=y.colorSpace===Zn||vt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ft=g(y.image,!1,r.maxTextureSize);ft=ee(y,ft);const Rt=s.convert(y.format,y.colorSpace),zt=s.convert(y.type);let Gt=v(y.internalFormat,Rt,zt,y.colorSpace,y.isVideoTexture);it(et,y);let Ct;const ne=y.mipmaps,Xt=y.isVideoTexture!==!0,se=Lt.__version===void 0||at===!0,F=K.dataReady,gt=A(y,ft);if(y.isDepthTexture)Gt=_(y.format===zi,y.type),se&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ft.width,ft.height,0,Rt,zt,null));else if(y.isDataTexture)if(ne.length>0){Xt&&se&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ne[0].width,ne[0].height);for(let $=0,rt=ne.length;$<rt;$++)Ct=ne[$],Xt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ct.width,Ct.height,Rt,zt,Ct.data):e.texImage2D(i.TEXTURE_2D,$,Gt,Ct.width,Ct.height,0,Rt,zt,Ct.data);y.generateMipmaps=!1}else Xt?(se&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ft.width,ft.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Rt,zt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ft.width,ft.height,0,Rt,zt,ft.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Xt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ne[0].width,ne[0].height,ft.depth);for(let $=0,rt=ne.length;$<rt;$++)if(Ct=ne[$],y.format!==en)if(Rt!==null)if(Xt){if(F)if(y.layerUpdates.size>0){const Mt=Ha(Ct.width,Ct.height,y.format,y.type);for(const St of y.layerUpdates){const Yt=Ct.data.subarray(St*Mt/Ct.data.BYTES_PER_ELEMENT,(St+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,St,Ct.width,Ct.height,1,Rt,Yt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ct.width,Ct.height,ft.depth,Rt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Gt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ct.width,Ct.height,ft.depth,Rt,zt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Gt,Ct.width,Ct.height,ft.depth,0,Rt,zt,Ct.data)}else{Xt&&se&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ne[0].width,ne[0].height);for(let $=0,rt=ne.length;$<rt;$++)Ct=ne[$],y.format!==en?Rt!==null?Xt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ct.width,Ct.height,Rt,zt,Ct.data):e.texImage2D(i.TEXTURE_2D,$,Gt,Ct.width,Ct.height,0,Rt,zt,Ct.data)}else if(y.isDataArrayTexture)if(Xt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ft.width,ft.height,ft.depth),F)if(y.layerUpdates.size>0){const $=Ha(ft.width,ft.height,y.format,y.type);for(const rt of y.layerUpdates){const Mt=ft.data.subarray(rt*$/ft.data.BYTES_PER_ELEMENT,(rt+1)*$/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ft.width,ft.height,1,Rt,zt,Mt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Rt,zt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ft.width,ft.height,ft.depth,0,Rt,zt,ft.data);else if(y.isData3DTexture)Xt?(se&&e.texStorage3D(i.TEXTURE_3D,gt,Gt,ft.width,ft.height,ft.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Rt,zt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ft.width,ft.height,ft.depth,0,Rt,zt,ft.data);else if(y.isFramebufferTexture){if(se)if(Xt)e.texStorage2D(i.TEXTURE_2D,gt,Gt,ft.width,ft.height);else{let $=ft.width,rt=ft.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Gt,$,rt,0,Rt,zt,null),$>>=1,rt>>=1}}else if(ne.length>0){if(Xt&&se){const $=Ut(ne[0]);e.texStorage2D(i.TEXTURE_2D,gt,Gt,$.width,$.height)}for(let $=0,rt=ne.length;$<rt;$++)Ct=ne[$],Xt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Rt,zt,Ct):e.texImage2D(i.TEXTURE_2D,$,Gt,Rt,zt,Ct);y.generateMipmaps=!1}else if(Xt){if(se){const $=Ut(ft);e.texStorage2D(i.TEXTURE_2D,gt,Gt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,zt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Rt,zt,ft);m(y)&&d(et),Lt.__version=K.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function j(L,y,X){if(y.image.length!==6)return;const et=ct(L,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);const K=n.get(at);if(at.version!==K.__version||et===!0){e.activeTexture(i.TEXTURE0+X);const Lt=pe.getPrimaries(pe.workingColorSpace),vt=y.colorSpace===Zn?null:pe.getPrimaries(y.colorSpace),At=y.colorSpace===Zn||Lt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const qt=y.isCompressedTexture||y.image[0].isCompressedTexture,ft=y.image[0]&&y.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!qt&&!ft?Rt[rt]=g(y.image[rt],!0,r.maxCubemapSize):Rt[rt]=ft?y.image[rt].image:y.image[rt],Rt[rt]=ee(y,Rt[rt]);const zt=Rt[0],Gt=s.convert(y.format,y.colorSpace),Ct=s.convert(y.type),ne=v(y.internalFormat,Gt,Ct,y.colorSpace),Xt=y.isVideoTexture!==!0,se=K.__version===void 0||et===!0,F=at.dataReady;let gt=A(y,zt);it(i.TEXTURE_CUBE_MAP,y);let $;if(qt){Xt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ne,zt.width,zt.height);for(let rt=0;rt<6;rt++){$=Rt[rt].mipmaps;for(let Mt=0;Mt<$.length;Mt++){const St=$[Mt];y.format!==en?Gt!==null?Xt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,0,0,St.width,St.height,Gt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,ne,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,0,0,St.width,St.height,Gt,Ct,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt,ne,St.width,St.height,0,Gt,Ct,St.data)}}}else{if($=y.mipmaps,Xt&&se){$.length>0&&gt++;const rt=Ut(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ne,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ft){Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,Gt,Ct,Rt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,Rt[rt].width,Rt[rt].height,0,Gt,Ct,Rt[rt].data);for(let Mt=0;Mt<$.length;Mt++){const Yt=$[Mt].image[rt].image;Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,0,0,Yt.width,Yt.height,Gt,Ct,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,ne,Yt.width,Yt.height,0,Gt,Ct,Yt.data)}}else{Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Gt,Ct,Rt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,Gt,Ct,Rt[rt]);for(let Mt=0;Mt<$.length;Mt++){const St=$[Mt];Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,0,0,Gt,Ct,St.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt+1,ne,Gt,Ct,St.image[rt])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),K.__version=at.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function nt(L,y,X,et,at,K){const Lt=s.convert(X.format,X.colorSpace),vt=s.convert(X.type),At=v(X.internalFormat,Lt,vt,X.colorSpace),qt=n.get(y),ft=n.get(X);if(ft.__renderTarget=y,!qt.__hasExternalTextures){const Rt=Math.max(1,y.width>>K),zt=Math.max(1,y.height>>K);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,K,At,Rt,zt,y.depth,0,Lt,vt,null):e.texImage2D(at,K,At,Rt,zt,0,Lt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,at,ft.__webglTexture,0,Ft(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,at,ft.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(L,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),y.depthBuffer){const et=y.depthTexture,at=et&&et.isDepthTexture?et.type:null,K=_(y.stencilBuffer,at),Lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Ft(y);dt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,K,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,L)}else{const et=y.textures;for(let at=0;at<et.length;at++){const K=et[at],Lt=s.convert(K.format,K.colorSpace),vt=s.convert(K.type),At=v(K.internalFormat,Lt,vt,K.colorSpace),qt=Ft(y);X&&dt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,At,y.width,y.height):dt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,At,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,At,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(L,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(y.depthTexture);et.__renderTarget=y,(!et.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const at=et.__webglTexture,K=Ft(y);if(y.depthTexture.format===$n)dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(y.depthTexture.format===zi)dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function xt(L){const y=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){const et=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){const at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",at)};et.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=et}if(L.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ot(y.__webglFramebuffer,L)}else if(X){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=i.createRenderbuffer(),tt(y.__webglDepthbuffer[et],L,!1);else{const at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),tt(y.__webglDepthbuffer,L,!1);else{const et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(L,y,X){const et=n.get(L);y!==void 0&&nt(et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&xt(L)}function mt(L){const y=L.texture,X=n.get(L),et=n.get(y);L.addEventListener("dispose",C);const at=L.textures,K=L.isWebGLCubeRenderTarget===!0,Lt=at.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++),K){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let At=0;At<y.mipmaps.length;At++)X.__webglFramebuffer[vt][At]=i.createFramebuffer()}else X.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<y.mipmaps.length;vt++)X.__webglFramebuffer[vt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let vt=0,At=at.length;vt<At;vt++){const qt=n.get(at[vt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&dt(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){const At=at[vt];X.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);const qt=s.convert(At.format,At.colorSpace),ft=s.convert(At.type),Rt=v(At.internalFormat,qt,ft,At.colorSpace,L.isXRRenderTarget===!0),zt=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),it(i.TEXTURE_CUBE_MAP,y);for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0)for(let At=0;At<y.mipmaps.length;At++)nt(X.__webglFramebuffer[vt][At],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,At);else nt(X.__webglFramebuffer[vt],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(y)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let vt=0,At=at.length;vt<At;vt++){const qt=at[vt],ft=n.get(qt);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),it(i.TEXTURE_2D,qt),nt(X.__webglFramebuffer,L,qt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(qt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),it(vt,y),y.mipmaps&&y.mipmaps.length>0)for(let At=0;At<y.mipmaps.length;At++)nt(X.__webglFramebuffer[At],L,y,i.COLOR_ATTACHMENT0,vt,At);else nt(X.__webglFramebuffer,L,y,i.COLOR_ATTACHMENT0,vt,0);m(y)&&d(vt),e.unbindTexture()}L.depthBuffer&&xt(L)}function H(L){const y=L.textures;for(let X=0,et=y.length;X<et;X++){const at=y[X];if(m(at)){const K=E(L),Lt=n.get(at).__webglTexture;e.bindTexture(K,Lt),d(K),e.unbindTexture()}}}const ut=[],P=[];function Nt(L){if(L.samples>0){if(dt(L)===!1){const y=L.textures,X=L.width,et=L.height;let at=i.COLOR_BUFFER_BIT;const K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(L),vt=y.length>1;if(vt)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let At=0;At<y.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);const qt=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,X,et,0,0,X,et,at,i.NEAREST),l===!0&&(ut.length=0,P.length=0,ut.push(i.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ut.push(K),P.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);const qt=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ft(L){return Math.min(r.maxSamples,L.samples)}function dt(L){const y=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function yt(L){const y=a.render.frame;u.get(L)!==y&&(u.set(L,y),L.update())}function ee(L,y){const X=L.colorSpace,et=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==ki&&X!==Zn&&(pe.getTransfer(X)===_e?(et!==en||at!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function Ut(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=I,this.rebindTextures=ht,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=dt}function Nm(i,t){function e(n,r=Zn){let s;const a=pe.getTransfer(r);if(n===vn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.BYTE;if(n===wl)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===pr)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Pl)return i.RGB;if(n===en)return i.RGBA;if(n===Ll)return i.LUMINANCE;if(n===Dl)return i.LUMINANCE_ALPHA;if(n===$n)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===$r||n===jr||n===Qr||n===ts)if(a===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===xo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===mo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===Mo||n===So)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vo||n===Mo)return a===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===So)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===Eo||n===To||n===bo||n===Ao||n===wo||n===Ro||n===Co||n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===es||n===Bo||n===Fo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===es)return a===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Oo||n===zo||n===ko)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===es)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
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

}`;class Om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ve,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bn({vertexShader:Bm,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zm extends Vi{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null;const g=new Om,m=e.getContextAttributes();let d=null,E=null;const v=[],_=[],A=new It;let b=null;const C=new cn;C.viewport=new be;const R=new cn;R.viewport=new be;const S=[C,R],M=new of;let w=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=v[G];return j===void 0&&(j=new Os,v[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=v[G];return j===void 0&&(j=new Os,v[G]=j),j.getGripSpace()},this.getHand=function(G){let j=v[G];return j===void 0&&(j=new Os,v[G]=j),j.getHandSpace()};function B(G){const j=_.indexOf(G.inputSource);if(j===-1)return;const nt=v[j];nt!==void 0&&(nt.update(G.inputSource,G.frame,c||a),nt.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",W);for(let G=0;G<v.length;G++){const j=_[G];j!==null&&(_[G]=null,v[G].disconnect(j))}w=null,k=null,g.reset(),t.setRenderTarget(d),p=null,h=null,f=null,r=null,E=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,tt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?zi:$n,tt=m.stencil?Oi:zn);const xt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};f=new XRWebGLBinding(r,e),h=f.createProjectionLayer(xt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new kn(h.textureWidth,h.textureHeight,{format:en,type:vn,depthTexture:new as(h.textureWidth,h.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,nt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new kn(p.framebufferWidth,p.framebufferHeight,{format:en,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(G){for(let j=0;j<G.removed.length;j++){const nt=G.removed[j],tt=_.indexOf(nt);tt>=0&&(_[tt]=null,v[tt].disconnect(nt))}for(let j=0;j<G.added.length;j++){const nt=G.added[j];let tt=_.indexOf(nt);if(tt===-1){for(let xt=0;xt<v.length;xt++)if(xt>=_.length){_.push(nt),tt=xt;break}else if(_[xt]===null){_[xt]=nt,tt=xt;break}if(tt===-1)break}const ot=v[tt];ot&&ot.connect(nt)}}const D=new O,N=new O;function I(G,j,nt){D.setFromMatrixPosition(j.matrixWorld),N.setFromMatrixPosition(nt.matrixWorld);const tt=D.distanceTo(N),ot=j.projectionMatrix.elements,xt=nt.projectionMatrix.elements,ht=ot[14]/(ot[10]-1),mt=ot[14]/(ot[10]+1),H=(ot[9]+1)/ot[5],ut=(ot[9]-1)/ot[5],P=(ot[8]-1)/ot[0],Nt=(xt[8]+1)/xt[0],Ft=ht*P,dt=ht*Nt,yt=tt/(-P+Nt),ee=yt*-P;if(j.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ee),G.translateZ(yt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ot[10]===-1)G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Ut=ht+yt,L=mt+yt,y=Ft-ee,X=dt+(tt-ee),et=H*mt/L*Ut,at=ut*mt/L*Ut;G.projectionMatrix.makePerspective(y,X,et,at,Ut,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function q(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let j=G.near,nt=G.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),M.near=R.near=C.near=j,M.far=R.far=C.far=nt,(w!==M.near||k!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,k=M.far),C.layers.mask=G.layers.mask|2,R.layers.mask=G.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;const tt=G.parent,ot=M.cameras;q(M,tt);for(let xt=0;xt<ot.length;xt++)q(ot[xt],tt);ot.length===2?I(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),st(G,M,tt)};function st(G,j,nt){nt===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(nt.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=hr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let Q=null;function it(G,j){if(u=j.getViewerPose(c||a),x=j,u!==null){const nt=u.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let tt=!1;nt.length!==M.cameras.length&&(M.cameras.length=0,tt=!0);for(let ht=0;ht<nt.length;ht++){const mt=nt[ht];let H=null;if(p!==null)H=p.getViewport(mt);else{const P=f.getViewSubImage(h,mt);H=P.viewport,ht===0&&(t.setRenderTargetTextures(E,P.colorTexture,h.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(E))}let ut=S[ht];ut===void 0&&(ut=new cn,ut.layers.enable(ht),ut.viewport=new be,S[ht]=ut),ut.matrix.fromArray(mt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(mt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(H.x,H.y,H.width,H.height),ht===0&&(M.matrix.copy(ut.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),tt===!0&&M.cameras.push(ut)}const ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const ht=f.getDepthInformation(nt[0]);ht&&ht.isValid&&ht.texture&&g.init(t,ht,r.renderState)}}for(let nt=0;nt<v.length;nt++){const tt=_[nt],ot=v[nt];tt!==null&&ot!==void 0&&ot.update(tt,j,c||a)}Q&&Q(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}const ct=new Ql;ct.setAnimationLoop(it),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}}const ri=new Tn,km=new xe;function Hm(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Vl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,E,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),x(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),g(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ge&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ge&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const E=t.get(d),v=E.envMap,_=E.envMapRotation;v&&(m.envMap.value=v,ri.copy(_),ri.x*=-1,ri.y*=-1,ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(km.makeRotationFromEuler(ri)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){const E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Gm(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){const _=v.program;n.uniformBlockBinding(E,_)}function c(E,v){let _=r[E.id];_===void 0&&(x(E),_=u(E),r[E.id]=_,E.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(E,A);const b=t.render.frame;s[E.id]!==b&&(h(E),s[E.id]=b)}function u(E){const v=f();E.__bindingPointIndex=v;const _=i.createBuffer(),A=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){const v=r[E.id],_=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,C=_.length;b<C;b++){const R=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=R.length;S<M;S++){const w=R[S];if(p(w,b,S,A)===!0){const k=w.__offset,B=Array.isArray(w.value)?w.value:[w.value];let Y=0;for(let W=0;W<B.length;W++){const D=B[W],N=g(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,k+Y,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,Y),Y+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,v,_,A){const b=E.value,C=v+"_"+_;if(A[C]===void 0)return typeof b=="number"||typeof b=="boolean"?A[C]=b:A[C]=b.clone(),!0;{const R=A[C];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[C]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function x(E){const v=E.uniforms;let _=0;const A=16;for(let C=0,R=v.length;C<R;C++){const S=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,w=S.length;M<w;M++){const k=S[M],B=Array.isArray(k.value)?k.value:[k.value];for(let Y=0,W=B.length;Y<W;Y++){const D=B[Y],N=g(D),I=_%A,q=I%N.boundary,st=I+q;_+=q,st!==0&&A-st<N.storage&&(_+=A-st),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=N.storage}}}const b=_%A;return b>0&&(_+=A-b),E.__size=_,E.__cache={},this}function g(E){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){const v=E.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const E in r)i.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}class Vm{constructor(t={}){const{canvas:e=uu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,d=null;const E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Jn,this.toneMappingExposure=1;const _=this;let A=!1,b=0,C=0,R=null,S=-1,M=null;const w=new be,k=new be;let B=null;const Y=new jt(0);let W=0,D=e.width,N=e.height,I=1,q=null,st=null;const Q=new be(0,0,D,N),it=new be(0,0,D,N);let ct=!1;const G=new ta;let j=!1,nt=!1;this.transmissionResolutionScale=1;const tt=new xe,ot=new xe,xt=new O,ht=new be,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function ut(){return R===null?I:1}let P=n;function Nt(T,U){return e.getContext(T,U)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vo}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",St,!1),P===null){const U="webgl2";if(P=Nt(U,T),P===null)throw Nt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ft,dt,yt,ee,Ut,L,y,X,et,at,K,Lt,vt,At,qt,ft,Rt,zt,Gt,Ct,ne,Xt,se,F;function gt(){Ft=new Qd(P),Ft.init(),Xt=new Nm(P,Ft),dt=new Yd(P,Ft,t,Xt),yt=new Im(P,Ft),dt.reverseDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),ee=new np(P),Ut=new Mm,L=new Um(P,Ft,yt,Ut,dt,Xt,ee),y=new Zd(_),X=new jd(_),et=new lf(P),se=new Wd(P,et),at=new tp(P,et,ee,se),K=new rp(P,at,et,ee),Gt=new ip(P,dt,L),ft=new qd(Ut),Lt=new vm(_,y,X,Ft,dt,se,ft),vt=new Hm(_,Ut),At=new ym,qt=new Rm(Ft),zt=new Vd(_,y,X,yt,K,p,l),Rt=new Lm(_,K,dt),F=new Gm(P,ee,dt,yt),Ct=new Xd(P,Ft,ee),ne=new ep(P,Ft,ee),ee.programs=Lt.programs,_.capabilities=dt,_.extensions=Ft,_.properties=Ut,_.renderLists=At,_.shadowMap=Rt,_.state=yt,_.info=ee}gt();const $=new zm(_,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(T){T!==void 0&&(I=T,this.setSize(D,N,!1))},this.getSize=function(T){return T.set(D,N)},this.setSize=function(T,U,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,N=U,e.width=Math.floor(T*I),e.height=Math.floor(U*I),V===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(D*I,N*I).floor()},this.setDrawingBufferSize=function(T,U,V){D=T,N=U,I=V,e.width=Math.floor(T*V),e.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,U,V,Z){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,U,V,Z),yt.viewport(w.copy(Q).multiplyScalar(I).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,U,V,Z){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,U,V,Z),yt.scissor(k.copy(it).multiplyScalar(I).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){yt.setScissorTest(ct=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,V=!0){let Z=0;if(T){let z=!1;if(R!==null){const lt=R.texture.format;z=lt===Jo||lt===Ko||lt===Zo}if(z){const lt=R.texture.type,pt=lt===vn||lt===zn||lt===fr||lt===Oi||lt===Xo||lt===Yo,bt=zt.getClearColor(),Pt=zt.getClearAlpha(),Wt=bt.r,wt=bt.g,Dt=bt.b;pt?(x[0]=Wt,x[1]=wt,x[2]=Dt,x[3]=Pt,P.clearBufferuiv(P.COLOR,0,x)):(g[0]=Wt,g[1]=wt,g[2]=Dt,g[3]=Pt,P.clearBufferiv(P.COLOR,0,g))}else Z|=P.COLOR_BUFFER_BIT}U&&(Z|=P.DEPTH_BUFFER_BIT),V&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),zt.dispose(),At.dispose(),qt.dispose(),Ut.dispose(),y.dispose(),X.dispose(),K.dispose(),se.dispose(),F.dispose(),Lt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Sr),$.removeEventListener("sessionend",yr),wn.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=ee.autoReset,U=Rt.enabled,V=Rt.autoUpdate,Z=Rt.needsUpdate,z=Rt.type;gt(),ee.autoReset=T,Rt.enabled=U,Rt.autoUpdate=V,Rt.needsUpdate=Z,Rt.type=z}function St(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){const U=T.target;U.removeEventListener("dispose",Yt),Vt(U)}function Vt(T){De(T),Ut.remove(T)}function De(T){const U=Ut.get(T).programs;U!==void 0&&(U.forEach(function(V){Lt.releaseProgram(V)}),T.isShaderMaterial&&Lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,Z,z,lt){U===null&&(U=mt);const pt=z.isMesh&&z.matrixWorld.determinant()<0,bt=J(T,U,V,Z,z);yt.setMaterial(Z,pt);let Pt=V.index,Wt=1;if(Z.wireframe===!0){if(Pt=at.getWireframeAttribute(V),Pt===void 0)return;Wt=2}const wt=V.drawRange,Dt=V.attributes.position;let ie=wt.start*Wt,he=(wt.start+wt.count)*Wt;lt!==null&&(ie=Math.max(ie,lt.start*Wt),he=Math.min(he,(lt.start+lt.count)*Wt)),Pt!==null?(ie=Math.max(ie,0),he=Math.min(he,Pt.count)):Dt!=null&&(ie=Math.max(ie,0),he=Math.min(he,Dt.count));const Te=he-ie;if(Te<0||Te===1/0)return;se.setup(z,Z,bt,V,Pt);let ve,le=Ct;if(Pt!==null&&(ve=et.get(Pt),le=ne,le.setIndex(ve)),z.isMesh)Z.wireframe===!0?(yt.setLineWidth(Z.wireframeLinewidth*ut()),le.setMode(P.LINES)):le.setMode(P.TRIANGLES);else if(z.isLine){let Ot=Z.linewidth;Ot===void 0&&(Ot=1),yt.setLineWidth(Ot*ut()),z.isLineSegments?le.setMode(P.LINES):z.isLineLoop?le.setMode(P.LINE_LOOP):le.setMode(P.LINE_STRIP)}else z.isPoints?le.setMode(P.POINTS):z.isSprite&&le.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)si("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,Ce=z._multiDrawCounts,de=z._multiDrawCount,hn=Pt?et.get(Pt).bytesPerElement:1,pi=Ut.get(Z).currentProgram.getUniforms();for(let Je=0;Je<de;Je++)pi.setValue(P,"_gl_DrawID",Je),le.render(Ot[Je]/hn,Ce[Je])}else if(z.isInstancedMesh)le.renderInstances(ie,Te,z.count);else if(V.isInstancedBufferGeometry){const Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,Ot);le.renderInstances(ie,Te,Ce)}else le.render(ie,Te)};function oe(T,U,V){T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,qi(T,U,V),T.side=On,T.needsUpdate=!0,qi(T,U,V),T.side=Sn):qi(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),d=qt.get(V),d.init(U),v.push(d),V.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),T!==V&&T.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const Z=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const lt=z.material;if(lt)if(Array.isArray(lt))for(let pt=0;pt<lt.length;pt++){const bt=lt[pt];oe(bt,V,z),Z.add(bt)}else oe(lt,V,z),Z.add(lt)}),d=v.pop(),Z},this.compileAsync=function(T,U,V=null){const Z=this.compile(T,U,V);return new Promise(z=>{function lt(){if(Z.forEach(function(pt){Ut.get(pt).currentProgram.isReady()&&Z.delete(pt)}),Z.size===0){z(T);return}setTimeout(lt,10)}Ft.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let We=null;function fn(T){We&&We(T)}function Sr(){wn.stop()}function yr(){wn.start()}const wn=new Ql;wn.setAnimationLoop(fn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(T){We=T,$.setAnimationLoop(T),T===null?wn.stop():wn.start()},$.addEventListener("sessionstart",Sr),$.addEventListener("sessionend",yr),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,U,R),d=qt.get(T,v.length),d.init(U),v.push(d),ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),G.setFromProjectionMatrix(ot),nt=this.localClippingEnabled,j=ft.init(this.clippingPlanes,nt),m=At.get(T,E.length),m.init(),E.push(m),$.enabled===!0&&$.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&Er(lt,U,-1/0,_.sortObjects)}Er(T,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,st),H=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,H&&zt.addToRenderList(m,T),this.info.render.frame++,j===!0&&ft.beginShadows();const V=d.state.shadowsArray;Rt.render(V,T,U),j===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,z=m.transmissive;if(d.setupLights(),U.isArrayCamera){const lt=U.cameras;if(z.length>0)for(let pt=0,bt=lt.length;pt<bt;pt++){const Pt=lt[pt];ds(Z,z,T,Pt)}H&&zt.render(T);for(let pt=0,bt=lt.length;pt<bt;pt++){const Pt=lt[pt];hs(m,T,Pt,Pt.viewport)}}else z.length>0&&ds(Z,z,T,U),H&&zt.render(T),hs(m,T,U);R!==null&&C===0&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,U),se.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],j===!0&&ft.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Er(T,U,V,Z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){Z&&ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);const pt=K.update(T),bt=T.material;bt.visible&&m.push(T,pt,bt,V,ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){const pt=K.update(T),bt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ht.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),ht.copy(pt.boundingSphere.center)),ht.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(bt)){const Pt=pt.groups;for(let Wt=0,wt=Pt.length;Wt<wt;Wt++){const Dt=Pt[Wt],ie=bt[Dt.materialIndex];ie&&ie.visible&&m.push(T,pt,ie,V,ht.z,Dt)}}else bt.visible&&m.push(T,pt,bt,V,ht.z,null)}}const lt=T.children;for(let pt=0,bt=lt.length;pt<bt;pt++)Er(lt[pt],U,V,Z)}function hs(T,U,V,Z){const z=T.opaque,lt=T.transmissive,pt=T.transparent;d.setupLightsView(V),j===!0&&ft.setGlobalState(_.clippingPlanes,V),Z&&yt.viewport(w.copy(Z)),z.length>0&&Yi(z,U,V),lt.length>0&&Yi(lt,U,V),pt.length>0&&Yi(pt,U,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ds(T,U,V,Z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?pr:vn,minFilter:fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const lt=d.state.transmissionRenderTarget[Z.id],pt=Z.viewport||w;lt.setSize(pt.z*_.transmissionResolutionScale,pt.w*_.transmissionResolutionScale);const bt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(Y),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),H&&zt.render(V);const Pt=_.toneMapping;_.toneMapping=Jn;const Wt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),j===!0&&ft.setGlobalState(_.clippingPlanes,Z),Yi(T,V,Z),L.updateMultisampleRenderTarget(lt),L.updateRenderTargetMipmap(lt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Dt=0,ie=U.length;Dt<ie;Dt++){const he=U[Dt],Te=he.object,ve=he.geometry,le=he.material,Ot=he.group;if(le.side===Sn&&Te.layers.test(Z.layers)){const Ce=le.side;le.side=Ge,le.needsUpdate=!0,ps(Te,V,Z,ve,le,Ot),le.side=Ce,le.needsUpdate=!0,wt=!0}}wt===!0&&(L.updateMultisampleRenderTarget(lt),L.updateRenderTargetMipmap(lt))}_.setRenderTarget(bt),_.setClearColor(Y,W),Wt!==void 0&&(Z.viewport=Wt),_.toneMapping=Pt}function Yi(T,U,V){const Z=U.isScene===!0?U.overrideMaterial:null;for(let z=0,lt=T.length;z<lt;z++){const pt=T[z],bt=pt.object,Pt=pt.geometry,Wt=Z===null?pt.material:Z,wt=pt.group;bt.layers.test(V.layers)&&ps(bt,U,V,Pt,Wt,wt)}}function ps(T,U,V,Z,z,lt){T.onBeforeRender(_,U,V,Z,z,lt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(_,U,V,Z,T,lt),z.transparent===!0&&z.side===Sn&&z.forceSinglePass===!1?(z.side=Ge,z.needsUpdate=!0,_.renderBufferDirect(V,U,Z,z,T,lt),z.side=On,z.needsUpdate=!0,_.renderBufferDirect(V,U,Z,z,T,lt),z.side=Sn):_.renderBufferDirect(V,U,Z,z,T,lt),T.onAfterRender(_,U,V,Z,z,lt)}function qi(T,U,V){U.isScene!==!0&&(U=mt);const Z=Ut.get(T),z=d.state.lights,lt=d.state.shadowsArray,pt=z.state.version,bt=Lt.getParameters(T,z.state,lt,U,V),Pt=Lt.getProgramCacheKey(bt);let Wt=Z.programs;Z.environment=T.isMeshStandardMaterial?U.environment:null,Z.fog=U.fog,Z.envMap=(T.isMeshStandardMaterial?X:y).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",Yt),Wt=new Map,Z.programs=Wt);let wt=Wt.get(Pt);if(wt!==void 0){if(Z.currentProgram===wt&&Z.lightsStateVersion===pt)return gs(T,bt),wt}else bt.uniforms=Lt.getUniforms(T),T.onBeforeCompile(bt,_),wt=Lt.acquireProgram(bt,Pt),Wt.set(Pt,wt),Z.uniforms=bt.uniforms;const Dt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=ft.uniform),gs(T,bt),Z.needsLights=kt(T),Z.lightsStateVersion=pt,Z.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=wt,Z.uniformsList=null,wt}function ms(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=ns.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function gs(T,U){const V=Ut.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function J(T,U,V,Z,z){U.isScene!==!0&&(U=mt),L.resetTextureUnits();const lt=U.fog,pt=Z.isMeshStandardMaterial?U.environment:null,bt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ki,Pt=(Z.isMeshStandardMaterial?X:y).get(Z.envMap||pt),Wt=Z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,wt=!!V.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,he=!!V.morphAttributes.color;let Te=Jn;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Te=_.toneMapping);const ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,le=ve!==void 0?ve.length:0,Ot=Ut.get(Z),Ce=d.state.lights;if(j===!0&&(nt===!0||T!==M)){const Oe=T===M&&Z.id===S;ft.setState(Z,T,Oe)}let de=!1;Z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ce.state.version||Ot.outputColorSpace!==bt||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Pt||Z.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ft.numPlanes||Ot.numIntersection!==ft.numIntersection)||Ot.vertexAlphas!==Wt||Ot.vertexTangents!==wt||Ot.morphTargets!==Dt||Ot.morphNormals!==ie||Ot.morphColors!==he||Ot.toneMapping!==Te||Ot.morphTargetsCount!==le)&&(de=!0):(de=!0,Ot.__version=Z.version);let hn=Ot.currentProgram;de===!0&&(hn=qi(Z,U,z));let pi=!1,Je=!1,Zi=!1;const ye=hn.getUniforms(),rn=Ot.uniforms;if(yt.useProgram(hn.program)&&(pi=!0,Je=!0,Zi=!0),Z.id!==S&&(S=Z.id,Je=!0),pi||M!==T){yt.buffers.depth.getReversed()?(tt.copy(T.projectionMatrix),hu(tt),du(tt),ye.setValue(P,"projectionMatrix",tt)):ye.setValue(P,"projectionMatrix",T.projectionMatrix),ye.setValue(P,"viewMatrix",T.matrixWorldInverse);const Xe=ye.map.cameraPosition;Xe!==void 0&&Xe.setValue(P,xt.setFromMatrixPosition(T.matrixWorld)),dt.logarithmicDepthBuffer&&ye.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Je=!0,Zi=!0)}if(z.isSkinnedMesh){ye.setOptional(P,z,"bindMatrix"),ye.setOptional(P,z,"bindMatrixInverse");const Oe=z.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ye.setValue(P,"boneTexture",Oe.boneTexture,L))}z.isBatchedMesh&&(ye.setOptional(P,z,"batchingTexture"),ye.setValue(P,"batchingTexture",z._matricesTexture,L),ye.setOptional(P,z,"batchingIdTexture"),ye.setValue(P,"batchingIdTexture",z._indirectTexture,L),ye.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ye.setValue(P,"batchingColorTexture",z._colorsTexture,L));const sn=V.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Gt.update(z,V,hn),(Je||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,ye.setValue(P,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(rn.envMap.value=Pt,rn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),Je&&(ye.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Tt(rn,Zi),lt&&Z.fog===!0&&vt.refreshFogUniforms(rn,lt),vt.refreshMaterialUniforms(rn,Z,I,N,d.state.transmissionRenderTarget[T.id]),ns.upload(P,ms(Ot),rn,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ns.upload(P,ms(Ot),rn,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(P,"center",z.center),ye.setValue(P,"modelViewMatrix",z.modelViewMatrix),ye.setValue(P,"normalMatrix",z.normalMatrix),ye.setValue(P,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Oe=Z.uniformsGroups;for(let Xe=0,_s=Oe.length;Xe<_s;Xe++){const jn=Oe[Xe];F.update(jn,hn),F.bind(jn,hn)}}return hn}function Tt(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function kt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,U,V){Ut.get(T.texture).__webglTexture=U,Ut.get(T.depthTexture).__webglTexture=V;const Z=Ut.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=V===void 0,Z.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const V=Ut.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const Ht=P.createFramebuffer();this.setRenderTarget=function(T,U=0,V=0){R=T,b=U,C=V;let Z=!0,z=null,lt=!1,pt=!1;if(T){const Pt=Ut.get(T);if(Pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(Pt.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Pt.__hasExternalTextures)L.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Dt=T.depthTexture;if(Pt.__boundDepthTexture!==Dt){if(Dt!==null&&Ut.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(pt=!0);const wt=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(wt[U])?z=wt[U][V]:z=wt[U],lt=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?z=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(wt)?z=wt[V]:z=wt,w.copy(T.viewport),k.copy(T.scissor),B=T.scissorTest}else w.copy(Q).multiplyScalar(I).floor(),k.copy(it).multiplyScalar(I).floor(),B=ct;if(V!==0&&(z=Ht),yt.bindFramebuffer(P.FRAMEBUFFER,z)&&Z&&yt.drawBuffers(T,z),yt.viewport(w),yt.scissor(k),yt.setScissorTest(B),lt){const Pt=Ut.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,V)}else if(pt){const Pt=Ut.get(T.texture),Wt=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,V,Wt)}else if(T!==null&&V!==0){const Pt=Ut.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(T,U,V,Z,z,lt,pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){yt.bindFramebuffer(P.FRAMEBUFFER,bt);try{const Pt=T.texture,Wt=Pt.format,wt=Pt.type;if(!dt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Z&&V>=0&&V<=T.height-z&&P.readPixels(U,V,Z,z,Xt.convert(Wt),Xt.convert(wt),lt)}finally{const Pt=R!==null?Ut.get(R).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,Z,z,lt,pt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){const Pt=T.texture,Wt=Pt.format,wt=Pt.type;if(!dt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-Z&&V>=0&&V<=T.height-z){yt.bindFramebuffer(P.FRAMEBUFFER,bt);const Dt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),P.readPixels(U,V,Z,z,Xt.convert(Wt),Xt.convert(wt),0);const ie=R!==null?Ut.get(R).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,ie);const he=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fu(P,he,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer(Dt),P.deleteSync(he),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,V=0){T.isTexture!==!0&&(si("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-V),z=Math.floor(T.image.width*Z),lt=Math.floor(T.image.height*Z),pt=U!==null?U.x:0,bt=U!==null?U.y:0;L.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,pt,bt,z,lt),yt.unbindTexture()};const ae=P.createFramebuffer(),Bt=P.createFramebuffer();this.copyTextureToTexture=function(T,U,V=null,Z=null,z=0,lt=null){T.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],U=arguments[2],lt=arguments[3]||0,V=null),lt===null&&(z!==0?(si("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=z,z=0):lt=0);let pt,bt,Pt,Wt,wt,Dt,ie,he,Te;const ve=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(V!==null)pt=V.max.x-V.min.x,bt=V.max.y-V.min.y,Pt=V.isBox3?V.max.z-V.min.z:1,Wt=V.min.x,wt=V.min.y,Dt=V.isBox3?V.min.z:0;else{const sn=Math.pow(2,-z);pt=Math.floor(ve.width*sn),bt=Math.floor(ve.height*sn),T.isDataArrayTexture?Pt=ve.depth:T.isData3DTexture?Pt=Math.floor(ve.depth*sn):Pt=1,Wt=0,wt=0,Dt=0}Z!==null?(ie=Z.x,he=Z.y,Te=Z.z):(ie=0,he=0,Te=0);const le=Xt.convert(U.format),Ot=Xt.convert(U.type);let Ce;U.isData3DTexture?(L.setTexture3D(U,0),Ce=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(L.setTexture2DArray(U,0),Ce=P.TEXTURE_2D_ARRAY):(L.setTexture2D(U,0),Ce=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const de=P.getParameter(P.UNPACK_ROW_LENGTH),hn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),pi=P.getParameter(P.UNPACK_SKIP_PIXELS),Je=P.getParameter(P.UNPACK_SKIP_ROWS),Zi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ve.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Dt);const ye=T.isDataArrayTexture||T.isData3DTexture,rn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const sn=Ut.get(T),Oe=Ut.get(U),Xe=Ut.get(sn.__renderTarget),_s=Ut.get(Oe.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Xe.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let jn=0;jn<Pt;jn++)ye&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,z,Dt+jn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.get(U).__webglTexture,lt,Te+jn)),P.blitFramebuffer(Wt,wt,pt,bt,ie,he,pt,bt,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Ut.has(T)){const sn=Ut.get(T),Oe=Ut.get(U);yt.bindFramebuffer(P.READ_FRAMEBUFFER,ae),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Bt);for(let Xe=0;Xe<Pt;Xe++)ye?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,sn.__webglTexture,z,Dt+Xe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,sn.__webglTexture,z),rn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,lt,Te+Xe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,lt),z!==0?P.blitFramebuffer(Wt,wt,pt,bt,ie,he,pt,bt,P.COLOR_BUFFER_BIT,P.NEAREST):rn?P.copyTexSubImage3D(Ce,lt,ie,he,Te+Xe,Wt,wt,pt,bt):P.copyTexSubImage2D(Ce,lt,ie,he,Wt,wt,pt,bt);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else rn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ce,lt,ie,he,Te,pt,bt,Pt,le,Ot,ve.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ce,lt,ie,he,Te,pt,bt,Pt,le,ve.data):P.texSubImage3D(Ce,lt,ie,he,Te,pt,bt,Pt,le,Ot,ve):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,lt,ie,he,pt,bt,le,Ot,ve.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,lt,ie,he,ve.width,ve.height,le,ve.data):P.texSubImage2D(P.TEXTURE_2D,lt,ie,he,pt,bt,le,Ot,ve);P.pixelStorei(P.UNPACK_ROW_LENGTH,de),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,pi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zi),lt===0&&U.generateMipmaps&&P.generateMipmap(Ce),yt.unbindTexture()},this.copyTextureToTexture3D=function(T,U,V=null,Z=null,z=0){return T.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],U=arguments[3],z=arguments[4]||0),si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,V,Z,z)},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){b=0,C=0,R=null,yt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const hl="01-suburban-drive",te=19930407,Li=28,Wm=1.75,Zt=0,Qe={pos:[0,1.58,0],lookAt:[0,3.65,-24],fov:64,near:.2,far:550,suspensionAmpY:.011,suspensionFreqHz:2.8},ce={guardrail:{id:"guardrail",label:"GUARDRAIL",z:-4.2,surfaceY:1.05,width:.42},powerline:{id:"powerline",label:"POWERLINE",z:-12,surfaceY:5.2,width:.14},rooftop:{id:"rooftop",label:"ROOFTOP",z:-28,surfaceY:4.9,width:5.6}},Me={visibleHalfSpanX:190,barrierSegmentM:8,delineatorSpacingM:12,utilityPoleSpacingM:32,powerlineSagM:.58,latticeTowerZ:-18.5,latticeTowerSpacingM:72,mountainZ:-255,mountainLengthX:960};function cs(i,t=0){const e=Me.utilityPoleSpacingM,r=(i%e+e)%e/e,s=4*r*(1-r)*Me.powerlineSagM;return ce.powerline.surfaceY-s+t}const er=[{tStart:0,tEnd:.55,fromTrack:"powerline",toTrack:"powerline",action:"run",arcHeight:0,xOffsetStart:-1.1,xOffsetEnd:-.4},{tStart:.55,tEnd:1.15,fromTrack:"powerline",toTrack:"rooftop",action:"vault",arcHeight:1.5,xOffsetStart:-.4,xOffsetEnd:.6},{tStart:1.15,tEnd:2.05,fromTrack:"rooftop",toTrack:"rooftop",action:"run",arcHeight:0,xOffsetStart:.6,xOffsetEnd:.2},{tStart:2.05,tEnd:2.65,fromTrack:"rooftop",toTrack:"guardrail",action:"dive",arcHeight:.9,xOffsetStart:.2,xOffsetEnd:-.45},{tStart:2.65,tEnd:3.55,fromTrack:"guardrail",toTrack:"guardrail",action:"skim",arcHeight:0,xOffsetStart:-.45,xOffsetEnd:-.05},{tStart:3.55,tEnd:4.5,fromTrack:"guardrail",toTrack:"powerline",action:"launch",arcHeight:1.35,xOffsetStart:-.05,xOffsetEnd:-.8}];function dl(i){const t=Math.max(0,i),e=er[er.length-1].tEnd,n=t%e,r=t*Li;let s=er[er.length-1];for(const _ of er)if(n>=_.tStart&&n<=_.tEnd){s=_;break}const a=Math.max(.001,s.tEnd-s.tStart),o=Math.min(1,Math.max(0,(n-s.tStart)/a)),l=o*o*(3-2*o),c=ce[s.fromTrack],u=ce[s.toTrack],f=s.xOffsetStart+(s.xOffsetEnd-s.xOffsetStart)*l,h=r+f,p=c.z+(u.z-c.z)*l,x=s.fromTrack==="powerline"?cs(h):c.surfaceY,g=s.toTrack==="powerline"?cs(h):u.surfaceY,m=4*o*(1-o)*s.arcHeight,d=x+(g-x)*l+m,E=s.action==="vault"||s.action==="dive"||s.action==="launch",v=o<.5?s.fromTrack:s.toTrack;return{worldX:h,xOffset:f,y:d,z:p,track:v,action:s.action,airborne:E,phase:o}}function re(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Xm=`
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ym=`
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
`;function qm(i){const t=new O(.58,.54,.61).normalize(),e=new xr(460,32,20),n=new bn({vertexShader:Xm,fragmentShader:Ym,uniforms:{uSunDir:{value:t}},side:Ge,depthWrite:!1,fog:!1}),r=new Kt(e,n);r.frustumCulled=!1,i.add(r),i.fog=new Qo(13229551,.0022);const s=new oa(10146047,9406584,1.24);i.add(s);const a=new dr(16774106,3.15);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.near=6,a.shadow.camera.far=160,a.shadow.camera.left=-56,a.shadow.camera.right=56,a.shadow.camera.top=38,a.shadow.camera.bottom=-16,a.shadow.bias=-5e-4,a.shadow.normalBias=.045;const o=new Se;i.add(o),a.target=o,i.add(a);const l=new dr(11918591,.52);l.position.set(-28,16,-24),i.add(l);const c=u=>{r.position.set(u,0,0);const f=Math.round(u/.5)*.5;a.position.set(f+t.x*68,t.y*68,-16+t.z*68),o.position.set(f,2.5,-20),o.updateMatrixWorld()};return c(0),{skyMesh:r,sunLight:a,sunTarget:o,hemiLight:s,update:c}}const Ke=1280,pl=[{id:"suburbs",label:"SUBURBS",accentColor:"#4ade80",startM:0,endM:360},{id:"commercial",label:"COMMERCIAL",accentColor:"#fbbf24",startM:360,endM:660},{id:"countryside",label:"COUNTRYSIDE",accentColor:"#a3e635",startM:660,endM:960},{id:"bridge",label:"RIVER BRIDGE",accentColor:"#38bdf8",startM:960,endM:1280}],ca=[{startM:210,endM:295},{startM:450,endM:560},{startM:900,endM:1210}],rc=[{startM:665,endM:1220}],He={startM:960,endM:1220};function vr(i){const t=i%Ke;return t<0?t+Ke:t}function Zm(i){const t=vr(i);for(const e of pl)if(t>=e.startM&&t<e.endM)return e;return pl[0]}function ua(i,t){for(const e of t)if(i>=e.startM&&i<e.endM)return!0;return!1}function gn(i){return!ua(vr(i),ca)}function ur(i){return!ua(vr(i),rc)}function Js(i,t){return t==="guardrail"?!0:t==="powerline"?gn(i):ur(i)}function Nn(i){const t=vr(i);return t>=He.startM&&t<He.endM}function qr(i,t){if(t==="guardrail")return{endingSoon:!1,metersLeft:1/0,gapActive:!1};const e=t==="powerline"?ca:rc,n=vr(i);if(ua(n,e))return{endingSoon:!1,metersLeft:0,gapActive:!0};let r=1/0;for(const s of e){const a=s.startM>=n?s.startM-n:Ke-n+s.startM;a<r&&(r=a)}return{endingSoon:r<=60,metersLeft:r,gapActive:!1}}function Km(i,t){const e=[],n=Math.floor(i/Ke),r=Math.floor(t/Ke);for(let s=n;s<=r;s++){const a=s*Ke;for(const o of ca){const l=a+o.startM;l>=i&&l<=t&&e.push({x:l,kind:"end"});const c=a+o.endM;c>=i&&c<=t&&e.push({x:c,kind:"start"})}}return e}function Jm(i,t){const e=[[-70,210],[295,450],[560,900]],n=[],r=Math.floor(i/Ke)-1,s=Math.floor(t/Ke)+1;for(let a=r;a<=s;a++){const o=a*Ke;for(const[l,c]of e){const u=o+l,f=o+c;f>=i&&u<=t&&n.push({startX:u,endX:f})}}return n}function $s(i){return i<0?0:i>255?255:Math.round(i)}function sc(i,t,e){const n=$s(i)<<16|$s(t)<<8|$s(e);return n===0?65793:n}function oc(i){return[i>>>16&255,i>>>8&255,i&255]}function ge(i,t){const[e,n,r]=oc(i);return sc(e*t,n*t,r*t)}function me(i,t,e=.045){const[n,r,s]=oc(i),a=(t()*2-1)*e,o=(t()*2-1)*(e*.35);return sc(n*(1+a+o),r*(1+a),s*(1+a-o))}class ue{nx;ny;nz;data;constructor(t,e,n){this.nx=Math.max(1,Math.floor(t)),this.ny=Math.max(1,Math.floor(e)),this.nz=Math.max(1,Math.floor(n)),this.data=new Uint32Array(this.nx*this.ny*this.nz)}inBounds(t,e,n){return t>=0&&t<this.nx&&e>=0&&e<this.ny&&n>=0&&n<this.nz}index(t,e,n){return t+this.nx*(n+this.nz*e)}get(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]:0}has(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]!==0:!1}set(t,e,n,r){const s=Math.floor(t),a=Math.floor(e),o=Math.floor(n);this.inBounds(s,a,o)&&(this.data[this.index(s,a,o)]=r===0?0:r&16777215||65793)}clear(t,e,n){const r=Math.floor(t),s=Math.floor(e),a=Math.floor(n);this.inBounds(r,s,a)&&(this.data[this.index(r,s,a)]=0)}fillBox(t,e,n,r,s,a,o,l,c=0){const u=Math.max(0,Math.floor(Math.min(t,r))),f=Math.min(this.nx,Math.ceil(Math.max(t,r))),h=Math.max(0,Math.floor(Math.min(e,s))),p=Math.min(this.ny,Math.ceil(Math.max(e,s))),x=Math.max(0,Math.floor(Math.min(n,a))),g=Math.min(this.nz,Math.ceil(Math.max(n,a))),m=typeof o=="function";for(let d=h;d<p;d++)for(let E=x;E<g;E++){let v=this.index(u,d,E);for(let _=u;_<f;_++,v++){let A=m?o(_,d,E):o;A!==0&&l&&c>0&&(A=me(A,l,c)),this.data[v]=A===0?0:A&16777215||65793}}}fillHollowBox(t,e,n,r,s,a,o,l,c,u=0){this.fillBox(t,e,n,r,s,a,l,c,u);const f=Math.max(1,Math.floor(o));r-t>f*2&&s-e>f*2&&a-n>f*2&&this.fillBox(t+f,e+f,n+f,r-f,s-f,a-f,0)}fillLine(t,e,n,r,s,a,o,l=0){const c=r-t,u=s-e,f=a-n,h=Math.max(1,Math.ceil(Math.max(Math.abs(c),Math.abs(u),Math.abs(f))*1.5)),p=typeof o=="function",x=Math.max(0,Math.floor(l));for(let g=0;g<=h;g++){const m=g/h,d=Math.round(t+c*m),E=Math.round(e+u*m),v=Math.round(n+f*m);if(x===0){const _=p?o(d,E,v):o;this.set(d,E,v,_)}else for(let _=-x;_<=x;_++)for(let A=-x;A<=x;A++)for(let b=-x;b<=x;b++)if(b*b+_*_+A*A<=x*x+.35){const C=d+b,R=E+_,S=v+A,M=p?o(C,R,S):o;this.set(C,R,S,M)}}}fillEllipsoid(t,e,n,r,s,a,o,l,c=0){const u=Math.max(0,Math.floor(t-r-1)),f=Math.min(this.nx,Math.ceil(t+r+1)),h=Math.max(0,Math.floor(e-s-1)),p=Math.min(this.ny,Math.ceil(e+s+1)),x=Math.max(0,Math.floor(n-a-1)),g=Math.min(this.nz,Math.ceil(n+a+1)),m=typeof o=="function";for(let d=h;d<p;d++){const E=(d+.5-e)/Math.max(.5,s);for(let v=x;v<g;v++){const _=(v+.5-n)/Math.max(.5,a);for(let A=u;A<f;A++){const b=(A+.5-t)/Math.max(.5,r),C=b*b+E*E+_*_,R=c>0&&l?1+(l()*2-1)*c:1;if(C<=R){const S=m?o(A,d,v):o;this.set(A,d,v,S)}}}}}fillPitchedRoof(t){const{x0:e,z0:n,x1:r,z1:s,baseY:a,peakHeight:o,overhang:l=2,ridgeAxis:c="x",tileColor:u,tileAltColor:f=ge(u,.92),ridgeColor:h,gableWallColor:p,eaveTrimColor:x,rng:g}=t,m=c==="x"?s-n:r-e,d=Math.max(1,m/2);for(let R=0;R<o;R++){const S=Math.floor(R/Math.max(1,o)*d);if(c==="x"){const M=n+S,w=s-S;w>M&&(this.fillBox(e,a+R,M,e+1,a+R+1,w,p,g,.03),this.fillBox(r-1,a+R,M,r,a+R+1,w,p,g,.03))}else{const M=e+S,w=r-S;w>M&&(this.fillBox(M,a+R,n,w,a+R+1,n+1,p,g,.03),this.fillBox(M,a+R,s-1,w,a+R+1,s,p,g,.03))}}const E=e-l,v=r+l,_=n-l,A=s+l,b=c==="x"?(n+s)*.5:(e+r)*.5,C=d+l;for(let R=_;R<A;R++)for(let S=E;S<v;S++){const M=c==="x"?R+.5:S+.5,w=Math.abs(M-b),k=Math.min(1,w/Math.max(1,C)),B=Math.round((1-k)*o),Y=a+B,W=S===E||S===v-1||R===_||R===A-1,D=w<1.1,N=(c==="x"?S:R)%2===0;let I=D?h:N?u:f;g&&!D&&(I=me(I,g,.04)),this.set(S,Y,R,I),Y-1>=a-1&&this.set(S,Y-1,R,W?x:ge(x,.85)),D&&this.set(S,Y+1,R,h)}}carveRecess(t){const{x0:e,y0:n,z0:r,x1:s,y1:a,z1:o,face:l,glassColor:c,frameColor:u,sillColor:f,mullion:h=!0,curtainColor:p}=t;this.fillBox(e,n,r,s,a,o,0);const x=Math.floor((e+s)*.5),g=Math.floor((n+a)*.5),m=Math.floor((r+o)*.5);for(let d=n;d<a;d++)for(let E=r;E<o;E++)for(let v=e;v<s;v++){const _=l==="+z"&&E===r||l==="-z"&&E===o-1||l==="+x"&&v===e||l==="-x"&&v===s-1;(d===n||d===a-1||(l==="+z"||l==="-z")&&(v===e||v===s-1)||(l==="+x"||l==="-x")&&(E===r||E===o-1))&&_?this.set(v,d,E,u):_&&(h&&(d===g||(l==="+z"||l==="-z")&&v===x||(l==="+x"||l==="-x")&&E===m)?this.set(v,d,E,u):p&&d>=a-2?this.set(v,d,E,p):this.set(v,d,E,c))}f&&(l==="+z"?this.fillBox(e-1,n-1,o-1,s+1,n,o+1,f):l==="-z"?this.fillBox(e-1,n-1,r-1,s+1,n,r+1,f):l==="+x"?this.fillBox(s-1,n-1,r-1,s+1,n,o+1,f):l==="-x"&&this.fillBox(e-1,n-1,r-1,e+1,n,o+1,f))}scatterWeathering(t,e){const n=e?.jitter??.032,r=e?.grimeHeight??3,s=e?.grimeStrength??.14,a=e?.topHighlight??.045;for(let o=0;o<this.ny;o++){const l=o<r?1-s*(1-o/Math.max(1,r)):1;for(let c=0;c<this.nz;c++){let u=this.index(0,o,c);for(let f=0;f<this.nx;f++,u++){let h=this.data[u];if(h===0)continue;let p=l;a>0&&!this.has(f,o+1,c)&&(p*=1+a),p!==1&&(h=ge(h,p)),n>0&&(h=me(h,t,n)),this.data[u]=h}}}}countFilled(){let t=0;for(let e=0;e<this.data.length;e++)this.data[e]!==0&&t++;return t}}const $m=[1,.8,.62,.45],jm=[{axis:0,dir:1,uAxis:2,vAxis:1,normal:[1,0,0],ccw:!1},{axis:0,dir:-1,uAxis:2,vAxis:1,normal:[-1,0,0],ccw:!0},{axis:1,dir:1,uAxis:0,vAxis:2,normal:[0,1,0],ccw:!1},{axis:1,dir:-1,uAxis:0,vAxis:2,normal:[0,-1,0],ccw:!0},{axis:2,dir:1,uAxis:0,vAxis:1,normal:[0,0,1],ccw:!0},{axis:2,dir:-1,uAxis:0,vAxis:1,normal:[0,0,-1],ccw:!1}];function Zr(i,t,e){return i&&t?3:(i?1:0)+(t?1:0)+(e?1:0)}function fe(i,t){const{voxelSize:e}=t,n=t.aoCurve??$m,r=[i.nx,i.ny,i.nz],s=t.origin??[i.nx*.5,0,i.nz*.5],a=[],o=[],l=[],c=[],u=new Map,f=new jt,h=E=>{let v=u.get(E);return v||(f.setHex(E).convertSRGBToLinear(),v=[f.r,f.g,f.b],u.set(E,v)),v};let p=0;const x=[0,0,0],g=[0,0,0],m=E=>i.has(E[0],E[1],E[2]);for(const E of jm){const{axis:v,dir:_,uAxis:A,vAxis:b,normal:C,ccw:R}=E,S=r[v],M=r[A],w=r[b],k=new Uint32Array(M*w),B=new Uint8Array(M*w);for(let Y=0;Y<S;Y++){k.fill(0),B.fill(0);for(let D=0;D<w;D++)for(let N=0;N<M;N++){x[v]=Y,x[A]=N,x[b]=D;const I=i.get(x[0],x[1],x[2]);if(I===0||(g[v]=Y+_,g[A]=N,g[b]=D,m(g)))continue;const q=(xt,ht)=>(g[v]=Y+_,g[A]=N+xt,g[b]=D+ht,m(g)),st=q(-1,0),Q=q(1,0),it=q(0,-1),ct=q(0,1),G=Zr(st,it,q(-1,-1)),j=Zr(Q,it,q(1,-1)),nt=Zr(Q,ct,q(1,1)),tt=Zr(st,ct,q(-1,1)),ot=N+D*M;k[ot]=I,B[ot]=G|j<<2|nt<<4|tt<<6}const W=Y+(_===1?1:0);for(let D=0;D<w;D++){let N=0;for(;N<M;){const I=N+D*M,q=k[I];if(q===0){N++;continue}const st=B[I];let Q=1;for(;N+Q<M&&k[I+Q]===q&&B[I+Q]===st;)Q++;let it=1;t:for(;D+it<w;){const P=N+(D+it)*M;for(let Nt=0;Nt<Q;Nt++)if(k[P+Nt]!==q||B[P+Nt]!==st)break t;it++}for(let P=0;P<it;P++){const Nt=N+(D+P)*M;for(let Ft=0;Ft<Q;Ft++)k[Nt+Ft]=0}const ct=st&3,G=st>>>2&3,j=st>>>4&3,nt=st>>>6&3,tt=[n[ct],n[G],n[j],n[nt]],[ot,xt,ht]=h(q),mt=a.length/3,H=[[N,D],[N+Q,D],[N+Q,D+it],[N,D+it]];for(let P=0;P<4;P++){const[Nt,Ft]=H[P],dt=[0,0,0];dt[v]=(W-s[v])*e,dt[A]=(Nt-s[A])*e,dt[b]=(Ft-s[b])*e,a.push(dt[0],dt[1],dt[2]),o.push(C[0],C[1],C[2]);const yt=tt[P];l.push(ot*yt,xt*yt,ht*yt)}const ut=ct+j>G+nt;R?ut?c.push(mt+1,mt+2,mt+3,mt+1,mt+3,mt):c.push(mt,mt+1,mt+2,mt,mt+2,mt+3):ut?c.push(mt+1,mt+3,mt+2,mt+1,mt,mt+3):c.push(mt,mt+2,mt+1,mt,mt+3,mt+2),p++,N+=Q}}}}const d=new un;return d.setAttribute("position",new Ae(a,3)),d.setAttribute("normal",new Ae(o,3)),d.setAttribute("color",new Ae(l,3)),d.setIndex(c),d.computeBoundingSphere(),d.computeBoundingBox(),{geometry:d,stats:{voxels:i.countFilled(),quads:p,triangles:p*2,vertices:a.length/3,voxelSize:e}}}function En(i){return new Re({vertexColors:!0,roughness:i?.roughness??.85,metalness:i?.metalness??.04})}function Qm(){const i=re(te+101),t=new ue(80,11,8),e=14078666;for(let n=0;n<80;n++){const r=n===0||n===79||n===39||n===40;for(let s=0;s<11;s++){let a=0,o=8;s>=2&&s<=4?(a=1,o=7):s>=5&&(a=2,o=6);const l=s<3?.8+s*.06:s>=9?1.04:.96+s*.01;for(let c=a;c<o;c++){if(s===10&&(c===2||c===5)&&i()<.04||r&&(c===a||c===o-1)&&s>=1)continue;let u=ge(e,l);(s===2||s===3)&&(u=ge(u,.92)),u=me(u,i,.035),t.set(n,s,c,u)}}}for(const n of[12,32,52,72])t.fillBox(n,9,5,n+2,10,7,16755234),t.fillBox(n,10,3,n+2,11,5,16053488);return fe(t,{voxelSize:.1,origin:[40,.5,4]})}function t0(){const i=re(te+102),t=new ue(80,10,5),e=12107976,n=9016221,r=7305346;for(const s of[6,26,46,66])t.fillBox(s,0,1,s+2,9,3,r,i,.04),t.fillBox(s,5,2,s+2,8,4,6055021),t.fillBox(s,8,3,s+2,10,4,15749155);for(let s=0;s<80;s++)t.set(s,5,3,me(e,i,.03)),t.set(s,6,4,me(n,i,.03)),t.set(s,7,3,me(e,i,.03)),t.set(s,6,3,me(e,i,.03));return fe(t,{voxelSize:.1,origin:[40,0,2.5]})}function e0(){const i=re(te+103),t=new ue(4,17,4);return t.fillBox(1,0,1,3,16,3,15264486,i,.03),t.fillBox(1,0,1,3,3,3,3883078),t.fillBox(1,11,1,3,14,3,16740126),t.fillBox(1,16,1,3,17,3,3093562),fe(t,{voxelSize:.08,origin:[2,0,2]})}function n0(){const i=re(te+104),t=new ue(12,42,46),e=10134702,n=7568775;for(let a=0;a<38;a++)t.set(4,a,2,me(e,i,.04)),t.set(7,a,2,me(e,i,.04)),t.set(4,a,5,me(e,i,.04)),t.set(7,a,5,me(e,i,.04)),a%4===0&&t.fillBox(4,a,2,8,a+1,6,n);t.fillBox(3,0,1,9,4,7,12433840,i,.04),t.fillBox(4,33,2,8,34,44,e,i,.03),t.fillBox(4,37,2,8,38,44,e,i,.03);for(let a=6;a<44;a+=4)t.fillLine(4,33,a,4,37,Math.min(43,a+3),n,0),t.fillLine(7,33,a,7,37,Math.min(43,a+3),n,0);const r=1731395,s=15725551;return t.fillBox(3,28,12,9,40,38,r,i,.025),t.fillBox(2,28,12,10,29,38,s),t.fillBox(2,39,12,10,40,38,s),t.fillBox(2,28,12,10,40,13,s),t.fillBox(2,28,37,10,40,38,s),t.fillBox(2,35,16,10,37,30,s),t.fillBox(2,32,18,10,33,28,s),t.fillBox(2,30,33,10,37,34,s),t.fillBox(2,31,32,10,32,35,s),fe(t,{voxelSize:.16,origin:[6,0,4]})}function i0(i){const t=new Fe;t.name="MicroVoxelHighway",i.add(t);const e=Me.visibleHalfSpanX*2.4,n=new Re({color:3027512,roughness:.94,metalness:.02}),r=new Kt(new Ee(e,11),n);r.rotation.x=-Math.PI/2,r.position.set(0,Zt,.2),r.receiveShadow=!0,t.add(r);const s=new Re({color:15396072,roughness:.65,metalness:0}),a=new Kt(new Ee(e,.22),s);a.rotation.x=-Math.PI/2,a.position.set(0,Zt+.012,ce.guardrail.z+1.05),a.receiveShadow=!0,t.add(a);const o=new Kt(new Ee(e,.18),s);o.rotation.x=-Math.PI/2,o.position.set(0,Zt+.012,3.6),t.add(o);const l=12,c=Math.ceil(Me.visibleHalfSpanX*2/l)+4,u=new Ee(4.2,.16);u.rotateX(-Math.PI/2);const f=new Ue(u,s,c);f.frustumCulled=!1,f.receiveShadow=!0,t.add(f);const h=new Re({color:3422270,roughness:.93,metalness:.02}),p=new Kt(new Ee(e,5.2),h);p.rotation.x=-Math.PI/2,p.position.set(0,Zt-.02,-10.3),p.receiveShadow=!0,t.add(p);const x=new Kt(new Ee(e,.14),s);x.rotation.x=-Math.PI/2,x.position.set(0,Zt-.008,-7.9),t.add(x);const g=new Kt(new Ee(e,.14),s);g.rotation.x=-Math.PI/2,g.position.set(0,Zt-.008,-12.7),t.add(g);const m=Qm(),d=En({roughness:.88,metalness:.03}),E=Me.barrierSegmentM,v=Math.ceil(Me.visibleHalfSpanX*2/E)+6,_=new Ue(m.geometry,d,v);_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,t.add(_);const A=t0(),b=En({roughness:.58,metalness:.14}),C=new Ue(A.geometry,b,v);C.castShadow=!0,C.receiveShadow=!0,C.frustumCulled=!1,t.add(C);const R=e0(),S=Me.delineatorSpacingM,M=Math.ceil(Me.visibleHalfSpanX*2/S)+6,w=new Ue(R.geometry,d,M);w.castShadow=!0,w.frustumCulled=!1,t.add(w);const k=n0(),B=112,Y=Math.ceil(Me.visibleHalfSpanX*2/B)+3,W=new Ue(k.geometry,d,Y);W.castShadow=!0,W.receiveShadow=!0,W.frustumCulled=!1,t.add(W);const D=new Se,N=I=>{r.position.x=I,p.position.x=I,x.position.x=I,g.position.x=I,a.position.x=I,o.position.x=I;const q=Math.floor((I-Me.visibleHalfSpanX)/l)*l;for(let ct=0;ct<c;ct++)D.position.set(q+ct*l,Zt+.012,-.3),D.rotation.set(0,0,0),D.scale.set(1,1,1),D.updateMatrix(),f.setMatrixAt(ct,D.matrix);f.instanceMatrix.needsUpdate=!0;const st=Math.floor((I-Me.visibleHalfSpanX)/E)*E;for(let ct=0;ct<v;ct++){const G=st+ct*E;D.position.set(G,Zt,ce.guardrail.z),D.rotation.set(0,0,0),D.scale.set(1,1,1),D.updateMatrix(),_.setMatrixAt(ct,D.matrix),D.position.set(G,Zt+.04,ce.guardrail.z-1.15),D.updateMatrix(),C.setMatrixAt(ct,D.matrix)}_.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0;const Q=Math.floor((I-Me.visibleHalfSpanX)/S)*S;for(let ct=0;ct<M;ct++)D.position.set(Q+ct*S,Zt,ce.guardrail.z-1.85),D.rotation.set(0,0,0),D.scale.set(1,1,1),D.updateMatrix(),w.setMatrixAt(ct,D.matrix);w.instanceMatrix.needsUpdate=!0;const it=Math.floor((I-Me.visibleHalfSpanX)/B)*B+24;for(let ct=0;ct<Y;ct++){const G=it+ct*B;Nn(G)||Nn(G-8)||Nn(G+8)?(D.position.set(G,-100,ce.guardrail.z-1.2),D.scale.set(0,0,0)):(D.position.set(G,Zt,ce.guardrail.z-1.2),D.scale.set(1,1,1)),D.rotation.set(0,0,0),D.updateMatrix(),W.setMatrixAt(ct,D.matrix)}W.instanceMatrix.needsUpdate=!0};return N(0),{group:t,stats:{jerseyBarrier:{...m.stats,instances:v},wBeamGuardrail:{...A.stats,instances:v},delineatorPost:{...R.stats,instances:M},highwayGantry:{...k.stats,instances:Y}},update:N}}function r0(){const i=re(te+201),t=new ue(22,66,22),e=11,n=11;for(let s=0;s<63;s++){const a=s<18?2:1,o=s<8?10197136:12368305;t.fillBox(e-a,s,n-a,e+a,s+1,n+a,o,i,.04)}t.fillBox(e-2,0,n-2,e+2,3,n+2,9341828,i,.04);for(let s=7;s<13;s++){const a=s%2===0?14989353:2895410;t.fillBox(e-2,s,n-2,e+2,s+1,n+2,a)}const r=[44,55];for(const s of r){t.fillBox(e-1,s,n-9,e+1,s+2,n+10,6055021,i,.04),t.fillLine(e,s-5,n,e,s,n-6,5067868,0),t.fillLine(e,s-5,n,e,s,n+6,5067868,0);for(const a of[n-8,n-3,n+3,n+8])t.set(e,s+2,a,15265006),t.set(e,s+3,a,12568525),t.set(e,s+4,a,15265006)}return t.fillEllipsoid(e+3.5,36,n+1.5,2.5,4.2,2.5,()=>me(5923176,i,.04)),t.fillBox(e+1,33,n+1,e+3,39,n+2,4738644),t.set(e+3,41,n+1,14476006),t.set(e+4,41,n+2,14476006),t.fillLine(e,50,n+1,e,53,n+8,8094861,0),t.fillBox(e-1,52,n+7,e+1,54,n+10,6449778),t.fillBox(e-1,51,n+8,e+1,52,n+10,16774095),fe(t,{voxelSize:.12,origin:[e,0,n]})}function s0(){const i=re(te+202),t=new ue(32,98,44),e=16,n=22,r=c=>{if(c>=64){const u=Math.floor((c-64)/6)%2;return me(u===0?14695726:15922416,i,.025)}return me(10266804,i,.045)},s=c=>c<=56?10.5-c/56*7.2:3.3-(c-56)/38*1.5,a=Math.round(s(0));for(const c of[-1,1])for(const u of[-1,1]){const f=e+c*a,h=n+u*a;t.fillBox(f-2,0,h-2,f+3,5,h+3,12104875,i,.04)}const o=[4,16,28,40,52,62,72,82,92];for(let c=0;c<o.length-1;c++){const u=o[c],f=o[c+1],h=s(u),p=s(f),x=[[e-h,n-h],[e+h,n-h],[e+h,n+h],[e-h,n+h]],g=[[e-p,n-p],[e+p,n-p],[e+p,n+p],[e-p,n+p]];for(let m=0;m<4;m++)t.fillLine(x[m][0],u,x[m][1],g[m][0],f,g[m][1],(d,E)=>r(E),0),u<28&&t.fillLine(x[m][0]+(m===0||m===3?1:-1),u,x[m][1],g[m][0]+(m===0||m===3?1:-1),f,g[m][1],(d,E)=>r(E),0);for(let m=0;m<4;m++){const d=(m+1)%4;t.fillLine(g[m][0],f,g[m][1],g[d][0],f,g[d][1],(E,v)=>r(v),0),t.fillLine(x[m][0],u,x[m][1],g[d][0],f,g[d][1],(E,v)=>r(v),0),t.fillLine(x[d][0],u,x[d][1],g[m][0],f,g[m][1],(E,v)=>r(v),0)}}t.fillLine(e-2,92,n-2,e,97,n,13776938,0),t.fillLine(e+2,92,n-2,e,97,n,13776938,0),t.fillLine(e+2,92,n+2,e,97,n,13776938,0),t.fillLine(e-2,92,n+2,e,97,n,13776938,0);const l=[{y:58,reach:16},{y:74,reach:18},{y:88,reach:14}];for(const c of l){const u=Math.round(s(c.y)),f=r(c.y);t.fillLine(e-u,c.y,n-c.reach,e-u,c.y,n+c.reach,f,0),t.fillLine(e+u,c.y,n-c.reach,e+u,c.y,n+c.reach,f,0),t.fillLine(e-u,c.y+4,n-u,e,c.y+1,n-c.reach,f,0),t.fillLine(e+u,c.y+4,n-u,e,c.y+1,n-c.reach,f,0),t.fillLine(e-u,c.y+4,n+u,e,c.y+1,n+c.reach,f,0),t.fillLine(e+u,c.y+4,n+u,e,c.y+1,n+c.reach,f,0);for(const h of[n-c.reach,n+c.reach])for(let p=1;p<=5;p++)t.set(e,c.y-p,h,p%2===0?15133678:11187646)}return fe(t,{voxelSize:.16,origin:[e,0,n],aoCurve:[1,.88,.76,.64]})}function ml(i,t,e){const r=[];for(let a=0;a<=18;a++){const o=a/18,l=o*i,c=-4*o*(1-o)*t;r.push(new O(l,c,0))}const s=new Yl(r);return new sa(s,18,e,5,!1)}function o0(){const i=re(te+209),t=new ue(26,74,26),e=13,n=13;t.fillBox(e-4,0,n-4,e+5,5,n+5,10065293,i,.04),t.fillBox(e-3,5,n-3,e+4,8,n+4,11710118,i,.03);for(let r=8;r<68;r++){const a=Math.floor((r-8)/6)%2===0?15088430:16054004,o=r<26?2:1;t.fillBox(e-o,r,n-o,e+o+1,r+1,n+o+1,a,i,.02)}for(const r of[44,55]){t.fillBox(e-2,r,n-10,e+3,r+3,n+11,3883594,i,.04),t.fillBox(e-1,r+1,n-10,e+2,r+2,n+11,15088430),t.fillLine(e,r-7,n,e,r,n-8,4936540,0),t.fillLine(e,r-7,n,e,r,n+8,4936540,0);for(const s of[n-9,n-3,n+3,n+9])t.fillBox(e-1,r+3,s-1,e+2,r+6,s+2,14170668),t.set(e,r+6,s,16185333)}return t.fillLine(e,8,n-8,e,42,n-1,5397092,0),t.fillLine(e,8,n+8,e,42,n+1,5397092,0),t.fillBox(e-3,28,n+2,e+4,35,n+4,16103206),t.fillBox(e-2,29,n+3,e+3,34,n+4,2237996),t.fillBox(e-1,30,n+3,e+2,33,n+4,16103206),t.fillBox(e-2,68,n-2,e+3,71,n+3,2896442),t.fillBox(e-1,71,n-1,e+2,74,n+2,16734762),fe(t,{voxelSize:.12,origin:[e,0,n]})}function a0(i){const t=new Fe;t.name="MicroVoxelPowerlines",i.add(t);const e=r0(),n=o0(),r=s0(),s=En({roughness:.86,metalness:.08}),a=En({roughness:.65,metalness:.12}),o=En({roughness:.62,metalness:.1}),l=Me.utilityPoleSpacingM,c=28,u=new Ue(e.geometry,s,c);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const f=10,h=new Ue(n.geometry,a,f);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,t.add(h);const p=new Re({color:16729382,emissive:16736800,emissiveIntensity:2.2,roughness:.25,metalness:.1}),x=new Ue(new xr(.32,10,8),p,f);x.frustumCulled=!1,t.add(x);const g=Me.latticeTowerSpacingM,m=Math.ceil(Me.visibleHalfSpanX*2/g)+4,d=new Ue(r.geometry,o,m);d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,t.add(d);const E=new Re({color:1975340,roughness:.72,metalness:.35}),v=ml(l,Me.powerlineSagM,.032),_=[[0,0],[.08,-.95],[1.32,-.95],[1.32,.95]],A=32,b=new Ue(v,E,A*_.length);b.frustumCulled=!1,t.add(b);const C=ml(g,1.85,.036),R=[[8.5,-2.56],[8.5,2.56],[11,-2.88],[11,2.88],[13.3,-2.24],[13.3,2.24]],S=new Ue(C,E,m*R.length);S.frustumCulled=!1,t.add(S);const M=cs(0),w=new Se,k=(Y,W)=>{w.position.set(0,-100,0),w.rotation.set(0,0,0),w.scale.set(0,0,0),w.updateMatrix(),Y.setMatrixAt(W,w.matrix)},B=(Y,W=0)=>{const D=Y-Me.visibleHalfSpanX-36,N=Y+Me.visibleHalfSpanX+36;p.emissiveIntensity=1.6+1.2*Math.sin(W*7.5);const I=Jm(D,N);let q=0,st=0;const Q=A*_.length;for(const tt of I){const ot=tt.endX-tt.startX,xt=Math.max(1,Math.round(ot/l)),ht=ot/xt;for(let mt=0;mt<xt;mt++){const H=tt.startX+mt*ht;if(H+ht<D||H>N)continue;mt>0&&q<c&&(w.position.set(H,0,ce.powerline.z),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),u.setMatrixAt(q++,w.matrix));const P=ht/l;for(const[Nt,Ft]of _){if(st>=Q)break;w.position.set(H,M+Nt,ce.powerline.z+Ft),w.rotation.set(0,0,0),w.scale.set(P,1,1),w.updateMatrix(),b.setMatrixAt(st++,w.matrix)}}}for(;q<c;)k(u,q++);for(;st<Q;)k(b,st++);u.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0;const it=Km(D,N);let ct=0;for(const tt of it){if(ct>=f)break;w.position.set(tt.x,0,ce.powerline.z),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),h.setMatrixAt(ct,w.matrix),w.position.set(tt.x,8.95,ce.powerline.z),w.scale.set(1,1,1),w.updateMatrix(),x.setMatrixAt(ct,w.matrix),ct++}for(;ct<f;)k(h,ct),k(x,ct),ct++;h.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0;const G=Math.floor((Y-Me.visibleHalfSpanX)/g)*g+14;let j=0;const nt=m*R.length;for(let tt=0;tt<m;tt++){const ot=G+tt*g,xt=gn(ot);xt?(w.position.set(ot,0,Me.latticeTowerZ),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),d.setMatrixAt(tt,w.matrix)):k(d,tt);const ht=xt&&gn(ot+g)&&gn(ot+g*.5);for(const[mt,H]of R)ht?(w.position.set(ot,mt,Me.latticeTowerZ+H),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),S.setMatrixAt(j++,w.matrix)):k(S,j++)}for(;j<nt;)k(S,j++);d.instanceMatrix.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0};return B(0,0),{group:t,stats:{utilityPole:{...e.stats,instances:c},terminalPylon:{...n.stats,instances:f},latticeTower:{...r.stats,instances:m}},update:B}}function js(i){const t=re(te+(i==="terracotta"?401:i==="slate"?402:407)),e=new ue(64,42,52),n=i==="terracotta"?15458508:i==="mint"?16117730:15001056,r=9341312,s=i==="terracotta"?13132866:i==="mint"?4167288:5073028,a=i==="terracotta"?10241323:3492706,o=i==="terracotta"?6047286:3817544,l=6449520,c=6,u=58,f=8,h=42,p=24;e.fillHollowBox(c,0,f,u,4,h,2,r,t,.04),e.fillHollowBox(c,4,f,u,p,h,2,n,t,.025),e.fillBox(c-1,13,f,u+1,14,h+1,ge(n,.91)),e.fillPitchedRoof({x0:c,z0:f,x1:u,z1:h,baseY:p,peakHeight:11,overhang:3,ridgeAxis:"x",tileColor:s,ridgeColor:a,gableWallColor:n,eaveTrimColor:o,rng:t}),e.fillBox(c-3,p-1,h+2,u+3,p,h+4,l),e.fillBox(c-3,p-1,f-4,u+3,p,f-2,l),e.fillBox(u-2,0,h,u,p,h+2,l);const x=i==="terracotta"?44:16;e.fillBox(x,26,16,x+6,40,22,9325370,t,.05),e.fillBox(x-1,39,15,x+7,41,23,7302246);const g=[[11,15,21,22],[27,15,37,22],[43,15,53,22],[11,5,21,12],[43,5,53,12]];for(const[m,d,E,v]of g)e.carveRecess({x0:m,y0:d,z0:h-2,x1:E,y1:v,z1:h,face:"+z",glassColor:3492444,frameColor:2896440,sillColor:14210510,mullion:!0,curtainColor:i==="terracotta"?15326664:14016230});e.carveRecess({x0:c,y0:15,z0:20,x1:c+2,y1:22,z1:30,face:"-x",glassColor:3492444,frameColor:2896440,sillColor:14210510}),e.carveRecess({x0:u-2,y0:15,z0:20,x1:u,y1:22,z1:30,face:"+x",glassColor:3492444,frameColor:2896440,sillColor:14210510}),e.carveRecess({x0:28,y0:1,z0:h-2,x1:36,y1:12,z1:h,face:"+z",glassColor:7031347,frameColor:3943457,mullion:!1}),e.fillBox(25,12,h,39,14,h+6,s,t,.04),e.fillBox(26,0,h+5,27,12,h+6,6047286),e.fillBox(37,0,h+5,38,12,h+6,6047286),e.fillBox(52,1,h,58,6,h+4,14211798,t,.03),e.fillBox(53,2,h+3,56,5,h+4,2764596),e.fillBox(4,0,h+7,25,4,h+9,13222838,t,.04),e.fillBox(39,0,h+7,60,4,h+9,13222838,t,.04);for(let m=5;m<25;m+=3)e.fillBox(m,4,h+7,m+2,6,h+9,7296834);for(let m=40;m<60;m+=3)e.fillBox(m,4,h+7,m+2,6,h+9,7296834);return e.scatterWeathering(t,{jitter:.025,grimeHeight:3,grimeStrength:.13,topHighlight:.04}),fe(e,{voxelSize:.16,origin:[32,0,26]})}function l0(){const i=re(te+403),t=new ue(58,40,46),e=15656662,n=6046256,r=3883080,s=6910072,a=4,o=54,l=6,c=40,u=31;t.fillHollowBox(a,0,l,o,u,c,2,e,i,.025),t.fillBox(a,u-1,l,o,u+1,c,s,i,.03),t.fillHollowBox(a-1,u,l-1,o+1,u+3,c+1,2,r,i,.03),t.fillBox(a+1,u+1,l+1,o-1,u+3,c-1,0);for(let f=6;f<24;f+=2)t.fillBox(f,16,c-1,f+1,u,c+1,n,i,.04);t.fillBox(28,17,c-6,51,29,c+1,0),t.fillBox(27,16,c-7,52,18,c+2,13091512),t.fillBox(28,18,c-7,51,29,c-5,e,i,.02),t.carveRecess({x0:31,y0:18,z0:c-7,x1:48,y1:28,z1:c-5,face:"+z",glassColor:3887976,frameColor:2501425,mullion:!0,curtainColor:15394267}),t.fillBox(28,22,c+1,51,23,c+2,2961976);for(let f=28;f<=50;f+=3)t.fillBox(f,18,c+1,f+1,22,c+2,2961976);t.fillBox(30,1,c-2,50,14,c,0);for(let f=1;f<14;f++){const h=f%3===0?10856618:12961994;t.fillBox(30,f,c-2,50,f+1,c-1,h,i,.02)}t.fillBox(29,0,c-1,51,15,c,r),t.fillBox(30,1,c-1,50,14,c,0),t.carveRecess({x0:8,y0:4,z0:c-2,x1:24,y1:13,z1:c,face:"+z",glassColor:3624803,frameColor:2764598,sillColor:14078664,mullion:!0});for(const f of[14,26])for(let h=10;h<48;h+=10){for(let p=0;p<8;p++){const x=u+1+Math.floor((7-p)/2),g=p===0||p===7;t.fillBox(h,x,f+p,h+8,x+1,f+p+1,g?13357784:1979732),t.set(h,x,f+p,13357784),t.set(h+7,x,f+p,13357784)}t.fillBox(h+1,u+1,f+1,h+2,u+4,f+2,8028810),t.fillBox(h+6,u+1,f+1,h+7,u+4,f+2,8028810)}return t.scatterWeathering(i,{jitter:.025,grimeHeight:3,grimeStrength:.12,topHighlight:.04}),fe(t,{voxelSize:.16,origin:[29,0,23]})}function c0(){const i=re(te+404),t=new ue(62,62,44),e=14275785,n=9407620,r=4,s=58,a=6,o=38,l=46;t.fillHollowBox(r,0,a,s,l,o,2,e,i,.03);for(const f of[10,24,38,50])t.fillBox(f,8,o-1,f+2,l-1,o,ge(e,.9),i,.03);const c=[15260868,13228258,14666431,13950664],u=[12,24,36];for(let f=0;f<u.length;f++){const h=u[f];t.fillBox(r-1,h-1,o-1,s+1,h+1,o+4,12104874,i,.03),t.fillBox(r,h+1,o+3,s,h+5,o+4,12960183,i,.03),t.fillBox(r,h+5,o+3,s,h+6,o+4,4936282);for(let p=0;p<3;p++){const x=8+p*16;t.carveRecess({x0:x,y0:h+1,z0:o-2,x1:x+11,y1:h+10,z1:o,face:"+z",glassColor:3557979,frameColor:2896440,mullion:!0,curtainColor:c[(f*3+p)%c.length]}),p<2&&t.fillBox(x+13,h+1,o,x+14,h+10,o+4,n),t.fillBox(x+10,h+1,o,x+13,h+4,o+2,14475485),t.set(x+11,h+2,o+1,2830390)}}t.carveRecess({x0:24,y0:1,z0:o-2,x1:38,y1:10,z1:o,face:"+z",glassColor:4217454,frameColor:2764597,mullion:!0}),t.fillBox(22,10,o,40,11,o+4,5133662),t.fillBox(r,l-1,a,s,l+1,o,8027778,i,.03),t.fillHollowBox(r,l,a,s,l+4,o,2,12433840,i,.03),t.fillBox(r+2,l+1,a+2,s-2,l+4,o-2,0),t.fillBox(10,l+1,14,24,l+11,26,13289148,i,.03),t.fillBox(9,l+11,13,25,l+12,27,6449520);for(const f of[36,46])for(const h of[16,26])t.fillBox(f,l+1,h,f+2,l+7,h+2,5594470);return t.fillEllipsoid(42,l+11,22,6.2,4.8,6.2,()=>me(14148072,i,.03)),t.fillBox(38,l+15,20,46,l+16,24,9279392),t.scatterWeathering(i,{jitter:.025,grimeHeight:4,grimeStrength:.14,topHighlight:.035}),fe(t,{voxelSize:.18,origin:[31,0,22]})}function u0(){const i=re(te+405),t=new ue(54,38,44),e=15261648,n=13747374,r=6,s=48,a=6,o=36,l=31;t.fillHollowBox(r,0,a,s,15,o,2,n,i,.03),t.fillHollowBox(r,15,a,s,l,o,2,e,i,.025),t.fillBox(r,l-1,a,s,l+1,o,7304572,i,.03),t.fillHollowBox(r-1,l,a-1,s+1,l+4,o+1,2,4938861,i,.03),t.fillBox(r+1,l+1,a+1,s-1,l+4,o-1,0),t.carveRecess({x0:10,y0:2,z0:o-2,x1:28,y1:12,z1:o,face:"+z",glassColor:16179099,frameColor:3813932,mullion:!0}),t.carveRecess({x0:31,y0:1,z0:o-2,x1:42,y1:12,z1:o,face:"+z",glassColor:15651980,frameColor:3813932,mullion:!1});for(let c=8;c<46;c++){const u=Math.floor((c-8)/3)%2===0?12729904:15920352;for(let f=0;f<7;f++){const h=15-Math.floor(f/2);t.set(c,h,o+f,me(u,i,.025)),t.set(c,h-1,o+f,ge(u,.78))}}for(const c of[11,24,37])t.carveRecess({x0:c,y0:19,z0:o-2,x1:c+8,y1:27,z1:o,face:"+z",glassColor:3689824,frameColor:2896440,sillColor:14210510});return t.fillBox(48,17,o-2,53,33,o+1,2320539,i,.03),t.fillBox(49,19,o,52,31,o+2,15920352),t.fillBox(50,21,o+1,51,29,o+2,14173748),t.fillBox(2,0,o-2,6,11,o+3,14476264,i,.03),t.fillBox(3,5,o+2,5,10,o+4,3769016),t.fillBox(3,2,o+2,5,4,o+4,2830390),t.fillBox(48,0,o-4,52,6,o,8357774,i,.04),t.scatterWeathering(i,{jitter:.025,grimeHeight:3,grimeStrength:.13,topHighlight:.04}),fe(t,{voxelSize:.16,origin:[27,0,22]})}function f0(){const i=re(te+406),t=new ue(56,38,44),e=10245440,n=12765388,r=6057338,s=5,a=51,o=6,l=38,c=22;t.fillHollowBox(s,0,o,a,11,l,2,e,i,.055),t.fillHollowBox(s,11,o,a,c,l,2,(u,f,h)=>(u+h)%2===0?n:ge(n,.93),i,.03),t.fillPitchedRoof({x0:s,z0:o,x1:a,z1:l,baseY:c,peakHeight:9,overhang:2,ridgeAxis:"x",tileColor:r,tileAltColor:ge(r,.88),ridgeColor:4543326,gableWallColor:n,eaveTrimColor:4804952,rng:i}),t.fillBox(14,c+9,19,42,c+13,25,3884108),t.fillBox(13,c+13,18,43,c+15,26,5793909,i,.03);for(let u=16;u<40;u+=4)t.fillBox(u,c+10,24,u+2,c+12,26,9349566);t.fillBox(12,1,l-2,32,15,l,0);for(let u=1;u<15;u++)t.fillBox(12,u,l-2,32,u+1,l-1,u%2===0?9081497:7765637);return t.carveRecess({x0:36,y0:12,z0:l-2,x1:47,y1:18,z1:l,face:"+z",glassColor:3886426,frameColor:2896440,mullion:!0}),t.fillBox(38,0,l,44,5,l+5,11043413,i,.05),t.fillBox(44,0,l,49,4,l+4,10056519,i,.05),t.scatterWeathering(i,{jitter:.028,grimeHeight:3,grimeStrength:.14,topHighlight:.04}),fe(t,{voxelSize:.16,origin:[28,0,22]})}function gl(i,t,e,n){const r=re(te+t),s=Me.mountainLengthX,a=110,o=10,l=62,c=new Ee(s,l,a,o);c.rotateX(-Math.PI/2);const u=c.attributes.position,f=[.0085,.019,.041,.082],h=[22,12.5,5.8,2.4],p=f.map(()=>r()*Math.PI*2);for(let m=0;m<u.count;m++){const d=u.getX(m),E=u.getZ(m),v=1-Math.min(1,Math.abs(E)/(l*.5));let _=0;for(let b=0;b<f.length;b++)_+=Math.sin(d*f[b]+p[b])*h[b];const A=Math.max(-1,(24+_)*v*n);u.setY(m,A)}c.computeVertexNormals();const x=new Re({color:e,roughness:.96,metalness:0,flatShading:!0}),g=new Kt(c,x);return g.position.set(0,-1.5,i),g.frustumCulled=!1,g}function h0(){const i=re(te+408),t=new ue(56,50,44),e=11096893,n=15657439,r=4016212,s=5,a=51,o=6,l=36,c=39;t.fillHollowBox(s,0,o,a,4,l,2,8748920,i,.03),t.fillHollowBox(s,4,o,a,c,l,2,e,i,.045),t.fillBox(s-1,18,o-1,a+1,19,l+1,n),t.fillBox(s-1,c-1,o-1,a+1,c+1,l+1,n);for(let u=0;u<7;u++){const f=Math.floor(u*.6);t.fillBox(s+f,c+u,o+f,a-f,c+u+1,l-f,r,i,.025)}t.fillBox(11,c+3,14,16,c+11,19,ge(e,.88),i,.03),t.fillBox(10,c+10,13,17,c+11,20,n);for(const u of[8,23])for(const f of[10,24,38])if(t.carveRecess({x0:f,y0:u,z0:l-2,x1:f+8,y1:u+9,z1:l,face:"+z",glassColor:3361632,frameColor:n,sillColor:n,mullion:!0}),u===23){t.fillBox(f-1,u-1,l,f+9,u,l+3,2501168),t.fillBox(f-1,u+2,l+2,f+9,u+3,l+3,2501168);for(let h=f;h<=f+8;h+=2)t.fillBox(h,u,l+2,h+1,u+3,l+3,2501168)}return t.scatterWeathering(i,{jitter:.022,grimeHeight:5,grimeStrength:.13,topHighlight:.03}),fe(t,{voxelSize:.16,origin:[28,0,22]})}function d0(i){const t=new Fe;t.name="MicroVoxelSuburbs",i.add(t);const e=new Re({color:7310162,roughness:.96,metalness:0}),n=new Re({color:8099931,roughness:.95,metalness:0}),r=new Re({color:6975092,roughness:.9,metalness:.04}),s=new Re({color:2919625,emissive:1067640,emissiveIntensity:.28,roughness:.18,metalness:.28}),a=new Re({color:14218239,emissive:10216191,emissiveIntensity:.55,roughness:.12,metalness:.1}),o=new Re({color:10394515,roughness:.92,metalness:.04}),l=()=>{const Q=new Fe,it=[],ct=[[0,He.startM],[He.endM,Ke]];for(const[ht,mt]of ct){const H=mt-ht,ut=(ht+mt)*.5,P=new Kt(new Ee(H,240),e);P.rotation.x=-Math.PI/2,P.position.set(ut,Zt-.06,-124.5),P.receiveShadow=!0,Q.add(P);const Nt=new Kt(new Ee(H,14.5),n);Nt.rotation.x=-Math.PI/2,Nt.position.set(ut,Zt-.03,-12.8),Nt.receiveShadow=!0,Q.add(Nt)}const G=[[0,665],[1220,Ke]];for(const[ht,mt]of G){const H=mt-ht,ut=new Kt(new Ee(H,5.2),r);ut.rotation.x=-Math.PI/2,ut.position.set((ht+mt)*.5,Zt-.015,-22.2),ut.receiveShadow=!0,Q.add(ut)}const j=[8955982,13218904,7312454,11049810,8233546,10256978],nt=29.6;for(let ht=0;ht<10;ht++){const mt=662+ht*nt+nt*.5,H=new Re({color:j[ht%j.length],roughness:.94,metalness:0}),ut=new Kt(new Ee(nt-1.2,46),H);ut.rotation.x=-Math.PI/2,ut.position.set(mt,Zt-.01,-43),ut.receiveShadow=!0,Q.add(ut);const P=new Re({color:j[(ht+3)%j.length],roughness:.95,metalness:0}),Nt=new Kt(new Ee(nt-1.4,80),P);Nt.rotation.x=-Math.PI/2,Nt.position.set(mt,Zt+.12,-108),Nt.receiveShadow=!0,Q.add(Nt)}const tt=He.endM-He.startM,ot=(He.startM+He.endM)*.5,xt=new Kt(new Ee(tt+4,232),s);xt.rotation.x=-Math.PI/2,xt.position.set(ot,Zt+.65,-126),xt.receiveShadow=!0,Q.add(xt);for(let ht=0;ht<16;ht++){const mt=He.startM+12+ht*15.8%(tt-24),H=-22-ht*13.7%130,ut=8+ht%4*3.5,P=new Kt(new Ee(ut,.95),a);P.rotation.x=-Math.PI/2,P.position.set(mt,Zt+.72,H),Q.add(P),it.push(P)}for(const ht of[He.startM,He.endM]){const mt=new Kt(new Ye(3.2,3.2,220),o);mt.position.set(ht,Zt-1.55,-118),mt.receiveShadow=!0,Q.add(mt)}return{tile:Q,glints:it}},c=[l(),l()];for(const Q of c)t.add(Q.tile);const u=gl(Me.mountainZ+36,701,7113896,1.55),f=gl(Me.mountainZ-10,702,8758462,2.15);t.add(u),t.add(f);const h=js("terracotta"),p=js("slate"),x=l0(),g=c0(),m=u0(),d=f0(),E=js("mint"),v=h0(),_=En({roughness:.87,metalness:.04}),A=re(te+399),b=Ke,C={terra:[],slate:[],modern:[],apt:[],shop:[],shed:[],mint:[],brick:[]},R=["terra","modern","mint","slate","brick","terra","shed","modern"],S=["shop","brick","modern","shop","brick","slate"];let M=0;for(let Q=4;Q<b-4;Q+=11.4){if(!ur(Q)||Math.abs(Q-468)<13.5)continue;const ct=Q>=360&&Q<665?S:R,G=ct[M%ct.length];M++,C[G].push({localX:Q+(A()-.5)*1.1,y:Zt-.04,z:ce.rooftop.z+(A()-.5)*1.4,rotY:(A()-.5)*.06,scale:.96+A()*.08})}const w=["apt","brick","modern","mint","slate","terra"],k=["apt","apt","brick","shop","modern","apt"];let B=0;for(let Q=3;Q<b-3;Q+=13.5){if(!ur(Q))continue;const it=Q>=360&&Q<665,ct=it?k:w,G=ct[B%ct.length];B++,C[G].push({localX:Q+(A()-.5)*2,y:Zt-.04,z:-44.5-A()*7,rotY:(A()-.5)*.12,scale:it?1.02+A()*.14:.96+A()*.12})}const Y=["apt","brick","mint","slate","modern","terra","shed"];let W=0;for(let Q=6;Q<b-6;Q+=16.5){if(!ur(Q))continue;const it=Y[W%Y.length];W++,C[it].push({localX:Q+(A()-.5)*3,y:Zt-.04,z:-64-A()*15,rotY:(A()-.5)*.18,scale:1+A()*.16})}const D=(Q,it)=>{const ct=new Ue(Q,_,Math.max(1,it.length*2));return ct.castShadow=!0,ct.receiveShadow=!0,ct.frustumCulled=!1,t.add(ct),{mesh:ct,list:it}},N=[D(h.geometry,C.terra),D(p.geometry,C.slate),D(x.geometry,C.modern),D(g.geometry,C.apt),D(m.geometry,C.shop),D(d.geometry,C.shed),D(E.geometry,C.mint),D(v.geometry,C.brick)],I=new Se;let q=Number.NaN;const st=(Q,it=0)=>{u.position.x=Q*.92,f.position.x=Q*.96,a.emissiveIntensity=.42+.25*Math.sin(it*3.6);const ct=Math.floor((Q-b*.5)/b)*b;if(ct!==q){q=ct,c[0].tile.position.x=ct,c[1].tile.position.x=ct+b;for(const G of N){let j=0;for(let nt=0;nt<2;nt++){const tt=ct+nt*b;for(const ot of G.list)I.position.set(tt+ot.localX,ot.y,ot.z),I.rotation.set(0,ot.rotY,0),I.scale.setScalar(ot.scale),I.updateMatrix(),G.mesh.setMatrixAt(j++,I.matrix)}G.mesh.instanceMatrix.needsUpdate=!0}}};return st(0,0),{group:t,stats:{gabledTerracotta:{...h.stats,instances:C.terra.length*2},gabledSlate:{...p.stats,instances:C.slate.length*2},modernTwoStory:{...x.stats,instances:C.modern.length*2},midRiseApartment:{...g.stats,instances:C.apt.length*2},cornerShop:{...m.stats,instances:C.shop.length*2},suburbanShed:{...d.stats,instances:C.shed.length*2},mintVilla:{...E.stats,instances:C.mint.length*2},brickTownhouse:{...v.stats,instances:C.brick.length*2}},update:st}}function p0(){const i=re(te+901),t=new ue(28,32,44),e=13223356,n=2845864,r=2313333,s=15250733;for(const a of[2,36]){t.fillBox(10,0,a,18,22,a+6,e,i,.03);for(let o=0;o<10;o++){const l=o*2;t.fillBox(2+o,l,a+1,10,l+2,a+5,ge(e,.92),i,.025),t.fillBox(2+o,l+2,a+1,3+o,l+5,a+2,n),t.fillBox(2+o,l+2,a+4,3+o,l+5,a+5,n)}t.fillBox(9,28,a,19,30,a+6,ge(n,1.08))}t.fillBox(10,21,4,18,23,40,ge(e,.96),i,.02),t.fillBox(9,20,4,11,24,40,n,i,.02),t.fillBox(17,20,4,19,24,40,n,i,.02),t.fillBox(9,20,14,10,21,30,s),t.fillBox(18,20,14,19,21,30,s);for(let a=6;a<=38;a+=4)t.fillBox(10,23,a,11,30,a+1,r),t.fillBox(17,23,a,18,30,a+1,r),t.fillBox(10,29,a,18,30,a+1,n);return t.fillBox(10,30,5,18,31,39,12113128,i,.03),t.fillBox(10,26,5,11,27,39,n),t.fillBox(17,26,5,18,27,39,n),t.scatterWeathering(i,{jitter:.015,grimeHeight:6,grimeStrength:.12,topHighlight:.03}),fe(t,{voxelSize:.25,origin:[14,0,22]})}function m0(){const i=re(te+902),t=new ue(52,26,34),e=1806220,n=15232044,r=15591644,s=12960442,a=3894924,o=8173782;t.fillBox(2,0,2,50,1,32,s,i,.02),t.fillBox(6,1,2,40,15,13,r,i,.02),t.fillBox(5,14,1,41,17,14,e,i,.015),t.fillBox(5,16,1,41,17,14,n);for(let l=9;l<37;l++)if(!(l===18||l===28))for(let c=3;c<12;c++)t.set(l,c,12,c>=10?o:a);t.fillBox(12,17,4,18,20,9,10134186,i,.02),t.fillBox(4,18,16,44,21,31,15922421,i,.012),t.fillBox(3,18,15,45,21,17,e),t.fillBox(3,18,30,45,21,32,e),t.fillBox(3,18,15,5,21,32,e),t.fillBox(43,18,15,45,21,32,e),t.fillBox(3,20,15,45,21,32,n);for(const l of[12,24,36])t.fillBox(l-1,1,22,l+1,18,24,14212320),t.fillBox(l-1,1,22,l+1,5,24,n),t.fillBox(l-3,1,21,l-1,7,25,15265006),t.fillBox(l-3,5,21,l-1,7,25,e),t.fillBox(l+1,1,21,l+3,7,25,15265006),t.fillBox(l+1,5,21,l+3,7,25,e);return t.fillBox(47,1,26,49,25,28,3883596),t.fillBox(45,11,25,51,25,29,e),t.fillBox(45,21,25,51,25,29,n),t.fillBox(46,17,28,50,19,29,16769642),t.fillBox(46,13,28,50,15,29,8322994),t.scatterWeathering(i,{jitter:.015,grimeHeight:4,grimeStrength:.1,topHighlight:.03}),fe(t,{voxelSize:.25,origin:[26,0,17]})}function _l(i){const t=re(te+(i==="sunset"?903:904)),e=new ue(38,44,10),n=6120558,r=2501427;e.fillBox(16,0,3,22,3,7,12105133,t,.03),e.fillBox(17,3,4,21,26,6,n,t,.02),e.fillBox(4,23,6,34,24,9,4541526);for(let c=5;c<34;c+=6)e.fillBox(c,24,8,c+1,26,9,6976125);e.fillBox(2,25,4,36,43,6,r),e.fillBox(2,25,6,36,26,7,r),e.fillBox(2,42,6,36,43,7,r),e.fillBox(2,25,6,3,43,7,r),e.fillBox(35,25,6,36,43,7,r);const s=i==="sunset"?15888696:1469291,a=i==="sunset"?2063528:2466170,o=i==="sunset"?16769126:16041282,l=16447472;for(let c=26;c<42;c++)for(let u=3;u<35;u++){let f=c>=34?s:a;const h=u-10,p=c-34;h*h+p*p<=20&&(f=o),u>=17&&u<=32&&(c===38||c===37||c===34||c===31)&&u!==22&&u!==28&&(f=l),e.set(u,c,6,f)}for(const c of[9,19,29])e.fillBox(c,43,6,c+2,44,9,3488580),e.set(c,42,8,16774084);return fe(e,{voxelSize:.22,origin:[19,0,5]})}function g0(){const i=re(te+905),t=new ue(26,56,26),e=7042949,n=14476523,r=2978984,s=5203064,a=13,o=13,l=[[4,4,7,7],[21,4,18,7],[4,21,7,18],[21,21,18,18]];for(const[c,u,f,h]of l)t.fillLine(c,0,u,f,30,h,e),t.fillLine(c+1,0,u,f+1,30,h,e);t.fillBox(a-1,0,o-1,a+2,31,o+2,ge(e,.85));for(const c of[10,20,29]){const u=c===10?8:c===20?7:6;t.fillBox(a-u,c,o-u,a+u+1,c+1,o-u+1,e),t.fillBox(a-u,c,o+u,a+u+1,c+1,o+u+1,e),t.fillBox(a-u,c,o-u,a-u+1,c+1,o+u+1,e),t.fillBox(a+u,c,o-u,a+u+1,c+1,o+u+1,e)}for(let c=30;c<48;c++){const u=c>=37&&c<=40;for(let f=2;f<24;f++)for(let h=2;h<24;h++)(f-a)*(f-a)+(h-o)*(h-o)<=64&&t.set(f,c,h,me(u?r:n,i,.02))}for(let c=1;c<25;c++)for(let u=1;u<25;u++){const f=(c-a)*(c-a)+(u-o)*(u-o);f>=64&&f<=96&&t.set(c,30,u,4542041)}for(let c=48;c<56;c++){const u=Math.max(1,8.5-(c-48)*1.1);for(let f=2;f<24;f++)for(let h=2;h<24;h++)(f-a)*(f-a)+(h-o)*(h-o)<=u*u&&t.set(f,c,h,s)}return fe(t,{voxelSize:.32,origin:[13,0,13]})}function _0(){const i=re(te+906),t=new ue(14,92,14),e=14235689,n=15922422,r=7,s=7;for(let a=0;a<86;a++){const o=a/86,l=Math.max(1,Math.round(5.5*(1-o*.78))),c=Math.floor(a/11)%2===0?e:n,u=me(c,i,.02);if(t.set(r-l,a,s-l,u),t.set(r+l,a,s-l,u),t.set(r-l,a,s+l,u),t.set(r+l,a,s+l,u),a%7===0)for(let f=-l;f<=l;f++)t.set(r+f,a,s-l,u),t.set(r+f,a,s+l,u),t.set(r-l,a,s+f,u),t.set(r+l,a,s+f,u)}return t.fillBox(r-3,68,s-1,r-1,72,s+2,15265266),t.fillBox(r+2,74,s-1,r+4,78,s+2,15265266),t.fillBox(r,85,s,r+1,90,s+1,n),t.fillBox(r-1,90,s-1,r+2,92,s+2,16722731),fe(t,{voxelSize:.35,origin:[7,0,7]})}function x0(){const i=re(te+907),t=new ue(64,72,12),e=15447588,n=13211158,r=15922423,s=9278105,a=3883080,o=18,l=5;for(let c=0;c<65;c++){const u=me(c%4===0?n:e,i,.02);t.set(o-1,c,l-1,u),t.set(o+2,c,l-1,u),t.set(o-1,c,l+2,u),t.set(o+2,c,l+2,u),c%4===0&&t.fillBox(o-1,c,l-1,o+3,c+1,l+3,u)}t.fillBox(o+2,56,l-1,o+6,61,l+3,r),t.fillBox(o+5,57,l,o+6,60,l+2,3168373);for(let c=4;c<63;c++)t.set(c,61,l-1,e),t.set(c,61,l+2,e),t.set(c,63,l,n),t.set(c,63,l+1,n),c%4===0&&t.fillBox(c,61,l-1,c+1,64,l+3,e);return t.fillLine(o,64,l,o+1,71,l,e),t.fillLine(o+1,71,l,56,63,l,a),t.fillLine(o+1,71,l,5,63,l,a),t.fillBox(4,60,l-1,11,64,l+3,s,i,.03),t.fillBox(45,60,l-1,48,61,l+3,13187115),t.fillBox(46,44,l,47,60,l+1,a),t.fillBox(45,41,l-1,48,44,l+2,13187115),fe(t,{voxelSize:.4,origin:[18,0,6]})}function v0(){const i=re(te+811),t=new ue(56,22,26);t.fillBox(0,0,0,56,2,26,12105133,i,.03),t.fillBox(2,1,2,54,2,24,6047544,i,.04);for(let r=0;r<3;r++){const s=4+r*7;t.fillBox(4,2,s,52,5,s+4,4753982,i,.06),t.fillBox(5,5,s+1,51,6,s+3,6794573,i,.06)}const e=13,n=12;for(let r=0;r<56;r++){const s=r%8===0||r===55;for(let a=0;a<26;a++){const o=a-e,l=Math.round(Math.sqrt(Math.max(0,n*n-o*o))*1.15),c=Math.min(20,4+l);(a===0||a===25)&&t.fillBox(r,2,a,r+1,6,a+1,s?9279908:14543858,i,.02),t.set(r,c,a,s?9082786:me(15135479,i,.02)),c>5&&t.set(r,c-1,a,s?10135216:me(14018800,i,.02))}}for(const r of[0,55]){for(let s=2;s<24;s++){const a=s-e,o=Math.round(Math.sqrt(Math.max(0,n*n-a*a))*1.15),l=Math.min(19,4+o);t.fillBox(r,2,s,r+1,l,s+1,14215922,i,.02)}t.fillBox(r,2,10,r+1,11,16,8161942)}return fe(t,{voxelSize:.2,origin:[28,0,13]})}function M0(){const i=re(te+812),t=new ue(42,58,30),e=12,n=15;for(let r=0;r<44;r++)for(let s=e-8;s<=e+8;s++)for(let a=n-8;a<=n+8;a++){const o=(s-e)**2+(a-n)**2;if(o<=62&&o>=42){const l=r%7===0,c=r>=28&&r<38,u=l?8226188:c?12729906:15657178;t.set(s,r,a,me(u,i,.03))}}for(let r=44;r<56;r++){const s=r-44,a=Math.sqrt(Math.max(0,64-s*s*1.45));for(let o=e-8;o<=e+8;o++)for(let l=n-8;l<=n+8;l++){const c=Math.hypot(o-e,l-n);c<=a&&c>=Math.max(0,a-1.8)&&t.set(o,r,l,me(12897748,i,.03))}}return t.fillBox(e-1,2,n+8,e+2,44,n+10,10134701,i,.03),t.fillBox(19,0,5,40,18,25,12073518,i,.04),t.fillBox(26,0,24,34,11,26,15921386),t.fillBox(27,1,25,33,10,26,10235428),t.fillLine(27,1,25,33,10,25,15921386,0),t.fillLine(33,1,25,27,10,25,15921386,0),t.fillPitchedRoof({x0:18,z0:4,x1:41,z1:26,baseY:18,peakHeight:9,ridgeAxis:"x",tileColor:5397347,ridgeColor:3883592,gableWallColor:12073518,eaveTrimColor:15921386,rng:i}),fe(t,{voxelSize:.2,origin:[20,0,15]})}function S0(){const i=re(te+813),t=new ue(16,86,20),e=8,n=10;t.fillBox(e-5,0,n-5,e+6,3,n+6,11052446,i,.03);for(let r=3;r<80;r++){const s=r<22?2.6:r<52?2:1.5,o=r>=68&&r<=72?14695726:15791093;for(let l=e-3;l<=e+3;l++)for(let c=n-3;c<=n+3;c++)Math.hypot(l-e,c-n)<=s&&t.set(l,r,c,me(o,i,.015))}return t.fillBox(e-2,79,n-5,e+3,84,n+5,15265264,i,.02),t.fillBox(e-1,84,n-3,e+2,85,n+2,13950178),fe(t,{voxelSize:.28,origin:[e,0,n]})}function y0(){const i=re(te+814),t=new ue(66,66,6),e=33,n=33,r=3;t.fillBox(e-2,n-2,1,e+3,n+3,5,15922679),t.fillBox(e-1,n-1,4,e+2,n+2,6,14695726);for(let s=0;s<3;s++){const a=s*Math.PI*2/3,o=Math.cos(a),l=Math.sin(a);for(let c=2;c<=30;c++){const u=Math.round(e+o*c),f=Math.round(n+l*c),h=c>=25?14695726:16054265,p=c<14?1:0;for(let x=-p;x<=p;x++)for(let g=-p;g<=p;g++)t.set(u+x,f+g,r,me(h,i,.015)),t.set(u+x,f+g,r-1,me(h,i,.015))}}return fe(t,{voxelSize:.28,origin:[e,n,r]})}function E0(){const i=re(te+815),t=new ue(92,42,12),e=6059662,n=4545134,r=8033451;t.fillBox(0,0,3,92,2,9,10394515,i,.04),t.fillBox(0,2,3,92,5,9,n,i,.03),t.fillBox(0,4,4,92,6,8,r,i,.03),t.fillBox(0,36,3,92,40,9,e,i,.03),t.fillBox(0,40,4,92,41,8,r,i,.03);for(const a of[0,45,90])t.fillBox(a,6,3,Math.min(92,a+3),38,9,e,i,.03);const s=(a,o,l,c)=>{for(let u=4;u<=7;u++)t.fillLine(a,o,u,l,c,u,()=>me(e,i,.03),1)};s(2,7,23,37),s(23,37,45,7),s(46,7,68,37),s(68,37,89,7);for(const[a,o]of[[2,8],[23,36],[46,8],[68,36],[89,8]])t.fillBox(a-2,o-2,3,Math.min(92,a+3),Math.min(41,o+3),9,n);return fe(t,{voxelSize:.22,origin:[0,0,6],aoCurve:[1,.9,.78,.66]})}function T0(){const i=re(te+816),t=new ue(16,22,34);for(let e=0;e<18;e++){const n=e<5?7304562:10723480;t.fillBox(2,e,2,14,e+1,32,n,i,.04)}return t.fillBox(0,18,0,16,22,34,11710375,i,.03),fe(t,{voxelSize:.25,origin:[8,22,17]})}function b0(i){const t=new Fe;t.name="MicroVoxelLandmarks",i.add(t);const e=p0(),n=m0(),r=_l("sunset"),s=_l("emerald"),a=g0(),o=_0(),l=x0(),c=v0(),u=M0(),f=S0(),h=y0(),p=E0(),x=T0(),g=En({roughness:.82,metalness:.08}),m=Ke,d=[];for(let w=He.startM;w<He.endM;w+=20)d.push({localX:w,y:Zt-.15,z:-13.3,rotY:0,scale:1});const E=[];for(let w=He.startM+20;w<He.endM;w+=40)E.push({localX:w,y:Zt-.1,z:-12.5,rotY:0,scale:1});const v=[{localX:710,y:Zt-.05,z:-72,rotY:.15,scale:1.05},{localX:775,y:Zt-.05,z:-60,rotY:-.1,scale:1.12},{localX:838,y:Zt-.05,z:-76,rotY:.08,scale:1},{localX:892,y:Zt-.05,z:-64,rotY:-.12,scale:1.08}],_={tower:[{localX:150,y:Zt-.05,z:-72,rotY:0,scale:1.05}],mast:[{localX:315,y:Zt-.05,z:-82,rotY:0,scale:1.05}],billA:[{localX:405,y:Zt-.04,z:-15.5,rotY:-.12,scale:1}],gas:[{localX:468,y:Zt-.04,z:-22.5,rotY:0,scale:1.02}],overpass:[{localX:518,y:Zt-.04,z:-8.5,rotY:0,scale:1}],billB:[{localX:595,y:Zt-.04,z:-16,rotY:.1,scale:.96}],greenhouse:[{localX:702,y:Zt-.04,z:-30,rotY:.04,scale:1},{localX:768,y:Zt-.04,z:-36,rotY:-.05,scale:1.06},{localX:838,y:Zt-.04,z:-31,rotY:.02,scale:.98}],silo:[{localX:735,y:Zt-.04,z:-48,rotY:.15,scale:1.04},{localX:868,y:Zt-.04,z:-50,rotY:-.18,scale:1}],turbine:v,crane:[{localX:925,y:Zt-.05,z:-66,rotY:-.25,scale:1}],bridgeTruss:d,bridgePier:E},A=(w,k)=>{const B=new Ue(w,g,Math.max(1,k.length*2));return B.castShadow=!0,B.receiveShadow=!0,B.frustumCulled=!1,t.add(B),{mesh:B,list:k}},b=[A(e.geometry,_.overpass),A(n.geometry,_.gas),A(r.geometry,_.billA),A(s.geometry,_.billB),A(a.geometry,_.tower),A(o.geometry,_.mast),A(l.geometry,_.crane),A(c.geometry,_.greenhouse),A(u.geometry,_.silo),A(f.geometry,_.turbine),A(p.geometry,_.bridgeTruss),A(x.geometry,_.bridgePier)],C=new Ue(h.geometry,g,v.length*2);C.castShadow=!0,C.frustumCulled=!1,t.add(C);const R=new Se;let S=Number.NaN;const M=(w,k=0)=>{const B=Math.floor((w-m*.5)/m)*m;if(B!==S){S=B;for(const W of b){let D=0;for(let N=0;N<2;N++){const I=B+N*m;for(const q of W.list)R.position.set(I+q.localX,q.y,q.z),R.rotation.set(0,q.rotY,0),R.scale.setScalar(q.scale),R.updateMatrix(),W.mesh.setMatrixAt(D++,R.matrix)}W.mesh.instanceMatrix.needsUpdate=!0}}let Y=0;for(let W=0;W<2;W++){const D=B+W*m;for(let N=0;N<v.length;N++){const I=v[N],q=I.y+81.5*.28*I.scale,st=I.z+5.2*.28*I.scale;R.position.set(D+I.localX,q,st),R.rotation.set(0,I.rotY,-(k*1.15+N*1.3)),R.scale.setScalar(I.scale),R.updateMatrix(),C.setMatrixAt(Y++,R.matrix)}}C.instanceMatrix.needsUpdate=!0};return M(0,0),{group:t,stats:{pedestrianOverpass:{...e.stats,instances:_.overpass.length*2},gasStation:{...n.stats,instances:_.gas.length*2},roadsideBillboardA:{...r.stats,instances:_.billA.length*2},roadsideBillboardB:{...s.stats,instances:_.billB.length*2},waterTower:{...a.stats,instances:_.tower.length*2},radioMast:{...o.stats,instances:_.mast.length*2},constructionCrane:{...l.stats,instances:_.crane.length*2},greenhouse:{...c.stats,instances:_.greenhouse.length*2},farmSilo:{...u.stats,instances:_.silo.length*2},windTurbine:{...f.stats,instances:_.turbine.length*2},bridgeTrussBay:{...p.stats,instances:_.bridgeTruss.length*2},bridgePier:{...x.stats,instances:_.bridgePier.length*2}},update:M}}function A0(){const i=re(te+301),t=new ue(20,44,20),e=10,n=10;t.fillBox(e-1,0,n-1,e+1,14,n+1,4929578,i,.06),t.fillBox(e-2,0,n-1,e+2,2,n+1,4337956,i,.05),t.fillBox(e-1,0,n-2,e+1,2,n+2,4337956,i,.05);const r=[{y:12,rx:7.2,ry:4.5,rz:7.2},{y:18,rx:6.2,ry:4.5,rz:6.2},{y:24,rx:5.1,ry:4.2,rz:5.1},{y:30,rx:3.9,ry:4,rz:3.9},{y:35,rx:2.7,ry:3.5,rz:2.7},{y:39,rx:1.5,ry:2.8,rz:1.5}];for(const s of r)t.fillEllipsoid(e+(i()-.5)*.8,s.y,n+(i()-.5)*.8,s.rx,s.ry,s.rz,(a,o,l)=>{const c=(o-s.y)/s.ry,u=(a-e)*.04+(l-n)*.04,f=o/42,h=c+u+f*.35;let p=4025147;return h>.6?p=7774540:h>.18?p=5407299:h<-.3&&(p=3101746),me(p,i,.06)},i,.22);return fe(t,{voxelSize:.15,origin:[e,0,n],aoCurve:[1,.86,.73,.6]})}function w0(){const i=re(te+302),t=new ue(32,36,32),e=16,n=16;t.fillLine(e,0,n,e-1,14,n+1,()=>me(5652528,i,.06),1),t.fillBox(e-2,0,n-2,e+2,2,n+2,4863527,i,.06),t.fillLine(e-1,12,n+1,e-6,20,n-2,5389356,1),t.fillLine(e-1,13,n+1,e+6,21,n+3,5389356,1),t.fillLine(e-1,13,n+1,e+1,22,n-5,5389356,1);const r=[{x:e,y:24,z:n,rx:9.5,ry:6.5,rz:9.5},{x:e-7,y:21,z:n-2,rx:6.8,ry:5.2,rz:6.8},{x:e+7,y:22,z:n+3,rx:6.5,ry:5,rz:6.5},{x:e+2,y:23,z:n-6,rx:6.2,ry:4.8,rz:6.2},{x:e-3,y:28,z:n+2,rx:6.5,ry:4.5,rz:6.5},{x:e+5,y:27,z:n-2,rx:5.5,ry:4.2,rz:5.5}];for(const s of r)t.fillEllipsoid(s.x,s.y,s.z,s.rx,s.ry,s.rz,(a,o,l)=>{const c=(o-18)/14,u=(a-e+(l-n))*.03,f=c+u;let h=5605438;return f>.68?h=9813590:f>.32?h=7249990:f<.08&&(h=3760945),me(h,i,.065)},i,.26);return fe(t,{voxelSize:.16,origin:[e,0,n],aoCurve:[1,.86,.73,.6]})}function R0(){const i=re(te+303),t=new ue(26,14,14),e=13,n=7,r=[{x:6,y:4.5,z:7,rx:5.8,ry:4.4,rz:5.2},{x:13,y:5.4,z:6.8,rx:6.5,ry:5.2,rz:5.6},{x:20,y:4.2,z:7.2,rx:5.6,ry:4.2,rz:5}];for(const s of r)t.fillEllipsoid(s.x,s.y,s.z,s.rx,s.ry,s.rz,(a,o,l)=>{const c=o/11,u=(l-n)*.05;let f=5012539;return c+u>.72?f=8826957:c+u>.38?f=6460483:c<.22&&(f=3497006),c>.65&&i()<.025?ge(15325579,.96+i()*.08):me(f,i,.06)},i,.24);return fe(t,{voxelSize:.14,origin:[e,0,n],aoCurve:[1,.86,.73,.6]})}function C0(i){const t=new Fe;t.name="MicroVoxelFoliage",i.add(t);const e=A0(),n=w0(),r=R0(),s=En({roughness:.9,metalness:.02}),a=Ke,o=re(te+499),l=[],c=[],u=[];for(let v=3;v<a-3;v+=8.2){if(Nn(v)||Nn(v-6)||Nn(v+6)||Math.abs(v-468)<14||Math.abs(v-518)<10)continue;const _=v>=660&&v<955,A=v>=360&&v<660;(!A||o()<.45)&&u.push({localX:v+(o()-.5)*1.4,y:-.02,z:-14.2-o()*1.8,rotY:(o()-.5)*.2,scale:.85+o()*.3});const b=_?.24:A?.32:.62;if(o()<b){const C=-16.8-o()*3.8;o()<.55?c.push({localX:v+(o()-.5)*2,y:-.04,z:C,rotY:o()*Math.PI*2,scale:.82+o()*.32}):l.push({localX:v+(o()-.5)*2,y:-.04,z:C,rotY:o()*Math.PI*2,scale:.85+o()*.38})}}for(let v=6;v<a-6;v+=14){if(Nn(v)||Nn(v-8)||Nn(v+8)||v>=660&&v<955&&o()<.65)continue;const A=-36.5-o()*24,b=v+(o()-.5)*4;o()<.52?c.push({localX:b,y:-.05,z:A,rotY:o()*Math.PI*2,scale:.95+o()*.42}):l.push({localX:b,y:-.05,z:A,rotY:o()*Math.PI*2,scale:.95+o()*.48})}const f=(v,_)=>{const b=new Ue(v,s,Math.max(1,_.length*2));return b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,t.add(b),{mesh:b,placements:_}},h=f(e.geometry,l),p=f(n.geometry,c),x=f(r.geometry,u),g=new Se,m=(v,_)=>{let A=0;for(let b=0;b<2;b++){const C=_+b*a;for(const R of v.placements)g.position.set(C+R.localX,R.y,R.z),g.rotation.set(0,R.rotY,0),g.scale.setScalar(R.scale),g.updateMatrix(),v.mesh.setMatrixAt(A++,g.matrix)}v.mesh.instanceMatrix.needsUpdate=!0};let d=Number.NaN;const E=v=>{const _=Math.floor((v-a*.5)/a)*a;_!==d&&(d=_,m(h,_),m(p,_),m(x,_))};return E(0),{group:t,stats:{cedar:{...e.stats,instances:l.length*2},broadLeaf:{...n.stats,instances:c.length*2},hedgerow:{...r.stats,instances:u.length*2}},update:E}}const Mr=.1,Et={tire:1776671,tireSide:2500652,rim:12173511,rimDark:6120556,glass:1911612,glassSheen:7314628,glassMid:3428460,headlight:16774354,tail:14165534,bumper:2895668,trim:2303531,plate:15856106,marker:16757051};function Ze(i,t,e,n,r,s){for(let a=e;a<n;a++){const o=a===e||a===n-1;for(let l=0;l<s+r+1;l++)for(let c=Math.floor(t-r-1);c<=Math.ceil(t+r+1);c++){const u=c+.5-t,f=l+.5-s,h=Math.hypot(u,f);if(h>r)continue;let p=o?Et.tireSide:Et.tire;if(h<r*.58){const x=Math.atan2(f,u),g=Math.abs(Math.sin(x*2.5))<.35;p=h<r*.18||g?Et.rimDark:Et.rim}l===0&&(p=ge(Et.tire,.8)),i.set(c,l,a,p)}}}function Gi(i,t,e,n,r,s,a){for(let o=Math.floor(t-e-1);o<=Math.ceil(t+e+1);o++)for(let l=a;l<n+e+2;l++){const c=o+.5-t,u=l+.5-n;Math.hypot(c,u)<e+1&&l>=a&&(i.clear(o,l,r),i.clear(o,l,s))}}function Kr(i,t){const e=re(t),n=new ue(46,16,20),r=1,s=19,a=ge(i,.78);for(let c=1;c<45;c++){let u=0;(c<=2||c>=43)&&(u=1),n.fillBox(c,3,r+u,c+1,9,s-u,i,e,.02)}n.fillBox(34,9,r+1,44,10,s-1,i,e,.02),n.fillBox(2,9,r+1,11,10,s-1,i,e,.02);for(let c=9;c<15;c++){const u=c-9,f=33-u*2,h=11+u*2;f-h<4||n.fillBox(h,c,r+2,f,c+1,s-2,i,e,.015)}n.fillBox(15,14,r+3,29,15,s-3,ge(i,1.04),e,.015);const o=[[s-3,s-2],[r+2,r+3]];for(const[c,u]of o)for(let f=10;f<14;f++){const h=f-9,p=33-h*2,x=11+h*2;for(let g=x;g<p;g++){const m=g===22||g===23;n.set(g,f,c,m?i:f===13?Et.glassSheen:f===12?Et.glassMid:Et.glass)}}for(let c=10;c<14;c++){const u=c-9,f=33-u*2;for(let h=r+3;h<s-3;h++){n.set(f-1,c,h,c>=12?Et.glassSheen:Et.glass);const p=11+u*2;n.set(p,c,h,c>=12?Et.glassSheen:Et.glass)}}n.fillBox(4,8,s-1,42,9,s,a);for(const c of[14,23,32])for(let u=4;u<9;u++)n.set(c,u,s-1,a);n.fillBox(18,7,s-1,20,8,s,Et.trim),n.fillBox(27,7,s-1,29,8,s,Et.trim),n.fillBox(0,3,r+1,2,6,s-1,Et.bumper),n.fillBox(44,3,r+1,46,6,s-1,Et.bumper),n.fillBox(44,6,r+2,45,8,r+6,Et.headlight),n.fillBox(44,6,s-6,45,8,s-2,Et.headlight),n.fillBox(1,6,r+2,2,8,r+6,Et.tail),n.fillBox(1,6,s-6,2,8,s-2,Et.tail),n.fillBox(0,4,8,1,6,12,Et.plate),n.fillBox(31,9,s-1,33,11,s+1,i),n.fillBox(31,9,0,33,11,r+1,i);const l=3.1;for(const c of[10.5,35.5])Ze(n,c,s-3,s,l,3.1),Ze(n,c,r,r+3,l,3.1),Gi(n,c,l,3.1,s-1,r,3);return n.scatterWeathering(e,{jitter:.012,grimeHeight:4,grimeStrength:.08,topHighlight:.03}),fe(n,{voxelSize:Mr,origin:[23,0,10]})}function P0(){const i=re(te+812),t=new ue(48,19,21),e=13225426,n=1,r=20,s=ge(e,.75);for(let o=1;o<47;o++){const l=o<=2||o>=45?1:0;t.fillBox(o,4,n+l,o+1,11,r-l,e,i,.02)}t.fillBox(2,4,n,46,6,r,2829873),t.fillBox(3,6,n,45,7,r,2829873);for(let o=11;o<18;o++){const l=o-11,c=35-Math.floor(l*1.4),u=4+Math.floor(l*.5);t.fillBox(u,o,n+1,c,o+1,r-1,e,i,.015)}t.fillBox(6,17,n+2,31,18,r-2,ge(e,1.04));for(const o of[r-2,n+1])for(let l=12;l<17;l++){const c=l-11,u=35-Math.floor(c*1.4),f=4+Math.floor(c*.5);for(let h=f+1;h<u-1;h++){const p=h===15||h===16||h===25||h===26,x=h<15;let g=l===16?Et.glassSheen:l===15?Et.glassMid:Et.glass;x&&(g=ge(g,.72)),t.set(h,l,o,p?e:g)}}for(let o=12;o<17;o++){const l=35-Math.floor((o-11)*1.4);for(let c=n+2;c<r-2;c++)t.set(l-1,o,c,o>=15?Et.glassSheen:Et.glass)}for(let o=12;o<17;o++){const l=4+Math.floor((o-11)*.5);for(let c=n+2;c<r-2;c++)t.set(l,o,c,ge(Et.glass,.8))}t.fillBox(7,18,n+2,30,19,n+3,3817285),t.fillBox(7,18,r-3,30,19,r-2,3817285),t.fillBox(4,9,r-1,44,10,r,s);for(const o of[17,27])for(let l=6;l<11;l++)t.set(o,l,r-1,s);t.fillBox(0,4,n+1,2,8,r-1,3816770),t.fillBox(46,4,n+1,48,8,r-1,3816770),t.fillBox(46,8,n+2,47,10,n+7,Et.headlight),t.fillBox(46,8,r-7,47,10,r-2,Et.headlight),t.fillBox(1,8,n+2,2,11,n+5,Et.tail),t.fillBox(1,8,r-5,2,11,r-2,Et.tail),t.fillBox(32,11,r-1,34,13,r+1,e),t.fillBox(32,11,0,34,13,n+1,e);const a=3.8;for(const o of[11,37])Ze(t,o,r-3,r,a,3.8),Ze(t,o,n,n+3,a,3.8),Gi(t,o,a,3.8,r-1,n,4);return t.scatterWeathering(i,{jitter:.012,grimeHeight:5,grimeStrength:.1,topHighlight:.03}),fe(t,{voxelSize:Mr,origin:[24,0,10.5]})}function L0(){const i=re(te+813),t=new ue(54,24,21),e=15328470,n=1,r=20;for(let a=1;a<53;a++){const o=a<=2?1:0;t.fillBox(a,4,n+o,a+1,21,r-o,e,i,.018)}for(let a=12;a<21;a++){const o=Math.floor((a-12)*.6);o>0&&t.fillBox(53-o,a,n,53,a+1,r,0)}t.fillBox(2,21,n+1,48,22,r-1,ge(e,1.03));for(let a=13;a<20;a++){const l=52-Math.floor((a-12)*.6);for(let c=n+2;c<r-2;c++)t.set(l,a,c,a>=18?Et.glassSheen:Et.glass)}for(const a of[r-1,n]){for(let o=14;o<20;o++){for(let l=38;l<49;l++){const c=Math.floor((o-12)*.6);l>=52-c||t.set(l,o,a,o>=18?Et.glassSheen:o===17?Et.glassMid:Et.glass)}for(let l=24;l<33;l++)t.set(l,o,a,o>=18?Et.glassSheen:Et.glass)}for(let o=5;o<20;o++)t.set(35,o,a,12170406),t.set(20,o,a,12170406);for(let o=20;o<36;o++)t.set(o,20,a,12170406);t.fillBox(3,10,a,50,12,a+1,4026268),t.fillBox(32,12,a,34,13,a+1,Et.trim)}t.fillBox(6,22,n+2,40,23,n+3,4869973),t.fillBox(6,22,r-3,40,23,r-2,4869973);for(let a=8;a<40;a+=7)t.fillBox(a,22,n+2,a+1,23,r-2,4869973);t.fillBox(0,4,n+1,2,7,r-1,3816770),t.fillBox(52,3,n+1,54,7,r-1,3816770),t.fillBox(52,8,n+2,53,11,n+6,Et.headlight),t.fillBox(52,8,r-6,53,11,r-2,Et.headlight),t.fillBox(1,9,n+1,2,15,n+3,Et.tail),t.fillBox(1,9,r-3,2,15,r-1,Et.tail);for(let a=5;a<20;a++)t.set(1,a,10,12170406);t.fillBox(46,13,r-1,48,16,r+1,2764082),t.fillBox(46,13,0,48,16,n+1,2764082);const s=3.4;for(const a of[11,42])Ze(t,a,r-3,r,s,3.4),Ze(t,a,n,n+3,s,3.4),Gi(t,a,s,3.4,r-1,n,4);return t.scatterWeathering(i,{jitter:.014,grimeHeight:5,grimeStrength:.1,topHighlight:.03}),fe(t,{voxelSize:Mr,origin:[27,0,10.5]})}function D0(){const i=re(te+814),t=new ue(74,34,25),e=15264492,n=14672870,r=1,s=24;t.fillBox(3,5,r+4,71,8,s-4,3027254);for(let o=54;o<73;o++)t.fillBox(o,7,r+1,o+1,27,s-1,e,i,.015);t.fillBox(55,27,r+2,72,28,s-2,ge(e,1.03));for(let o=17;o<26;o++)for(let l=r+2;l<s-2;l++)t.set(72,o,l,o>=24?Et.glassSheen:Et.glass);for(const o of[s-2,r+1]){for(let l=17;l<26;l++)for(let c=60;c<72;c++){const u=c===65;t.set(c,l,o,u?e:l>=24?Et.glassSheen:l===23?Et.glassMid:Et.glass)}for(let l=8;l<17;l++)t.set(60,l,o,11843772);t.fillBox(62,14,o,64,15,o+1,Et.trim)}t.fillBox(72,6,r+1,74,10,s-1,3816770),t.fillBox(73,11,r+5,74,15,s-5,4869973),t.fillBox(73,10,r+2,74,13,r+5,Et.headlight),t.fillBox(73,10,s-5,74,13,s-2,Et.headlight),t.fillBox(70,18,s-1,72,24,s+1,2764082),t.fillBox(70,18,0,72,24,r+1,2764082);for(let o=1;o<53;o++){const c=o%3===0?ge(n,.93):n;t.fillBox(o,9,r,o+1,33,s,c,i,.012)}t.fillBox(1,33,r,53,34,s,ge(n,1.03));for(const o of[s-1,r]){for(let l=2;l<52;l++){const c=l%3===0;t.fillBox(l,20,o,l+1,23,o+1,c?ge(2844333,.92):2844333),t.fillBox(l,18,o,l+1,20,o+1,c?ge(15040815,.92):15040815)}for(const l of[6,26,46])t.fillBox(l,10,o,l+1,11,o+1,Et.marker)}for(let o=11;o<32;o+=3)t.fillBox(0,o,r+1,1,o+1,s-1,12172994);t.fillBox(0,9,r+1,1,32,r+2,9278361),t.fillBox(0,9,s-2,1,32,s-1,9278361),t.fillBox(0,6,r+2,1,8,r+6,Et.tail),t.fillBox(0,6,s-6,1,8,s-2,Et.tail),t.fillBox(0,5,10,1,7,15,Et.plate),t.fillBox(3,1,r,4,6,r+4,1908514),t.fillBox(3,1,s-4,4,6,s,1908514),t.fillBox(1,4,r+3,3,5,s-3,7041400);const a=4.4;return Ze(t,63,s-3,s,a,4.4),Ze(t,63,r,r+3,a,4.4),Ze(t,14,s-5,s,a,4.4),Ze(t,14,r,r+5,a,4.4),Gi(t,63,a,4.4,s-2,r+1,7),t.scatterWeathering(i,{jitter:.012,grimeHeight:8,grimeStrength:.1,topHighlight:.025}),fe(t,{voxelSize:Mr,origin:[37,0,12.5]})}function I0(){const i=re(te+815),t=new ue(112,34,26),e=15001834,n=1,r=25;for(let a=1;a<111;a++){const o=a<=2||a>=109?1:0;t.fillBox(a,5,n+o,a+1,32,r-o,e,i,.012)}t.fillBox(3,32,n+1,109,33,r-1,ge(e,1.03)),t.fillBox(5,33,n+3,107,34,r-3,ge(e,1.05));for(const a of[r-1,n]){for(let o=20;o<30;o++)for(let l=6;l<104;l++){const c=(l-6)%12===0||(l-6)%12===1;let u=o>=28?Et.glassSheen:o>=26?Et.glassMid:Et.glass;c&&(u=2764339),t.set(l,o,a,u)}t.fillBox(2,5,a,110,9,a+1,3422786),t.fillBox(2,13,a,110,15,a+1,3108520),t.fillBox(2,15,a,110,16,a+1,14197306);for(const o of[22,40,58,76])for(let l=9;l<13;l++)t.set(o,l,a,11120306)}for(let a=6;a<29;a++)t.set(92,a,r-1,9344411),t.set(101,a,r-1,9344411);for(let a=12;a<28;a++)for(let o=93;o<101;o++)t.set(o,a,r-1,a>=27?Et.glassSheen:Et.glass);for(let a=15;a<30;a++)for(let o=n+2;o<r-2;o++)t.set(110,a,o,a>=28?Et.glassSheen:Et.glass);t.fillBox(110,30,n+5,111,32,r-5,1711394),t.fillBox(110,30,n+7,111,31,r-7,15774794);for(let a=21;a<29;a++)for(let o=n+3;o<r-3;o++)t.set(1,a,o,Et.glass);t.fillBox(110,5,n+1,112,9,r-1,3816770),t.fillBox(0,5,n+1,2,9,r-1,3816770),t.fillBox(110,10,n+2,112,13,n+6,Et.headlight),t.fillBox(110,10,r-6,112,13,r-2,Et.headlight),t.fillBox(0,10,n+2,1,14,n+5,Et.tail),t.fillBox(0,10,r-5,1,14,r-2,Et.tail),t.fillBox(107,20,r-1,109,27,r+1,2764082),t.fillBox(107,20,0,109,27,n+1,2764082);for(const a of[28,70]){t.fillBox(a,33,n+5,a+16,34,r-5,13225682,i,.02);for(let o=a+3;o<a+13;o+=3)t.fillBox(o,33,n+7,o+1,34,r-7,9147033)}const s=4.6;return Ze(t,92,r-3,r,s,4.6),Ze(t,92,n,n+3,s,4.6),Ze(t,22,r-5,r,s,4.6),Ze(t,22,n,n+5,s,4.6),Gi(t,92,s,4.6,r-1,n,5),Gi(t,22,s,4.6,r-1,n,5),t.scatterWeathering(i,{jitter:.01,grimeHeight:7,grimeStrength:.1,topHighlight:.025}),fe(t,{voxelSize:Mr,origin:[56,0,13]})}const an=-9.4,ln=-11.1,sr=[{kind:"sedanSilver",relAtZero:-60,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"sedanRed",relAtZero:-48,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"suv",relAtZero:-36,speedMps:34.5,laneZ:an,lengthM:4.8},{kind:"sedanNavy",relAtZero:-24,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"sedanTeal",relAtZero:-12,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"sedanSilver",relAtZero:-1,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"van",relAtZero:11,speedMps:34.5,laneZ:an,lengthM:5.4},{kind:"sedanRed",relAtZero:23,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"sedanNavy",relAtZero:35,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"suv",relAtZero:47,speedMps:34.5,laneZ:an,lengthM:4.8},{kind:"sedanTeal",relAtZero:59,speedMps:34.5,laneZ:an,lengthM:4.6},{kind:"boxTruck",relAtZero:-60,speedMps:22,laneZ:ln,lengthM:7.4,roofY:3.42},{kind:"suv",relAtZero:-48,speedMps:22,laneZ:ln,lengthM:4.8},{kind:"van",relAtZero:-36,speedMps:22,laneZ:ln,lengthM:5.4},{kind:"coachBus",relAtZero:-21,speedMps:22,laneZ:ln,lengthM:11.2,roofY:3.45},{kind:"sedanSilver",relAtZero:-8,speedMps:22,laneZ:ln,lengthM:4.6},{kind:"boxTruck",relAtZero:3.5,speedMps:22,laneZ:ln,lengthM:7.4,roofY:3.42},{kind:"van",relAtZero:15.5,speedMps:22,laneZ:ln,lengthM:5.4},{kind:"coachBus",relAtZero:28.5,speedMps:22,laneZ:ln,lengthM:11.2,roofY:3.45},{kind:"sedanTeal",relAtZero:41.5,speedMps:22,laneZ:ln,lengthM:4.6},{kind:"boxTruck",relAtZero:52.5,speedMps:22,laneZ:ln,lengthM:7.4,roofY:3.42},{kind:"suv",relAtZero:62.5,speedMps:22,laneZ:ln,lengthM:4.8}],nr=132,U0={sedanSilver:{kind:"sedan",localMinX:-.8,localMaxX:.6,roofTopY:1.5},sedanNavy:{kind:"sedan",localMinX:-.8,localMaxX:.6,roofTopY:1.5},sedanRed:{kind:"sedan",localMinX:-.8,localMaxX:.6,roofTopY:1.5},sedanTeal:{kind:"sedan",localMinX:-.8,localMaxX:.6,roofTopY:1.5},suv:{kind:"suv",localMinX:-1.8,localMaxX:.7,roofTopY:1.8},van:{kind:"van",localMinX:-2.5,localMaxX:2.1,roofTopY:2.2},boxTruck:{kind:"truck",localMinX:-3.6,localMaxX:1.6,roofTopY:3.4},coachBus:{kind:"bus",localMinX:-5.1,localMaxX:5.1,roofTopY:3.4}};sr.forEach((i,t)=>{i.id="veh-"+t});function N0(){const i=new os;i.name="MicroVoxelTraffic";const t=new oa(10146047,9406584,1.24);i.add(t);const e=new dr(16774106,3.15);i.add(e),i.add(e.target);const n=new dr(11918591,.52);n.position.set(-28,16,-24),i.add(n);const r={boxTruck:D0(),sedanSilver:Kr(12370633,te+821),sedanNavy:Kr(2243174,te+822),sedanRed:Kr(11023404,te+823),sedanTeal:Kr(2390652,te+824),suv:P0(),van:L0(),coachBus:I0()},s=En({roughness:.42,metalness:.18}),a=En({roughness:.62,metalness:.06}),o=new Map;for(const R of sr){const S=o.get(R.kind)??[];S.push(R),o.set(R.kind,S)}const l=new Map,c=new Map,u=new hi({color:329482,transparent:!0,opacity:.36,depthWrite:!1});for(const[R,S]of o){const M=R==="boxTruck"||R==="van"?a:s,w=new Ue(r[R].geometry,M,S.length);w.frustumCulled=!1,i.add(w),l.set(R,w);const k=S[0].lengthM,B=new Ee(k*.96,1.9);B.rotateX(-Math.PI/2);const Y=new Ue(B,u,S.length);Y.frustumCulled=!1,Y.renderOrder=-1,i.add(Y),c.set(R,Y)}const f=new Se;let h=0,p=0;const x=new Map,g=R=>{const S=x.get(R);return S?-S.amp*Math.exp(-S.age*6.2)*Math.cos(S.age*15):0},m=(R,S,M)=>{let w=R.relAtZero+R.speedMps*S-M;return w=((w+nr/2)%nr+nr)%nr-nr/2,w},d=(R,S)=>{const M=Math.max(0,Math.min(.1,R-h));h=R,p=S;for(const[k,B]of x)B.age+=M,B.age>.9&&x.delete(k);const w=new O(.58,.54,.61).normalize();e.position.set(S+w.x*68,w.y*68,-16+w.z*68),e.target.position.set(S,2.5,-20),e.target.updateMatrixWorld();for(const[k,B]of o){const Y=l.get(k),W=c.get(k);B.forEach((D,N)=>{const I=m(D,R,S),q=S+I;f.position.set(q,Zt+g(D.id),D.laneZ),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),Y.setMatrixAt(N,f.matrix),f.position.set(q,Zt+.015,D.laneZ),f.updateMatrix(),W.setMatrixAt(N,f.matrix)}),Y.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0}},E=(R,S=5.6)=>{let M=null,w=1/0;for(const k of sr){if(k.kind!=="boxTruck"&&k.kind!=="coachBus")continue;const B=p+m(k,h,p),Y=k.lengthM*.5,W=Math.max(0,Math.abs(B-R)-Y*.65);W<=S&&W<w&&(w=W,M={kind:k.kind,worldX:B,roofY:k.roofY??3.42,z:k.laneZ,halfLength:Y,speedMps:k.speedMps})}return M},v=R=>{const S=U0[R.kind],M=p+m(R,h,p),w=g(R.id);return{id:R.id,kind:S.kind,xMin:M+S.localMinX,xMax:M+S.localMaxX,roofY:Zt+S.roofTopY+w,centerX:M,z:R.laneZ,speedMps:R.speedMps,lane:R.laneZ===an?"overtake":"cruise",dipY:w}},_=()=>sr.map(v).sort((R,S)=>R.centerX-S.centerX),A=R=>{const S=sr.find(M=>M.id===R);return S?v(S):null},b=(R,S=1)=>{const M=.085*Math.max(.3,Math.min(1.6,S)),w=x.get(R);x.set(R,{amp:Math.max(M,w?w.amp*.6:0),age:0})};d(0,0);const C={};return Object.keys(r).forEach(R=>{const S=o.get(R)??[],M=r[R];C[R]={kind:R,voxelSize:M.stats.voxelSize,voxels:M.stats.voxels,triangles:M.stats.triangles,vertices:M.stats.vertices,instances:S.length,speedMps:S[0]?.speedMps??0,laneZ:S[0]?.laneZ??ln}}),{scene:i,stats:C,update:d,getNearbyTallVehicle:E,getVehicleRoofs:_,getVehicleRoofById:A,triggerVehicleBounce:b}}function B0(i,t){const e=new Fe;e.name="CarWindowFrame";const n=new Re({color:1382172,roughness:.86,metalness:.1}),r=new Re({color:724240,roughness:.96}),s=.65,a=cu.degToRad(t.fov),o=Math.tan(a*.5)*s,l=o*t.aspect,c=o*.085,u=new Kt(new Ye(l*2.4,c,.12),n);u.position.set(0,-o+c*.36,-s),e.add(u);const f=new Kt(new Ye(l*2.4,c*.24,.07),r);f.position.set(0,-o+c*.88,-s+.01),e.add(f);const h=l*.048,p=new Kt(new Ye(h,o*2.2,.1),n);p.position.set(-l+h*.28,0,-s),p.rotation.z=-.02,e.add(p);const x=new Kt(new Ye(h,o*2.2,.1),n);x.position.set(l-h*.28,0,-s),x.rotation.z=.028,e.add(x);const g=o*.062,m=new Kt(new Ye(l*2.4,g,.1),n);m.position.set(0,o-g*.36,-s),e.add(m);const d=new Ee(l*.38,o*2.3),E=new hi({color:15135999,transparent:!0,opacity:.022,blending:to,depthWrite:!1}),v=new Kt(d,E);return v.position.set(-l*.45,.04,-s-.02),v.rotation.z=-.3,e.add(v),i.add(e),e}function F0(i){const t=new Fe;t.name="StickmanProxy",i.add(t);const e=Wm/1.75;t.scale.setScalar(e);const n=new Re({color:1316638,emissive:658708,roughness:.4,metalness:.25}),r=new Re({color:3490393,emissive:1715268,roughness:.3,metalness:.55}),s=new Re({color:15219500,emissive:6361611,roughness:.48,side:Sn}),a=(D,N)=>{const I=new Fe,q=new Kt(new ls(D,Math.max(.05,N-D*2),6,8),n);return q.position.y=-N*.5,I.add(q),I},o=new Fe;o.position.y=.92,t.add(o);const l=new Fe;o.add(l);const c=new Kt(new ls(.115,.38,6,10),n);c.position.y=.28,l.add(c);const u=new Kt(new xr(.145,14,12),n);u.position.set(.03,.68,0),l.add(u);const f=new Kt(new Ye(.13,.04,.15),r);f.position.set(.11,.69,0),l.add(f);const h=new Se;h.position.set(-.04,.53,.02),l.add(h);const p=a(.058,.34);p.position.set(0,.48,.16),l.add(p);const x=a(.048,.32);x.position.set(0,-.32,0),p.add(x);const g=a(.058,.34);g.position.set(0,.48,-.16),l.add(g);const m=a(.048,.32);m.position.set(0,-.32,0),g.add(m);const d=a(.072,.46);d.position.set(0,0,.1),o.add(d);const E=a(.058,.46);E.position.set(0,-.44,0),d.add(E);const v=a(.072,.46);v.position.set(0,0,-.1),o.add(v);const _=a(.058,.46);_.position.set(0,-.44,0),v.add(_);const A=12,b=1.95,C=new Ee(b,.18,A,1);C.translate(-b*.5,0,0);const R=new Kt(C,s);t.add(R);const S=new O,M=new jt(15219500),w=new jt(6361611),k=new jt(16769366),B=new jt(16750868),Y=new jt(2677247);return{root:t,update:(D,N)=>{t.position.set(N.worldX,N.y,N.z),p.rotation.set(0,0,0),g.rotation.set(0,0,0),x.rotation.set(0,0,0),m.rotation.set(0,0,0),d.rotation.set(0,0,0),v.rotation.set(0,0,0),E.rotation.set(0,0,0),_.rotation.set(0,0,0),o.rotation.set(N.spinPitch,N.spinYaw,N.spinRoll);const I=D*11.5,q=N.trickAnim;if(q==="run"){const it=Math.abs(Math.sin(I))*.12;o.position.y=.88+it,l.rotation.z=-.44,d.rotation.z=Math.sin(I)*.98,E.rotation.z=Math.max(0,-Math.cos(I))*-1.25-.12,v.rotation.z=Math.sin(I+Math.PI)*.98,_.rotation.z=Math.max(0,-Math.cos(I+Math.PI))*-1.25-.12,p.rotation.z=Math.sin(I+Math.PI)*.9,x.rotation.z=.72+Math.sin(I+Math.PI)*.25,g.rotation.z=Math.sin(I)*.9,m.rotation.z=.72+Math.sin(I)*.25}else if(q==="grind_wire"){const it=Math.sin(D*14)*.12;o.position.y=.76,o.rotation.y+=.55,l.rotation.z=-.32+it,d.rotation.z=.55,E.rotation.z=-.95,v.rotation.z=-.45,_.rotation.z=-.65,p.rotation.x=1.15+it,g.rotation.x=-1.15-it,p.rotation.z=.25,g.rotation.z=-.25}else if(q==="car_surf"){const it=Math.sin(D*12.5)*.1;o.position.y=.78+Math.abs(Math.sin(D*9))*.035,l.rotation.z=-.5+it,d.rotation.z=.62,E.rotation.z=-1.05,v.rotation.z=-.5,_.rotation.z=-.72,p.rotation.x=1.05+it,g.rotation.x=-1.05-it,p.rotation.z=.35,g.rotation.z=-.2}else if(q==="grind_rail"||q==="grind_vehicle"||q==="skim")o.position.y=.72,l.rotation.z=-.62,d.rotation.z=.78,E.rotation.z=-1.18,v.rotation.z=-.58,_.rotation.z=-.82,p.rotation.z=-.95,x.rotation.z=.35,g.rotation.z=.65,m.rotation.z=.45;else if(q==="manual"){const it=Math.sin(D*12)*.14;o.position.y=.88,l.rotation.z=.12+it,d.rotation.z=.28,E.rotation.z=-.42,v.rotation.z=1.05,_.rotation.z=-.35,p.rotation.x=1.25+it,g.rotation.x=-1.25-it,p.rotation.z=.35,g.rotation.z=-.35}else if(q==="superman")o.position.y=1.02,l.rotation.z=-1.25,d.rotation.z=-1.15,E.rotation.z=-.15,v.rotation.z=-1.05,_.rotation.z=-.2,p.rotation.z=2.65,x.rotation.z=.15,g.rotation.z=2.55,m.rotation.z=.15;else if(q==="grab")o.position.y=.98,l.rotation.z=-.58,d.rotation.z=1.45,E.rotation.z=-1.65,v.rotation.z=1.2,_.rotation.z=-1.45,p.rotation.z=.95,x.rotation.z=.85,g.rotation.z=-1.15,m.rotation.z=.55;else if(q==="flip_back"||q==="flip_front"||q==="flip_corkscrew"||q==="flip_kick"||q==="tuck_roll")o.position.y=.96,l.rotation.z=-.45,d.rotation.z=1.32,E.rotation.z=-1.62,v.rotation.z=1.08,_.rotation.z=-1.42,p.rotation.z=1.25,x.rotation.z=1,g.rotation.z=-.65,m.rotation.z=.9;else if(q==="special")o.position.y=1.04,l.rotation.z=-.25,d.rotation.z=.85,E.rotation.z=-.55,v.rotation.z=-.75,_.rotation.z=-.35,p.rotation.x=1.1,g.rotation.x=-1.1,p.rotation.z=1.85,g.rotation.z=-1.25;else if(q==="wipeout"){const it=Math.sin(D*24);l.rotation.z=-.45+it*.4,d.rotation.z=1.25*it,E.rotation.z=-.85,v.rotation.z=-1.25*it,_.rotation.z=-.75,p.rotation.z=2.3+it*.5,x.rotation.z=.4,g.rotation.z=2.3-it*.5,m.rotation.z=.4}else q==="dive"?(o.position.y=.95,l.rotation.z=-.82,d.rotation.z=-.55,E.rotation.z=-.45,v.rotation.z=-.35,_.rotation.z=-.55,p.rotation.z=-.95,x.rotation.z=.25,g.rotation.z=-.75,m.rotation.z=.35):(o.position.y=.98,l.rotation.z=q==="launch"?-.25:-.48,d.rotation.z=1.15,E.rotation.z=-1.35,v.rotation.z=-.55,_.rotation.z=-.65,p.rotation.z=1.35,x.rotation.z=.45,g.rotation.z=-.85,m.rotation.z=.55);q==="special"||N.auraIntensity>.75?(s.color.copy(k),s.emissive.copy(B),r.emissive.setHex(16763200)):N.sparkKind==="electric"?(s.color.copy(M),s.emissive.copy(Y),r.emissive.setHex(4974847)):q==="grab"?(s.color.lerpColors(M,k,.55),s.emissive.setHex(13920794),r.emissive.setHex(16758861)):(s.color.copy(M),s.emissive.copy(w),r.emissive.setHex(1715268)),t.updateMatrixWorld(!0),h.getWorldPosition(S),t.worldToLocal(S),R.position.copy(S);const st=C.attributes.position,Q=q==="special"?26:18;for(let it=0;it<st.count;it++){const ct=st.getX(it),G=Math.min(1,Math.max(0,-ct/b)),j=Math.sin(D*Q-G*6.8)*.14*G,nt=Math.cos(D*(Q*.72)-G*5.2)*.08*G,tt=it<A+1?.09:-.09;st.setY(it,tt+j),st.setZ(it,nt)}st.needsUpdate=!0,C.computeVertexNormals()}}}function O0(i){const t=new Fe;t.name="TrickVfxSystem",i.add(t);const e=16,n=new Ye(.46,.048,.048),r=new hi({color:16770180,transparent:!0,opacity:.95}),s=[];for(let g=0;g<e;g++){const m=new Kt(n,r);m.visible=!1,t.add(m),s.push(m)}const a=[],o=new ra(.45,.68,28);for(let g=0;g<4;g++){const m=new hi({color:8319999,transparent:!0,opacity:0,side:On,depthWrite:!1}),d=new Kt(o,m);d.visible=!1,t.add(d),a.push({mesh:d,age:99,maxAge:.42})}let l=0,c=0;const u=10,f=new Ye(.55,.11,.06),h=new hi({color:16769126,transparent:!0,opacity:0,depthWrite:!1}),p=[];for(let g=0;g<u;g++){const m=new Kt(f,h);m.visible=!1,t.add(m),p.push(m)}return{group:t,update:(g,m,d)=>{if(d.burstCount!==c){c=d.burstCount;const _=a[l];l=(l+1)%a.length,_.age=0,_.maxAge=d.trickAnim==="special"?.62:.38,_.mesh.position.set(d.worldX,d.y+.95,d.z+.12),_.mesh.scale.setScalar(.5),_.mesh.material.color.setHex(d.burstColor),_.mesh.visible=!0}for(const _ of a)if(_.age<_.maxAge){_.age+=Math.max(g,.008);const A=Math.min(1,_.age/_.maxAge),b=_.mesh.material;_.mesh.scale.setScalar(.55+A*(d.trickAnim==="special"?4.2:2.5)),b.opacity=(1-A)*.92,_.mesh.visible=A<1}else _.mesh.visible=!1;const E=d.sparkKind!=="none";E&&(d.sparkKind==="electric"?r.color.setHex(8976383):d.sparkKind==="gold"?r.color.setHex(16770652):r.color.setHex(16755002));for(let _=0;_<e;_++){const A=s[_];if(A.visible=E,!E)continue;const b=(m*(d.sparkKind==="electric"?13:9)+_*.19)%1,C=d.sparkKind==="electric"?Math.sin(m*28+_*2.1)*.45+.25:b*.85+Math.sin(_*1.9)*.18;A.position.set(d.worldX-b*2.4-.15,d.y+.08+C,d.z+Math.cos(_*2.3+m*14)*.22),A.rotation.z=d.sparkKind==="electric"?Math.sin(m*30+_)*.8:-.35+b*.6;const R=1.15-b*.8;A.scale.set(R*1.3,R,R)}const v=d.auraIntensity>.25||d.trickAnim==="flip_back"||d.trickAnim==="flip_front"||d.trickAnim==="flip_corkscrew"||d.trickAnim==="flip_kick"||d.trickAnim==="superman"||d.trickAnim==="special";h.color.setHex(d.auraColor),h.opacity=v?Math.max(.55,d.auraIntensity*.88):0;for(let _=0;_<u;_++){const A=p[_];if(A.visible=v,!v)continue;const b=(_+1)/u;A.position.set(d.worldX-b*3.4,d.y+1.05+Math.sin(m*18-b*5)*.18*b,d.z-.06);const C=1.1-b*.78;A.scale.set(C,C,1)}}}}const z0=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,k0=`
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
`;function H0(i,t){const e=Math.max(1,i),n=Math.max(1,t),r=new as(e,n);r.type=zn,r.format=$n;const s=new kn(e,n,{minFilter:qe,magFilter:qe,format:en,type:vn,depthBuffer:!0,depthTexture:r}),a=new as(e,n);a.type=zn,a.format=$n;const o=new kn(e,n,{minFilter:qe,magFilter:qe,format:en,type:vn,depthBuffer:!0,depthTexture:a}),l=new os,c=new aa(-1,1,1,-1,0,1),u=new bn({vertexShader:z0,fragmentShader:k0,uniforms:{tColor:{value:s.texture},tDepth:{value:s.depthTexture},tTrafficColor:{value:o.texture},tTrafficDepth:{value:o.depthTexture},uHasTraffic:{value:0},uNear:{value:.2},uFar:{value:550},uBlurStrength:{value:.115}},depthTest:!1,depthWrite:!1}),f=new Kt(new Ee(2,2),u);l.add(f);const h=(g,m)=>{const d=Math.max(1,g),E=Math.max(1,m);s.setSize(d,E),o.setSize(d,E)},p=new jt;return{target:s,trafficTarget:o,resize:h,render:(g,m,d,E,v=.115,_)=>{if(u.uniforms.uNear.value=E.near,u.uniforms.uFar.value=E.far,u.uniforms.uBlurStrength.value=v,g.setRenderTarget(s),g.autoClear=!0,g.render(m,E),_){g.getClearColor(p);const A=g.getClearAlpha();g.setRenderTarget(o),g.setClearColor(0,0),g.autoClear=!0,g.clear(!0,!0,!1),g.render(_,E),g.setClearColor(p,A),u.uniforms.uHasTraffic.value=1}else u.uniforms.uHasTraffic.value=0;g.setRenderTarget(null),g.autoClear=!0,g.render(l,c),g.autoClear=!1,g.clearDepth(),g.render(d,E),g.autoClear=!0}}}const Jr=["guardrail","powerline","rooftop"],xl=-26.5,G0=.25,ir=1.4,Qs=1.8,V0=.25,In=.28,W0=58,qn=8,X0=6,Y0=11,vl=.26,Ml=.34,q0=2.6,Z0=2.6;function K0(){let i="powerline",t=ce.powerline.z,e=ce.powerline.z,n=ce.powerline.surfaceY,r=0,s=-.35,a=-.35,o=!0,l=!1,c=!1,u="wire",f=0,h=0,p=0,x=null,g=0,m=0,d=0,E=0,v=In,_="run",A=0,b=.45,C=0,R=0,S=0,M=0,w=0,k=0,B=0,Y=16765276,W=!1,D=0,N=null,I=0,q=!1,st=0,Q=0,it="neutral",ct="neutral",G=0;const j=new Set,nt={jump:0,grind:0,flip:0,style:0};let tt=[],ot=0,xt=0,ht=0,mt=0,H=0,ut=0,P=null,Nt=null,Ft=[],dt=null,yt=null,ee=0,Ut=1.5,L=-10,y=!1,X=[],et="none",at=null,K=null,Lt=0;const vt=(J,Tt)=>J<Tt.xMin?Tt.xMin-J:J>Tt.xMax?J-Tt.xMax:0,At=J=>J==="sedan"?{name:"SEDAN BOUNCE",pts:400,color:16762967}:J==="suv"?{name:"SUV VAULT",pts:450,color:16757575}:J==="van"?{name:"VAN SURF",pts:500,color:16753979}:J==="truck"?{name:"TRUCK ROOF GRIND",pts:650,color:16751150}:{name:"BUS ROOF SURF",pts:800,color:16747039},qt=(J,Tt,kt=null)=>{let Ht=null,ae=1/0;for(const Bt of Ft){if(kt&&Bt.id===kt)continue;const T=vt(J,Bt);if(T>Tt)continue;const U=T+(Bt.lane==="cruise"?0:.35);U<ae&&(ae=U,Ht=Bt)}return Ht},ft=J=>J?Ft.find(Tt=>Tt.id===J)??null:null,Rt=J=>{if(!gn(J))return!0;const Tt=qr(J,"powerline");return Tt.endingSoon||Tt.gapActive},zt=J=>{if(!gn(J))return!0;const Tt=qr(J,"powerline");return Tt.gapActive||Tt.metersLeft<=X0},Gt=J=>[J-q0,J+Z0],Ct=(J,Tt)=>{const[kt,Ht]=Gt(Tt);return J.xMax>=kt-.25&&J.xMin<=Ht+.25},ne=(J,Tt)=>{const[kt,Ht]=Gt(Tt),ae=(J.xMin+J.xMax)*.5,Bt=Math.max(J.xMin+.12,kt),T=Math.min(J.xMax-.12,Ht);return Bt<=T?Math.min(T,Math.max(Bt,ae)):Math.min(J.xMax,Math.max(J.xMin,ae))},Xt=(J,Tt)=>{X.push({id:J,strength:Tt})},se=(J,Tt,kt,Ht,ae)=>{K={targetId:J.id,kind:J.kind,age:0,dur:Ml,fromX:Lt+s,fromY:n,fromZ:t,arc:ae,label:Tt,pts:kt,color:Ht,scored:!1},o=!1,c=!1,g=0,x=null,p=0,dt=null,yt=null,ee=0,r=0,l=!1,_=Tt.includes("DROP")?"dive":"launch",A=0,b=Ml},F=(J,Tt,kt,Ht)=>{dt=J.id,yt=J.kind,K=null,o=!0,c=!0,u="vehicle",x=null,p=0,r=0,ee=vl,y=!1,v=In,n=J.roofY,e=J.z,s=ne(J,Lt)-Lt,a=s,Ut=J.roofY,L=J.z,_="car_surf",A=0,b=.6,Xt(J.id,1.15),Vt(Tt,kt,1,18,Ht);const Bt=At(J.kind);Bt.name!==Tt&&Vt(Bt.name,Bt.pts,1,12,Bt.color)},gt=J=>{dt&&Xt(dt,.7),dt=null,yt=null,K=null,ee=0,y=!1,i="guardrail",e=ce.guardrail.z,n=ce.guardrail.surfaceY,r=0,o=!0,c=!1,x=null,v=In,_="run",A=0,J&&Vt("DROP TO RAIL",180,1,8,16762967)},$=()=>{dt&&Xt(dt,.9),dt=null,yt=null,K=null,ee=0,y=!1,i="powerline",e=ce.powerline.z,o=!1,c=!1,l=!1,r=13.4,_="launch",A=0,b=.55,Vt("CAR-TO-WIRE LAUNCH!",700,1,20,7271423)},rt=()=>{const J=Lt+s,Tt=qt(J,Y0,dt);return Tt?(dt&&Xt(dt,.85),se(Tt,"CAR-TO-CAR HOP!",550,16765276,1.55),!0):!1},Mt=J=>{dt&&Xt(dt,.8),dt=null,yt=null,ee=0,o=!1,c=!1,r=8.6,y=!gn(J),y&&(i="powerline"),_="vault",A=0,b=.45,y||(i="guardrail",e=ce.guardrail.z),Vt("CAR ROOF HOP",220,1,8,16765276)},St=()=>it!=="neutral"?it:G>0?ct:"neutral",Yt=(J,Tt)=>J==="powerline"?cs(Tt):J==="rooftop"?ce.rooftop.surfaceY+.12*Math.sin(Tt*.22):ce.guardrail.surfaceY,Vt=(J,Tt,kt=1,Ht=14,ae=8319999)=>{tt.push(J),tt.length>6&&tt.shift(),ot+=Tt,xt=Math.max(1,xt+kt),d=ir,H=Math.min(100,H+Ht),B++,Y=ae},De=()=>{if(xt<=0||ot<=0){tt=[],ot=0,xt=0;return}const J=Math.round(ot*xt);ht+=J,J>mt&&(mt=J),P={text:xt>=4?"SICK COMBO BANKED!":"COMBO BANKED!",points:J,timer:1.55},tt=[],ot=0,xt=0,d=0},oe=(J,Tt)=>{W||(W=!0,D=0,I=1,Q=Math.max(0,Math.floor(Tt)),N=J==="powerline"?"WIRE ENDED — FELL OFF!":"ROOF GAP — FELL OFF!",q=xt>0&&ot>0,tt=[],ot=0,xt=0,d=0,g=0,P=null,o=!1,c=!1,x=null,p=0,r=Math.min(r,-3.5),S=-2.8,_="wipeout",A=0,b=1.2,B++,Y=16729139)},We=J=>{if(W)return;const Tt=Jr.indexOf(i),kt=Math.max(0,Math.min(Jr.length-1,Tt+J));kt!==Tt&&(i=Jr[kt],e=ce[i].z,x=null,p=0,v=In,o&&(o=!1,c=!1,g=0,r=Math.max(r,7.6),_="vault",A=0,b=.42))},fn=(J,Tt)=>{if(nt.jump=0,W)return;if(dt||ee>0&&yt){if((it==="up"||ct==="up"&&G>0)&&gn(J)&&dt){$();return}if(rt())return;if(dt||ee>0){Mt(J);return}}if(K)return;if(i==="powerline"&&!dt&&zt(J)){const Ht=qt(J,qn);if(Ht){se(Ht,"WIRE-TO-CAR DROP!",600,16757575,.7);return}}if(i==="guardrail"&&!dt){const Ht=qt(J,qn);if(Ht){se(Ht,"CAR ROOF HOP",420,16762967,1.35);return}}const kt=m>0&&xt>0;if(Tt&&(o||c||n<=Tt.roofY+2.4)){const Ht=Tt.kind==="coachBus";o=!1,c=!1,g=0,x=null,p=0,l=!1,n=Math.max(n,Tt.roofY+.15),e=Tt.z,r=12.6,_="launch",A=0,b=.55,Vt(Ht?"BUS ROOF VAULT":"TRUCK ROOF VAULT",Ht?800:600,1,20,16755259);return}if(o||c||g>0){o=!1,c=!1,g=0,x=null,p=0,l=!1,r=kt?12:11.2,_=kt?"launch":"vault",A=0,b=.48,kt?Vt("REVERT HOP",250,1,12,7272370):Vt("OLLIE VAULT",150,1,8,10283263),m=0;return}l||(l=!0,r=Math.max(r+4.5,9.2),_="launch",A=0,b=.42,Vt("DOUBLE VAULT",200,1,10,8319999))},Sr=(J,Tt)=>{if(nt.grind=0,W)return;if(dt||ee>0&&yt){if(rt())return;Mt(J);return}if(K)return;if(i==="powerline"&&zt(J)){const ae=qt(J,qn);if(ae){se(ae,"WIRE-TO-CAR DROP!",600,16757575,.7);return}}if(i==="guardrail"){const ae=qt(J,qn);if(ae){se(ae,"CAR ROOF HOP",420,16762967,1.35);return}}if(Tt){const ae=Tt.kind==="coachBus";x=Tt,p=1.05,e=Tt.z,n=Tt.roofY,r=0,o=!0,c=!0,u="vehicle",g=0,l=!1,v=In,_="grind_vehicle",A=0,b=.9,Vt(ae?"BUS SURF":"TRUCK ROOF GRIND",ae?800:600,1,22,16751150);return}let kt="guardrail",Ht=1/0;for(const ae of Jr){if(!Js(J,ae))continue;const Bt=Yt(ae,J),T=Math.abs(ce[ae].z-t),U=Math.abs(Bt-n),V=T*.45+U*1.1;V<Ht&&(Ht=V,kt=ae)}i=kt,e=ce[i].z,n=Yt(i,J),r=0,o=!0,c=!0,g=0,l=!1,x=null,p=0,v=In,i==="powerline"?(u="wire",_="grind_wire",Vt("WIRE SURF",350,1,15,7271423)):i==="guardrail"?(u="rail",_="grind_rail",Vt("50-50 RAIL",300,1,14,16756285)):(u="roof",_="grind_rail",Vt("ROOF RIDGE GRIND",300,1,14,16762967)),A=0,b=.9},yr=()=>{if(nt.flip=0,W)return;const J=St();if(!o&&!c){r=Math.max(r,3.8),A=0,b=.52,J==="up"?(_="flip_back",Vt("SKY BACKFLIP",450,1,16,14712575)):J==="down"?(_="flip_front",Vt("FRONT SOMERSAULT",450,1,16,16744118)):J==="left"?(_="flip_corkscrew",Vt("360 CORKSCREW",500,1,18,8319999)):J==="right"?(_="superman",Vt("SUPERMAN DIVE",500,1,18,16758861)):(_="flip_kick",Vt("KICKFLIP SPIN",350,1,14,13077503));return}c=!1,g=Qs,_="manual",A=0,b=Qs,Vt("MANUAL SLIDE",250,1,12,10287044)},wn=J=>{if(nt.style=0,!W){if(H>=100){H=0,C=.95,R=.045,S=3.2,_="special",A=0,b=.95,o?(o=!1,c=!1,g=0,r=11.8):r=Math.max(r,6.2),i==="powerline"?Vt("⚡ LIGHTNING WIRE-SURF",2e3,3,0,16770142):J||i==="guardrail"?Vt("🔥 CONVOY SUPER-VAULT",2200,3,0,16749624):Vt("✨ HORIZON CORKSCREW",2500,3,0,16770142);return}if(!o&&!c){_="grab",A=0,b=.65,Vt("SCARF GRAB",300,1,14,16766297);return}g=Math.max(g,1.2),_="manual",A=0,b=.7,Vt("TAILWHIP POSE",250,1,12,16766297)}};return{pressButton:J=>{j.add(J),nt[J]=G0},releaseButton:J=>{j.delete(J)},setDirection:J=>{it=J,J!=="neutral"&&(ct=J,G=.22)},tapDirection:J=>{if(W)return;ct=J,G=.22;const Tt=st;if(dt||K&&J!=="left"&&J!=="right"){if(J==="up"){gn(Tt)?$():dt&&rt();return}if(J==="down"){gt(!0);return}}if(J==="down"&&i==="powerline"&&!dt&&Rt(Tt)){const kt=qt(Tt,qn);if(kt){se(kt,"WIRE-TO-CAR DROP!",600,16757575,.7);return}}if(J==="up"&&i==="guardrail"&&!dt&&!gn(Tt)){const kt=qt(Tt,qn)??qt(Tt,qn+4.5);if(kt){se(kt,"CAR ROOF HOP",420,16762967,1.35);return}return}J==="up"?We(1):J==="down"?We(-1):(J==="left"||J==="right")&&(c?(f=(f+1)%3,Vt(["WIRE SURF","50-50 RAIL","SPARK SKIM"][f],200,1,10,u==="wire"?7271423:16758861)):a=J==="left"?-1.15:.85)},step:(J,Tt,kt,Ht,ae=[])=>{const Bt=Math.min(Math.max(J,.001),.05);if(Ft=ae,Lt=kt,st=kt+s,W)return D+=Bt,I=Math.max(0,I-Bt*2.1),S=Math.min(0,S+Bt*4.5),r+=xl*1.15*Bt,n=Math.max(-7.5,n+r*Bt),M+=Bt*13.5,w+=Bt*9.8,k+=Bt*7.2,{worldX:kt+s,xOffset:s,y:n,z:t,track:i,action:"dive",airborne:!0,phase:Math.min(1,D/.9),trickAnim:"wipeout",trickPhase:Math.min(1,D/.9),spinPitch:M,spinRoll:w,spinYaw:k,sparkKind:"none",auraIntensity:0,auraColor:16729139,burstCount:B,burstColor:Y,onVehicleRoof:!1,ridingVehicleId:null,ridingCarKind:null};Nt=Ht?Ht.kind==="coachBus"?"BUS ROOF READY [J / SPACE]":"TRUCK ROOF READY [J / SPACE]":null,R>0&&(R=Math.max(0,R-Bt));const T=_==="grab"&&j.has("style")&&!o?.78:1,U=R>0?Bt*.15:Bt*T;for(const wt of["jump","grind","flip","style"])nt[wt]>0&&(nt[wt]=Math.max(0,nt[wt]-Bt));G>0&&(G=Math.max(0,G-Bt)),m>0&&(m=Math.max(0,m-Bt)),E>0&&(E=Math.max(0,E-Bt)),C>0&&(C=Math.max(0,C-Bt)),S>0&&(S=Math.max(0,S-Bt*4.5)),S<0&&(S=Math.min(0,S+Bt*4.5)),P&&(P.timer-=Bt,P.timer<=0&&(P=null)),it==="left"?a=-1.1:it==="right"?a=.85:a+=(-.3-a)*Math.min(1,Bt*2.5),s+=(a-s)*Math.min(1,Bt*7.5);const V=kt+s;if(st=V,nt.style>0&&wn(Ht),nt.grind>0&&Sr(V,Ht),nt.jump>0&&fn(V,Ht),nt.flip>0&&yr(),_==="grab"&&j.has("style")&&!o&&(ut+=260*Bt,ut>=30&&(ot+=Math.floor(ut),ut%=30,H=Math.min(100,H+1.8)),d=ir),K){const wt=ft(K.targetId);K.age+=Bt;const Dt=Math.min(1,K.age/K.dur),ie=Dt*Dt*(3-2*Dt);if(wt){const he=ne(wt,kt),Te=wt.roofY,ve=wt.z;if(s=K.fromX+(he-K.fromX)*ie-kt,a=s,n=K.fromY+(Te-K.fromY)*ie+Math.sin(Math.PI*Dt)*K.arc,e=ve,t+=(ve-t)*Math.min(1,Bt*8.5),Dt>=1){const Ot=K.label,Ce=K.pts,de=K.color;F(wt,Ot,Ce,de)}}else Dt>=1&&(K=null)}if(dt&&!K){const wt=ft(dt);if(wt!==null&&Ct(wt,kt)&&wt){ee=vl;const ie=ne(wt,kt);s+=(ie-kt-s)*Math.min(1,Bt*10),a=s,n=wt.roofY,r=0,o=!0,c=!0,u="vehicle",e=wt.z,Ut=wt.roofY,L=wt.z,yt=wt.kind,_!=="car_surf"&&_!=="manual"&&_!=="grab"&&(_="car_surf")}else ee-=Bt,n=Ut,r=0,o=!0,e=L,ee<=0&&(dt=null,yt=null,gt(!1))}c&&u==="vehicle"&&!dt&&!K&&(p-=Bt,Ht&&p>0?(x=Ht,e=Ht.z,n=Ht.roofY):(c=!1,o=!1,x=null,r=8.4,e=ce[i].z,_="vault",A=0,b=.45)),c&&(h+=190*Bt,h>=25&&(ot+=Math.floor(h),h%=25,H=Math.min(100,H+1.4)),d=ir),g>0&&(g-=Bt,d=Math.max(d,.9),g<=0&&(g=0,o&&!c&&(_="run"))),t+=(e-t)*Math.min(1,Bt*11.5);const Z=dt!==null||K!==null||x!==null||Js(V,i),z=dt?Ut:K?n:x?x.roofY:Yt(i,V);if(o)Z?(v=In,n=z,r=0):(v-=Bt,n=z,r=0,v<=0&&oe(i,kt));else if(r+=xl*U,n>6.8&&r>0&&(r*=Math.max(.25,1-(n-6.8)*.45)),n=Math.min(8.1,n+r*U),n<=z&&r<=0)if(Z){n=z;const Dt=(_==="flip_back"||_==="flip_front"||_==="flip_corkscrew"||_==="superman")&&A<b*.6;r=0,o=!0,l=!1,v=In,m=V0,Dt?(E=.28,_="tuck_roll",A=0,b=.28):!c&&g<=0&&(_="run")}else y&&n<=ce.guardrail.surfaceY+.2?(y=!1,oe("powerline",kt),N="MISSED THE NEXT CAR — FELL OFF!"):(n<=z-1.15||n<=.25)&&oe(i,kt);!W&&xt>0&&(!o||c||g>0||m>0?d=ir:(d-=Bt,d<=0&&De())),A+=U;const lt=Math.min(1,b>0?A/b:1);M=0,w=0,k=0,_==="flip_back"?M=-lt*Math.PI*2:_==="flip_front"?M=lt*Math.PI*2:_==="flip_kick"?(k=lt*Math.PI*2,w=Math.sin(lt*Math.PI)*.55):_==="flip_corkscrew"?(M=-lt*Math.PI*2,k=lt*Math.PI*2):_==="special"?(M=-lt*Math.PI*4,k=lt*Math.PI*2):_==="tuck_roll"&&(M=lt*Math.PI*2),!o&&A>=b&&_!=="grab"&&_!=="special"&&_!=="wipeout"&&(_=r>0?"vault":"dive"),o&&E<=0&&!c&&g<=0&&_==="tuck_roll"&&(_="run");let pt="none";dt?pt="fire":C>0?pt="gold":c?pt=u==="wire"?"electric":"fire":o&&i==="powerline"&&gn(V)?pt="electric":o&&i==="guardrail"&&g>0&&(pt="fire");const bt=C>0?1:_==="grab"?.65:H>=100?.55:xt>=3?.35:0,Pt=C>0||H>=100?16769098:pt==="electric"?6483199:16747325,Wt=o?c?"skim":"run":r>=0?"vault":"dive";return{worldX:V,xOffset:s,y:n,z:t,track:i,action:Wt,airborne:!o,phase:lt,trickAnim:_,trickPhase:lt,spinPitch:M,spinRoll:w,spinYaw:k,sparkKind:pt,auraIntensity:bt,auraColor:Pt,burstCount:B,burstColor:Y,onVehicleRoof:x!==null||dt!==null,ridingVehicleId:dt,ridingCarKind:yt}},fromAutopilot:(J,Tt,kt=[])=>{Ft=kt,dt=null,yt=null,K=null,st=J.worldX,Nt=Tt?Tt.kind==="coachBus"?"BUS ROOF READY [J / SPACE]":"TRUCK ROOF READY [J / SPACE]":null;let Ht=J.track,ae=J.y,Bt=J.z,T=J.action;return Js(J.worldX,Ht)||(Ht=ur(J.worldX)?"rooftop":"guardrail",Bt=ce[Ht].z,ae=Yt(Ht,J.worldX),T=Ht==="guardrail"?"skim":"run"),i=Ht,{...J,track:Ht,y:ae,z:Bt,action:T,trickAnim:T,trickPhase:0,spinPitch:0,spinRoll:0,spinYaw:0,sparkKind:T==="skim"?"fire":Ht==="powerline"&&T==="run"?"electric":"none",auraIntensity:T==="launch"?.45:0,auraColor:16769098,burstCount:B,burstColor:Y,onVehicleRoof:!1,ridingVehicleId:null,ridingCarKind:null}},getHud:()=>{const J=Zm(st),Tt=qr(st,"powerline"),kt=qr(st,"rooftop"),Ht=T=>T.gapActive?"gap":T.endingSoon?"warning":"active",ae=qt(st,qn,null);dt?(et="riding",at="CAR ROOF"):ae&&!W?(et="ready",at="CAR READY"):(et="none",at=null);let Bt=null;if(!W&&!x&&!dt&&(i==="powerline"||i==="rooftop")){const T=i==="powerline"?Tt:kt;if(T.endingSoon&&T.metersLeft<=W0){const U=Math.max(1,Math.ceil(T.metersLeft));Bt={text:`⚠ ${i==="powerline"?"WIRE":"ROOF"} ENDS IN ${U}m — SHIFT TRACK!`,metersLeft:U,urgent:U<=25}}else T.gapActive&&(Bt={text:`⚠ ${i==="powerline"?"NO WIRE":"NO ROOF"} — SHIFT NOW!`,metersLeft:0,urgent:!0})}return{activeTricks:[...tt],basePoints:ot,multiplier:xt,currentTotal:Math.round(ot*Math.max(1,xt)),score:ht,bestCombo:mt,specialMeter:H,specialReady:H>=100,specialActive:C>0,graceRatio:xt>0?Math.max(0,Math.min(1,d/ir)):0,manualActive:g>0,manualRatio:Math.max(0,Math.min(1,g/Qs)),bankedBanner:P?{text:P.text,points:P.points,alpha:Math.min(1,P.timer/.45)}:null,nearbyVehicleLabel:Nt,trackLabel:dt?"CAR ROOF":c&&u==="vehicle"?"VEHICLE ROOF":ce[i].label,zoneId:J.id,zoneLabel:J.label,zoneColor:J.accentColor,distanceM:W?Q:Math.max(0,Math.floor(st)),trackStatus:{powerline:Ht(Tt),rooftop:Ht(kt),guardrail:"active"},hazardBanner:Bt,wipedOut:W,wipeoutReason:N,wipeoutFlashAlpha:I,comboLostOnWipeout:q,carStatus:et,carStatusLabel:at,ridingVehicleId:dt}},getFovKick:()=>S,isWipedOut:()=>W,consumeVehicleBounces:()=>{const J=X;return X=[],J},reset:()=>{i="powerline",t=ce.powerline.z,e=ce.powerline.z,n=ce.powerline.surfaceY,r=0,s=-.35,a=-.35,o=!0,l=!1,c=!1,x=null,p=0,g=0,m=0,d=0,E=0,v=In,_="run",A=0,C=0,R=0,M=0,w=0,k=0,tt=[],ot=0,xt=0,ht=0,mt=0,H=0,P=null,S=0,W=!1,D=0,N=null,I=0,q=!1,st=0,Q=0,dt=null,yt=null,K=null,ee=0,y=!1,X=[],et="none",at=null;for(const J of["jump","grind","flip","style"])nt[J]=0}}}function J0(i){const{engine:t,isAutopilot:e,setAutopilot:n,onRetry:r}=i,s=document.getElementById("mode-toggle"),a=document.getElementById("hud-score-val"),o=document.getElementById("hud-best-val"),l=document.getElementById("combo-ticker"),c=document.getElementById("combo-chain"),u=document.getElementById("combo-math"),f=document.getElementById("combo-grace-fill"),h=document.getElementById("banked-banner"),p=document.getElementById("vehicle-cue"),x=document.getElementById("special-fill"),g=document.getElementById("special-label"),m=document.querySelector('[data-action="style"]'),d=document.getElementById("zone-badge"),E=document.getElementById("hud-dist"),v=document.getElementById("pill-wire"),_=document.getElementById("pill-roof"),A=document.getElementById("pill-rail"),b=document.getElementById("pill-car"),C=document.getElementById("hazard-banner"),R=document.getElementById("wipeout-flash"),S=document.getElementById("wipeout-overlay"),M=document.getElementById("wipeout-reason"),w=document.getElementById("wipeout-combo-lost"),k=document.getElementById("wipeout-dist"),B=document.getElementById("wipeout-score"),Y=document.getElementById("wipeout-best"),W=document.getElementById("wipeout-retry-btn"),D=new Set,N=()=>{e()&&n(!1)},I=()=>{const H=["up","down","left","right"];let ut="neutral";for(const P of H)if(D.has(P)){ut=P;break}t.setDirection(ut)},q=(H,ut)=>{H&&H.classList.toggle("is-pressed",ut)},st=()=>{n(!e())};s?.addEventListener("click",st);const Q=H=>{H.preventDefault(),t.isWipedOut()&&(N(),r())};W?.addEventListener("click",Q),S?.addEventListener("click",Q);const it=Array.from(document.querySelectorAll("[data-dir]")),ct=[];for(const H of it){const ut=H.dataset.dir,P=Ft=>{Ft.preventDefault(),N(),D.add(ut),t.tapDirection(ut),I(),q(H,!0)},Nt=Ft=>{Ft.preventDefault(),D.delete(ut),I(),q(H,!1)};H.addEventListener("pointerdown",P),H.addEventListener("pointerup",Nt),H.addEventListener("pointercancel",Nt),H.addEventListener("pointerleave",Nt),ct.push(()=>{H.removeEventListener("pointerdown",P),H.removeEventListener("pointerup",Nt),H.removeEventListener("pointercancel",Nt),H.removeEventListener("pointerleave",Nt)})}const G=Array.from(document.querySelectorAll("[data-action]"));for(const H of G){const ut=H.dataset.action,P=Ft=>{if(Ft.preventDefault(),N(),t.isWipedOut()&&ut==="jump"){r();return}t.pressButton(ut),q(H,!0)},Nt=Ft=>{Ft.preventDefault(),t.releaseButton(ut),q(H,!1)};H.addEventListener("pointerdown",P),H.addEventListener("pointerup",Nt),H.addEventListener("pointercancel",Nt),H.addEventListener("pointerleave",Nt),ct.push(()=>{H.removeEventListener("pointerdown",P),H.removeEventListener("pointerup",Nt),H.removeEventListener("pointercancel",Nt),H.removeEventListener("pointerleave",Nt)})}const j={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},nt={Space:"jump",KeyJ:"grind",KeyK:"flip",KeyL:"style"},tt=H=>{if(H.repeat)return;if(t.isWipedOut()&&(H.code==="Space"||H.code==="Enter")){H.preventDefault(),N(),r();return}const ut=j[H.code];if(ut){H.preventDefault(),N(),D.add(ut),t.tapDirection(ut),I(),q(document.querySelector(`[data-dir="${ut}"]`),!0);return}const P=nt[H.code];P&&(H.preventDefault(),N(),t.pressButton(P),q(document.querySelector(`[data-action="${P}"]`),!0))},ot=H=>{const ut=j[H.code];if(ut){D.delete(ut),I(),q(document.querySelector(`[data-dir="${ut}"]`),!1);return}const P=nt[H.code];P&&(t.releaseButton(P),q(document.querySelector(`[data-action="${P}"]`),!1))};window.addEventListener("keydown",tt),window.addEventListener("keyup",ot);const xt=(H,ut)=>{H&&(H.classList.toggle("is-active",ut==="active"),H.classList.toggle("is-warning",ut==="warning"),H.classList.toggle("is-gap",ut==="gap"))};return{updateHud:(H,ut)=>{if(s&&(s.textContent=ut?"AUTO":"PLAY",s.classList.toggle("is-auto",ut)),a&&(a.textContent=H.score.toLocaleString()),o&&(o.textContent=H.bestCombo.toLocaleString()),d&&(d.textContent=H.zoneLabel,d.style.borderColor=H.zoneColor,d.style.color=H.zoneColor),E&&(E.textContent=`${H.distanceM}m`),xt(v,H.trackStatus.powerline),xt(_,H.trackStatus.rooftop),xt(A,H.trackStatus.guardrail),b&&(b.classList.toggle("is-car-riding",H.carStatus==="riding"),b.classList.toggle("is-car-ready",H.carStatus==="ready"),b.classList.toggle("is-car-none",H.carStatus==="none"),b.textContent=H.carStatus==="riding"?"CAR ROOF":H.carStatus==="ready"?"CAR READY":"CAR"),C&&(H.hazardBanner&&!ut&&!H.wipedOut?(C.textContent=H.hazardBanner.text,C.classList.add("is-visible"),C.classList.toggle("is-urgent",H.hazardBanner.urgent)):C.classList.remove("is-visible","is-urgent")),R&&(R.style.opacity=String(H.wipeoutFlashAlpha)),S){const Nt=H.wipedOut&&!ut;S.classList.toggle("is-visible",Nt),Nt&&(M&&(M.textContent=H.wipeoutReason??"FELL OFF TRACK!"),w&&w.classList.toggle("is-visible",H.comboLostOnWipeout),k&&(k.textContent=`${H.distanceM}m`),B&&(B.textContent=H.score.toLocaleString()),Y&&(Y.textContent=H.bestCombo.toLocaleString()))}const P=H.multiplier>0&&H.basePoints>0&&!H.wipedOut;if(l&&(l.classList.toggle("is-active",P),l.classList.toggle("is-special",H.specialActive)),c&&P&&(c.textContent=H.activeTricks.join("  +  ")),u&&P&&(u.textContent=`${H.basePoints.toLocaleString()} × ${H.multiplier}`),f){const Nt=H.manualActive?H.manualRatio:H.graceRatio;f.style.transform=`scaleX(${Math.max(0,Math.min(1,Nt))})`,f.classList.toggle("is-manual",H.manualActive)}h&&(H.bankedBanner&&!H.wipedOut?(h.textContent=`+${H.bankedBanner.points.toLocaleString()} BANKED!`,h.style.opacity=String(H.bankedBanner.alpha),h.classList.add("is-visible")):(h.classList.remove("is-visible"),h.style.opacity="0")),p&&(H.nearbyVehicleLabel&&!ut&&!H.wipedOut&&!H.hazardBanner&&H.carStatus!=="riding"?(p.textContent=H.nearbyVehicleLabel,p.classList.add("is-visible")):p.classList.remove("is-visible")),x&&(x.style.width=`${Math.round(H.specialMeter)}%`,x.classList.toggle("is-ready",H.specialReady)),g&&(g.textContent=H.specialReady?"⚡ SPECIAL READY! [L]":`SPECIAL ${Math.round(H.specialMeter)}%`,g.classList.toggle("is-ready",H.specialReady)),m&&m.classList.toggle("is-special-ready",H.specialReady)},destroy:()=>{s?.removeEventListener("click",st),W?.removeEventListener("click",Q),S?.removeEventListener("click",Q),window.removeEventListener("keydown",tt),window.removeEventListener("keyup",ot);for(const H of ct)H()}}}async function $0(i){const t=new URLSearchParams(window.location.search),e=t.get("capture")==="1";let n=t.get("autopilot")==="1";const r=i.parentElement,s=Math.max(1,r.clientWidth||540),a=Math.max(1,r.clientHeight||634),o=new Vm({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});o.setPixelRatio(e?1:Math.min(window.devicePixelRatio||1,2)),o.setSize(s,a,!1),o.toneMapping=Tl,o.toneMappingExposure=1.12,o.outputColorSpace=tn,o.shadowMap.enabled=!0,o.shadowMap.type=yl;const l=o.getContext(),u=typeof WebGL2RenderingContext<"u"&&l instanceof WebGL2RenderingContext?"webgl2":"webgl1";console.log(`[render] backend=${u}`);const f=new os,h=new os,p=new oa(9356799,8157808,1.15);h.add(p);const x=new dr(16773848,2.35);x.position.set(18,22,16),h.add(x);const g=new cn(Qe.fov,s/a,Qe.near,Qe.far),m=qm(f),d=i0(f),E=a0(f),v=d0(f),_=b0(f),A=C0(f),b=N0(),C=F0(h),R=O0(h),S=B0(h,g),M=K0();let w=()=>it(0,1/60);const k=J0({engine:M,isAutopilot:()=>n,setAutopilot:j=>{n=j,k.updateHud(M.getHud(),n)},onRetry:()=>{w()}}),B=H0(Math.floor(s*o.getPixelRatio()),Math.floor(a*o.getPixelRatio())),Y=document.getElementById("hud-track"),W=document.getElementById("hud-time"),D=document.getElementById("hud-speed");D&&(D.textContent=`${Math.round(Li*3.6)} km/h`);let N=0,I=M.fromAutopilot(dl(0),null),q=0,st=0;const Q=()=>({highway:d.stats,powerlines:E.stats,suburbs:v.stats,landmarks:_.stats,foliage:A.stats,traffic:b.stats,drawCalls:q,trianglesRendered:st}),it=(j,nt=1/60,tt=!0)=>{N=Math.max(0,j);const ot=N*Li,xt=Math.sin(N*Math.PI*2*Qe.suspensionFreqHz)*Qe.suspensionAmpY+Math.sin(N*Math.PI*2*6.3)*(Qe.suspensionAmpY*.35);m.update(ot),d.update(ot),E.update(ot,N),v.update(ot,N),_.update(ot,N),A.update(ot),b.update(N,ot);const ht=b.getNearbyTallVehicle(ot),mt=b.getVehicleRoofs();I=n?M.fromAutopilot(dl(N),ht,mt):M.step(nt,N,ot,ht,mt);for(const P of M.consumeVehicleBounces())b.triggerVehicleBounce(P.id,P.strength);const H=Qe.fov+M.getFovKick();Math.abs(g.fov-H)>.01&&(g.fov=H,g.updateProjectionMatrix()),g.position.set(ot+Qe.pos[0],Qe.pos[1]+xt,Qe.pos[2]),g.lookAt(ot+Qe.lookAt[0],Qe.lookAt[1]+xt*.5,Qe.lookAt[2]),g.updateMatrixWorld(),S.position.copy(g.position),S.quaternion.copy(g.quaternion),C.update(N,I),R.update(nt,N,I),x.position.set(ot+20,24,18),x.target.position.set(ot,2,-12),x.target.updateMatrixWorld();const ut=M.getHud();return Y&&(Y.textContent=n?I.track.toUpperCase():ut.trackLabel),W&&(W.textContent=`${N.toFixed(2)}s`),k.updateHud(ut,n),tt&&(o.info.reset(),B.render(o,f,h,g,.115,b.scene),q=o.info.render.calls,st=o.info.render.triangles),{section:hl,t:N,carX:ot,speedMps:Li,autopilot:n,backend:u,voxelMetrics:Q(),pose:I,combo:ut,roofs:b.getVehicleRoofs()}},ct=()=>{const j=Math.max(1,r.clientWidth||540),nt=Math.max(1,r.clientHeight||634);g.aspect=j/nt,g.updateProjectionMatrix(),o.setSize(j,nt,!1);const tt=o.getPixelRatio();B.resize(Math.floor(j*tt),Math.floor(nt*tt)),it(N,1/60)};window.addEventListener("resize",ct);const G={advanceTo(j){return it(j,1/60)},step(j=1,nt=1/60){const tt=Math.max(1,Math.floor(j));let ot=it(N+nt,nt,tt===1);for(let xt=1;xt<tt;xt++)ot=it(N+nt,nt,xt===tt-1);return ot},getState(){return{section:hl,t:N,carX:N*Li,speedMps:Li,autopilot:n,backend:u,voxelMetrics:Q(),pose:I,combo:M.getHud(),roofs:b.getVehicleRoofs()}},setAutopilot(j){n=j,k.updateHud(M.getHud(),n)},restartRun(){return M.reset(),N=0,it(0,1/60)}};if(w=()=>G.restartRun(),window.__game=G,window.G={step:(j=1,nt=1/60)=>G.step(j,nt),upd:(j=1/60)=>G.step(1,j),state:()=>G.getState()},it(0,1/60),!e){let j=performance.now();const nt=tt=>{const ot=Math.min((tt-j)/1e3,.05);j=tt,it(N+ot,ot),requestAnimationFrame(nt)};requestAnimationFrame(nt)}return G}const ac=document.getElementById("game-canvas");if(!ac)throw new Error("Missing #game-canvas element");$0(ac);
