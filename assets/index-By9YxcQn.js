(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ka="170",Fh=0,fl=1,Oh=2,kc=1,Hc=2,Xn=3,hi=0,en=1,_n=2,jn=0,es=1,Os=2,dl=3,pl=4,Bh=5,bi=100,kh=101,Hh=102,Gh=103,Vh=104,Wh=200,Xh=201,qh=202,Yh=203,qo=204,Yo=205,$h=206,jh=207,Kh=208,Zh=209,Jh=210,Qh=211,tu=212,eu=213,nu=214,$o=0,jo=1,Ko=2,ss=3,Zo=4,Jo=5,Qo=6,ta=7,Gc=0,iu=1,su=2,ci=0,Vc=1,Wc=2,Xc=3,Ha=4,ru=5,qc=6,Yc=7,$c=300,rs=301,os=302,ea=303,na=304,Zr=306,Gr=1e3,Ti=1001,ia=1002,fn=1003,ou=1004,Qs=1005,yn=1006,oo=1007,Yn=1008,Zn=1009,jc=1010,Kc=1011,Bs=1012,Ga=1013,Ai=1014,Un=1015,Nn=1016,Va=1017,Wa=1018,as=1020,Zc=35902,Jc=1021,Qc=1022,An=1023,th=1024,eh=1025,ns=1026,ls=1027,Xa=1028,qa=1029,nh=1030,Ya=1031,$a=1033,Dr=33776,Ur=33777,Nr=33778,zr=33779,sa=35840,ra=35841,oa=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37808,fa=37809,da=37810,pa=37811,ma=37812,ga=37813,va=37814,xa=37815,_a=37816,ya=37817,Ma=37818,Sa=37819,wa=37820,ba=37821,Fr=36492,Ea=36494,Ta=36495,ih=36283,Aa=36284,Ca=36285,Ra=36286,au=3200,lu=3201,sh=0,cu=1,qn="",Ve="srgb",us="srgb-linear",Jr="linear",pe="srgb",Ui=7680,ml=519,hu=512,uu=513,fu=514,rh=515,du=516,pu=517,mu=518,gu=519,gl=35044,vl="300 es",$n=2e3,Vr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ao=Math.PI/180,Pa=180/Math.PI;function ds(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Ke(s,t,e){return Math.max(t,Math.min(e,s))}function vu(s,t){return(s%t+t)%t}function lo(s,t,e){return(1-e)*s+e*t}function xs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,i,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],y=i[4],x=i[7],T=i[2],b=i[5],C=i[8];return r[0]=o*v+a*_+l*T,r[3]=o*m+a*y+l*b,r[6]=o*g+a*x+l*C,r[1]=c*v+h*_+u*T,r[4]=c*m+h*y+u*b,r[7]=c*g+h*x+u*C,r[2]=f*v+d*_+p*T,r[5]=f*m+d*y+p*b,r[8]=f*g+d*x+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(co.makeScale(t,e)),this}rotate(t){return this.premultiply(co.makeRotation(-t)),this}translate(t,e){return this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const co=new ee;function oh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xu(){const s=ks("canvas");return s.style.display="block",s}const xl={};function Ps(s){s in xl||(xl[s]=!0,console.warn(s))}function _u(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const _l=[.64,.33,.3,.6,.15,.06],yl=[.2126,.7152,.0722],Ml=[.3127,.329],Sl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[us]:{primaries:_l,whitePoint:Ml,transfer:Jr,toXYZ:Sl,fromXYZ:wl,luminanceCoefficients:yl,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:_l,whitePoint:Ml,transfer:pe,toXYZ:Sl,fromXYZ:wl,luminanceCoefficients:yl,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let Ni;class Su{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=ks("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wu=0;class ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ho(i[o].image)):r.push(ho(i[o]))}else r=ho(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Su.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bu=0;class Ze extends fs{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=Ti,i=Ti,r=yn,o=Yn,a=An,l=Zn,c=Ze.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ds(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=$c;Ze.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(d+1)/2,T=(g+1)/2,b=(h+f)/4,C=(u+v)/4,I=(p+m)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=C/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=I/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Eu extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends Eu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qr extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tu extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let m=1-a;const g=l*f+c*d+h*p+u*v,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){const T=Math.sqrt(y),b=Math.atan2(T,g*_);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const x=a*_;if(l=l*m+f*x,c=c*m+d*x,h=h*m+p*x,u=u*m+v*x,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uo=new L,bl=new ui;class Ri{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),er.subVectors(this.max,_s),zi.subVectors(t.a,_s),Fi.subVectors(t.b,_s),Oi.subVectors(t.c,_s),ei.subVectors(Fi,zi),ni.subVectors(Oi,Fi),di.subVectors(zi,Oi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-di.z,di.y,ei.z,0,-ei.x,ni.z,0,-ni.x,di.z,0,-di.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-di.y,di.x,0];return!fo(e,zi,Fi,Oi,er)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,zi,Fi,Oi,er))?!1:(nr.crossVectors(ei,ni),e=[nr.x,nr.y,nr.z],fo(e,zi,Fi,Oi,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,tr=new Ri,zi=new L,Fi=new L,Oi=new L,ei=new L,ni=new L,di=new L,_s=new L,er=new L,nr=new L,pi=new L;function fo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){pi.fromArray(s,r);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Au=new Ri,ys=new L,po=new L;class Pi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Au.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(po)),this.expandByPoint(ys.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new L,mo=new L,ir=new L,ii=new L,go=new L,sr=new L,vo=new L;class ja{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(mo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ir),a=ii.dot(this.direction),l=-ii.dot(ir),c=ii.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mo).addScaledVector(ir,f),d}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,i,r){go.subVectors(e,t),sr.subVectors(n,t),vo.crossVectors(go,sr);let o=this.direction.dot(vo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);const l=a*this.direction.dot(sr.crossVectors(ii,sr));if(l<0)return null;const c=a*this.direction.dot(go.cross(ii));if(c<0||l+c>o)return null;const h=-a*ii.dot(vo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,p,v,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),o=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Ru)}lookAt(t,e,n){const i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),si.crossVectors(n,cn),si.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),si.crossVectors(n,cn)),si.normalize(),rr.crossVectors(cn,si),i[0]=si.x,i[4]=rr.x,i[8]=cn.x,i[1]=si.y,i[5]=rr.y,i[9]=cn.y,i[2]=si.z,i[6]=rr.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],T=n[15],b=i[0],C=i[4],I=i[8],w=i[12],M=i[1],E=i[5],V=i[9],N=i[13],H=i[2],F=i[6],Y=i[10],et=i[14],$=i[3],mt=i[7],ft=i[11],q=i[15];return r[0]=o*b+a*M+l*H+c*$,r[4]=o*C+a*E+l*F+c*mt,r[8]=o*I+a*V+l*Y+c*ft,r[12]=o*w+a*N+l*et+c*q,r[1]=h*b+u*M+f*H+d*$,r[5]=h*C+u*E+f*F+d*mt,r[9]=h*I+u*V+f*Y+d*ft,r[13]=h*w+u*N+f*et+d*q,r[2]=p*b+v*M+m*H+g*$,r[6]=p*C+v*E+m*F+g*mt,r[10]=p*I+v*V+m*Y+g*ft,r[14]=p*w+v*N+m*et+g*q,r[3]=_*b+y*M+x*H+T*$,r[7]=_*C+y*E+x*F+T*mt,r[11]=_*I+y*V+x*Y+T*ft,r[15]=_*w+y*N+x*et+T*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+g*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=u*m*c-v*f*c+v*l*d-a*m*d-u*l*g+a*f*g,y=p*f*c-h*m*c-p*l*d+o*m*d+h*l*g-o*f*g,x=h*v*c-p*u*c+p*a*d-o*v*d-h*a*g+o*u*g,T=p*u*l-h*v*l-p*a*f+o*v*f+h*a*m-o*u*m,b=e*_+n*y+i*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=_*C,t[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*g-n*f*g)*C,t[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*g+n*l*g)*C,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*C,t[4]=y*C,t[5]=(h*m*r-p*f*r+p*i*d-e*m*d-h*i*g+e*f*g)*C,t[6]=(p*l*r-o*m*r-p*i*c+e*m*c+o*i*g-e*l*g)*C,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*C,t[8]=x*C,t[9]=(p*u*r-h*v*r-p*n*d+e*v*d+h*n*g-e*u*g)*C,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*g+e*a*g)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*C,t[12]=T*C,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*m+e*u*m)*C,t[14]=(p*a*i-o*v*i-p*n*l+e*v*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,_=l*c,y=l*h,x=l*u,T=n.x,b=n.y,C=n.z;return i[0]=(1-(v+g))*T,i[1]=(d+x)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(d-x)*b,i[5]=(1-(f+g))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(p+y)*C,i[9]=(m-_)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Bi.set(i[0],i[1],i[2]).length();const o=Bi.set(i[4],i[5],i[6]).length(),a=Bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const c=1/r,h=1/o,u=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=$n){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,p;if(a===$n)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Vr)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=$n){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h;let p,v;if(a===$n)p=(o+r)*u,v=-2*u;else if(a===Vr)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new L,wn=new ce,Cu=new L(0,0,0),Ru=new L(1,1,1),si=new L,rr=new L,cn=new L,El=new ce,Tl=new ui;class Fn{constructor(t=0,e=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pu=0;const Al=new L,ki=new ui,Gn=new ce,or=new L,Ms=new L,Lu=new L,Iu=new ui,Cl=new L(1,0,0),Rl=new L(0,1,0),Pl=new L(0,0,1),Ll={type:"added"},Du={type:"removed"},Hi={type:"childadded",child:null},xo={type:"childremoved",child:null};class We extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new L,e=new Fn,n=new ui,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new ee}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ms,or,this.up):Gn.lookAt(or,Ms,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Gn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}We.DEFAULT_UP=new L(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new L,Vn=new L,_o=new L,Wn=new L,Gi=new L,Vi=new L,Il=new L,yo=new L,Mo=new L,So=new L,wo=new ve,bo=new ve,Eo=new ve;class Tn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Vn.subVectors(n,e),_o.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Vn),l=bn.dot(_o),c=Vn.dot(Vn),h=Vn.dot(_o),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return wo.setScalar(0),bo.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(t,e),bo.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(wo,r.x),o.addScaledVector(bo,r.y),o.addScaledVector(Eo,r.z),o}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Vn.subVectors(t,e),bn.cross(Vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Gi.subVectors(i,n),Vi.subVectors(r,n),yo.subVectors(t,n);const l=Gi.dot(yo),c=Vi.dot(yo);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,i);const h=Gi.dot(Mo),u=Vi.dot(Mo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Gi,o);So.subVectors(t,r);const d=Gi.dot(So),p=Vi.dot(So);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Vi,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Il.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Il,a);const g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(Gi,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ar={h:0,s:0,l:0};function To(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=vu(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=To(o,r,t+1/3),this.g=To(o,r,t),this.b=To(o,r,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return oe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(Ke(Qe.r*255,0,255))*65536+Math.round(Ke(Qe.g*255,0,255))*256+Math.round(Ke(Qe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Qe.copy(this),e);const n=Qe.r,i=Qe.g,r=Qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ve){oe.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,i=Qe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(ar);const n=lo(ri.h,ar.h,e),i=lo(ri.s,ar.s,e),r=lo(ri.l,ar.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new pt;pt.NAMES=ch;let Uu=0;class Li extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ds(),this.name="",this.blending=es,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ii extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new L,lr=new rt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gl&&(t.usage=this.usage),t}}class Ka extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Za extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Nu=0;const gn=new ce,Ao=new We,Wi=new L,hn=new Ri,Ss=new Ri,Ye=new L;class _e extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oh(t)?Za:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(hn.min,Ss.min),hn.expandByPoint(Ye),Ye.addVectors(hn.max,Ss.max),hn.expandByPoint(Ye)):(hn.expandByPoint(Ss.min),hn.expandByPoint(Ss.max))}hn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(t,c),Ye.add(Wi)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,f=new rt,d=new rt,p=new rt,v=new L,m=new L;function g(I,w,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);const E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[I].add(v),a[w].add(v),a[M].add(v),l[I].add(m),l[w].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,w=_.length;I<w;++I){const M=_[I],E=M.start,V=M.count;for(let N=E,H=E+V;N<H;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new L,x=new L,T=new L,b=new L;function C(I){T.fromBufferAttribute(i,I),b.copy(T);const w=a[I];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(b,w);const E=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,E)}for(let I=0,w=_.length;I<w;++I){const M=_[I],E=M.start,V=M.count;for(let N=E,H=E+V;N<H;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dl=new ce,mi=new ja,cr=new Pi,Ul=new L,hr=new L,ur=new L,fr=new L,Co=new L,dr=new L,Nl=new L,pr=new L;class Dt extends We{constructor(t=new _e,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Co.fromBufferAttribute(u,t),o?dr.addScaledVector(Co,h):dr.addScaledVector(Co.sub(e),h))}e.add(dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(cr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(cr,Ul)===null||mi.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const b=a.getX(x),C=a.getX(x+1),I=a.getX(x+2);i=mr(this,g,t,n,c,h,u,b,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=mr(this,o,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,T=y;x<T;x+=3){const b=x,C=x+1,I=x+2;i=mr(this,g,t,n,c,h,u,b,C,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const _=m,y=m+1,x=m+2;i=mr(this,o,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function zu(s,t,e,n,i,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===hi,a),l===null)return null;pr.copy(a),pr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(pr);return c<e.near||c>e.far?null:{distance:c,point:pr.clone(),object:s}}function mr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,hr),s.getVertexPosition(l,ur),s.getVertexPosition(c,fr);const h=zu(s,t,e,n,hr,ur,fr,Nl);if(h){const u=new L;Tn.getBarycoord(Nl,hr,ur,fr,u),i&&(h.uv=Tn.getInterpolatedAttribute(i,a,l,c,u,new rt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Tn.getNormal(hr,ur,fr,f.normal),h.face=f,h.barycoord=u}return h}class de extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(v,m,g,_,y,x,T,b,C,I,w){const M=x/C,E=T/I,V=x/2,N=T/2,H=b/2,F=C+1,Y=I+1;let et=0,$=0;const mt=new L;for(let ft=0;ft<Y;ft++){const q=ft*E-N;for(let it=0;it<F;it++){const Et=it*M-V;mt[v]=Et*_,mt[m]=q*y,mt[g]=H,c.push(mt.x,mt.y,mt.z),mt[v]=0,mt[m]=0,mt[g]=b>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(it/C),u.push(1-ft/I),et+=1}}for(let ft=0;ft<I;ft++)for(let q=0;q<C;q++){const it=f+q+F*ft,Et=f+q+F*(ft+1),G=f+(q+1)+F*(ft+1),D=f+(q+1)+F*ft;l.push(it,Et,D),l.push(Et,G,D),$+=6}a.addGroup(d,$,w),d+=$,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function tn(s){const t={};for(let e=0;e<s.length;e++){const n=cs(s[e]);for(const i in n)t[i]=n[i]}return t}function Fu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Hs={clone:cs,merge:tn};var Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=Bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class uh extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new L,zl=new rt,Fl=new rt;class rn extends uh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Fl),e.subVectors(Fl,zl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ao*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class ku extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Xi,qi,t,e);i.layers=this.layers,this.add(i);const r=new rn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const o=new rn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const a=new rn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const l=new rn(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new rn(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class fh extends Ze{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hu extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new fh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new de(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:jn});r.uniforms.tEquirect.value=e;const o=new Dt(i,r),a=e.minFilter;return e.minFilter===Yn&&(e.minFilter=yn),new ku(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Ro=new L,Gu=new L,Vu=new ee;class Si{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ro.subVectors(n,e).cross(Gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ro),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vu.getNormalMatrix(t),i=this.coplanarPoint(Ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Pi,gr=new L;class Ja{constructor(t=new Si,e=new Si,n=new Si,i=new Si,r=new Si,o=new Si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],v=i[10],m=i[11],g=i[12],_=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,f-c,m-d,x-g).normalize(),n[1].setComponents(l+r,f+c,m+d,x+g).normalize(),n[2].setComponents(l+o,f+h,m+p,x+_).normalize(),n[3].setComponents(l-o,f-h,m-p,x-_).normalize(),n[4].setComponents(l-a,f-u,m-v,x-y).normalize(),e===$n)n[5].setComponents(l+a,f+u,m+v,x+y).normalize();else if(e===Vr)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wu(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class zn extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*f-o;for(let y=0;y<c;y++){const x=y*u-r;p.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const y=_+c*g,x=_+c*(g+1),T=_+1+c*(g+1),b=_+1+c*g;d.push(y,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ed=`#if defined( USE_POINTS_UV )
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
#endif`,nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`#ifdef USE_MORPHTARGETS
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
#endif`,ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pd=`#ifdef USE_NORMALMAP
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
#endif`,md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pd=`float getShadowMask() {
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
}`,Ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Od=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qd=`uniform sampler2D t2D;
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`#include <common>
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
}`,Jd=`#if DEPTH_PACKING == 3200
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
}`,Qd=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,ap=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,hp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,fp=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,vp=`#define TOON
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
}`,xp=`#define TOON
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
}`,_p=`uniform float size;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,wp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:Yu,alphamap_pars_fragment:$u,alphatest_fragment:ju,alphatest_pars_fragment:Ku,aomap_fragment:Zu,aomap_pars_fragment:Ju,batching_pars_vertex:Qu,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:ff,color_pars_vertex:df,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:xf,displacementmap_vertex:_f,emissivemap_fragment:yf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:wf,envmap_fragment:bf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Tf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Of,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:If,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Uf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:zf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:kf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:Zf,map_fragment:Jf,map_pars_fragment:Qf,map_particle_fragment:td,map_particle_pars_fragment:ed,metalnessmap_fragment:nd,metalnessmap_pars_fragment:id,morphinstance_vertex:sd,morphcolor_vertex:rd,morphnormal_vertex:od,morphtarget_pars_vertex:ad,morphtarget_vertex:ld,normal_fragment_begin:cd,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:fd,normal_vertex:dd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:vd,iridescence_pars_fragment:xd,opaque_fragment:_d,packing:yd,premultiplied_alpha_fragment:Md,project_vertex:Sd,dithering_fragment:wd,dithering_pars_fragment:bd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:Td,shadowmap_pars_fragment:Ad,shadowmap_pars_vertex:Cd,shadowmap_vertex:Rd,shadowmask_pars_fragment:Pd,skinbase_vertex:Ld,skinning_pars_vertex:Id,skinning_vertex:Dd,skinnormal_vertex:Ud,specularmap_fragment:Nd,specularmap_pars_fragment:zd,tonemapping_fragment:Fd,tonemapping_pars_fragment:Od,transmission_fragment:Bd,transmission_pars_fragment:kd,uv_pars_fragment:Hd,uv_pars_vertex:Gd,uv_vertex:Vd,worldpos_vertex:Wd,background_vert:Xd,background_frag:qd,backgroundCube_vert:Yd,backgroundCube_frag:$d,cube_vert:jd,cube_frag:Kd,depth_vert:Zd,depth_frag:Jd,distanceRGBA_vert:Qd,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:np,linedashed_vert:ip,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:op,meshlambert_vert:ap,meshlambert_frag:lp,meshmatcap_vert:cp,meshmatcap_frag:hp,meshnormal_vert:up,meshnormal_frag:fp,meshphong_vert:dp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:vp,meshtoon_frag:xp,points_vert:_p,points_frag:yp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:wp,sprite_frag:bp},Pt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Dn={basic:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new pt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:tn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:tn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new pt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:tn([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:tn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:tn([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:tn([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:tn([Pt.common,Pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:tn([Pt.lights,Pt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Dn.physical={uniforms:tn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const vr={r:0,b:0,g:0},vi=new Fn,Ep=new ce;function Tp(s,t,e,n,i,r,o){const a=new pt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=p(_);x===null?g(a,l):x&&x.isColor&&(g(x,1),y=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,y){const x=p(y);x&&(x.isCubeTexture||x.mapping===Zr)?(h===void 0&&(h=new Dt(new de(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:cs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vi.copy(y.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(vi)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==pe,(u!==x||f!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Dt(new zn(2,2),new Le({name:"BackgroundMaterial",uniforms:cs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,y){_.getRGB(vr,hh(s)),n.buffers.color.setClear(vr.r,vr.g,vr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(a,l)},render:v,addToRenderList:m}}function Ap(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,E,V,N,H){let F=!1;const Y=u(N,V,E);r!==Y&&(r=Y,c(r.object)),F=d(M,N,V,H),F&&p(M,N,V,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(M,E,V,N),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,E,V){const N=V.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let F=H[E.id];F===void 0&&(F={},H[E.id]=F);let Y=F[N];return Y===void 0&&(Y=f(l()),F[N]=Y),Y}function f(M){const E=[],V=[],N=[];for(let H=0;H<e;H++)E[H]=0,V[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:V,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,E,V,N){const H=r.attributes,F=E.attributes;let Y=0;const et=V.getAttributes();for(const $ in et)if(et[$].location>=0){const ft=H[$];let q=F[$];if(q===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),ft===void 0||ft.attribute!==q||q&&ft.data!==q.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function p(M,E,V,N){const H={},F=E.attributes;let Y=0;const et=V.getAttributes();for(const $ in et)if(et[$].location>=0){let ft=F[$];ft===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const q={};q.attribute=ft,ft&&ft.data&&(q.data=ft.data),H[$]=q,Y++}r.attributes=H,r.attributesNum=Y,r.index=N}function v(){const M=r.newAttributes;for(let E=0,V=M.length;E<V;E++)M[E]=0}function m(M){g(M,0)}function g(M,E){const V=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;V[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),H[M]!==E&&(s.vertexAttribDivisor(M,E),H[M]=E)}function _(){const M=r.newAttributes,E=r.enabledAttributes;for(let V=0,N=E.length;V<N;V++)E[V]!==M[V]&&(s.disableVertexAttribArray(V),E[V]=0)}function y(M,E,V,N,H,F,Y){Y===!0?s.vertexAttribIPointer(M,E,V,H,F):s.vertexAttribPointer(M,E,V,N,H,F)}function x(M,E,V,N){v();const H=N.attributes,F=V.getAttributes(),Y=E.defaultAttributeValues;for(const et in F){const $=F[et];if($.location>=0){let mt=H[et];if(mt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){const ft=mt.normalized,q=mt.itemSize,it=t.get(mt);if(it===void 0)continue;const Et=it.buffer,G=it.type,D=it.bytesPerElement,Q=G===s.INT||G===s.UNSIGNED_INT||mt.gpuType===Ga;if(mt.isInterleavedBufferAttribute){const W=mt.data,ht=W.stride,_t=mt.offset;if(W.isInstancedInterleavedBuffer){for(let Tt=0;Tt<$.locationSize;Tt++)g($.location+Tt,W.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Tt=0;Tt<$.locationSize;Tt++)m($.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,Et);for(let Tt=0;Tt<$.locationSize;Tt++)y($.location+Tt,q/$.locationSize,G,ft,ht*D,(_t+q/$.locationSize*Tt)*D,Q)}else{if(mt.isInstancedBufferAttribute){for(let W=0;W<$.locationSize;W++)g($.location+W,mt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let W=0;W<$.locationSize;W++)m($.location+W);s.bindBuffer(s.ARRAY_BUFFER,Et);for(let W=0;W<$.locationSize;W++)y($.location+W,q/$.locationSize,G,ft,q*D,q/$.locationSize*W*D,Q)}}else if(Y!==void 0){const ft=Y[et];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv($.location,ft);break;case 3:s.vertexAttrib3fv($.location,ft);break;case 4:s.vertexAttrib4fv($.location,ft);break;default:s.vertexAttrib1fv($.location,ft)}}}}_()}function T(){I();for(const M in n){const E=n[M];for(const V in E){const N=E[V];for(const H in N)h(N[H].object),delete N[H];delete E[V]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const E=n[M.id];for(const V in E){const N=E[V];for(const H in N)h(N[H].object),delete N[H];delete E[V]}delete n[M.id]}function C(M){for(const E in n){const V=n[E];if(V[M.id]===void 0)continue;const N=V[M.id];for(const H in N)h(N[H].object),delete N[H];delete V[M.id]}}function I(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Cp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==An&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Un&&!I)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function Pp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Si,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,y=_*4;let x=g.clippingState||null;l.value=x,x=h(p,f,y,d);for(let T=0;T!==y;++T)x[T]=e[T];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Lp(s){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=rs:a===na&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ea||a===na)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Hu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class js extends uh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ji=4,Ol=[.125,.215,.35,.446,.526,.582],Ei=20,Po=new js,Bl=new pt;let Lo=null,Io=0,Do=0,Uo=!1;const wi=(1+Math.sqrt(5))/2,Yi=1/wi,kl=[new L(-wi,Yi,0),new L(wi,Yi,0),new L(-Yi,0,wi),new L(Yi,0,wi),new L(0,wi,-Yi),new L(0,wi,Yi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Hl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Io,Do),this._renderer.xr.enabled=Uo,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Nn,format:An,colorSpace:us,depthBuffer:!1},i=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(r)),this._blurMaterial=Dp(r,t,e)}return i}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,Po)}_sceneToCubeUV(t,e,n,i){const a=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Bl),h.toneMapping=ci,h.autoClear=!1;const d=new Ii({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new Dt(new de,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Bl),v=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):_===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const y=this._cubeSize;xr(i,_*y,g>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===rs||t.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kl[(i-r-1)%kl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Dt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ei-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const g=[];let _=0;for(let C=0;C<Ei;++C){const I=C/v,w=Math.exp(-I*I/2);g.push(w),C===0?_+=w:C<m&&(_+=2*w)}for(let C=0;C<g.length;C++)g[C]=g[C]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const x=this._sizeLods[i],T=3*x*(i>y-Ji?i-y+Ji:0),b=4*(this._cubeSize-x);xr(e,T,b,3*x,2*x),l.setRenderTarget(e),l.render(u,Po)}}function Ip(s){const t=[],e=[],n=[];let i=s;const r=s-Ji+1+Ol.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ji?l=Ol[o-s+Ji-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,m=2,g=1,_=new Float32Array(v*p*d),y=new Float32Array(m*p*d),x=new Float32Array(g*p*d);for(let b=0;b<d;b++){const C=b%3*2/3-1,I=b>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(w,v*p*b),y.set(f,m*p*b);const M=[b,b,b,b,b,b];x.set(M,g*p*b)}const T=new _e;T.setAttribute("position",new ze(_,v)),T.setAttribute("uv",new ze(y,m)),T.setAttribute("faceIndex",new ze(x,g)),t.push(T),i>Ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(s,t,e){const n=new an(s,t,e);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Dp(s,t,e){const n=new Float32Array(Ei),i=new L(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Vl(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Wl(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Qa(){return`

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
	`}function Up(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ea||l===na,h=l===rs||l===os;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Hl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Np(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zp(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let m=0,g=v.length;m<g;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const T=_[y+0],b=_[y+1],C=_[y+2];f.push(T,b,b,C,C,T)}}else if(p!==void 0){const _=p.array;v=p.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const T=y+0,b=y+1,C=y+2;f.push(T,b,b,C,C,T)}}else return;const m=new(oh(f)?Za:Ka)(f,1);m.version=v;const g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fp(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(f,d,p,v){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_]*v[_];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Op(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bp(s,t,e){const n=new WeakMap,i=new ve;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*b*4*u),I=new Qr(C,T,b,u);I.type=Un,I.needsUpdate=!0;const w=x*4;for(let E=0;E<u;E++){const V=g[E],N=_[E],H=y[E],F=T*b*4*E;for(let Y=0;Y<V.count;Y++){const et=Y*w;p===!0&&(i.fromBufferAttribute(V,Y),C[F+et+0]=i.x,C[F+et+1]=i.y,C[F+et+2]=i.z,C[F+et+3]=0),v===!0&&(i.fromBufferAttribute(N,Y),C[F+et+4]=i.x,C[F+et+5]=i.y,C[F+et+6]=i.z,C[F+et+7]=0),m===!0&&(i.fromBufferAttribute(H,Y),C[F+et+8]=i.x,C[F+et+9]=i.y,C[F+et+10]=i.z,C[F+et+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:I,size:new rt(T,b)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function kp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class ph extends Ze{constructor(t,e,n,i,r,o,a,l,c,h=ns){if(h!==ns&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Ai),n===void 0&&h===ls&&(n=as),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mh=new Ze,Xl=new ph(1,1),gh=new Qr,vh=new Tu,xh=new fh,ql=[],Yl=[],$l=new Float32Array(16),jl=new Float32Array(9),Kl=new Float32Array(4);function ps(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ql[i];if(r===void 0&&(r=new Float32Array(i),ql[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function to(s,t){let e=Yl[t];e===void 0&&(e=new Int32Array(t),Yl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function Xp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Kl.set(n),s.uniformMatrix2fv(this.addr,!1,Kl),qe(e,n)}}function qp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;jl.set(n),s.uniformMatrix3fv(this.addr,!1,jl),qe(e,n)}}function Yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;$l.set(n),s.uniformMatrix4fv(this.addr,!1,$l),qe(e,n)}}function $p(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Jp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function nm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xl.compareFunction=rh,r=Xl):r=mh,e.setTexture2D(t||r,i)}function im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vh,i)}function sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xh,i)}function rm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gh,i)}function om(s){switch(s){case 5126:return Hp;case 35664:return Gp;case 35665:return Vp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return $p;case 35667:case 35671:return jp;case 35668:case 35672:return Kp;case 35669:case 35673:return Zp;case 5125:return Jp;case 36294:return Qp;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function am(s,t){s.uniform1fv(this.addr,t)}function lm(s,t){const e=ps(t,this.size,2);s.uniform2fv(this.addr,e)}function cm(s,t){const e=ps(t,this.size,3);s.uniform3fv(this.addr,e)}function hm(s,t){const e=ps(t,this.size,4);s.uniform4fv(this.addr,e)}function um(s,t){const e=ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fm(s,t){const e=ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function dm(s,t){const e=ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pm(s,t){s.uniform1iv(this.addr,t)}function mm(s,t){s.uniform2iv(this.addr,t)}function gm(s,t){s.uniform3iv(this.addr,t)}function vm(s,t){s.uniform4iv(this.addr,t)}function xm(s,t){s.uniform1uiv(this.addr,t)}function _m(s,t){s.uniform2uiv(this.addr,t)}function ym(s,t){s.uniform3uiv(this.addr,t)}function Mm(s,t){s.uniform4uiv(this.addr,t)}function Sm(s,t,e){const n=this.cache,i=t.length,r=to(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||mh,r[o])}function wm(s,t,e){const n=this.cache,i=t.length,r=to(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vh,r[o])}function bm(s,t,e){const n=this.cache,i=t.length,r=to(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||xh,r[o])}function Em(s,t,e){const n=this.cache,i=t.length,r=to(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||gh,r[o])}function Tm(s){switch(s){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return xm;case 36294:return _m;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}class Am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=om(e.type)}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tm(e.type)}}class Rm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function Zl(s,t){s.seq.push(t),s.map[t.id]=t}function Pm(s,t,e){const n=s.name,i=n.length;for(No.lastIndex=0;;){const r=No.exec(n),o=No.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Zl(e,c===void 0?new Am(a,s,t):new Cm(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Rm(a),Zl(e,u)),e=u}}}class Or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Pm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Jl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Lm=37297;let Im=0;function Dm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ql=new ee;function Um(s){oe._getMatrix(Ql,oe.workingColorSpace,s);const t=`mat3( ${Ql.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Jr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function tc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Dm(s.getShaderSource(t),o)}else return i}function Nm(s,t){const e=Um(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zm(s,t){let e;switch(t){case Vc:e="Linear";break;case Wc:e="Reinhard";break;case Xc:e="Cineon";break;case Ha:e="ACESFilmic";break;case qc:e="AgX";break;case Yc:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new L;function Fm(){oe.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Bm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ls(s){return s!==""}function ec(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(s){return s.replace(Hm,Vm)}const Gm=new Map;function Vm(s,t){let e=ie[t];if(e===void 0){const n=Gm.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return La(e)}const Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(s){return s.replace(Wm,Xm)}function Xm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function qm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function jm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gc:t="ENVMAP_BLENDING_MULTIPLY";break;case iu:t="ENVMAP_BLENDING_MIX";break;case su:t="ENVMAP_BLENDING_ADD";break}return t}function Km(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Zm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=qm(e),c=Ym(e),h=$m(e),u=jm(e),f=Km(e),d=Om(e),p=Bm(r),v=i.createProgram();let m,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ls).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ls).join(`
`),g.length>0&&(g+=`
`)):(m=[sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),g=[sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?ie.tonemapping_pars_fragment:"",e.toneMapping!==ci?zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Nm("linearToOutputTexel",e.outputColorSpace),Fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),o=La(o),o=ec(o,e),o=nc(o,e),a=La(a),a=ec(a,e),a=nc(a,e),o=ic(o),a=ic(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=_+m+o,x=_+g+a,T=Jl(i,i.VERTEX_SHADER,y),b=Jl(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(E){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(T).trim(),H=i.getShaderInfoLog(b).trim();let F=!0,Y=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,b);else{const et=tc(i,T,"vertex"),$=tc(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+et+`
`+$)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||H==="")&&(Y=!1);Y&&(E.diagnostics={runnable:F,programLog:V,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:g}})}i.deleteShader(T),i.deleteShader(b),I=new Or(i,v),w=km(i,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Lm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Im++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let Jm=0;class Qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new t0(t),e.set(t,n)),n}}class t0{constructor(t){this.id=Jm++,this.code=t,this.usedTimes=0}}function e0(s,t,e,n,i,r,o){const a=new lh,l=new Qm,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,E,V,N){const H=V.fog,F=N.geometry,Y=w.isMeshStandardMaterial?V.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),$=et&&et.mapping===Zr?et.image.height:null,mt=p[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ft=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=ft!==void 0?ft.length:0;let it=0;F.morphAttributes.position!==void 0&&(it=1),F.morphAttributes.normal!==void 0&&(it=2),F.morphAttributes.color!==void 0&&(it=3);let Et,G,D,Q;if(mt){const U=Dn[mt];Et=U.vertexShader,G=U.fragmentShader}else Et=w.vertexShader,G=w.fragmentShader,l.update(w),D=l.getVertexShaderID(w),Q=l.getFragmentShaderID(w);const W=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),_t=N.isInstancedMesh===!0,Tt=N.isBatchedMesh===!0,Ot=!!w.map,tt=!!w.matcap,ot=!!et,P=!!w.aoMap,bt=!!w.lightMap,dt=!!w.bumpMap,St=!!w.normalMap,vt=!!w.displacementMap,Bt=!!w.emissiveMap,Rt=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,st=w.dispersion>0,ut=w.iridescence>0,at=w.sheen>0,Ft=w.transmission>0,O=S&&!!w.anisotropyMap,Z=X&&!!w.clearcoatMap,xt=X&&!!w.clearcoatNormalMap,lt=X&&!!w.clearcoatRoughnessMap,gt=ut&&!!w.iridescenceMap,Ut=ut&&!!w.iridescenceThicknessMap,zt=at&&!!w.sheenColorMap,Ct=at&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,kt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,z=Ft&&!!w.transmissionMap,yt=Ft&&!!w.thicknessMap,nt=!!w.gradientMap,ct=!!w.alphaMap,At=w.alphaTest>0,Lt=!!w.alphaHash,Zt=!!w.extensions;let xe=ci;w.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(xe=s.toneMapping);const Oe={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:Et,fragmentShader:G,defines:w.defines,customVertexShaderID:D,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&N._colorsTexture!==null,instancing:_t,instancingColor:_t&&N.instanceColor!==null,instancingMorph:_t&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:us,alphaToCoverage:!!w.alphaToCoverage,map:Ot,matcap:tt,envMap:ot,envMapMode:ot&&et.mapping,envMapCubeUVHeight:$,aoMap:P,lightMap:bt,bumpMap:dt,normalMap:St,displacementMap:f&&vt,emissiveMap:Bt,normalMapObjectSpace:St&&w.normalMapType===cu,normalMapTangentSpace:St&&w.normalMapType===sh,metalnessMap:Rt,roughnessMap:R,anisotropy:S,anisotropyMap:O,clearcoat:X,clearcoatMap:Z,clearcoatNormalMap:xt,clearcoatRoughnessMap:lt,dispersion:st,iridescence:ut,iridescenceMap:gt,iridescenceThicknessMap:Ut,sheen:at,sheenColorMap:zt,sheenRoughnessMap:Ct,specularMap:Wt,specularColorMap:kt,specularIntensityMap:Kt,transmission:Ft,transmissionMap:z,thicknessMap:yt,gradientMap:nt,opaque:w.transparent===!1&&w.blending===es&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:At,alphaHash:Lt,combine:w.combine,mapUv:Ot&&v(w.map.channel),aoMapUv:P&&v(w.aoMap.channel),lightMapUv:bt&&v(w.lightMap.channel),bumpMapUv:dt&&v(w.bumpMap.channel),normalMapUv:St&&v(w.normalMap.channel),displacementMapUv:vt&&v(w.displacementMap.channel),emissiveMapUv:Bt&&v(w.emissiveMap.channel),metalnessMapUv:Rt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:O&&v(w.anisotropyMap.channel),clearcoatMapUv:Z&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:xt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(w.sheenRoughnessMap.channel),specularMapUv:Wt&&v(w.specularMap.channel),specularColorMapUv:kt&&v(w.specularColorMap.channel),specularIntensityMapUv:Kt&&v(w.specularIntensityMap.channel),transmissionMapUv:z&&v(w.transmissionMap.channel),thicknessMapUv:yt&&v(w.thicknessMap.channel),alphaMapUv:ct&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(St||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ot||ct),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ot&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&w.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function g(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const E in w.defines)M.push(E),M.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const M=p[w.type];let E;if(M){const V=Dn[M];E=Hs.clone(V.uniforms)}else E=w.uniforms;return E}function T(w,M){let E;for(let V=0,N=h.length;V<N;V++){const H=h[V];if(H.cacheKey===M){E=H,++E.usedTimes;break}}return E===void 0&&(E=new Zm(s,M,w,r),h.push(E)),E}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:I}}function n0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function i0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function rc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function oc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,v,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),t++,g}function a(u,f,d,p,v,m){const g=o(u,f,d,p,v,m);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):e.push(g)}function l(u,f,d,p,v,m){const g=o(u,f,d,p,v,m);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||i0),n.length>1&&n.sort(f||rc),i.length>1&&i.sort(f||rc)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function s0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new oc,s.set(n,[o])):i>=r.length?(o=new oc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function r0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pt};break;case"SpotLight":e={position:new L,direction:new L,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function o0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let a0=0;function l0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function c0(s){const t=new r0,e=o0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new ce,o=new ce;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,_=0,y=0,x=0,T=0,b=0,C=0;c.sort(l0);for(let w=0,M=c.length;w<M;w++){const E=c[w],V=E.color,N=E.intensity,H=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=V.r*N,u+=V.g*N,f+=V.b*N;else if(E.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(E.sh.coefficients[Y],N);C++}else if(E.isDirectionalLight){const Y=t.get(E);if(Y.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const et=E.shadow,$=e.get(E);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=E.shadow.matrix,_++}n.directional[d]=Y,d++}else if(E.isSpotLight){const Y=t.get(E);Y.position.setFromMatrixPosition(E.matrixWorld),Y.color.copy(V).multiplyScalar(N),Y.distance=H,Y.coneCos=Math.cos(E.angle),Y.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Y.decay=E.decay,n.spot[v]=Y;const et=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,et.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[v]=et.matrix,E.castShadow){const $=e.get(E);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=F,x++}v++}else if(E.isRectAreaLight){const Y=t.get(E);Y.color.copy(V).multiplyScalar(N),Y.halfWidth.set(E.width*.5,0,0),Y.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=Y,m++}else if(E.isPointLight){const Y=t.get(E);if(Y.color.copy(E.color).multiplyScalar(E.intensity),Y.distance=E.distance,Y.decay=E.decay,E.castShadow){const et=E.shadow,$=e.get(E);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,$.shadowCameraNear=et.camera.near,$.shadowCameraFar=et.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=E.shadow.matrix,y++}n.point[p]=Y,p++}else if(E.isHemisphereLight){const Y=t.get(E);Y.skyColor.copy(E.color).multiplyScalar(N),Y.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[g]=Y,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==g||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,I.directionalLength=d,I.pointLength=p,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=g,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=C,n.version=a0++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){const y=c[g];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function ac(s){const t=new c0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function h0(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new ac(s),t.set(i,[a])):r>=o.length?(a=new ac(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class u0 extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class f0 extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`;function m0(s,t,e){let n=new Ja;const i=new rt,r=new rt,o=new ve,a=new u0({depthPacking:lu}),l=new f0,c={},h=e.maxTextureSize,u={[hi]:en,[en]:hi,[_n]:_n},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:d0,fragmentShader:p0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new _e;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Dt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let g=this.type;this.render=function(b,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),V=s.state;V.setBlending(jn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const N=g!==Xn&&this.type===Xn,H=g===Xn&&this.type!==Xn;for(let F=0,Y=b.length;F<Y;F++){const et=b[F],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const mt=$.getFrameExtents();if(i.multiply(mt),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/mt.x),i.x=r.x*mt.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/mt.y),i.y=r.y*mt.y,$.mapSize.y=r.y)),$.map===null||N===!0||H===!0){const q=this.type!==Xn?{minFilter:fn,magFilter:fn}:{};$.map!==null&&$.map.dispose(),$.map=new an(i.x,i.y,q),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const ft=$.getViewportCount();for(let q=0;q<ft;q++){const it=$.getViewport(q);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),V.viewport(o),$.updateMatrices(et,q),n=$.getFrustum(),x(C,I,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===Xn&&_($,I),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,E)};function _(b,C){const I=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new an(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(C,null,I,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(C,null,I,d,v,null)}function y(b,C,I,w){let M=null;const E=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)M=E;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const V=M.uuid,N=C.uuid;let H=c[V];H===void 0&&(H={},c[V]=H);let F=H[N];F===void 0&&(F=M.clone(),H[N]=F,C.addEventListener("dispose",T)),M=F}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Xn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const V=s.properties.get(M);V.light=I}return M}function x(b,C,I,w,M){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Xn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);const N=t.update(b),H=b.material;if(Array.isArray(H)){const F=N.groups;for(let Y=0,et=F.length;Y<et;Y++){const $=F[Y],mt=H[$.materialIndex];if(mt&&mt.visible){const ft=y(b,mt,w,M);b.onBeforeShadow(s,b,C,I,N,ft,$),s.renderBufferDirect(I,null,N,ft,b,$),b.onAfterShadow(s,b,C,I,N,ft,$)}}}else if(H.visible){const F=y(b,H,w,M);b.onBeforeShadow(s,b,C,I,N,F,null),s.renderBufferDirect(I,null,N,F,b,null),b.onAfterShadow(s,b,C,I,N,F,null)}}const V=b.children;for(let N=0,H=V.length;N<H;N++)x(V[N],C,I,w,M)}function T(b){b.target.removeEventListener("dispose",T);for(const I in c){const w=c[I],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const g0={[$o]:jo,[Ko]:Qo,[Zo]:ta,[ss]:Jo,[jo]:$o,[Qo]:Ko,[ta]:Zo,[Jo]:ss};function v0(s,t){function e(){let z=!1;const yt=new ve;let nt=null;const ct=new ve(0,0,0,0);return{setMask:function(At){nt!==At&&!z&&(s.colorMask(At,At,At,At),nt=At)},setLocked:function(At){z=At},setClear:function(At,Lt,Zt,xe,Oe){Oe===!0&&(At*=xe,Lt*=xe,Zt*=xe),yt.set(At,Lt,Zt,xe),ct.equals(yt)===!1&&(s.clearColor(At,Lt,Zt,xe),ct.copy(yt))},reset:function(){z=!1,nt=null,ct.set(-1,0,0,0)}}}function n(){let z=!1,yt=!1,nt=null,ct=null,At=null;return{setReversed:function(Lt){if(yt!==Lt){const Zt=t.get("EXT_clip_control");yt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const xe=At;At=null,this.setClear(xe)}yt=Lt},getReversed:function(){return yt},setTest:function(Lt){Lt?W(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(Lt){nt!==Lt&&!z&&(s.depthMask(Lt),nt=Lt)},setFunc:function(Lt){if(yt&&(Lt=g0[Lt]),ct!==Lt){switch(Lt){case $o:s.depthFunc(s.NEVER);break;case jo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case Zo:s.depthFunc(s.EQUAL);break;case Jo:s.depthFunc(s.GEQUAL);break;case Qo:s.depthFunc(s.GREATER);break;case ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Lt}},setLocked:function(Lt){z=Lt},setClear:function(Lt){At!==Lt&&(yt&&(Lt=1-Lt),s.clearDepth(Lt),At=Lt)},reset:function(){z=!1,nt=null,ct=null,At=null,yt=!1}}}function i(){let z=!1,yt=null,nt=null,ct=null,At=null,Lt=null,Zt=null,xe=null,Oe=null;return{setTest:function(U){z||(U?W(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(U){yt!==U&&!z&&(s.stencilMask(U),yt=U)},setFunc:function(U,j,It){(nt!==U||ct!==j||At!==It)&&(s.stencilFunc(U,j,It),nt=U,ct=j,At=It)},setOp:function(U,j,It){(Lt!==U||Zt!==j||xe!==It)&&(s.stencilOp(U,j,It),Lt=U,Zt=j,xe=It)},setLocked:function(U){z=U},setClear:function(U){Oe!==U&&(s.clearStencil(U),Oe=U)},reset:function(){z=!1,yt=null,nt=null,ct=null,At=null,Lt=null,Zt=null,xe=null,Oe=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,g=null,_=null,y=null,x=null,T=null,b=null,C=new pt(0,0,0),I=0,w=!1,M=null,E=null,V=null,N=null,H=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,et=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=et>=1):$.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=et>=2);let mt=null,ft={};const q=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),Et=new ve().fromArray(q),G=new ve().fromArray(it);function D(z,yt,nt,ct){const At=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(z,Lt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<nt;Zt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(yt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Lt}const Q={};Q[s.TEXTURE_2D]=D(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=D(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=D(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=D(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(s.DEPTH_TEST),o.setFunc(ss),dt(!1),St(fl),W(s.CULL_FACE),P(jn);function W(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function ht(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function _t(z,yt){return u[z]!==yt?(s.bindFramebuffer(z,yt),u[z]=yt,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=yt),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Tt(z,yt){let nt=d,ct=!1;if(z){nt=f.get(yt),nt===void 0&&(nt=[],f.set(yt,nt));const At=z.textures;if(nt.length!==At.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,Zt=At.length;Lt<Zt;Lt++)nt[Lt]=s.COLOR_ATTACHMENT0+Lt;nt.length=At.length,ct=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,ct=!0);ct&&s.drawBuffers(nt)}function Ot(z){return p!==z?(s.useProgram(z),p=z,!0):!1}const tt={[bi]:s.FUNC_ADD,[kh]:s.FUNC_SUBTRACT,[Hh]:s.FUNC_REVERSE_SUBTRACT};tt[Gh]=s.MIN,tt[Vh]=s.MAX;const ot={[Wh]:s.ZERO,[Xh]:s.ONE,[qh]:s.SRC_COLOR,[qo]:s.SRC_ALPHA,[Jh]:s.SRC_ALPHA_SATURATE,[Kh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Yh]:s.ONE_MINUS_SRC_COLOR,[Yo]:s.ONE_MINUS_SRC_ALPHA,[Zh]:s.ONE_MINUS_DST_COLOR,[jh]:s.ONE_MINUS_DST_ALPHA,[Qh]:s.CONSTANT_COLOR,[tu]:s.ONE_MINUS_CONSTANT_COLOR,[eu]:s.CONSTANT_ALPHA,[nu]:s.ONE_MINUS_CONSTANT_ALPHA};function P(z,yt,nt,ct,At,Lt,Zt,xe,Oe,U){if(z===jn){v===!0&&(ht(s.BLEND),v=!1);return}if(v===!1&&(W(s.BLEND),v=!0),z!==Bh){if(z!==m||U!==w){if((g!==bi||x!==bi)&&(s.blendEquation(s.FUNC_ADD),g=bi,x=bi),U)switch(z){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Os:s.blendFunc(s.ONE,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Os:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,T=null,b=null,C.set(0,0,0),I=0,m=z,w=U}return}At=At||yt,Lt=Lt||nt,Zt=Zt||ct,(yt!==g||At!==x)&&(s.blendEquationSeparate(tt[yt],tt[At]),g=yt,x=At),(nt!==_||ct!==y||Lt!==T||Zt!==b)&&(s.blendFuncSeparate(ot[nt],ot[ct],ot[Lt],ot[Zt]),_=nt,y=ct,T=Lt,b=Zt),(xe.equals(C)===!1||Oe!==I)&&(s.blendColor(xe.r,xe.g,xe.b,Oe),C.copy(xe),I=Oe),m=z,w=!1}function bt(z,yt){z.side===_n?ht(s.CULL_FACE):W(s.CULL_FACE);let nt=z.side===en;yt&&(nt=!nt),dt(nt),z.blending===es&&z.transparent===!1?P(jn):P(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const ct=z.stencilWrite;a.setTest(ct),ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?W(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(z){M!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),M=z)}function St(z){z!==Fh?(W(s.CULL_FACE),z!==E&&(z===fl?s.cullFace(s.BACK):z===Oh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),E=z}function vt(z){z!==V&&(Y&&s.lineWidth(z),V=z)}function Bt(z,yt,nt){z?(W(s.POLYGON_OFFSET_FILL),(N!==yt||H!==nt)&&(s.polygonOffset(yt,nt),N=yt,H=nt)):ht(s.POLYGON_OFFSET_FILL)}function Rt(z){z?W(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function R(z){z===void 0&&(z=s.TEXTURE0+F-1),mt!==z&&(s.activeTexture(z),mt=z)}function S(z,yt,nt){nt===void 0&&(mt===null?nt=s.TEXTURE0+F-1:nt=mt);let ct=ft[nt];ct===void 0&&(ct={type:void 0,texture:void 0},ft[nt]=ct),(ct.type!==z||ct.texture!==yt)&&(mt!==nt&&(s.activeTexture(nt),mt=nt),s.bindTexture(z,yt||Q[z]),ct.type=z,ct.texture=yt)}function X(){const z=ft[mt];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(z){Et.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Et.copy(z))}function Ct(z){G.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),G.copy(z))}function Wt(z,yt){let nt=c.get(yt);nt===void 0&&(nt=new WeakMap,c.set(yt,nt));let ct=nt.get(z);ct===void 0&&(ct=s.getUniformBlockIndex(yt,z.name),nt.set(z,ct))}function kt(z,yt){const ct=c.get(yt).get(z);l.get(yt)!==ct&&(s.uniformBlockBinding(yt,ct,z.__bindingPointIndex),l.set(yt,ct))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},mt=null,ft={},u={},f=new WeakMap,d=[],p=null,v=!1,m=null,g=null,_=null,y=null,x=null,T=null,b=null,C=new pt(0,0,0),I=0,w=!1,M=null,E=null,V=null,N=null,H=null,Et.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ht,bindFramebuffer:_t,drawBuffers:Tt,useProgram:Ot,setBlending:P,setMaterial:bt,setFlipSided:dt,setCullFace:St,setLineWidth:vt,setPolygonOffset:Bt,setScissorTest:Rt,activeTexture:R,bindTexture:S,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:ut,texImage2D:gt,texImage3D:Ut,updateUBOMapping:Wt,uniformBlockBinding:kt,texStorage2D:xt,texStorage3D:lt,texSubImage2D:at,texSubImage3D:Ft,compressedTexSubImage2D:O,compressedTexSubImage3D:Z,scissor:zt,viewport:Ct,reset:Kt}}function lc(s,t,e,n){const i=x0(n);switch(e){case Jc:return s*t;case th:return s*t;case eh:return s*t*2;case Xa:return s*t/i.components*i.byteLength;case qa:return s*t/i.components*i.byteLength;case nh:return s*t*2/i.components*i.byteLength;case Ya:return s*t*2/i.components*i.byteLength;case Qc:return s*t*3/i.components*i.byteLength;case An:return s*t*4/i.components*i.byteLength;case $a:return s*t*4/i.components*i.byteLength;case Dr:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nr:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:case aa:return Math.max(s,16)*Math.max(t,8)/4;case sa:case oa:return Math.max(s,8)*Math.max(t,8)/2;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Ea:case Ta:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ih:case Aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ca:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(s){switch(s){case Zn:case jc:return{byteLength:1,components:1};case Bs:case Kc:case Nn:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case Ai:case Ga:case Un:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function _0(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return d?new OffscreenCanvas(R,S):ks("canvas")}function v(R,S,X){let st=1;const ut=Rt(R);if((ut.width>X||ut.height>X)&&(st=X/Math.max(ut.width,ut.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const at=Math.floor(st*ut.width),Ft=Math.floor(st*ut.height);u===void 0&&(u=p(at,Ft));const O=S?p(at,Ft):u;return O.width=at,O.height=Ft,O.getContext("2d").drawImage(R,0,0,at,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+Ft+")."),O}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function m(R){return R.generateMipmaps}function g(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,S,X,st,ut=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let at=S;if(S===s.RED&&(X===s.FLOAT&&(at=s.R32F),X===s.HALF_FLOAT&&(at=s.R16F),X===s.UNSIGNED_BYTE&&(at=s.R8)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(at=s.R8UI),X===s.UNSIGNED_SHORT&&(at=s.R16UI),X===s.UNSIGNED_INT&&(at=s.R32UI),X===s.BYTE&&(at=s.R8I),X===s.SHORT&&(at=s.R16I),X===s.INT&&(at=s.R32I)),S===s.RG&&(X===s.FLOAT&&(at=s.RG32F),X===s.HALF_FLOAT&&(at=s.RG16F),X===s.UNSIGNED_BYTE&&(at=s.RG8)),S===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(at=s.RG8UI),X===s.UNSIGNED_SHORT&&(at=s.RG16UI),X===s.UNSIGNED_INT&&(at=s.RG32UI),X===s.BYTE&&(at=s.RG8I),X===s.SHORT&&(at=s.RG16I),X===s.INT&&(at=s.RG32I)),S===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(at=s.RGB8UI),X===s.UNSIGNED_SHORT&&(at=s.RGB16UI),X===s.UNSIGNED_INT&&(at=s.RGB32UI),X===s.BYTE&&(at=s.RGB8I),X===s.SHORT&&(at=s.RGB16I),X===s.INT&&(at=s.RGB32I)),S===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),X===s.UNSIGNED_INT&&(at=s.RGBA32UI),X===s.BYTE&&(at=s.RGBA8I),X===s.SHORT&&(at=s.RGBA16I),X===s.INT&&(at=s.RGBA32I)),S===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),S===s.RGBA){const Ft=ut?Jr:oe.getTransfer(st);X===s.FLOAT&&(at=s.RGBA32F),X===s.HALF_FLOAT&&(at=s.RGBA16F),X===s.UNSIGNED_BYTE&&(at=Ft===pe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(R,S){let X;return R?S===null||S===Ai||S===as?X=s.DEPTH24_STENCIL8:S===Un?X=s.DEPTH32F_STENCIL8:S===Bs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ai||S===as?X=s.DEPTH_COMPONENT24:S===Un?X=s.DEPTH_COMPONENT32F:S===Bs&&(X=s.DEPTH_COMPONENT16),X}function T(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==fn&&R.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){const S=R.target;S.removeEventListener("dispose",b),I(S),S.isVideoTexture&&h.delete(S)}function C(R){const S=R.target;S.removeEventListener("dispose",C),M(S)}function I(R){const S=n.get(R);if(S.__webglInit===void 0)return;const X=R.source,st=f.get(X);if(st){const ut=st[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(R),Object.keys(st).length===0&&f.delete(X)}n.remove(R)}function w(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const X=R.source,st=f.get(X);delete st[S.__cacheKey],o.memory.textures--}function M(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ut=0;ut<S.__webglFramebuffer[st].length;ut++)s.deleteFramebuffer(S.__webglFramebuffer[st][ut]);else s.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)s.deleteFramebuffer(S.__webglFramebuffer[st]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=R.textures;for(let st=0,ut=X.length;st<ut;st++){const at=n.get(X[st]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(X[st])}n.remove(R)}let E=0;function V(){E=0}function N(){const R=E;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),E+=1,R}function H(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function F(R,S){const X=n.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){const st=R.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(X,R,S);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function Y(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){G(X,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function et(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){G(X,R,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function $(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){D(X,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}const mt={[Gr]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},ft={[fn]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[Qs]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[oo]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},q={[hu]:s.NEVER,[gu]:s.ALWAYS,[uu]:s.LESS,[rh]:s.LEQUAL,[fu]:s.EQUAL,[mu]:s.GEQUAL,[du]:s.GREATER,[pu]:s.NOTEQUAL};function it(R,S){if(S.type===Un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===oo||S.magFilter===Qs||S.magFilter===Yn||S.minFilter===yn||S.minFilter===oo||S.minFilter===Qs||S.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,mt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,mt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,mt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ft[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==Qs&&S.minFilter!==Yn||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Et(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",b));const st=S.source;let ut=f.get(st);ut===void 0&&(ut={},f.set(st,ut));const at=H(S);if(at!==R.__cacheKey){ut[at]===void 0&&(ut[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ut[at].usedTimes++;const Ft=ut[R.__cacheKey];Ft!==void 0&&(ut[R.__cacheKey].usedTimes--,Ft.usedTimes===0&&w(S)),R.__cacheKey=at,R.__webglTexture=ut[at].texture}return X}function G(R,S,X){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);const ut=Et(R,S),at=S.source;e.bindTexture(st,R.__webglTexture,s.TEXTURE0+X);const Ft=n.get(at);if(at.version!==Ft.__version||ut===!0){e.activeTexture(s.TEXTURE0+X);const O=oe.getPrimaries(oe.workingColorSpace),Z=S.colorSpace===qn?null:oe.getPrimaries(S.colorSpace),xt=S.colorSpace===qn||O===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let lt=v(S.image,!1,i.maxTextureSize);lt=Bt(S,lt);const gt=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type);let zt=y(S.internalFormat,gt,Ut,S.colorSpace,S.isVideoTexture);it(st,S);let Ct;const Wt=S.mipmaps,kt=S.isVideoTexture!==!0,Kt=Ft.__version===void 0||ut===!0,z=at.dataReady,yt=T(S,lt);if(S.isDepthTexture)zt=x(S.format===ls,S.type),Kt&&(kt?e.texStorage2D(s.TEXTURE_2D,1,zt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,zt,lt.width,lt.height,0,gt,Ut,null));else if(S.isDataTexture)if(Wt.length>0){kt&&Kt&&e.texStorage2D(s.TEXTURE_2D,yt,zt,Wt[0].width,Wt[0].height);for(let nt=0,ct=Wt.length;nt<ct;nt++)Ct=Wt[nt],kt?z&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Ct.width,Ct.height,gt,Ut,Ct.data):e.texImage2D(s.TEXTURE_2D,nt,zt,Ct.width,Ct.height,0,gt,Ut,Ct.data);S.generateMipmaps=!1}else kt?(Kt&&e.texStorage2D(s.TEXTURE_2D,yt,zt,lt.width,lt.height),z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,gt,Ut,lt.data)):e.texImage2D(s.TEXTURE_2D,0,zt,lt.width,lt.height,0,gt,Ut,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){kt&&Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,zt,Wt[0].width,Wt[0].height,lt.depth);for(let nt=0,ct=Wt.length;nt<ct;nt++)if(Ct=Wt[nt],S.format!==An)if(gt!==null)if(kt){if(z)if(S.layerUpdates.size>0){const At=lc(Ct.width,Ct.height,S.format,S.type);for(const Lt of S.layerUpdates){const Zt=Ct.data.subarray(Lt*At/Ct.data.BYTES_PER_ELEMENT,(Lt+1)*At/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,Lt,Ct.width,Ct.height,1,gt,Zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Ct.width,Ct.height,lt.depth,gt,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,zt,Ct.width,Ct.height,lt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Ct.width,Ct.height,lt.depth,gt,Ut,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,zt,Ct.width,Ct.height,lt.depth,0,gt,Ut,Ct.data)}else{kt&&Kt&&e.texStorage2D(s.TEXTURE_2D,yt,zt,Wt[0].width,Wt[0].height);for(let nt=0,ct=Wt.length;nt<ct;nt++)Ct=Wt[nt],S.format!==An?gt!==null?kt?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,Ct.width,Ct.height,gt,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,zt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?z&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Ct.width,Ct.height,gt,Ut,Ct.data):e.texImage2D(s.TEXTURE_2D,nt,zt,Ct.width,Ct.height,0,gt,Ut,Ct.data)}else if(S.isDataArrayTexture)if(kt){if(Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,zt,lt.width,lt.height,lt.depth),z)if(S.layerUpdates.size>0){const nt=lc(lt.width,lt.height,S.format,S.type);for(const ct of S.layerUpdates){const At=lt.data.subarray(ct*nt/lt.data.BYTES_PER_ELEMENT,(ct+1)*nt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,lt.width,lt.height,1,gt,Ut,At)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,gt,Ut,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,lt.width,lt.height,lt.depth,0,gt,Ut,lt.data);else if(S.isData3DTexture)kt?(Kt&&e.texStorage3D(s.TEXTURE_3D,yt,zt,lt.width,lt.height,lt.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,gt,Ut,lt.data)):e.texImage3D(s.TEXTURE_3D,0,zt,lt.width,lt.height,lt.depth,0,gt,Ut,lt.data);else if(S.isFramebufferTexture){if(Kt)if(kt)e.texStorage2D(s.TEXTURE_2D,yt,zt,lt.width,lt.height);else{let nt=lt.width,ct=lt.height;for(let At=0;At<yt;At++)e.texImage2D(s.TEXTURE_2D,At,zt,nt,ct,0,gt,Ut,null),nt>>=1,ct>>=1}}else if(Wt.length>0){if(kt&&Kt){const nt=Rt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,yt,zt,nt.width,nt.height)}for(let nt=0,ct=Wt.length;nt<ct;nt++)Ct=Wt[nt],kt?z&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,gt,Ut,Ct):e.texImage2D(s.TEXTURE_2D,nt,zt,gt,Ut,Ct);S.generateMipmaps=!1}else if(kt){if(Kt){const nt=Rt(lt);e.texStorage2D(s.TEXTURE_2D,yt,zt,nt.width,nt.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Ut,lt)}else e.texImage2D(s.TEXTURE_2D,0,zt,gt,Ut,lt);m(S)&&g(st),Ft.__version=at.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function D(R,S,X){if(S.image.length!==6)return;const st=Et(R,S),ut=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);const at=n.get(ut);if(ut.version!==at.__version||st===!0){e.activeTexture(s.TEXTURE0+X);const Ft=oe.getPrimaries(oe.workingColorSpace),O=S.colorSpace===qn?null:oe.getPrimaries(S.colorSpace),Z=S.colorSpace===qn||Ft===O?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const xt=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let ct=0;ct<6;ct++)!xt&&!lt?gt[ct]=v(S.image[ct],!0,i.maxCubemapSize):gt[ct]=lt?S.image[ct].image:S.image[ct],gt[ct]=Bt(S,gt[ct]);const Ut=gt[0],zt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Wt=y(S.internalFormat,zt,Ct,S.colorSpace),kt=S.isVideoTexture!==!0,Kt=at.__version===void 0||st===!0,z=ut.dataReady;let yt=T(S,Ut);it(s.TEXTURE_CUBE_MAP,S);let nt;if(xt){kt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Wt,Ut.width,Ut.height);for(let ct=0;ct<6;ct++){nt=gt[ct].mipmaps;for(let At=0;At<nt.length;At++){const Lt=nt[At];S.format!==An?zt!==null?kt?z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,Lt.width,Lt.height,zt,Lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,Lt.width,Lt.height,zt,Ct,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Wt,Lt.width,Lt.height,0,zt,Ct,Lt.data)}}}else{if(nt=S.mipmaps,kt&&Kt){nt.length>0&&yt++;const ct=Rt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Wt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(lt){kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,gt[ct].width,gt[ct].height,zt,Ct,gt[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,gt[ct].width,gt[ct].height,0,zt,Ct,gt[ct].data);for(let At=0;At<nt.length;At++){const Zt=nt[At].image[ct].image;kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,Zt.width,Zt.height,zt,Ct,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Wt,Zt.width,Zt.height,0,zt,Ct,Zt.data)}}else{kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,zt,Ct,gt[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,zt,Ct,gt[ct]);for(let At=0;At<nt.length;At++){const Lt=nt[At];kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,zt,Ct,Lt.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Wt,zt,Ct,Lt.image[ct])}}}m(S)&&g(s.TEXTURE_CUBE_MAP),at.__version=ut.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Q(R,S,X,st,ut,at){const Ft=r.convert(X.format,X.colorSpace),O=r.convert(X.type),Z=y(X.internalFormat,Ft,O,X.colorSpace),xt=n.get(S),lt=n.get(X);if(lt.__renderTarget=S,!xt.__hasExternalTextures){const gt=Math.max(1,S.width>>at),Ut=Math.max(1,S.height>>at);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,Z,gt,Ut,S.depth,0,Ft,O,null):e.texImage2D(ut,at,Z,gt,Ut,0,Ft,O,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),St(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ut,lt.__webglTexture,0,dt(S)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ut,lt.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function W(R,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const st=S.depthTexture,ut=st&&st.isDepthTexture?st.type:null,at=x(S.stencilBuffer,ut),Ft=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=dt(S);St(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,O,at,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,O,at,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,at,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ft,s.RENDERBUFFER,R)}else{const st=S.textures;for(let ut=0;ut<st.length;ut++){const at=st[ut],Ft=r.convert(at.format,at.colorSpace),O=r.convert(at.type),Z=y(at.internalFormat,Ft,O,at.colorSpace),xt=dt(S);X&&St(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Z,S.width,S.height):St(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Z,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Z,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);const ut=st.__webglTexture,at=dt(S);if(S.depthTexture.format===ns)St(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(S.depthTexture.format===ls)St(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function _t(R){const S=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){const ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",ut)};st.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ht(S.__webglFramebuffer,R)}else if(X){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=s.createRenderbuffer(),W(S.__webglDepthbuffer[st],R,!1);else{const ut=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,at)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),W(S.__webglDepthbuffer,R,!1);else{const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(R,S,X){const st=n.get(R);S!==void 0&&Q(st.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&_t(R)}function Ot(R){const S=R.texture,X=n.get(R),st=n.get(S);R.addEventListener("dispose",C);const ut=R.textures,at=R.isWebGLCubeRenderTarget===!0,Ft=ut.length>1;if(Ft||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,o.memory.textures++),at){X.__webglFramebuffer=[];for(let O=0;O<6;O++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[O]=[];for(let Z=0;Z<S.mipmaps.length;Z++)X.__webglFramebuffer[O][Z]=s.createFramebuffer()}else X.__webglFramebuffer[O]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let O=0;O<S.mipmaps.length;O++)X.__webglFramebuffer[O]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ft)for(let O=0,Z=ut.length;O<Z;O++){const xt=n.get(ut[O]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&St(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let O=0;O<ut.length;O++){const Z=ut[O];X.__webglColorRenderbuffer[O]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[O]);const xt=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),gt=y(Z.internalFormat,xt,lt,Z.colorSpace,R.isXRRenderTarget===!0),Ut=dt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,gt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+O,s.RENDERBUFFER,X.__webglColorRenderbuffer[O])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),W(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),it(s.TEXTURE_CUBE_MAP,S);for(let O=0;O<6;O++)if(S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Q(X.__webglFramebuffer[O][Z],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+O,Z);else Q(X.__webglFramebuffer[O],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(S)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let O=0,Z=ut.length;O<Z;O++){const xt=ut[O],lt=n.get(xt);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),it(s.TEXTURE_2D,xt),Q(X.__webglFramebuffer,R,xt,s.COLOR_ATTACHMENT0+O,s.TEXTURE_2D,0),m(xt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let O=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(O,st.__webglTexture),it(O,S),S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Q(X.__webglFramebuffer[Z],R,S,s.COLOR_ATTACHMENT0,O,Z);else Q(X.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,O,0);m(S)&&g(O),e.unbindTexture()}R.depthBuffer&&_t(R)}function tt(R){const S=R.textures;for(let X=0,st=S.length;X<st;X++){const ut=S[X];if(m(ut)){const at=_(R),Ft=n.get(ut).__webglTexture;e.bindTexture(at,Ft),g(at),e.unbindTexture()}}}const ot=[],P=[];function bt(R){if(R.samples>0){if(St(R)===!1){const S=R.textures,X=R.width,st=R.height;let ut=s.COLOR_BUFFER_BIT;const at=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ft=n.get(R),O=S.length>1;if(O)for(let Z=0;Z<S.length;Z++)e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Z=0;Z<S.length;Z++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),O){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Z]);const xt=n.get(S[Z]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,X,st,0,0,X,st,ut,s.NEAREST),l===!0&&(ot.length=0,P.length=0,ot.push(s.COLOR_ATTACHMENT0+Z),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(at),P.push(at),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),O)for(let Z=0;Z<S.length;Z++){e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,Ft.__webglColorRenderbuffer[Z]);const xt=n.get(S[Z]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.TEXTURE_2D,xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function dt(R){return Math.min(i.maxSamples,R.samples)}function St(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Bt(R,S){const X=R.colorSpace,st=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==us&&X!==qn&&(oe.getTransfer(X)===pe?(st!==An||ut!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=F,this.setTexture2DArray=Y,this.setTexture3D=et,this.setTextureCube=$,this.rebindTextures=Tt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=St}function y0(s,t){function e(n,i=qn){let r;const o=oe.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===Va)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return s.BYTE;if(n===Kc)return s.SHORT;if(n===Bs)return s.UNSIGNED_SHORT;if(n===Ga)return s.INT;if(n===Ai)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===Jc)return s.ALPHA;if(n===Qc)return s.RGB;if(n===An)return s.RGBA;if(n===th)return s.LUMINANCE;if(n===eh)return s.LUMINANCE_ALPHA;if(n===ns)return s.DEPTH_COMPONENT;if(n===ls)return s.DEPTH_STENCIL;if(n===Xa)return s.RED;if(n===qa)return s.RED_INTEGER;if(n===nh)return s.RG;if(n===Ya)return s.RG_INTEGER;if(n===$a)return s.RGBA_INTEGER;if(n===Dr||n===Ur||n===Nr||n===zr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===ya||n===Ma||n===Sa||n===wa||n===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===Ea||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===Aa||n===Ca||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class M0 extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class re extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const S0={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const w0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b0=`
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

}`;class E0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:w0,fragmentShader:b0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T0 extends fs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=new E0,m=e.getContextAttributes();let g=null,_=null;const y=[],x=[],T=new rt;let b=null;const C=new rn;C.viewport=new ve;const I=new rn;I.viewport=new ve;const w=[C,I],M=new M0;let E=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let D=y[G];return D===void 0&&(D=new zo,y[G]=D),D.getTargetRaySpace()},this.getControllerGrip=function(G){let D=y[G];return D===void 0&&(D=new zo,y[G]=D),D.getGripSpace()},this.getHand=function(G){let D=y[G];return D===void 0&&(D=new zo,y[G]=D),D.getHandSpace()};function N(G){const D=x.indexOf(G.inputSource);if(D===-1)return;const Q=y[D];Q!==void 0&&(Q.update(G.inputSource,G.frame,c||o),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",F);for(let G=0;G<y.length;G++){const D=x[G];D!==null&&(x[G]=null,y[G].disconnect(D))}E=null,V=null,v.reset(),t.setRenderTarget(g),d=null,f=null,u=null,i=null,_=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",H),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){const D={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,D),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new an(d.framebufferWidth,d.framebufferHeight,{format:An,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let D=null,Q=null,W=null;m.depth&&(W=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=m.stencil?ls:ns,Q=m.stencil?as:Ai);const ht={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(ht),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new an(f.textureWidth,f.textureHeight,{format:An,type:Zn,depthTexture:new ph(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(G){for(let D=0;D<G.removed.length;D++){const Q=G.removed[D],W=x.indexOf(Q);W>=0&&(x[W]=null,y[W].disconnect(Q))}for(let D=0;D<G.added.length;D++){const Q=G.added[D];let W=x.indexOf(Q);if(W===-1){for(let _t=0;_t<y.length;_t++)if(_t>=x.length){x.push(Q),W=_t;break}else if(x[_t]===null){x[_t]=Q,W=_t;break}if(W===-1)break}const ht=y[W];ht&&ht.connect(Q)}}const Y=new L,et=new L;function $(G,D,Q){Y.setFromMatrixPosition(D.matrixWorld),et.setFromMatrixPosition(Q.matrixWorld);const W=Y.distanceTo(et),ht=D.projectionMatrix.elements,_t=Q.projectionMatrix.elements,Tt=ht[14]/(ht[10]-1),Ot=ht[14]/(ht[10]+1),tt=(ht[9]+1)/ht[5],ot=(ht[9]-1)/ht[5],P=(ht[8]-1)/ht[0],bt=(_t[8]+1)/_t[0],dt=Tt*P,St=Tt*bt,vt=W/(-P+bt),Bt=vt*-P;if(D.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Bt),G.translateZ(vt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ht[10]===-1)G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const Rt=Tt+vt,R=Ot+vt,S=dt-Bt,X=St+(W-Bt),st=tt*Ot/R*Rt,ut=ot*Ot/R*Rt;G.projectionMatrix.makePerspective(S,X,st,ut,Rt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function mt(G,D){D===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(D.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let D=G.near,Q=G.far;v.texture!==null&&(v.depthNear>0&&(D=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),M.near=I.near=C.near=D,M.far=I.far=C.far=Q,(E!==M.near||V!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,V=M.far),C.layers.mask=G.layers.mask|2,I.layers.mask=G.layers.mask|4,M.layers.mask=C.layers.mask|I.layers.mask;const W=G.parent,ht=M.cameras;mt(M,W);for(let _t=0;_t<ht.length;_t++)mt(ht[_t],W);ht.length===2?$(M,C,I):M.projectionMatrix.copy(C.projectionMatrix),ft(G,M,W)};function ft(G,D,Q){Q===null?G.matrix.copy(D.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(D.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Pa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let q=null;function it(G,D){if(h=D.getViewerPose(c||o),p=D,h!==null){const Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let W=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,W=!0);for(let _t=0;_t<Q.length;_t++){const Tt=Q[_t];let Ot=null;if(d!==null)Ot=d.getViewport(Tt);else{const ot=u.getViewSubImage(f,Tt);Ot=ot.viewport,_t===0&&(t.setRenderTargetTextures(_,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(_))}let tt=w[_t];tt===void 0&&(tt=new rn,tt.layers.enable(_t),tt.viewport=new ve,w[_t]=tt),tt.matrix.fromArray(Tt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Tt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),_t===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),W===!0&&M.cameras.push(tt)}const ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const _t=u.getDepthInformation(Q[0]);_t&&_t.isValid&&_t.texture&&v.init(t,_t,i.renderState)}}for(let Q=0;Q<y.length;Q++){const W=x[Q],ht=y[Q];W!==null&&ht!==void 0&&ht.update(W,D,c||o)}q&&q(G,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),p=null}const Et=new dh;Et.setAnimationLoop(it),this.setAnimationLoop=function(G){q=G},this.dispose=function(){}}}const xi=new Fn,A0=new ce;function C0(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,xi.copy(x),xi.x*=-1,xi.y*=-1,xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(A0.makeRotationFromEuler(xi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R0(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=i[_.id];x===void 0&&(p(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(_,T);const b=t.render.frame;r[_.id]!==b&&(f(_),r[_.id]=b)}function h(_){const y=u();_.__bindingPointIndex=y;const x=s.createBuffer(),T=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=i[_.id],x=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,C=x.length;b<C;b++){const I=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,M=I.length;w<M;w++){const E=I[w];if(d(E,b,w,T)===!0){const V=E.__offset,N=Array.isArray(E.value)?E.value:[E.value];let H=0;for(let F=0;F<N.length;F++){const Y=N[F],et=v(Y);typeof Y=="number"||typeof Y=="boolean"?(E.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,V+H,E.__data)):Y.isMatrix3?(E.__data[0]=Y.elements[0],E.__data[1]=Y.elements[1],E.__data[2]=Y.elements[2],E.__data[3]=0,E.__data[4]=Y.elements[3],E.__data[5]=Y.elements[4],E.__data[6]=Y.elements[5],E.__data[7]=0,E.__data[8]=Y.elements[6],E.__data[9]=Y.elements[7],E.__data[10]=Y.elements[8],E.__data[11]=0):(Y.toArray(E.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,x,T){const b=_.value,C=y+"_"+x;if(T[C]===void 0)return typeof b=="number"||typeof b=="boolean"?T[C]=b:T[C]=b.clone(),!0;{const I=T[C];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return T[C]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function p(_){const y=_.uniforms;let x=0;const T=16;for(let C=0,I=y.length;C<I;C++){const w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,E=w.length;M<E;M++){const V=w[M],N=Array.isArray(V.value)?V.value:[V.value];for(let H=0,F=N.length;H<F;H++){const Y=N[H],et=v(Y),$=x%T,mt=$%et.boundary,ft=$+mt;x+=mt,ft!==0&&T-ft<et.storage&&(x+=T-ft),V.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=et.storage}}}const b=x%T;return b>0&&(x+=T-b),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class P0{constructor(t={}){const{canvas:e=xu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=ci,this.toneMappingExposure=1;const x=this;let T=!1,b=0,C=0,I=null,w=-1,M=null;const E=new ve,V=new ve;let N=null;const H=new pt(0);let F=0,Y=e.width,et=e.height,$=1,mt=null,ft=null;const q=new ve(0,0,Y,et),it=new ve(0,0,Y,et);let Et=!1;const G=new Ja;let D=!1,Q=!1;const W=new ce,ht=new ce,_t=new L,Tt=new ve,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ot(){return I===null?$:1}let P=n;function bt(A,B){return e.getContext(A,B)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ka}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),P===null){const B="webgl2";if(P=bt(B,A),P===null)throw bt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,St,vt,Bt,Rt,R,S,X,st,ut,at,Ft,O,Z,xt,lt,gt,Ut,zt,Ct,Wt,kt,Kt,z;function yt(){dt=new Np(P),dt.init(),kt=new y0(P,dt),St=new Rp(P,dt,t,kt),vt=new v0(P,dt),St.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Bt=new Op(P),Rt=new n0,R=new _0(P,dt,vt,Rt,St,kt,Bt),S=new Lp(x),X=new Up(x),st=new Wu(P),Kt=new Ap(P,st),ut=new zp(P,st,Bt,Kt),at=new kp(P,ut,st,Bt),zt=new Bp(P,St,R),lt=new Pp(Rt),Ft=new e0(x,S,X,dt,St,Kt,lt),O=new C0(x,Rt),Z=new s0,xt=new h0(dt),Ut=new Tp(x,S,X,vt,at,d,l),gt=new m0(x,at,St),z=new R0(P,Bt,St,vt),Ct=new Cp(P,dt,Bt),Wt=new Fp(P,dt,Bt),Bt.programs=Ft.programs,x.capabilities=St,x.extensions=dt,x.properties=Rt,x.renderLists=Z,x.shadowMap=gt,x.state=vt,x.info=Bt}yt();const nt=new T0(x,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(Y,et,!1))},this.getSize=function(A){return A.set(Y,et)},this.setSize=function(A,B,K=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,et=B,e.width=Math.floor(A*$),e.height=Math.floor(B*$),K===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Y*$,et*$).floor()},this.setDrawingBufferSize=function(A,B,K){Y=A,et=B,$=K,e.width=Math.floor(A*K),e.height=Math.floor(B*K),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(q)},this.setViewport=function(A,B,K,J){A.isVector4?q.set(A.x,A.y,A.z,A.w):q.set(A,B,K,J),vt.viewport(E.copy(q).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,B,K,J){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,B,K,J),vt.scissor(V.copy(it).multiplyScalar($).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(A){vt.setScissorTest(Et=A)},this.setOpaqueSort=function(A){mt=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(A=!0,B=!0,K=!0){let J=0;if(A){let k=!1;if(I!==null){const wt=I.texture.format;k=wt===$a||wt===Ya||wt===qa}if(k){const wt=I.texture.type,Nt=wt===Zn||wt===Ai||wt===Bs||wt===as||wt===Va||wt===Wa,Ht=Ut.getClearColor(),Gt=Ut.getClearAlpha(),jt=Ht.r,Qt=Ht.g,Vt=Ht.b;Nt?(p[0]=jt,p[1]=Qt,p[2]=Vt,p[3]=Gt,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=jt,v[1]=Qt,v[2]=Vt,v[3]=Gt,P.clearBufferiv(P.COLOR,0,v))}else J|=P.COLOR_BUFFER_BIT}B&&(J|=P.DEPTH_BUFFER_BIT),K&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Z.dispose(),xt.dispose(),Rt.dispose(),S.dispose(),X.dispose(),at.dispose(),Kt.dispose(),z.dispose(),Ft.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$t),nt.removeEventListener("sessionend",me),Me.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Bt.autoReset,B=gt.enabled,K=gt.autoUpdate,J=gt.needsUpdate,k=gt.type;yt(),Bt.autoReset=A,gt.enabled=B,gt.autoUpdate=K,gt.needsUpdate=J,gt.type=k}function Lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){const B=A.target;B.removeEventListener("dispose",Zt),xe(B)}function xe(A){Oe(A),Rt.remove(A)}function Oe(A){const B=Rt.get(A).programs;B!==void 0&&(B.forEach(function(K){Ft.releaseProgram(K)}),A.isShaderMaterial&&Ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,K,J,k,wt){B===null&&(B=Ot);const Nt=k.isMesh&&k.matrixWorld.determinant()<0,Ht=pn(A,B,K,J,k);vt.setMaterial(J,Nt);let Gt=K.index,jt=1;if(J.wireframe===!0){if(Gt=ut.getWireframeAttribute(K),Gt===void 0)return;jt=2}const Qt=K.drawRange,Vt=K.attributes.position;let ae=Qt.start*jt,ye=(Qt.start+Qt.count)*jt;wt!==null&&(ae=Math.max(ae,wt.start*jt),ye=Math.min(ye,(wt.start+wt.count)*jt)),Gt!==null?(ae=Math.max(ae,0),ye=Math.min(ye,Gt.count)):Vt!=null&&(ae=Math.max(ae,0),ye=Math.min(ye,Vt.count));const Se=ye-ae;if(Se<0||Se===1/0)return;Kt.setup(k,J,Ht,K,Gt);let nn,he=Ct;if(Gt!==null&&(nn=st.get(Gt),he=Wt,he.setIndex(nn)),k.isMesh)J.wireframe===!0?(vt.setLineWidth(J.wireframeLinewidth*ot()),he.setMode(P.LINES)):he.setMode(P.TRIANGLES);else if(k.isLine){let Xt=J.linewidth;Xt===void 0&&(Xt=1),vt.setLineWidth(Xt*ot()),k.isLineSegments?he.setMode(P.LINES):k.isLineLoop?he.setMode(P.LINE_LOOP):he.setMode(P.LINE_STRIP)}else k.isPoints?he.setMode(P.POINTS):k.isSprite&&he.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)he.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))he.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Xt=k._multiDrawStarts,Bn=k._multiDrawCounts,ue=k._multiDrawCount,Mn=Gt?st.get(Gt).bytesPerElement:1,Di=Rt.get(J).currentProgram.getUniforms();for(let ln=0;ln<ue;ln++)Di.setValue(P,"_gl_DrawID",ln),he.render(Xt[ln]/Mn,Bn[ln])}else if(k.isInstancedMesh)he.renderInstances(ae,Se,k.count);else if(K.isInstancedBufferGeometry){const Xt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bn=Math.min(K.instanceCount,Xt);he.renderInstances(ae,Se,Bn)}else he.render(ae,Se)};function U(A,B,K){A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,ne(A,B,K),A.side=hi,A.needsUpdate=!0,ne(A,B,K),A.side=_n):ne(A,B,K)}this.compile=function(A,B,K=null){K===null&&(K=A),g=xt.get(K),g.init(B),y.push(g),K.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),A!==K&&A.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();const J=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const wt=k.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){const Ht=wt[Nt];U(Ht,K,k),J.add(Ht)}else U(wt,K,k),J.add(wt)}),y.pop(),g=null,J},this.compileAsync=function(A,B,K=null){const J=this.compile(A,B,K);return new Promise(k=>{function wt(){if(J.forEach(function(Nt){Rt.get(Nt).currentProgram.isReady()&&J.delete(Nt)}),J.size===0){k(A);return}setTimeout(wt,10)}dt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let j=null;function It(A){j&&j(A)}function $t(){Me.stop()}function me(){Me.start()}const Me=new dh;Me.setAnimationLoop(It),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(A){j=A,nt.setAnimationLoop(A),A===null?Me.stop():Me.start()},nt.addEventListener("sessionstart",$t),nt.addEventListener("sessionend",me),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(B),B=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,B,I),g=xt.get(A,y.length),g.init(B),y.push(g),ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(ht),Q=this.localClippingEnabled,D=lt.init(this.clippingPlanes,Q),m=Z.get(A,_.length),m.init(),_.push(m),nt.enabled===!0&&nt.isPresenting===!0){const wt=x.xr.getDepthSensingMesh();wt!==null&&Be(wt,B,-1/0,x.sortObjects)}Be(A,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(mt,ft),tt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,tt&&Ut.addToRenderList(m,A),this.info.render.frame++,D===!0&&lt.beginShadows();const K=g.state.shadowsArray;gt.render(K,A,B),D===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,k=m.transmissive;if(g.setupLights(),B.isArrayCamera){const wt=B.cameras;if(k.length>0)for(let Nt=0,Ht=wt.length;Nt<Ht;Nt++){const Gt=wt[Nt];Pn(J,k,A,Gt)}tt&&Ut.render(A);for(let Nt=0,Ht=wt.length;Nt<Ht;Nt++){const Gt=wt[Nt];ge(m,A,Gt,Gt.viewport)}}else k.length>0&&Pn(J,k,A,B),tt&&Ut.render(A),ge(m,A,B);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(x,A,B),Kt.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(g=y[y.length-1],D===!0&&lt.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Be(A,B,K,J){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||G.intersectsSprite(A)){J&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ht);const Nt=at.update(A),Ht=A.material;Ht.visible&&m.push(A,Nt,Ht,K,Tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||G.intersectsObject(A))){const Nt=at.update(A),Ht=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Tt.copy(Nt.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(ht)),Array.isArray(Ht)){const Gt=Nt.groups;for(let jt=0,Qt=Gt.length;jt<Qt;jt++){const Vt=Gt[jt],ae=Ht[Vt.materialIndex];ae&&ae.visible&&m.push(A,Nt,ae,K,Tt.z,Vt)}}else Ht.visible&&m.push(A,Nt,Ht,K,Tt.z,null)}}const wt=A.children;for(let Nt=0,Ht=wt.length;Nt<Ht;Nt++)Be(wt[Nt],B,K,J)}function ge(A,B,K,J){const k=A.opaque,wt=A.transmissive,Nt=A.transparent;g.setupLightsView(K),D===!0&&lt.setGlobalState(x.clippingPlanes,K),J&&vt.viewport(E.copy(J)),k.length>0&&Ln(k,B,K),wt.length>0&&Ln(wt,B,K),Nt.length>0&&Ln(Nt,B,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Pn(A,B,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new an(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Nn:Zn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const wt=g.state.transmissionRenderTarget[J.id],Nt=J.viewport||E;wt.setSize(Nt.z,Nt.w);const Ht=x.getRenderTarget();x.setRenderTarget(wt),x.getClearColor(H),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Ut.render(K);const Gt=x.toneMapping;x.toneMapping=ci;const jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),D===!0&&lt.setGlobalState(x.clippingPlanes,J),Ln(A,K,J),R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Vt=0,ae=B.length;Vt<ae;Vt++){const ye=B[Vt],Se=ye.object,nn=ye.geometry,he=ye.material,Xt=ye.group;if(he.side===_n&&Se.layers.test(J.layers)){const Bn=he.side;he.side=en,he.needsUpdate=!0,Jt(Se,K,J,nn,he,Xt),he.side=Bn,he.needsUpdate=!0,Qt=!0}}Qt===!0&&(R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt))}x.setRenderTarget(Ht),x.setClearColor(H,F),jt!==void 0&&(J.viewport=jt),x.toneMapping=Gt}function Ln(A,B,K){const J=B.isScene===!0?B.overrideMaterial:null;for(let k=0,wt=A.length;k<wt;k++){const Nt=A[k],Ht=Nt.object,Gt=Nt.geometry,jt=J===null?Nt.material:J,Qt=Nt.group;Ht.layers.test(K.layers)&&Jt(Ht,B,K,Gt,jt,Qt)}}function Jt(A,B,K,J,k,wt){A.onBeforeRender(x,B,K,J,k,wt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(x,B,K,J,A,wt),k.transparent===!0&&k.side===_n&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,x.renderBufferDirect(K,B,J,k,A,wt),k.side=hi,k.needsUpdate=!0,x.renderBufferDirect(K,B,J,k,A,wt),k.side=_n):x.renderBufferDirect(K,B,J,k,A,wt),A.onAfterRender(x,B,K,J,k,wt)}function ne(A,B,K){B.isScene!==!0&&(B=Ot);const J=Rt.get(A),k=g.state.lights,wt=g.state.shadowsArray,Nt=k.state.version,Ht=Ft.getParameters(A,k.state,wt,B,K),Gt=Ft.getProgramCacheKey(Ht);let jt=J.programs;J.environment=A.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(A.isMeshStandardMaterial?X:S).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",Zt),jt=new Map,J.programs=jt);let Qt=jt.get(Gt);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===Nt)return Ce(A,Ht),Qt}else Ht.uniforms=Ft.getUniforms(A),A.onBeforeCompile(Ht,x),Qt=Ft.acquireProgram(Ht,Gt),jt.set(Gt,Qt),J.uniforms=Ht.uniforms;const Vt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=lt.uniform),Ce(A,Ht),J.needsLights=Js(A),J.lightsStateVersion=Nt,J.needsLights&&(Vt.ambientLightColor.value=k.state.ambient,Vt.lightProbe.value=k.state.probe,Vt.directionalLights.value=k.state.directional,Vt.directionalLightShadows.value=k.state.directionalShadow,Vt.spotLights.value=k.state.spot,Vt.spotLightShadows.value=k.state.spotShadow,Vt.rectAreaLights.value=k.state.rectArea,Vt.ltc_1.value=k.state.rectAreaLTC1,Vt.ltc_2.value=k.state.rectAreaLTC2,Vt.pointLights.value=k.state.point,Vt.pointLightShadows.value=k.state.pointShadow,Vt.hemisphereLights.value=k.state.hemi,Vt.directionalShadowMap.value=k.state.directionalShadowMap,Vt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Vt.spotShadowMap.value=k.state.spotShadowMap,Vt.spotLightMatrix.value=k.state.spotLightMatrix,Vt.spotLightMap.value=k.state.spotLightMap,Vt.pointShadowMap.value=k.state.pointShadowMap,Vt.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function be(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Or.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ce(A,B){const K=Rt.get(A);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function pn(A,B,K,J,k){B.isScene!==!0&&(B=Ot),R.resetTextureUnits();const wt=B.fog,Nt=J.isMeshStandardMaterial?B.environment:null,Ht=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,Gt=(J.isMeshStandardMaterial?X:S).get(J.envMap||Nt),jt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Vt=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,ye=!!K.morphAttributes.color;let Se=ci;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=x.toneMapping);const nn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,he=nn!==void 0?nn.length:0,Xt=Rt.get(J),Bn=g.state.lights;if(D===!0&&(Q===!0||A!==M)){const mn=A===M&&J.id===w;lt.setState(J,A,mn)}let ue=!1;J.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Bn.state.version||Xt.outputColorSpace!==Ht||k.isBatchedMesh&&Xt.batching===!1||!k.isBatchedMesh&&Xt.batching===!0||k.isBatchedMesh&&Xt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Xt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Xt.instancing===!1||!k.isInstancedMesh&&Xt.instancing===!0||k.isSkinnedMesh&&Xt.skinning===!1||!k.isSkinnedMesh&&Xt.skinning===!0||k.isInstancedMesh&&Xt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Xt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Xt.instancingMorph===!1&&k.morphTexture!==null||Xt.envMap!==Gt||J.fog===!0&&Xt.fog!==wt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==Qt||Xt.morphTargets!==Vt||Xt.morphNormals!==ae||Xt.morphColors!==ye||Xt.toneMapping!==Se||Xt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Xt.__version=J.version);let Mn=Xt.currentProgram;ue===!0&&(Mn=ne(J,B,k));let Di=!1,ln=!1,gs=!1;const we=Mn.getUniforms(),In=Xt.uniforms;if(vt.useProgram(Mn.program)&&(Di=!0,ln=!0,gs=!0),J.id!==w&&(w=J.id,ln=!0),Di||M!==A){vt.buffers.depth.getReversed()?(W.copy(A.projectionMatrix),yu(W),Mu(W),we.setValue(P,"projectionMatrix",W)):we.setValue(P,"projectionMatrix",A.projectionMatrix),we.setValue(P,"viewMatrix",A.matrixWorldInverse);const Qn=we.map.cameraPosition;Qn!==void 0&&Qn.setValue(P,_t.setFromMatrixPosition(A.matrixWorld)),St.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&we.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ln=!0,gs=!0)}if(k.isSkinnedMesh){we.setOptional(P,k,"bindMatrix"),we.setOptional(P,k,"bindMatrixInverse");const mn=k.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),we.setValue(P,"boneTexture",mn.boneTexture,R))}k.isBatchedMesh&&(we.setOptional(P,k,"batchingTexture"),we.setValue(P,"batchingTexture",k._matricesTexture,R),we.setOptional(P,k,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",k._indirectTexture,R),we.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",k._colorsTexture,R));const vs=K.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&zt.update(k,K,Mn),(ln||Xt.receiveShadow!==k.receiveShadow)&&(Xt.receiveShadow=k.receiveShadow,we.setValue(P,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(In.envMap.value=Gt,In.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(In.envMapIntensity.value=B.environmentIntensity),ln&&(we.setValue(P,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&fi(In,gs),wt&&J.fog===!0&&O.refreshFogUniforms(In,wt),O.refreshMaterialUniforms(In,J,$,et,g.state.transmissionRenderTarget[A.id]),Or.upload(P,be(Xt),In,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Or.upload(P,be(Xt),In,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&we.setValue(P,"center",k.center),we.setValue(P,"modelViewMatrix",k.modelViewMatrix),we.setValue(P,"normalMatrix",k.normalMatrix),we.setValue(P,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const mn=J.uniformsGroups;for(let Qn=0,ti=mn.length;Qn<ti;Qn++){const ul=mn[Qn];z.update(ul,Mn),z.bind(ul,Mn)}}return Mn}function fi(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Js(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,B,K){Rt.get(A.texture).__webglTexture=B,Rt.get(A.depthTexture).__webglTexture=K;const J=Rt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const K=Rt.get(A);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,K=0){I=A,b=B,C=K;let J=!0,k=null,wt=!1,Nt=!1;if(A){const Gt=Rt.get(A);if(Gt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(Gt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Gt.__hasExternalTextures)R.rebindTextures(A,Rt.get(A.texture).__webglTexture,Rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Vt=A.depthTexture;if(Gt.__boundDepthTexture!==Vt){if(Vt!==null&&Rt.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Nt=!0);const Qt=Rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[B])?k=Qt[B][K]:k=Qt[B],wt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?k=Rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?k=Qt[K]:k=Qt,E.copy(A.viewport),V.copy(A.scissor),N=A.scissorTest}else E.copy(q).multiplyScalar($).floor(),V.copy(it).multiplyScalar($).floor(),N=Et;if(vt.bindFramebuffer(P.FRAMEBUFFER,k)&&J&&vt.drawBuffers(A,k),vt.viewport(E),vt.scissor(V),vt.setScissorTest(N),wt){const Gt=Rt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Gt.__webglTexture,K)}else if(Nt){const Gt=Rt.get(A.texture),jt=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,K||0,jt)}w=-1},this.readRenderTargetPixels=function(A,B,K,J,k,wt,Nt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){vt.bindFramebuffer(P.FRAMEBUFFER,Ht);try{const Gt=A.texture,jt=Gt.format,Qt=Gt.type;if(!St.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-J&&K>=0&&K<=A.height-k&&P.readPixels(B,K,J,k,kt.convert(jt),kt.convert(Qt),wt)}finally{const Gt=I!==null?Rt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,B,K,J,k,wt,Nt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){const Gt=A.texture,jt=Gt.format,Qt=Gt.type;if(!St.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-J&&K>=0&&K<=A.height-k){vt.bindFramebuffer(P.FRAMEBUFFER,Ht);const Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,wt.byteLength,P.STREAM_READ),P.readPixels(B,K,J,k,kt.convert(jt),kt.convert(Qt),0);const ae=I!==null?Rt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,ae);const ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _u(P,ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,wt),P.deleteBuffer(Vt),P.deleteSync(ye),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,K=0){A.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-K),k=Math.floor(A.image.width*J),wt=Math.floor(A.image.height*J),Nt=B!==null?B.x:0,Ht=B!==null?B.y:0;R.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Nt,Ht,k,wt),vt.unbindTexture()},this.copyTextureToTexture=function(A,B,K=null,J=null,k=0){A.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],B=arguments[2],k=arguments[3]||0,K=null);let wt,Nt,Ht,Gt,jt,Qt,Vt,ae,ye;const Se=A.isCompressedTexture?A.mipmaps[k]:A.image;K!==null?(wt=K.max.x-K.min.x,Nt=K.max.y-K.min.y,Ht=K.isBox3?K.max.z-K.min.z:1,Gt=K.min.x,jt=K.min.y,Qt=K.isBox3?K.min.z:0):(wt=Se.width,Nt=Se.height,Ht=Se.depth||1,Gt=0,jt=0,Qt=0),J!==null?(Vt=J.x,ae=J.y,ye=J.z):(Vt=0,ae=0,ye=0);const nn=kt.convert(B.format),he=kt.convert(B.type);let Xt;B.isData3DTexture?(R.setTexture3D(B,0),Xt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Xt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const Bn=P.getParameter(P.UNPACK_ROW_LENGTH),ue=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=P.getParameter(P.UNPACK_SKIP_PIXELS),Di=P.getParameter(P.UNPACK_SKIP_ROWS),ln=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qt);const gs=A.isDataArrayTexture||A.isData3DTexture,we=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const In=Rt.get(A),vs=Rt.get(B),mn=Rt.get(In.__renderTarget),Qn=Rt.get(vs.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Ht;ti++)gs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(A).__webglTexture,k,Qt+ti),A.isDepthTexture?(we&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(B).__webglTexture,k,ye+ti),P.blitFramebuffer(Gt,jt,wt,Nt,Vt,ae,wt,Nt,P.DEPTH_BUFFER_BIT,P.NEAREST)):we?P.copyTexSubImage3D(Xt,k,Vt,ae,ye+ti,Gt,jt,wt,Nt):P.copyTexSubImage2D(Xt,k,Vt,ae,ye+ti,Gt,jt,wt,Nt);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else we?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Xt,k,Vt,ae,ye,wt,Nt,Ht,nn,he,Se.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Xt,k,Vt,ae,ye,wt,Nt,Ht,nn,Se.data):P.texSubImage3D(Xt,k,Vt,ae,ye,wt,Nt,Ht,nn,he,Se):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Vt,ae,wt,Nt,nn,he,Se.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Vt,ae,Se.width,Se.height,nn,Se.data):P.texSubImage2D(P.TEXTURE_2D,k,Vt,ae,wt,Nt,nn,he,Se);P.pixelStorei(P.UNPACK_ROW_LENGTH,Bn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Di),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ln),k===0&&B.generateMipmaps&&P.generateMipmap(Xt),vt.unbindTexture()},this.copyTextureToTexture3D=function(A,B,K=null,J=null,k=0){return A.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,A=arguments[2],B=arguments[3],k=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,K,J,k)},this.initRenderTarget=function(A){Rt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){b=0,C=0,I=null,vt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class tl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _h extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class L0 extends Ze{constructor(t=null,e=1,n=1,i,r,o,a,l,c=fn,h=fn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cc extends ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new ce,hc=new ce,yr=[],uc=new Ri,I0=new ce,ws=new Dt,bs=new Pi;class Zi extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,I0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),uc.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),bs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$i),hc.multiplyMatrices(n,$i),ws.matrixWorld=hc,ws.raycast(t,yr);for(let o=0,a=yr.length;o<a;o++){const l=yr[o];l.instanceId=r,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new L0(new Float32Array(i*this.count),i,this.count,Xa,Un));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class D0 extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new L,Xr=new L,fc=new ce,Es=new ja,Mr=new Pi,Fo=new L,dc=new L;class U0 extends We{constructor(t=new _e,e=new D0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Wr.fromBufferAttribute(e,i-1),Xr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;fc.copy(i).invert(),Es.copy(t.ray).applyMatrix4(fc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=h.getX(v),_=h.getX(v+1),y=Sr(this,t,Es,l,g,_);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),g=Sr(this,t,Es,l,v,m);g&&e.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=Sr(this,t,Es,l,v,v+1);g&&e.push(g)}if(this.isLineLoop){const v=Sr(this,t,Es,l,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Sr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Wr.fromBufferAttribute(o,i),Xr.fromBufferAttribute(o,r),e.distanceSqToSegment(Wr,Xr,Fo,dc)>n)return;Fo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Fo);if(!(l<t.near||l>t.far))return{distance:l,point:dc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const pc=new L,mc=new L;class N0 extends U0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)pc.fromBufferAttribute(e,i),mc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pc.distanceTo(mc);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z0 extends Li{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gc=new ce,Ia=new ja,wr=new Pi,br=new L;class yh extends We{constructor(t=new _e,e=new z0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;gc.copy(i).invert(),Ia.copy(t.ray).applyMatrix4(gc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const m=c.getX(p);br.fromBufferAttribute(u,m),vc(br,m,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)br.fromBufferAttribute(u,p),vc(br,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function vc(s,t,e,n,i,r,o){const a=Ia.distanceSqToPoint(s);if(a<e){const l=new L;Ia.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class eo extends Ze{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new rt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],o=[],a=new L,l=new ce;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ke(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class el extends On{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class F0 extends el{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function nl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Er=new L,Oo=new nl,Bo=new nl,ko=new nl;class O0 extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Er.subVectors(i[0],i[1]).add(i[0]),c=Er);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Er.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Er),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Oo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),Bo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),ko.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Bo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ko.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Oo.calc(l),Bo.calc(l),ko.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function B0(s,t){const e=1-s;return e*e*t}function k0(s,t){return 2*(1-s)*s*t}function H0(s,t){return s*s*t}function Is(s,t,e,n){return B0(s,t)+k0(s,e)+H0(s,n)}function G0(s,t){const e=1-s;return e*e*e*t}function V0(s,t){const e=1-s;return 3*e*e*s*t}function W0(s,t){return 3*(1-s)*s*s*t}function X0(s,t){return s*s*s*t}function Ds(s,t,e,n,i){return G0(s,t)+V0(s,e)+W0(s,n)+X0(s,i)}class Mh extends On{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,i.x,r.x,o.x,a.x),Ds(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class q0 extends On{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ds(t,i.x,r.x,o.x,a.x),Ds(t,i.y,r.y,o.y,a.y),Ds(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sh extends On{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y0 extends On{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends On{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Is(t,i.x,r.x,o.x),Is(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $0 extends On{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Is(t,i.x,r.x,o.x),Is(t,i.y,r.y,o.y),Is(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(xc(a,l.x,c.x,h.x,u.x),xc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Da=Object.freeze({__proto__:null,ArcCurve:F0,CatmullRomCurve3:O0,CubicBezierCurve:Mh,CubicBezierCurve3:q0,EllipseCurve:el,LineCurve:Sh,LineCurve3:Y0,QuadraticBezierCurve:wh,QuadraticBezierCurve3:$0,SplineCurve:bh});class j0 extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Da[i.type]().fromJSON(i))}return this}}class qr extends j0{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sh(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new wh(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Mh(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new el(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class il extends _e{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ke(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,f=new rt,d=new L,p=new L,v=new L;let m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){const y=n+_*h*i,x=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*T,o.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),a.push(f.x,f.y);const C=l[3*b+0]*x,I=l[3*b+1],w=l[3*b+0]*T;c.push(C,I,w)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,T=x,b=x+t.length,C=x+t.length+1,I=x+1;r.push(T,b,I),r.push(C,I,b)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.points,t.segments,t.phiStart,t.phiLength)}}class vn extends il{constructor(t=1,e=1,n=4,i=8){const r=new qr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new vn(t.radius,t.length,t.capSegments,t.radialSegments)}}class no extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new no(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class le extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],m=n/2;let g=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function _(){const x=new L,T=new L;let b=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const w=[],M=I/r,E=M*(e-t)+t;for(let V=0;V<=i;V++){const N=V/i,H=N*l+a,F=Math.sin(H),Y=Math.cos(H);T.x=E*F,T.y=-M*n+m,T.z=E*Y,u.push(T.x,T.y,T.z),x.set(F,C,Y).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-M),w.push(p++)}v.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){const M=v[w][I],E=v[w+1][I],V=v[w+1][I+1],N=v[w][I+1];(t>0||w!==0)&&(h.push(M,E,N),b+=3),(e>0||w!==r-1)&&(h.push(E,V,N),b+=3)}c.addGroup(g,b,0),g+=b}function y(x){const T=p,b=new rt,C=new L;let I=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),p++;const E=p;for(let V=0;V<=i;V++){const H=V/i*l+a,F=Math.cos(H),Y=Math.sin(H);C.x=w*Y,C.y=m*M,C.z=w*F,u.push(C.x,C.y,C.z),f.push(0,M,0),b.x=F*.5+.5,b.y=Y*.5*M+.5,d.push(b.x,b.y),p++}for(let V=0;V<i;V++){const N=T+V,H=E+V;x===!0?h.push(H,H+1,N):h.push(H+1,H,N),I+=3}c.addGroup(g,I,x===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dn extends le{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sl extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new L,x=new L,T=new L;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],x),d(e[b+2],T),l(y,x,T,_)}function l(_,y,x,T){const b=T+1,C=[];for(let I=0;I<=b;I++){C[I]=[];const w=_.clone().lerp(x,I/b),M=y.clone().lerp(x,I/b),E=b-I;for(let V=0;V<=E;V++)V===0&&I===b?C[I][V]=w:C[I][V]=w.clone().lerp(M,V/E)}for(let I=0;I<b;I++)for(let w=0;w<2*(b-I)-1;w++){const M=Math.floor(w/2);w%2===0?(f(C[I][M+1]),f(C[I+1][M]),f(C[I][M])):(f(C[I][M+1]),f(C[I+1][M+1]),f(C[I+1][M]))}}function c(_){const y=new L;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(x,1-T)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){const y=o[_+0],x=o[_+2],T=o[_+4],b=Math.max(y,x,T),C=Math.min(y,x,T);b>.9&&C<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function p(){const _=new L,y=new L,x=new L,T=new L,b=new rt,C=new rt,I=new rt;for(let w=0,M=0;w<r.length;w+=9,M+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),b.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),T.copy(_).add(y).add(x).divideScalar(3);const E=m(T);v(b,M+0,_,E),v(C,M+2,y,E),v(I,M+4,x,E)}}function v(_,y,x,T){T<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.vertices,t.indices,t.radius,t.details)}}class Ks extends qr{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new qr().fromJSON(i))}return this}}const K0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Eh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=eg(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Gs(r,o,e,a,l,d,0),o}};function Eh(s,t,e,n,i){let r,o;if(i===fg(s,t,e,n)>0)for(r=t;r<e;r+=n)o=_c(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=_c(r,s[r],s[r+1],o);return o&&io(o,o.next)&&(Ws(o),o=o.next),o}function Ci(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(io(e,e.next)||Te(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&og(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?J0(s,n,i,r):Z0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ws(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Q0(Ci(s),t,e),Gs(s,t,e,n,i,r,2)):o===2&&tg(s,t,e,n,i,r):Gs(Ci(s),t,e,n,i,r,1);break}}}function Z0(s){const t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Qi(i,a,r,l,o,c,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function J0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,g=Ua(d,p,t,e,n),_=Ua(v,m,t,e,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Qi(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&Qi(a,h,l,u,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Qi(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&Qi(a,h,l,u,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Q0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!io(i,r)&&Th(i,n,n.next,r)&&Vs(i,r)&&Vs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ws(n),Ws(n.next),n=s=r),n=n.next}while(n!==s);return Ci(n)}function tg(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cg(o,a)){let l=Ah(o,a);o=Ci(o,o.next),l=Ci(l,l.next),Gs(o,t,e,n,i,r,0),Gs(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function eg(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Eh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(lg(c));for(i.sort(ng),r=0;r<i.length;r++)e=ig(i[r],e);return e}function ng(s,t){return s.x-t.x}function ig(s,t){const e=sg(s,t);if(!e)return t;const n=Ah(e,s);return Ci(n,n.next),Ci(e,e.next)}function sg(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Qi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Vs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&rg(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function rg(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function og(s,t,e,n){let i=s;do i.z===0&&(i.z=Ua(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ag(i)}function ag(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Ua(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function lg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function cg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!hg(s,t)&&(Vs(s,t)&&Vs(t,s)&&ug(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||io(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function io(s,t){return s.x===t.x&&s.y===t.y}function Th(s,t,e,n){const i=Ar(Te(s,t,e)),r=Ar(Te(s,t,n)),o=Ar(Te(e,n,s)),a=Ar(Te(e,n,t));return!!(i!==r&&o!==a||i===0&&Tr(s,e,t)||r===0&&Tr(s,n,t)||o===0&&Tr(e,s,n)||a===0&&Tr(e,t,n))}function Tr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ar(s){return s>0?1:s<0?-1:0}function hg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Th(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vs(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function ug(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ah(s,t){const e=new Na(s.i,s.x,s.y),n=new Na(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _c(s,t,e,n){const i=new Na(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ws(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Na(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fg(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Rn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Rn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];yc(t),Mc(n,t);let o=t.length;e.forEach(yc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Mc(n,e[l]);const a=K0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function yc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Mc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class so extends _e{constructor(t=new Ks([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Yt(i,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:dg;let y,x=!1,T,b,C,I;g&&(y=g.getSpacedPoints(h),x=!0,f=!1,T=g.computeFrenetFrames(h,!1),b=new L,C=new L,I=new L),f||(m=0,d=0,p=0,v=0);const w=a.extractPoints(c);let M=w.shape;const E=w.holes;if(!Rn.isClockWise(M)){M=M.reverse();for(let tt=0,ot=E.length;tt<ot;tt++){const P=E[tt];Rn.isClockWise(P)&&(E[tt]=P.reverse())}}const N=Rn.triangulateShape(M,E),H=M;for(let tt=0,ot=E.length;tt<ot;tt++){const P=E[tt];M=M.concat(P)}function F(tt,ot,P){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,P)}const Y=M.length,et=N.length;function $(tt,ot,P){let bt,dt,St;const vt=tt.x-ot.x,Bt=tt.y-ot.y,Rt=P.x-tt.x,R=P.y-tt.y,S=vt*vt+Bt*Bt,X=vt*R-Bt*Rt;if(Math.abs(X)>Number.EPSILON){const st=Math.sqrt(S),ut=Math.sqrt(Rt*Rt+R*R),at=ot.x-Bt/st,Ft=ot.y+vt/st,O=P.x-R/ut,Z=P.y+Rt/ut,xt=((O-at)*R-(Z-Ft)*Rt)/(vt*R-Bt*Rt);bt=at+vt*xt-tt.x,dt=Ft+Bt*xt-tt.y;const lt=bt*bt+dt*dt;if(lt<=2)return new rt(bt,dt);St=Math.sqrt(lt/2)}else{let st=!1;vt>Number.EPSILON?Rt>Number.EPSILON&&(st=!0):vt<-Number.EPSILON?Rt<-Number.EPSILON&&(st=!0):Math.sign(Bt)===Math.sign(R)&&(st=!0),st?(bt=-Bt,dt=vt,St=Math.sqrt(S)):(bt=vt,dt=Bt,St=Math.sqrt(S/2))}return new rt(bt/St,dt/St)}const mt=[];for(let tt=0,ot=H.length,P=ot-1,bt=tt+1;tt<ot;tt++,P++,bt++)P===ot&&(P=0),bt===ot&&(bt=0),mt[tt]=$(H[tt],H[P],H[bt]);const ft=[];let q,it=mt.concat();for(let tt=0,ot=E.length;tt<ot;tt++){const P=E[tt];q=[];for(let bt=0,dt=P.length,St=dt-1,vt=bt+1;bt<dt;bt++,St++,vt++)St===dt&&(St=0),vt===dt&&(vt=0),q[bt]=$(P[bt],P[St],P[vt]);ft.push(q),it=it.concat(q)}for(let tt=0;tt<m;tt++){const ot=tt/m,P=d*Math.cos(ot*Math.PI/2),bt=p*Math.sin(ot*Math.PI/2)+v;for(let dt=0,St=H.length;dt<St;dt++){const vt=F(H[dt],mt[dt],bt);W(vt.x,vt.y,-P)}for(let dt=0,St=E.length;dt<St;dt++){const vt=E[dt];q=ft[dt];for(let Bt=0,Rt=vt.length;Bt<Rt;Bt++){const R=F(vt[Bt],q[Bt],bt);W(R.x,R.y,-P)}}}const Et=p+v;for(let tt=0;tt<Y;tt++){const ot=f?F(M[tt],it[tt],Et):M[tt];x?(C.copy(T.normals[0]).multiplyScalar(ot.x),b.copy(T.binormals[0]).multiplyScalar(ot.y),I.copy(y[0]).add(C).add(b),W(I.x,I.y,I.z)):W(ot.x,ot.y,0)}for(let tt=1;tt<=h;tt++)for(let ot=0;ot<Y;ot++){const P=f?F(M[ot],it[ot],Et):M[ot];x?(C.copy(T.normals[tt]).multiplyScalar(P.x),b.copy(T.binormals[tt]).multiplyScalar(P.y),I.copy(y[tt]).add(C).add(b),W(I.x,I.y,I.z)):W(P.x,P.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const ot=tt/m,P=d*Math.cos(ot*Math.PI/2),bt=p*Math.sin(ot*Math.PI/2)+v;for(let dt=0,St=H.length;dt<St;dt++){const vt=F(H[dt],mt[dt],bt);W(vt.x,vt.y,u+P)}for(let dt=0,St=E.length;dt<St;dt++){const vt=E[dt];q=ft[dt];for(let Bt=0,Rt=vt.length;Bt<Rt;Bt++){const R=F(vt[Bt],q[Bt],bt);x?W(R.x,R.y+y[h-1].y,y[h-1].x+P):W(R.x,R.y,u+P)}}}G(),D();function G(){const tt=i.length/3;if(f){let ot=0,P=Y*ot;for(let bt=0;bt<et;bt++){const dt=N[bt];ht(dt[2]+P,dt[1]+P,dt[0]+P)}ot=h+m*2,P=Y*ot;for(let bt=0;bt<et;bt++){const dt=N[bt];ht(dt[0]+P,dt[1]+P,dt[2]+P)}}else{for(let ot=0;ot<et;ot++){const P=N[ot];ht(P[2],P[1],P[0])}for(let ot=0;ot<et;ot++){const P=N[ot];ht(P[0]+Y*h,P[1]+Y*h,P[2]+Y*h)}}n.addGroup(tt,i.length/3-tt,0)}function D(){const tt=i.length/3;let ot=0;Q(H,ot),ot+=H.length;for(let P=0,bt=E.length;P<bt;P++){const dt=E[P];Q(dt,ot),ot+=dt.length}n.addGroup(tt,i.length/3-tt,1)}function Q(tt,ot){let P=tt.length;for(;--P>=0;){const bt=P;let dt=P-1;dt<0&&(dt=tt.length-1);for(let St=0,vt=h+m*2;St<vt;St++){const Bt=Y*St,Rt=Y*(St+1),R=ot+bt+Bt,S=ot+dt+Bt,X=ot+dt+Rt,st=ot+bt+Rt;_t(R,S,X,st)}}}function W(tt,ot,P){l.push(tt),l.push(ot),l.push(P)}function ht(tt,ot,P){Tt(tt),Tt(ot),Tt(P);const bt=i.length/3,dt=_.generateTopUV(n,i,bt-3,bt-2,bt-1);Ot(dt[0]),Ot(dt[1]),Ot(dt[2])}function _t(tt,ot,P,bt){Tt(tt),Tt(ot),Tt(bt),Tt(ot),Tt(P),Tt(bt);const dt=i.length/3,St=_.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Ot(St[0]),Ot(St[1]),Ot(St[3]),Ot(St[1]),Ot(St[2]),Ot(St[3])}function Tt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function Ot(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Da[i.type]().fromJSON(i)),new so(n,t.options)}}const dg={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-p),new rt(v,1-g)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-p),new rt(m,1-g)]}};function pg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zs extends sl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zs(t.radius,t.detail)}}class rl extends _e{constructor(t=new Ks([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(i,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const p=f.holes;Rn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const _=p[m];Rn.isClockWise(_)===!0&&(p[m]=_.reverse())}const v=Rn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){const _=d[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){const _=v[m],y=_[0]+u,x=_[1]+u,T=_[2]+u;n.push(y,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return mg(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new rl(n,t.curveSegments)}}function mg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Pe extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],y=g/n;let x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(b+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const y=h[g][_+1],x=h[g][_],T=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&d.push(y,x,b),(g!==n-1||l<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jn extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,m=(i+1)*(d-1)+p-1,g=(i+1)*(d-1)+p,_=(i+1)*d+p;o.push(v,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ol extends _e{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);const a=[],l=[],c=[],h=[],u=new L,f=new L,d=new L,p=new L,v=new L,m=new L,g=new L;for(let y=0;y<=n;++y){const x=y/n*r*Math.PI*2;_(x,r,o,t,d),_(x+.01,r,o,t,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let T=0;T<=i;++T){const b=T/i*Math.PI*2,C=-e*Math.cos(b),I=e*Math.sin(b);u.x=d.x+(C*g.x+I*v.x),u.y=d.y+(C*g.y+I*v.y),u.z=d.z+(C*g.z+I*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(T/i)}}for(let y=1;y<=n;y++)for(let x=1;x<=i;x++){const T=(i+1)*(y-1)+(x-1),b=(i+1)*y+(x-1),C=(i+1)*y+x,I=(i+1)*(y-1)+x;a.push(T,b,I),a.push(b,C,I)}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2));function _(y,x,T,b,C){const I=Math.cos(y),w=Math.sin(y),M=T/x*y,E=Math.cos(M);C.x=b*(2+E)*.5*I,C.y=b*(2+E)*w*.5,C.z=b*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class gg extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class se extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Sc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class vg{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const xg=new vg;class al{constructor(t){this.manager=t!==void 0?t:xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}al.DEFAULT_MATERIAL_NAME="__DEFAULT";class _g extends al{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Sc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=ks("img");function l(){h(),Sc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class yg extends al{constructor(t){super(t)}load(t,e,n,i){const r=new Ze,o=new _g(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ll extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mg extends ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ho=new ce,wc=new L,bc=new L;class Ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(wc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ec=new ce,Ts=new L,Go=new L;class Sg extends Ch{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ts),Go.copy(n.position),Go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Go),n.updateMatrixWorld(),i.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Ec.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class wg extends ll{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bg extends Ch{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eg extends ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new bg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Tc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Tc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ka}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ka);const Ph={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Tg=new js(-1,1,1,-1,0,1);class Ag extends _e{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const Cg=new Ag;class cl{constructor(t){this._mesh=new Dt(Cg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rg extends ms{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new cl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ac extends ms{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Pg extends ms{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Lg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rg(Ph),this.copyPass.material.blending=jn,this.clock=new Rh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ac!==void 0&&(o instanceof Ac?n=!0:o instanceof Pg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ig extends ms{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Dg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class hs extends ms{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,o,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new an(r,o,{type:Nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new an(r,o,{type:Nn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Dg;this.highPassUniforms=Hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ph;this.copyUniforms=Hs.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Os,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new Ii,this.fsQuad=new cl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=hs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=hs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}hs.BlurDirectionX=new rt(1,0);hs.BlurDirectionY=new rt(0,1);const Ug={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ng extends ms{constructor(){super();const t=Ug;this.uniforms=Hs.clone(t.uniforms),this.material=new gg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const je=(s,t,e)=>s<t?t:s>e?e:s,zg=(s,t,e)=>s+(t-s)*e,_i=(s,t,e)=>{const n=je((e-s)/(t-s),0,1);return n*n*(3-2*n)},Ae=(s,t,e,n)=>zg(s,t,1-Math.exp(-e*n)),Lh=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},za=(s,t,e,n)=>s+Lh(t-s)*(1-Math.exp(-e*n));function Yr(s,t){let e=Math.imul(s*73856093^t*19349663,2654435761);return e^=e>>>15,(e>>>0)/4294967296}function $r(s){return s=Math.imul(s^s>>>16,73244475),s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}function Ne(s){const t=new Array(s.length/2);for(let e=0,n=0;e<s.length;e+=2,n++)t[n]=[s[e]/10,s[e+1]/10];return t}function Fe(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const o=e[i][0],a=e[i][1],l=e[r][0],c=e[r][1];a>t!=c>t&&s<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}function jr(s){let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=(s[n][0]+s[e][0])*(s[n][1]-s[e][1]);return t/2}function Ge(s){let t=0,e=0,n=0;for(let i=0,r=s.length-1;i<s.length;r=i++){const o=s[r][0]*s[i][1]-s[i][0]*s[r][1];t+=o,e+=(s[r][0]+s[i][0])*o,n+=(s[r][1]+s[i][1])*o}if(Math.abs(t)<1e-6){let i=0,r=0;for(const o of s)i+=o[0],r+=o[1];return[i/s.length,r/s.length]}return[e/(3*t),n/(3*t)]}function ro(s){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(const[r,o]of s)r<t&&(t=r),r>n&&(n=r),o<e&&(e=o),o>i&&(i=o);return{x0:t,z0:e,x1:n,z1:i}}function hl(s,t,e,n,i,r){const o=i-e,a=r-n,l=o*o+a*a;let c=l>0?((s-e)*o+(t-n)*a)/l:0;c=c<0?0:c>1?1:c;const h=e+o*c,u=n+a*c;return[h,u,(s-h)*(s-h)+(t-u)*(t-u)]}function Fg(s,t,e){let n=1/0;for(let i=0,r=e.length-1;i<e.length;r=i++){const o=hl(s,t,e[r][0],e[r][1],e[i][0],e[i][1])[2];o<n&&(n=o)}return Math.sqrt(n)}function Xs(s){const t=Og(s);let e=null;for(let h=0;h<t.length;h++){const u=t[h],f=t[(h+1)%t.length],d=Math.atan2(f[1]-u[1],f[0]-u[0]),p=Math.cos(d),v=Math.sin(d);let m=1/0,g=-1/0,_=1/0,y=-1/0;for(const T of t){const b=T[0]*p+T[1]*v,C=-T[0]*v+T[1]*p;b<m&&(m=b),b>g&&(g=b),C<_&&(_=C),C>y&&(y=C)}const x=(g-m)*(y-_);(!e||x<e.area)&&(e={area:x,ang:d,c:p,s:v,u0:m,u1:g,v0:_,v1:y})}if(!e)return null;const{c:n,s:i,u0:r,u1:o,v0:a,v1:l}=e,c=(h,u)=>[h*n-u*i,h*i+u*n];return{...e,len:o-r,wid:l-a,center:c((r+o)/2,(a+l)/2),toW:c}}function Og(s){const t=s.slice().sort((r,o)=>r[0]-o[0]||r[1]-o[1]);if(t.length<3)return t;const e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(const r of t){for(;n.length>=2&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}const i=[];for(let r=t.length-1;r>=0;r--){const o=t[r];for(;i.length>=2&&e(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}return i.pop(),n.pop(),n.concat(i)}class Cc{constructor(t=16){this.cell=t,this.map=new Map}key(t,e){return t*73856093+e}insertBox(t,e,n,i,r){const o=this.cell;for(let a=Math.floor(t/o);a<=Math.floor(n/o);a++)for(let l=Math.floor(e/o);l<=Math.floor(i/o);l++){const c=this.key(a,l);let h=this.map.get(c);h||(h=[],this.map.set(c,h)),h.push(r)}}query(t,e,n,i,r=[]){const o=this.cell;for(let a=Math.floor(t/o);a<=Math.floor(n/o);a++)for(let l=Math.floor(e/o);l<=Math.floor(i/o);l++){const c=this.map.get(this.key(a,l));if(c)for(let h=0;h<c.length;h++)r.push(c[h])}return r}}const Br=s=>{const t=s/1e3,e=Math.floor(t/60),n=t-e*60;return`${e}:${n<10?"0":""}${n.toFixed(1)}`},on={get(s,t){try{const e=localStorage.getItem("isu."+s);return e==null?t:JSON.parse(e)}catch{return t}},set(s,t){try{localStorage.setItem("isu."+s,JSON.stringify(t))}catch{}}},qs={lat:42.0254,lon:-93.646,tz:"America/Chicago"},As=Math.PI/180;function Bg(s){var t;try{const n=(((t=new Intl.DateTimeFormat("en-US",{timeZone:qs.tz,timeZoneName:"shortOffset"}).formatToParts(s).find(r=>r.type==="timeZoneName"))==null?void 0:t.value)||"GMT-6").match(/GMT([+-]\d+)(?::(\d+))?/);if(!n)return-360;const i=parseInt(n[1],10);return i*60+Math.sign(i)*parseInt(n[2]||"0",10)}catch{return-360}}function Fa(s){const t=Bg(s),e=new Date(s.getTime()+t*6e4);return{year:e.getUTCFullYear(),month:e.getUTCMonth()+1,day:e.getUTCDate(),hour:e.getUTCHours()+e.getUTCMinutes()/60+e.getUTCSeconds()/3600,offset:t}}function Rc(s,t){const e=Fa(s),n=Date.UTC(e.year,e.month-1,e.day)-e.offset*6e4;return new Date(n+t*36e5)}function Oa(s,t=qs.lat,e=qs.lon){const n=s.getTime()/864e5-10957.5,i=(357.529+.98560028*n)%360*As,o=((280.459+.98564736*n)%360+1.915*Math.sin(i)+.02*Math.sin(2*i))*As,a=(23.439-36e-8*n)*As,l=Math.atan2(Math.cos(a)*Math.sin(o),Math.cos(o)),c=Math.asin(Math.sin(a)*Math.sin(o)),u=(((18.697374558+24.06570982441908*n)%24+24)%24*15+e)*As-l,f=t*As,d=Math.asin(Math.sin(f)*Math.sin(c)+Math.cos(f)*Math.cos(c)*Math.cos(u)),p=Math.atan2(-Math.sin(u),Math.tan(c)*Math.cos(f)-Math.sin(f)*Math.cos(u));return{el:d,az:(p+Math.PI*2)%(Math.PI*2)}}function Pc(s,t,e){return e.set(Math.sin(t)*Math.cos(s),Math.sin(s),-Math.cos(t)*Math.cos(s)),e}function Lc(s){const t=Oa(new Date(s.getTime()+4464e4));return{el:t.el*.9+.08,az:t.az}}function Ic(s,t,e){const n=s-1+(t-1)/31,i={spring:{leaf:.7,autumn:0,green:.75,bloom:1},summer:{leaf:1,autumn:0,green:1,bloom:.3},fall:{leaf:.85,autumn:1,green:.5,bloom:0},winter:{leaf:0,autumn:.4,green:.05,bloom:0}};if(e&&i[e])return{name:e,...i[e]};const r=(u,f,d)=>Math.min(1,Math.max(0,(d-u)/(f-u))),o=n<3.3?0:n<4.4?r(3.3,4.4,n):n<9.6?1:n<10.6?1-r(9.6,10.6,n):0,a=n<8.6?0:n<9.8?r(8.6,9.8,n):n<11?1:.4,l=n<3?.05:n<4.8?r(3,4.8,n):n<8?1:n<10.8?1-.95*r(8,10.8,n):.05,c=n>3.6&&n<5.5?1:0;return{name:n<2||n>=11?"winter":n<5?"spring":n<8.5?"summer":"fall",leaf:o,autumn:a,green:l,bloom:c}}const Cr=[{el:-90,top:"#03050c",mid:"#060a16",hor:"#0b1222",sun:"#000000",hemiS:"#2a3c66",hemiG:"#16181f",amb:.34},{el:-16,top:"#04070f",mid:"#08101f",hor:"#101a2e",sun:"#000000",hemiS:"#2a3c66",hemiG:"#16181f",amb:.34},{el:-9,top:"#0a1430",mid:"#18254d",hor:"#3a3a62",sun:"#3a2840",hemiS:"#33446e",hemiG:"#1a1a22",amb:.38},{el:-4,top:"#16285a",mid:"#3c4c88",hor:"#c27a7e",sun:"#ff7a4a",hemiS:"#3c4a80",hemiG:"#241a22",amb:.34},{el:-.5,top:"#244a8a",mid:"#6d82be",hor:"#f49a62",sun:"#ff8a48",hemiS:"#6878b0",hemiG:"#4a3428",amb:.5},{el:3,top:"#3364a8",mid:"#8ea6d6",hor:"#ffbe7a",sun:"#ffb070",hemiS:"#8aa0d0",hemiG:"#5e4a36",amb:.62},{el:9,top:"#3a78c2",mid:"#9cc0e8",hor:"#f4dcb6",sun:"#ffd9a8",hemiS:"#9ab8e0",hemiG:"#6a5c44",amb:.72},{el:22,top:"#3482d2",mid:"#8cc2f0",hor:"#d4e8f6",sun:"#fff1dc",hemiS:"#a6c8ec",hemiG:"#6b6650",amb:.8},{el:50,top:"#2a78d0",mid:"#7cb8f0",hor:"#c8e2f8",sun:"#fffaf0",hemiS:"#b0d2f2",hemiG:"#706c56",amb:.86},{el:90,top:"#2a78d0",mid:"#7cb8f0",hor:"#c8e2f8",sun:"#ffffff",hemiS:"#b0d2f2",hemiG:"#706c56",amb:.86}].map(s=>({...s,top:new pt(s.top),mid:new pt(s.mid),hor:new pt(s.hor),sun:new pt(s.sun),hemiS:new pt(s.hemiS),hemiG:new pt(s.hemiG)})),Vo={top:new pt("#8c96a2"),mid:new pt("#a8b0ba"),hor:new pt("#c2c7cc")},kg=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,Hg=`
uniform vec3 uTop, uMid, uHor, uGround, uSunCol, uSunDir, uMoonDir;
uniform float uStars, uCloud, uTime, uNight, uOvercast, uFog;
uniform vec2 uWind;
varying vec3 vDir;

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 1.7; a *= 0.5; } return s; }

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 col = y > 0.0
    ? mix(mix(uHor, uMid, smoothstep(0.0, 0.18, y)), uTop, smoothstep(0.12, 0.75, y))
    : mix(uHor, uGround, smoothstep(0.0, -0.08, y));

  // Sun disc + glow (glow survives a little under cloud).
  float sd = dot(d, uSunDir);
  float sunUp = smoothstep(-0.12, 0.02, uSunDir.y);
  col += uSunCol * (pow(max(sd, 0.0), 8.0) * 0.35 + pow(max(sd, 0.0), 64.0) * 0.6) * sunUp * (1.0 - 0.7 * uOvercast);
  col += uSunCol * smoothstep(0.9994, 0.99975, sd) * 6.0 * sunUp * (1.0 - uOvercast);

  // Stars.
  if (uStars > 0.01 && y > 0.0) {
    vec3 c = floor(d * 260.0);
    float s = h31(c);
    float tw = 0.6 + 0.4 * sin(uTime * (2.0 + s * 5.0) + s * 40.0);
    col += vec3(0.85, 0.9, 1.0) * smoothstep(0.9965, 1.0, s) * tw * uStars * smoothstep(0.0, 0.15, y) * (1.0 - uCloud);
  }

  // Moon.
  float md = dot(d, uMoonDir);
  col += vec3(0.9, 0.93, 1.0) * smoothstep(0.99955, 0.9998, md) * 1.4 * uNight * (1.0 - uCloud * 0.9);
  col += vec3(0.4, 0.5, 0.75) * pow(max(md, 0.0), 40.0) * 0.12 * uNight;

  // Clouds on a virtual plane.
  if (y > 0.0 && uCloud > 0.01) {
    vec2 p = d.xz / (y + 0.08) * 1.4 + uWind * uTime * 0.004;
    float n = fbm(p);
    float cov = smoothstep(1.0 - uCloud * 0.95 - 0.05, 1.05 - uCloud * 0.6, n + uCloud * 0.25);
    vec3 cLit = mix(uHor, vec3(1.0), 0.55) * (0.35 + 0.65 * (1.0 - uNight));
    vec3 cShade = mix(uMid, uHor, 0.5) * 0.55 * (0.5 + 0.5 * (1.0 - uNight));
    float rim = pow(max(sd, 0.0), 6.0) * sunUp;
    vec3 cc = mix(cShade, cLit, smoothstep(0.3, 0.9, n)) + uSunCol * rim * 0.35;
    col = mix(col, cc, cov * smoothstep(0.0, 0.12, y) * 0.92);
  }

  // Fog / haze pulls the sky toward the horizon colour.
  col = mix(col, uHor, uFog * (1.0 - smoothstep(0.0, 0.5, y) * 0.5));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;class Gg{constructor(t){this.scene=t,this.uniforms={uTop:{value:new pt},uMid:{value:new pt},uHor:{value:new pt},uGround:{value:new pt("#3a3a36")},uSunCol:{value:new pt},uSunDir:{value:new L(0,1,0)},uMoonDir:{value:new L(0,1,0)},uStars:{value:0},uCloud:{value:.3},uTime:{value:0},uNight:{value:0},uOvercast:{value:0},uFog:{value:0},uWind:{value:new rt(1,.3)}};const e=new Pe(1,48,24);this.mat=new Le({uniforms:this.uniforms,vertexShader:kg,fragmentShader:Hg,side:en,depthWrite:!1,depthTest:!0,fog:!1}),this.dome=new Dt(e,this.mat),this.dome.scale.setScalar(9e3),this.dome.frustumCulled=!1,this.dome.renderOrder=-100,t.add(this.dome),this.hemi=new Mg(16777215,4473924,1),t.add(this.hemi),this.sun=new Eg(16777215,2),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,t.add(this.sun,this.sun.target),this.fog=new tl(13421772,300,3200),t.fog=this.fog,this.sunDir=new L,this.moonDir=new L,this.night=0,this.lampLevel=0,this.horizon=new pt,this._a=new pt,this._b=new pt,this.setShadowSize(2048,70)}setShadowSize(t,e){const n=this.sun.shadow;n.map&&(n.map.dispose(),n.map=null),n.mapSize.set(t,t);const i=n.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.near=1,i.far=900,i.updateProjectionMatrix(),this.shadowExtent=e}update(t,e,n,i,r,o){Pc(n.el,n.az,this.sunDir),Pc(i.el,i.az,this.moonDir);const a=n.el*180/Math.PI;let l=0;for(;l<Cr.length-2&&Cr[l+1].el<a;)l++;const c=Cr[l],h=Cr[l+1],u=je((a-c.el)/(h.el-c.el),0,1),f=this.uniforms,d=je(r.overcast,0,1),p=_i(-6,6,a),v=(b,C)=>C.copy(c[b]).lerp(h[b],u);v("top",f.uTop.value),v("mid",f.uMid.value),v("hor",f.uHor.value),v("sun",f.uSunCol.value),f.uTop.value.lerp(this._a.copy(Vo.top).multiplyScalar(.15+.85*p),d*.85),f.uMid.value.lerp(this._a.copy(Vo.mid).multiplyScalar(.15+.85*p),d*.85),f.uHor.value.lerp(this._a.copy(Vo.hor).multiplyScalar(.18+.82*p),d*.75),f.uSunDir.value.copy(this.sunDir),f.uMoonDir.value.copy(this.moonDir),this.night=1-_i(-10,2,a),f.uNight.value=this.night,f.uStars.value=_i(-6,-14,a),f.uCloud.value=je(r.cloud,0,1),f.uOvercast.value=d,f.uFog.value=je(r.fog,0,1)*.85,f.uTime.value=e,f.uWind.value.set(r.windX||1,r.windZ||.3),f.uGround.value.copy(f.uHor.value).multiplyScalar(.55),this.horizon.copy(f.uHor.value);const m=v("hemiS",this._a),g=v("hemiG",this._b);m.lerp(new pt(10134704).multiplyScalar(.2+.8*p),d*.6),this.hemi.color.copy(m),this.hemi.groundColor.copy(g),this.hemi.intensity=(c.amb+(h.amb-c.amb)*u)*(1.6+d*.5);const _=a>-3,y=_?this.sunDir:this.moonDir;_?(this.sun.color.copy(f.uSunCol.value),this.sun.intensity=_i(-3,10,a)*2.9*(1-d*.82)):(this.sun.color.setRGB(.55,.65,.95),this.sun.intensity=.5*_i(-.1,.25,i.el)*(1-d*.7));const x=y.y<.12?this._v||(this._v=new L):y;x!==y&&x.copy(y).setY(.12).normalize(),this.sun.position.copy(o).addScaledVector(x,400),this.sun.target.position.copy(o),this.sun.castShadow=this.sun.intensity>.05&&this.shadowsOn!==!1,this.lampLevel=je(_i(4,-3,a)+d*.4*_i(10,0,a),0,1);const T=r.fog;this.fog.color.copy(f.uHor.value).multiplyScalar(.92),this.fog.near=120-T*115,this.fog.far=3400-T*3250,this.fogOff&&(this.fog.near=1e5,this.fog.far=2e5)}}const Vg=`https://api.open-meteo.com/v1/forecast?latitude=${qs.lat}&longitude=${qs.lon}&current=temperature_2m,weather_code,cloud_cover,precipitation,snowfall,wind_speed_10m,wind_direction_10m,visibility,snow_depth&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FChicago`,Wg={0:"Clear",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Freezing fog",51:"Light drizzle",53:"Drizzle",55:"Heavy drizzle",56:"Freezing drizzle",57:"Freezing drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",66:"Freezing rain",67:"Freezing rain",71:"Light snow",73:"Snow",75:"Heavy snow",77:"Snow grains",80:"Rain showers",81:"Rain showers",82:"Heavy showers",85:"Snow showers",86:"Heavy snow showers",95:"Thunderstorm",96:"Thunderstorm, hail",99:"Thunderstorm, hail"},Wo={clear:{code:0,cloud:5,temp:72,wind:6,vis:3e4,snowDepth:0},cloudy:{code:3,cloud:95,temp:55,wind:10,vis:2e4,snowDepth:0},rain:{code:63,cloud:100,temp:52,wind:14,vis:8e3,precip:2.5,snowDepth:0},storm:{code:95,cloud:100,temp:70,wind:24,vis:5e3,precip:6,snowDepth:0},snow:{code:73,cloud:100,temp:24,wind:12,vis:4e3,snowfall:1.2,snowDepth:.12},fog:{code:45,cloud:100,temp:40,wind:3,vis:600,snowDepth:0}};function Ih(s){const t=s.code,e=Wg[t]||"Fair",n=t>=71&&t<=77||t===85||t===86,i=t>=51&&t<=67||t>=80&&t<=82||t>=95;return{label:e,isSnow:n,isRain:i}}class Xg{constructor(t){this.live=null,this.override=null,this.raw={...Wo.cloudy,code:2,cloud:40,temp:60,unavailable:!0},this.state={cloud:.4,overcast:0,fog:0,rain:0,snow:0,snowCover:0,wind:.3,windX:1,windZ:.3,wet:0},this.precip=qg(),t.add(this.precip.rain,this.precip.snow),this.lastFetch=0,this.error=null}async fetchLive(){if(!this.fetching){this.fetching=!0,this.lastFetch=performance.now();try{const t=await fetch(Vg);if(!t.ok)throw new Error("HTTP "+t.status);const n=(await t.json()).current;this.live={code:n.weather_code,cloud:n.cloud_cover,temp:n.temperature_2m,wind:n.wind_speed_10m,windDir:n.wind_direction_10m,vis:n.visibility??2e4,precip:n.precipitation??0,snowfall:n.snowfall??0,snowDepth:n.snow_depth??0,time:Date.now()},this.error=null}catch(t){this.error=String(t.message||t)}this.fetching=!1,this.lastFetch=performance.now()}}current(){return this.override&&Wo[this.override]?{...Wo[this.override],windDir:300}:this.live||this.raw}update(t,e,n){const i=performance.now()-this.lastFetch>(this.live?18e5:12e4);!this.override&&i&&this.fetchLive();const r=this.current(),o=Ih(r),a=this.state,l=this._snap?1e3:.6;this._snap=!1;const c=je((r.cloud??40)/100,0,1),h=je((r.precip||0)/4+(o.isRain||o.isSnow?.35:0),0,1);a.cloud=Ae(a.cloud,c,l,t),a.overcast=Ae(a.overcast,je((c-.6)/.4,0,1)*.85+(o.isRain||o.isSnow?.15:0),l,t);const u=je(1-Math.log10(Math.max(r.vis||2e4,200))/Math.log10(24e3),0,1)*1.25;a.fog=Ae(a.fog,je(u+(r.code===45||r.code===48?.55:0),0,.95),l,t),a.rain=Ae(a.rain,o.isRain?h:0,l,t),a.snow=Ae(a.snow,o.isSnow?Math.max(h,.5):0,l,t),a.snowCover=Ae(a.snowCover,je((r.snowDepth||0)/.05,0,1)||(o.isSnow?.6:0),l*.5,t),a.wet=Ae(a.wet,o.isRain?1:0,.2+l*.1,t);const f=je((r.wind||5)/25,.05,1);a.wind=Ae(a.wind,f,l,t);const d=((r.windDir??270)+180)*Math.PI/180;return a.windX=Math.sin(d)*(.5+f*3),a.windZ=-Math.cos(d)*(.5+f*3),this.precip.update(e,n,a),{w:r,d:o,S:a}}snapNext(){this._snap=!0}}function qg(){const s=new L(50,30,50),t=9e3,e=new Float32Array(t*2*3),n=new Float32Array(t*2*2);for(let p=0;p<t;p++){const v=Math.random()*s.x,m=Math.random()*s.y,g=Math.random()*s.z,_=Math.random();for(let y=0;y<2;y++)e.set([v,m,g],(p*2+y)*3),n.set([_,y],(p*2+y)*2)}const i=new _e;i.setAttribute("position",new ze(e,3)),i.setAttribute("aS",new ze(n,2));const r={uCam:{value:new L},uT:{value:0},uBox:{value:s},uAmt:{value:0},uWind:{value:new rt}},o=new Le({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`attribute vec2 aS; uniform vec3 uCam, uBox; uniform float uT, uAmt; uniform vec2 uWind; varying float vA;
      void main() {
        vec3 p = position;
        p.y = mod(p.y - uT * (16.0 + aS.x * 6.0), uBox.y);
        p.xz += uWind * (uBox.y - p.y) * 0.08;
        p.xz = mod(p.xz - uCam.xz + uBox.xz * 0.5, uBox.xz) + uCam.xz - uBox.xz * 0.5;
        p.y += uCam.y - uBox.y * 0.45;
        p.y += aS.y * 0.55; p.xz -= aS.y * uWind * 0.03;
        vA = step(aS.x, uAmt) * (0.35 + 0.3 * aS.x);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:"varying float vA; void main() { if (vA < 0.01) discard; gl_FragColor = vec4(0.75, 0.8, 0.9, vA * 0.5); }"}),a=new N0(i,o);a.frustumCulled=!1;const l=7e3,c=new Float32Array(l*3),h=new Float32Array(l);for(let p=0;p<l;p++)c.set([Math.random()*s.x,Math.random()*s.y,Math.random()*s.z],p*3),h[p]=Math.random();const u=new _e;u.setAttribute("position",new ze(c,3)),u.setAttribute("aS",new ze(h,1));const f=new Le({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`attribute float aS; uniform vec3 uCam, uBox; uniform float uT, uAmt; uniform vec2 uWind; varying float vA;
      void main() {
        vec3 p = position;
        p.y = mod(p.y - uT * (1.1 + aS * 0.8), uBox.y);
        p.x += sin(uT * 0.9 + aS * 40.0) * 0.6; p.z += cos(uT * 0.7 + aS * 31.0) * 0.6;
        p.xz += uWind * (uBox.y - p.y) * 0.25;
        p.xz = mod(p.xz - uCam.xz + uBox.xz * 0.5, uBox.xz) + uCam.xz - uBox.xz * 0.5;
        p.y += uCam.y - uBox.y * 0.45;
        vA = step(aS, uAmt);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(60.0 / -mv.z, 1.0, 7.0);
      }`,fragmentShader:`varying float vA; void main() { if (vA < 0.01) discard; vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard;
      gl_FragColor = vec4(1.0, 1.0, 1.0, 0.85 * (1.0 - d * 4.0)); }`}),d=new yh(u,f);return d.frustumCulled=!1,{rain:a,snow:d,update(p,v,m){r.uCam.value.copy(p),r.uT.value=v,r.uWind.value.set(m.windX,m.windZ),a.visible=m.rain>.02,d.visible=m.snow>.02,r.uAmt.value=Math.max(m.rain,m.snow)}}}const qt={farm:0,lawn:1,grass:2,garden:3,wood:4,scrub:5,pitch:6,track:7,court:8,sand:9,playground:10,parking:11,plaza:12,road:13,service:14,path:15,steps:16,crossing:17,marking:18,dirt:19,pool:20,water:21},Yg=["farm","dirt","wood","scrub","grass","garden","playground","sand","pitch","track","court","parking","plaza","pool","water"],Dh=new Float32Array(24);[[qt.farm,1],[qt.lawn,1],[qt.grass,1],[qt.garden,1],[qt.wood,1],[qt.scrub,1],[qt.pitch,.9],[qt.track,.6],[qt.court,.7],[qt.sand,.9],[qt.playground,.9],[qt.parking,.45],[qt.plaza,.4],[qt.road,.12],[qt.service,.3],[qt.path,.3],[qt.steps,.5],[qt.crossing,.12],[qt.marking,.1],[qt.dirt,1],[qt.pool,.8],[qt.water,0]].forEach(([s,t])=>{Dh[s]=t});class $g{constructor(){this.pos=[],this.kind=[],this.uv=[],this.idx=[],this.n=0}vert(t,e,n,i=0,r=0){return this.pos.push(t,0,e),this.kind.push(n),this.uv.push(i,r),this.n++}polygon(t,e,n){if(t.length<3)return;const i=t.map(([l,c])=>new rt(l,c)),r=(e||[]).filter(l=>l.length>=3).map(l=>l.map(([c,h])=>new rt(c,h)));let o;try{o=Rn.triangulateShape(i,r)}catch{return}const a=this.n;for(const l of i)this.vert(l.x,l.y,n);for(const l of r)for(const c of l)this.vert(c.x,c.y,n);for(const l of o)this.idx.push(a+l[0],a+l[2],a+l[1])}disc(t,e,n,i,r=10){const o=this.vert(t,e,i),a=this.n;for(let l=0;l<r;l++){const c=l/r*Math.PI*2;this.vert(t+Math.cos(c)*n,e+Math.sin(c)*n,i)}for(let l=0;l<r;l++)this.idx.push(o,a+(l+1)%r,a+l)}ribbon(t,e,n,i=!0){if(t.length<2)return;const r=e/2,o=t.length;let a=0;const l=this.n;for(let c=0;c<o;c++){const h=t[c],u=t[Math.max(0,c-1)],f=t[Math.min(o-1,c+1)];let d=h[0]-u[0],p=h[1]-u[1],v=f[0]-h[0],m=f[1]-h[1],g=Math.hypot(d,p),_=Math.hypot(v,m);if(g<1e-6&&(d=v,p=m,g=_),_<1e-6&&(v=d,m=p,_=g),g<1e-6)return;d/=g,p/=g,v/=_,m/=_;let y=-(p+m),x=d+v;const T=Math.hypot(y,x)||1;y/=T,x/=T;const b=y*-p+x*d,C=Math.min(1/Math.max(b,.35),2.5);c>0&&(a+=Math.hypot(h[0]-t[c-1][0],h[1]-t[c-1][1])),this.vert(h[0]+y*r*C,h[1]+x*r*C,n,a,r),this.vert(h[0]-y*r*C,h[1]-x*r*C,n,a,-r)}for(let c=0;c<o-1;c++){const h=l+c*2;this.idx.push(h,h+2,h+1,h+1,h+2,h+3)}i&&e>1.5&&(this.disc(t[0][0],t[0][1],r,n,10),this.disc(t[o-1][0],t[o-1][1],r,n,10))}dashes(t,e,n,i,r){let o=0,a=!0;for(let l=0;l<t.length-1;l++){const[c,h]=t[l],[u,f]=t[l+1],d=Math.hypot(u-c,f-h);let p=-o;for(;p<d;){const v=a?n:i,m=Math.max(p,0),g=Math.min(p+v,d);if(a&&g>m+.05){const _=m/d,y=g/d;this.ribbon([[c+(u-c)*_,h+(f-h)*_],[c+(u-c)*y,h+(f-h)*y]],e,r,!1)}if(p+v>d){o=d-p;break}p+=v,a=!a}p>=d&&(o=0)}}build(){const t=new _e;t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("aKind",new Yt(this.kind,1)),t.setAttribute("aUV",new Yt(this.uv,2));const e=new Float32Array(this.pos.length);for(let n=1;n<e.length;n+=3)e[n]=1;return t.setAttribute("normal",new ze(e,3)),t.setIndex(this.n>65535?new Za(this.idx,1):new Ka(this.idx,1)),t}}function jg(s,t){const e=new $g,n=s.bounds,i=(n.x0+n.x1)/2,r=(n.z0+n.z1)/2,o=14e3;e.polygon([[i-o,r-o],[i+o,r-o],[i+o,r+o],[i-o,r+o]].reverse(),[],qt.farm);const a=[[n.x0,n.z1],[n.x1,n.z1],[n.x1,n.z0],[n.x0,n.z0]];e.polygon(a,[],qt.lawn);const l=s.areas.map(_=>({k:qt[_.k]??qt.grass,kn:_.k,ring:Ne(_.p),holes:(_.holes||[]).map(Ne)}));l.forEach(_=>{_.area=Math.abs(jr(_.ring))});const c=[];for(const _ of Yg){const y=l.filter(x=>x.kn===_).sort((x,T)=>T.area-x.area);for(const x of y){const T=jr(x.ring)>0?x.ring.slice().reverse():x.ring;e.polygon(T,x.holes,x.k),(_==="water"||_==="pool")&&c.push({ring:x.ring,holes:x.holes,pool:_==="pool"})}if(_==="water")for(const x of s.streams)e.ribbon(Ne(x.p),x.w,qt.water)}const h=s.roads.map(_=>({..._,pts:Ne(_.p)}));for(const _ of h)_.k===2&&e.ribbon(_.pts,_.w,qt.path);for(const _ of h)_.k===3&&e.ribbon(_.pts,_.w,qt.steps);for(const _ of h)_.k===1&&e.ribbon(_.pts,_.w,qt.service);for(const _ of h)_.k===0&&e.ribbon(_.pts,_.w,qt.road);for(const _ of h)_.k===0&&_.w>=8&&e.dashes(_.pts,.16,3,6,qt.marking);for(const _ of h)_.k===4&&e.ribbon(_.pts,Math.max(_.w,3),qt.crossing,!1);const u=e.build(),f={uKindCol:{value:Array.from({length:24},()=>new pt)},uSnowK:{value:Array.from(Dh)},uSnow:{value:0},uTime:{value:0},uSkyHor:{value:new pt("#c8e2f8")},uSkyTop:{value:new pt("#3482d2")},uNight:{value:0},uWet:{value:0},uLand:{value:t?t.tex:null},uHasLand:{value:t?1:0},uLandX:{value:new rt(t?t.meta.x0:0,t?t.meta.x1:1)},uLandZ:{value:new rt(t?t.meta.z0:0,t?t.meta.z1:1)},uAlbedoOnly:{value:0},uAsphalt:{value:new pt("#4f5256")},uConcrete:{value:new pt("#b9b4a8")}},d=new se({roughness:.95,metalness:0});d.onBeforeCompile=_=>{Object.assign(_.uniforms,f),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
        attribute float aKind; attribute vec2 aUV;
        uniform vec3 uKindCol[24]; uniform float uSnowK[24];
        varying vec3 vKCol; varying float vKind; varying float vSnowK; varying vec2 vUV; varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        int ki = int(aKind + 0.5);
        vKCol = uKindCol[ki]; vKind = aKind; vSnowK = uSnowK[ki]; vUV = aUV;
        vWPos = (modelMatrix * vec4(position, 1.0)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vKCol; varying float vKind; varying float vSnowK; varying vec2 vUV; varying vec3 vWPos;
        uniform float uSnow, uTime, uNight, uWet; uniform vec3 uSkyHor, uSkyTop;
        uniform float uAlbedoOnly;
        uniform sampler2D uLand; uniform float uHasLand; uniform vec2 uLandX, uLandZ; uniform vec3 uAsphalt, uConcrete;
        float gh(vec2 p) { p = fract(p * vec2(233.34, 851.73)); p += dot(p, p + 23.45); return fract(p.x * p.y); }
        float gn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }
        float gfbm(vec2 p) { return gn(p) * 0.5 + gn(p * 2.1 + 3.1) * 0.27 + gn(p * 4.3 + 7.7) * 0.15 + gn(p * 8.9) * 0.08; }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`
        vec3 kc = vKCol;
        float kind = floor(vKind + 0.5);
        vec2 wp = vWPos.xz;
        float rough = 0.95;
        bool natural = kind <= 5.0 || kind == 19.0;
        bool isWater = kind == 21.0;
        float snowK = vSnowK;
        float paved = 0.0;
        if (kind == 1.0 && uHasLand > 0.5) {
          vec2 luv = vec2((wp.x - uLandX.x) / (uLandX.y - uLandX.x), 1.0 - (wp.y - uLandZ.x) / (uLandZ.y - uLandZ.x));
          if (luv.x > 0.0 && luv.x < 1.0 && luv.y > 0.0 && luv.y < 1.0) {
            vec3 lc = texture2D(uLand, luv).rgb;
            paved = smoothstep(0.42, 0.6, lc.r + (gn(wp * 0.7) - 0.5) * 0.06);
            kc *= 1.0 - 0.16 * lc.g; // leaf litter and shade under real tree cover
            if (paved > 0.0) {
              vec3 pc = mix(uAsphalt, uConcrete, smoothstep(0.15, 0.85, lc.b));
              pc *= 0.9 + 0.14 * gn(wp * 2.1) + 0.05 * gh(floor(wp * 12.0)) - 0.05 * gfbm(wp * 0.07);
              kc = mix(kc, pc, paved);
              snowK = mix(snowK, 0.4, paved);
            }
          }
        }
        if (natural && paved < 0.99) {
          float big = gfbm(wp * 0.035);
          float mid = gfbm(wp * 0.35);
          float fine = gh(floor(wp * 9.0));
          kc *= mix(0.82 + 0.3 * big + 0.12 * mid + 0.06 * fine, 1.0, paved);
          if (kind == 0.0) { // crop rows out past town
            float rows = sin(dot(wp, vec2(0.0, 1.0)) * 4.2 + gn(wp * 0.004) * 30.0);
            float fieldId = gh(floor(wp / vec2(800.0, 800.0)));
            float turned = step(0.5, fieldId);
            kc *= 0.9 + 0.1 * rows;
            kc = mix(kc, kc * vec3(0.78, 0.66, 0.55), turned * 0.6);
          }
        } else if (kind == 6.0) { // turf with mowing stripes
          kc *= 0.92 + 0.1 * step(0.5, fract(wp.x / 9.0)) + 0.04 * gn(wp * 0.8);
        } else if (kind == 13.0 || kind == 14.0 || kind == 11.0) { // asphalt
          kc *= 0.88 + 0.16 * gn(wp * 2.3) + 0.08 * gh(floor(wp * 14.0)) - 0.05 * gfbm(wp * 0.08);
          rough = mix(0.9, 0.25, uWet);
        } else if (kind == 15.0 || kind == 16.0) { // concrete with joints
          float j = fract(vUV.x / 1.6);
          kc *= 0.93 + 0.08 * gn(wp * 1.7) - 0.12 * (1.0 - smoothstep(0.0, 0.035, min(j, 1.0 - j)));
          if (kind == 16.0) kc *= 0.86 + 0.14 * step(0.5, fract(vUV.x / 0.35));
          rough = mix(0.88, 0.35, uWet);
        } else if (kind == 17.0) { // zebra crossing
          float s = step(0.5, fract(vUV.y / 0.6 + 0.25));
          kc = mix(vec3(0.07), vec3(0.78, 0.78, 0.74), s);
        } else if (kind == 12.0) { // plaza pavers
          vec2 c = fract(wp / vec2(0.6, 0.6));
          float edge = 1.0 - smoothstep(0.0, 0.05, min(min(c.x, 1.0 - c.x), min(c.y, 1.0 - c.y)));
          kc *= 0.94 + 0.08 * gh(floor(wp / 0.6)) - 0.1 * edge;
        } else if (kind == 7.0) { // track lanes
          float l = fract(vUV.y / 1.22);
          kc = mix(kc, vec3(0.85), 1.0 - smoothstep(0.0, 0.04, min(l, 1.0 - l)));
        }
        if (isWater && uAlbedoOnly > 0.5) {
          // Static water colour for creeks (lakes get their own animated surface on top).
          kc = vec3(0.07, 0.15, 0.17) * (0.9 + 0.2 * gn(wp * 0.3)); rough = 0.15;
        } else if (isWater) {
          float t = uTime;
          vec2 q = wp * 0.45;
          float w1 = gn(q + vec2(t * 0.35, t * 0.2)) + gn(q * 2.3 - vec2(t * 0.25, -t * 0.3)) * 0.5;
          vec3 V = normalize(cameraPosition - vWPos);
          float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);
          vec3 deep = vec3(0.04, 0.12, 0.14);
          kc = mix(deep, mix(uSkyTop, uSkyHor, 0.6) * 0.9, 0.25 + 0.6 * fres) + (w1 - 0.75) * 0.05;
          rough = 0.12;
        }
        // Snow cover, broken up by noise; paved surfaces are plowed.
        float sn = uSnow * snowK;
        if (sn > 0.0) {
          float snp = gfbm(wp * 0.25) * 0.8 + gfbm(wp * 2.0) * 0.4;
          float cover = smoothstep(0.75 - sn * 0.9, 0.95 - sn * 0.85, snp + sn * 0.5);
          if (isWater) cover = 0.0;
          kc = mix(kc, vec3(0.86, 0.89, 0.93) * (0.94 + 0.06 * gn(wp * 3.0)), cover);
          rough = mix(rough, 0.7, cover);
        }
        vec4 diffuseColor = vec4( kc, opacity );`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(rough, mix(0.9, 0.3, uWet), paved);`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if (uAlbedoOnly > 0.5) gl_FragColor = vec4(diffuseColor.rgb, roughnessFactor);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        if (floor(vKind + 0.5) == 21.0) {
          vec2 q = vWPos.xz * 0.7; float t = uTime;
          float nx = gn(q + vec2(t * 0.5, 0.0)) - gn(q + vec2(t * 0.5 + 0.7, 0.0));
          float nz = gn(q.yx + vec2(0.0, t * 0.4)) - gn(q.yx + vec2(0.7, t * 0.4));
          normal = normalize(normal + (viewMatrix * vec4(nx * 0.35, 0.0, nz * 0.35, 0.0)).xyz);
        }`)},d.customProgramCacheKey=()=>"isu-ground-v3",d.depthWrite=!1;const p=new Dt(u,d);p.renderOrder=-10,p.receiveShadow=!0,p.frustumCulled=!1;const v=new Ii({colorWrite:!1}),m=new Dt(new zn(2*o,2*o).rotateX(-Math.PI/2),v);m.position.set(i,0,r),m.renderOrder=-1,m.frustumCulled=!1;const g=new re;return g.add(p,m),{group:g,uniforms:f,water:c,roads:h,mesh:p}}function Kg(s,t){const e=s.uKindCol.value,n=(o,a)=>e[o].set(a),i=(o,a,l)=>new pt(o).lerp(new pt(a),l),r=t.green;e[qt.lawn].copy(i("#958f63","#5f7d43",r)),e[qt.grass].copy(i("#9b9566","#62813f",r)),e[qt.garden].copy(i("#5e4b3a","#4a7a34",r)),e[qt.wood].copy(i("#6e5c42","#43632f",r).lerp(new pt("#7c5a30"),t.autumn*.4*(t.leaf>.3?1:.5))),e[qt.scrub].copy(i("#7c704e","#58703a",r)),e[qt.farm].copy(i("#9a8660","#6c8a3a",r*.9+t.leaf*.1)),n(qt.pitch,"#3e8a3d"),n(qt.track,"#a64a35"),n(qt.court,"#3f6f86"),n(qt.sand,"#cdb78a"),n(qt.playground,"#8d6a4b"),n(qt.parking,"#7e807c"),n(qt.plaza,"#b6ad9d"),n(qt.road,"#55585b"),n(qt.service,"#64676a"),n(qt.path,"#c3bdb0"),n(qt.steps,"#aaa496"),n(qt.crossing,"#55585b"),n(qt.marking,"#e2bb3f"),n(qt.dirt,"#8a6d4c"),n(qt.pool,"#4cb4cf"),n(qt.water,"#2a5b66")}class Ys{constructor(t=null,e=null){if(this.enabled=!!(t&&e),!this.enabled)return;this.w=t.w,this.h=t.h,this.x0=t.x0,this.x1=t.x1,this.z0=t.z0,this.z1=t.z1,this.sx=(this.w-1)/(this.x1-this.x0),this.sz=(this.h-1)/(this.z1-this.z0),this.g=new Float32Array(e.length);for(let r=0;r<e.length;r++)this.g[r]=e[r]*t.scale;let n=0,i=0;for(let r=0;r<this.w;r++)n+=this.g[r]+this.g[(this.h-1)*this.w+r],i+=2;for(let r=0;r<this.h;r++)n+=this.g[r*this.w]+this.g[r*this.w+this.w-1],i+=2;this.edge=n/i}static async load(t){try{const e=await(await fetch(`${t}data/terrain.json`)).json(),n=await(await fetch(`${t}data/terrain.bin`)).arrayBuffer();return new Ys(e,new Int16Array(n))}catch(e){return console.warn("terrain unavailable, using flat ground",e),new Ys}}sample(t,e){let n=(t-this.x0)*this.sx,i=(e-this.z0)*this.sz;n=n<0?0:n>this.w-1.001?this.w-1.001:n,i=i<0?0:i>this.h-1.001?this.h-1.001:i;const r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=o*this.w+r,h=this.g,u=h[c]+(h[c+1]-h[c])*a,f=h[c+this.w]+(h[c+this.w+1]-h[c+this.w])*a;return u+(f-u)*l}height(t,e){if(!this.enabled)return 0;const n=this.sample(t,e),i=Math.max(this.x0-t,0,t-this.x1),r=Math.max(this.z0-e,0,e-this.z1),o=Math.hypot(i,r);if(o<=0)return n;const a=Math.min(o/600,1);return n+(this.edge-n)*a*a*(3-2*a)}flatten(t,e,n="set",i=0,r=[]){if(!this.enabled)return;const o=ro(t),a=Math.max(0,Math.floor((o.x0-i-this.x0)*this.sx)),l=Math.min(this.w-1,Math.ceil((o.x1+i-this.x0)*this.sx)),c=Math.max(0,Math.floor((o.z0-i-this.z0)*this.sz)),h=Math.min(this.h-1,Math.ceil((o.z1+i-this.z0)*this.sz));for(let u=c;u<=h;u++)for(let f=a;f<=l;f++){const d=this.x0+f/this.sx,p=this.z0+u/this.sz;if(!Fe(d,p,t)||r.some(m=>Fe(d,p,m)))continue;const v=u*this.w+f;n==="set"?this.g[v]=e:n==="max"?this.g[v]=Math.min(this.g[v],e):n==="min"&&(this.g[v]=Math.max(this.g[v],e))}}capBy(t,e,n,i,r,o=.4){if(!this.enabled)return;const a=Math.max(0,Math.floor((e-this.x0)*this.sx)),l=Math.min(this.w-1,Math.ceil((i-this.x0)*this.sx)),c=Math.max(0,Math.floor((n-this.z0)*this.sz)),h=Math.min(this.h-1,Math.ceil((r-this.z0)*this.sz));for(let u=c;u<=h;u++)for(let f=a;f<=l;f++){const d=t(this.x0+f/this.sx,this.z0+u/this.sz);if(Number.isFinite(d)){const p=u*this.w+f;this.g[p]=Math.min(this.g[p],d-o)}}}burnDeck(t,e){if(!this.enabled||t.length<2)return 0;const n=[0];for(let g=1;g<t.length;g++)n.push(n[g-1]+Math.hypot(t[g][0]-t[g-1][0],t[g][1]-t[g-1][1]));const i=n[n.length-1]||1,r=this.height(...t[0]),o=this.height(...t[t.length-1]),a=e/2+1.5;let l=1/0,c=-1/0,h=1/0,u=-1/0;for(const[g,_]of t)l=Math.min(l,g),c=Math.max(c,g),h=Math.min(h,_),u=Math.max(u,_);const f=Math.max(0,Math.floor((l-a-this.x0)*this.sx)),d=Math.min(this.w-1,Math.ceil((c+a-this.x0)*this.sx)),p=Math.max(0,Math.floor((h-a-this.z0)*this.sz)),v=Math.min(this.h-1,Math.ceil((u+a-this.z0)*this.sz));let m=0;for(let g=p;g<=v;g++)for(let _=f;_<=d;_++){const y=this.x0+_/this.sx,x=this.z0+g/this.sz;let T=1/0,b=0;for(let w=0;w<t.length-1;w++){const[M,E]=t[w],[V,N]=t[w+1],H=V-M,F=N-E,Y=H*H+F*F||1;let et=((y-M)*H+(x-E)*F)/Y;et=et<0?0:et>1?1:et;const $=Math.hypot(y-M-H*et,x-E-F*et);$<T&&(T=$,b=n[w]+et*(n[w+1]-n[w]))}if(T>a)continue;const C=r+(o-r)*(b/i)-.1,I=g*this.w+_;C>this.g[I]&&(this.g[I]=C,m++)}return m}footprintStats(t){let e=0,n=1/0,i=-1/0;for(const[r,o]of t){const a=this.height(r,o);e+=a,a<n&&(n=a),a>i&&(i=a)}return{mean:e/t.length,min:n,max:i}}}const ji=360,Cs=2048,Dc=2048,Rr=700,Pr=256,Uc=4;class Zg{constructor(t,e,n,i,r=[]){this.renderer=t,this.terrain=e;const o=n.bounds;this.fx0=o.x0-Rr,this.fx1=o.x1+Rr,this.fz0=o.z0-Rr,this.fz1=o.z1+Rr,this.bakeScene=new _h,this.bakeScene.add(i.mesh);for(const l of r)this.bakeScene.add(l);this.groundUniforms=i.uniforms;const a={type:Nn,generateMipmaps:!0,minFilter:Yn,magFilter:yn,depthBuffer:!1};this.farRT=new an(Dc,Dc,a),this.nearRT=new an(Cs,Cs,a),this.nearBack=new an(Cs,Cs,a),this.farRT.texture.anisotropy=8,this.nearRT.texture.anisotropy=8,this.nearBack.texture.anisotropy=8,this.job=null,this.cam=new js(-1,1,1,-1,1,2e3),this.cam.up.set(0,0,-1),this.nearC=new rt(1e9,1e9),this.dirty=!0,this.uniforms={uFar:{value:this.farRT.texture},uNear:{value:this.nearRT.texture},uFarMin:{value:new rt(this.fx0,this.fz0)},uFarSize:{value:new rt(this.fx1-this.fx0,this.fz1-this.fz0)},uNearMin:{value:new rt},uNearSize:{value:new rt(ji,ji)},uFarm:{value:new pt("#9a8660")}},this.group=new re,this.buildMesh(),this.buildWater(i.water)}buildMesh(){const t=this.terrain,e=new se({roughness:.92,metalness:0}),n=this.uniforms;e.onBeforeCompile=p=>{Object.assign(p.uniforms,n),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTW = (modelMatrix * vec4(position, 1.0)).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vTW;
          uniform sampler2D uFar, uNear; uniform vec2 uFarMin, uFarSize, uNearMin, uNearSize; uniform vec3 uFarm;
          float dh(vec2 p) { p = fract(p * vec2(233.34, 851.73)); p += dot(p, p + 23.45); return fract(p.x * p.y); }
          float dn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(dh(i), dh(i + vec2(1, 0)), f.x), mix(dh(i + vec2(0, 1)), dh(i + vec2(1, 1)), f.x), f.y); }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`
          vec2 fuv = (vTW.xz - uFarMin) / uFarSize; fuv.y = 1.0 - fuv.y;
          vec2 nuv = (vTW.xz - uNearMin) / uNearSize; nuv.y = 1.0 - nuv.y;
          vec4 far = texture2D(uFar, fuv);
          float inFar = step(0.0, fuv.x) * step(fuv.x, 1.0) * step(0.0, fuv.y) * step(fuv.y, 1.0);
          vec4 alb = mix(vec4(uFarm, 0.95), far, inFar);
          vec2 e = min(nuv, 1.0 - nuv);
          float nearW = smoothstep(0.0, 0.08, min(e.x, e.y));
          if (nearW > 0.0) alb = mix(alb, texture2D(uNear, nuv), nearW);
          // Fine grain the bake can't hold.
          alb.rgb *= 0.95 + 0.07 * dn(vTW.xz * 7.0) + 0.03 * dh(floor(vTW.xz * 14.0));
          vec4 diffuseColor = vec4(alb.rgb, opacity);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(alb.a, 0.1, 1.0);`)},e.customProgramCacheKey=()=>"isu-drape-v1",this.mat=e;const i=this.fx0,r=this.fx1,o=this.fz0,a=this.fz1;for(let p=o;p<a;p+=Pr)for(let v=i;v<r;v+=Pr){const m=Math.min(Pr,r-v),g=Math.min(Pr,a-p),_=Math.max(2,Math.round(m/Uc)),y=Math.max(2,Math.round(g/Uc)),x=new zn(m,g,_,y).rotateX(-Math.PI/2),T=x.attributes.position;for(let C=0;C<T.count;C++){const I=T.getX(C)+v+m/2,w=T.getZ(C)+p+g/2;T.setXYZ(C,I,t.height(I,w),w)}x.computeVertexNormals(),x.computeBoundingSphere();const b=new Dt(x,e);b.receiveShadow=!0,this.group.add(b)}const l=(i+r)/2,c=(o+a)/2,h=15e3,u=new Ks([new rt(-h,-h),new rt(h,-h),new rt(h,h),new rt(-h,h)]);u.holes.push(new qr([new rt(i-l,o-c),new rt(i-l,a-c),new rt(r-l,a-c),new rt(r-l,o-c)]));const f=new rl(u).rotateX(Math.PI/2),d=new Dt(f,e);d.position.set(l,(t.enabled?t.edge:0)-.05,c),d.receiveShadow=!0,this.group.add(d)}buildWater(t){const e=new se({color:"#2a5b66",roughness:.1,metalness:.05}),n={uTime:{value:0},uSkyHor:{value:new pt},uSkyTop:{value:new pt}};this.waterUniforms=n,e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWW = (modelMatrix * vec4(position, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vWW; uniform float uTime; uniform vec3 uSkyHor, uSkyTop;
          float wh(vec2 p) { p = fract(p * vec2(233.34, 851.73)); p += dot(p, p + 23.45); return fract(p.x * p.y); }
          float wn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(wh(i), wh(i + vec2(1, 0)), f.x), mix(wh(i + vec2(0, 1)), wh(i + vec2(1, 1)), f.x), f.y); }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`
          vec3 V = normalize(cameraPosition - vWW);
          float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);
          vec3 kc = mix(vec3(0.04, 0.12, 0.14), mix(uSkyTop, uSkyHor, 0.6) * 0.9, 0.25 + 0.6 * fres);
          vec4 diffuseColor = vec4(kc, opacity);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          { vec2 q = vWW.xz * 0.7; float t = uTime;
            float nx = wn(q + vec2(t * 0.5, 0.0)) - wn(q + vec2(t * 0.5 + 0.7, 0.0));
            float nz = wn(q.yx + vec2(0.0, t * 0.4)) - wn(q.yx + vec2(0.7, t * 0.4));
            normal = normalize(normal + (viewMatrix * vec4(nx * 0.35, 0.0, nz * 0.35, 0.0)).xyz); }`)},e.customProgramCacheKey=()=>"isu-lake-v1";for(const i of t){if(i.pool)continue;const r=i.ring.map(([d,p])=>new rt(d,p)),o=(i.holes||[]).map(d=>d.map(([p,v])=>new rt(p,v)));let a;try{a=Rn.triangulateShape(r,o)}catch{continue}const l=r.concat(...o),c=[],h=[];for(const d of l)c.push(d.x,(i.level||0)+.02,d.y);for(const d of a)h.push(d[0],d[2],d[1]);if(h.length>=3){const d=h[0]*3,p=h[1]*3,v=h[2]*3,m=c[p]-c[d],g=c[p+2]-c[d+2],_=c[v]-c[d],y=c[v+2]-c[d+2];if(g*_-m*y<0)for(let x=0;x<h.length;x+=3){const T=h[x+1];h[x+1]=h[x+2],h[x+2]=T}}const u=new _e;u.setAttribute("position",new Yt(c,3)),u.setIndex(h),u.computeVertexNormals();const f=new Dt(u,e);f.receiveShadow=!0,this.group.add(f)}}bakeRegion(t,e,n,i,r,o=null){const a=this.cam,l=(i-e)/2,c=(r-n)/2;a.left=-l,a.right=l,a.top=c,a.bottom=-c,a.position.set((e+i)/2,1e3,(n+r)/2),a.lookAt((e+i)/2,0,(n+r)/2);const h=t.width;if(o){const[g,_,y]=o,x=h/y;a.setViewOffset(h,h,g*x,_*x,x,x),t.viewport.set(g*x,h-(_+1)*x,x,x),t.scissor.set(g*x,h-(_+1)*x,x,x),t.scissorTest=!0,t.texture.generateMipmaps=g===y-1&&_===y-1}else a.clearViewOffset(),t.viewport.set(0,0,h,h),t.scissor.set(0,0,h,h),t.scissorTest=!1,t.texture.generateMipmaps=!0;a.updateProjectionMatrix();const u=this.renderer,f=u.getRenderTarget(),d=u.autoClear,p=u.shadowMap.autoUpdate,v=u.getClearColor(new pt),m=u.getClearAlpha();this.groundUniforms.uAlbedoOnly.value=1,u.shadowMap.autoUpdate=!1,u.setRenderTarget(t),u.setClearColor(10126944,1),u.clear(),u.render(this.bakeScene,a),u.setRenderTarget(f),u.setClearColor(v,m),u.autoClear=d,u.shadowMap.autoUpdate=p,this.groundUniforms.uAlbedoOnly.value=0}update(t,e=!1){(this.dirty||e)&&(this.bakeRegion(this.farRT,this.fx0,this.fz0,this.fx1,this.fz1),this.dirty=!1,this.nearC.set(1e9,1e9));const n=ji/2;if(this.job){const a=this.job,l=3;if(this.bakeRegion(this.nearBack,a.cx-n,a.cz-n,a.cx+n,a.cz+n,[a.k%l,Math.floor(a.k/l),l]),++a.k===l*l){const c=this.nearRT;this.nearRT=this.nearBack,this.nearBack=c,this.uniforms.uNear.value=this.nearRT.texture,this.uniforms.uNearMin.value.set(a.cx-n,a.cz-n),this.job=null}return}const i=t.x-this.nearC.x,r=t.z-this.nearC.y,o=Math.hypot(i,r);if(o>ji*.18){const a=ji/Cs*8,l=Math.round(t.x/a)*a,c=Math.round(t.z/a)*a;this.nearC.set(l,c),o>ji*.45||e?(this.bakeRegion(this.nearRT,l-n,c-n,l+n,c+n),this.uniforms.uNearMin.value.set(l-n,c-n)):this.job={cx:l,cz:c,k:0}}}invalidate(){this.dirty=!0}}const li=["plain","red_brick","buff_brick","limestone","concrete","stucco","metal_panel","roof_slate","roof_shingle","roof_flat"],Re=Object.fromEntries(li.map((s,t)=>[s,t])),Jg={limestone:[2,2]};function Qg(){const s=(t,e)=>{const n=li.length,i=new Uint8Array(4*n);for(let o=0;o<n;o++)i.set(t,o*4);const r=new Qr(i,1,1,n);return e&&(r.colorSpace=Ve),r.needsUpdate=!0,r};return{alb:s([255,255,255,255],!0),nr:s([128,128,255,220],!1)}}const tv=s=>new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=s});async function ev(s,t=1024){const e=await(await fetch(`${s}textures/manifest.json`)).json(),n=li.length,i=new Uint8Array(t*t*4*n),r=new Uint8Array(t*t*4*n),o=[],a=[],l=document.createElement("canvas");l.width=l.height=t;const c=l.getContext("2d",{willReadFrequently:!0});for(let u=0;u<n;u++){const f=li[u],d=e[f],p=u*t*t*4;if(!d){for(let T=0;T<t*t;T++)i.set([255,255,255,255],p+T*4),r.set([128,128,255,220],p+T*4);o.push(new rt(1,1)),a.push(new pt(1,1,1));continue}const[v,m,g]=await Promise.all(["diff","nor","rough"].map(T=>tv(`${s}textures/${f}/${T}.jpg`)));c.drawImage(v,0,0,t,t),i.set(c.getImageData(0,0,t,t).data,p),c.drawImage(m,0,0,t,t);const _=c.getImageData(0,0,t,t).data;c.drawImage(g,0,0,t,t);const y=c.getImageData(0,0,t,t).data;for(let T=0;T<t*t;T++)_[T*4+3]=y[T*4];r.set(_,p);const x=Jg[f]||[d.widthM,d.heightM];o.push(new rt(x[0],x[1])),a.push(new pt(d.meanHex))}const h=(u,f)=>{const d=new Qr(u,t,t,n);return d.wrapS=d.wrapT=Gr,d.minFilter=Yn,d.magFilter=yn,d.generateMipmaps=!0,d.anisotropy=8,f&&(d.colorSpace=Ve),d.needsUpdate=!0,d};return{alb:h(i,!0),nr:h(r,!1),sizes:o,means:a}}function Cn(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Nc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=Nc(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Nc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ze(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const ai=[0,-150];function xn(s,t){const e=s.index?s.toNonIndexed():s,n=new pt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)i[r]=n.r,i[r+1]=n.g,i[r+2]=n.b;return e.setAttribute("color",new ze(i,3)),e.attributes.uv&&e.deleteAttribute("uv"),e}function zc(s,t,e){const n=Xs(s);if(!n)return null;const i=[[[n.u0,n.v0],[n.u1,n.v0],[0,-1]],[[n.u1,n.v1],[n.u0,n.v1],[0,1]],[[n.u0,n.v1],[n.u0,n.v0],[-1,0]],[[n.u1,n.v0],[n.u1,n.v1],[1,0]]];let r=null;for(const[o,a,l]of i){const c=n.toW(...o),h=n.toW(...a),u=n.toW(l[0],l[1]),f=(c[0]+h[0])/2,d=(c[1]+h[1])/2,p=Math.hypot(t-f,e-d)||1,v=(u[0]*(t-f)+u[1]*(e-d))/p;(!r||v>r.score)&&(r={score:v,a:c,b:h,nx:u[0],nz:u[1],mx:f,mz:d,len:Math.hypot(h[0]-c[0],h[1]-c[1])})}return r}function nv(s,t,{cols:e=4,colH:n=9,base:i=1.5,stone:r="#d2c6aa",spacing:o=3.4,depth:a=4.2}){const l=[],c=(e-1)*o+3;for(let d=0;d<4;d++)l.push(xn(new de(c+2-d*.3,i/4,a+3-d*.7).translate(0,i/8+d*i/4,(a+3-d*.7)/2-.2),r));for(let d=0;d<e;d++){const p=-((e-1)*o)/2+d*o,v=a-.8;l.push(xn(new le(.42,.5,n,16).translate(p,i+n/2,v),r)),l.push(xn(new de(1.25,.35,1.25).translate(p,i+.17,v),r)),l.push(xn(new de(1.2,.45,1.2).translate(p,i+n-.22,v),r))}const h=i+n;l.push(xn(new de(c,1.4,a).translate(0,h+.7,a/2),r));const u=new Ks([new rt(-c/2-.2,0),new rt(c/2+.2,0),new rt(0,c*.2)]);l.push(xn(new so(u,{depth:a,bevelEnabled:!1}).translate(0,h+1.4,0),r));const f=new Dt(Cn(l),new se({vertexColors:!0,roughness:.85}));return f.position.set(s.mx-s.nx*.3,t,s.mz-s.nz*.3),f.rotation.y=Math.atan2(s.nx,s.nz),f.castShadow=!0,f.receiveShadow=!0,f}function iv(s,t,e,n,i,r,o){const a=[xn(new le(i,i,n,20).translate(0,n/2,0),r),xn(new le(i+.25,i+.25,.4,20).translate(0,n,0),"#c9bca8"),xn(new dn(i+.35,i*2.6,20).translate(0,n+i*1.3,0),o)],l=new Dt(Cn(a),new se({vertexColors:!0,roughness:.85}));return l.position.set(s,e,t),l.castShadow=!0,l.receiveShadow=!0,l}function sv(s,t,e,n,i,r,o,a){const l=[xn(new de(r,i,r).translate(0,i/2,0),o),xn(new de(r+.4,.5,r+.4).translate(0,i,0),"#c0aa84"),xn(new dn(r*.78,r*1.5,4).rotateY(Math.PI/4).translate(0,i+r*.75,0),a)],c=new Dt(Cn(l),new se({vertexColors:!0,roughness:.85}));return c.position.set(s,n,t),c.rotation.y=e,c.castShadow=!0,c.receiveShadow=!0,c}function rv(s,t,e){const n=new re,i=a=>{var l;return((l=s.buildings.find(c=>c.n===a))==null?void 0:l.fa)||{}},r=(a,l)=>{const c=t.buildingByName(a);if(!c)return;const h=zc(c.ring,ai[0],ai[1]);if(!h)return;let u=0;for(;u<40&&!Fe(h.mx-h.nx*u,h.mz-h.nz*u,c.ring);)u+=.5;const f={mx:h.mx-h.nx*(u-.3),mz:h.mz-h.nz*(u-.3),nx:h.nx,nz:h.nz};n.add(nv(f,c.ground,l));const d=l.cols||4,p=l.spacing||3.4,v=l.depth||4.2,m=l.base||1.5,g=(d-1)*p+3,_=-f.nz,y=f.nx,x=(T,b,C)=>[[-T,b],[T,b],[T,C],[-T,C]].map(([I,w])=>[f.mx+_*I+f.nx*w,f.mz+y*I+f.nz*w]);for(let T=0;T<4;T++){const b=x((g+2-T*.3)/2,-.2,v+2.8-T*.7),C=b.map(w=>w[0]),I=b.map(w=>w[1]);e.add({id:-10-T,ring:b,x0:Math.min(...C),x1:Math.max(...C),z0:Math.min(...I),z1:Math.max(...I),base:c.ground-1,top:c.ground+(T+1)*m/4,name:"",cat:4,area:1})}for(let T=0;T<d;T++){const b=-((d-1)*p)/2+T*p,C=v-.8;e.addCylinder(f.mx+_*b+f.nx*C,f.mz+y*b+f.nz*C,.5,c.ground+m+(l.colH||9))}};r("Beardshear Hall",{cols:4,colH:9.5,base:2.2,stone:i("Beardshear Hall").w||"#c6b39b"}),r("Curtiss Hall",{cols:4,colH:8.5,base:1.8,stone:i("Curtiss Hall").w||"#b4a995"}),r("Marston Hall",{cols:4,colH:7.8,base:2,stone:i("Marston Hall").w||"#c2beb2",depth:2.4});const o=(a,l)=>{const c=t.buildingByName(a);if(!c)return;const h=zc(c.ring,ai[0],ai[1]);h&&n.add(l(c,h))};return o("Morrill Hall",(a,l)=>{const c=Math.hypot(l.a[0]-ai[0],l.a[1]-ai[1])<Math.hypot(l.b[0]-ai[0],l.b[1]-ai[1])?l.a:l.b,[h,u]=Ge(a.ring),f=1.6/Math.hypot(h-c[0],u-c[1]),d=[c[0]+(h-c[0])*f,c[1]+(u-c[1])*f],p=a.top-a.ground+1.5;return e.addCylinder(d[0],d[1],2.6,a.ground+p),iv(d[0],d[1],a.ground,p,2.6,i("Morrill Hall").w||"#bf7a5e",i("Morrill Hall").rc||"#5f6f7a")}),o("Catt Hall",(a,l)=>{const c=new re,h=Math.atan2(l.nx,l.nz),u=a.top-a.ground+3,f=(l.b[0]-l.a[0])/l.len,d=(l.b[1]-l.a[1])/l.len;for(const[p,v]of[[l.a,1],[l.b,-1]]){const m=p[0]+f*2.3*v-l.nx*1.8,g=p[1]+d*2.3*v-l.nz*1.8;c.add(sv(m,g,h,a.ground,u,4.6,i("Catt Hall").w||"#9a5c47",i("Catt Hall").rc||"#6b6f78"))}return c}),n}const fe={brick:["#8b4a36","#954f3a","#7e4231","#a05a42","#8a5040","#9a5a46"],lime:["#cfc3a2","#d6cbb0","#c4b894","#d2c6a8"],buff:["#b8976e","#c2a37c","#b08c66"],modern:["#a9a49a","#8f9398","#b4b1aa","#7f8790"],beige:["#c9b79a","#b5a48a","#c2b59f"],siding:["#e8e4da","#c9d2d6","#d9cba8","#a9b59a","#e2d7b5","#b8bcc2","#8f9aa6","#c7a98a","#d8d2c4","#9fb0b8"],commercial:["#a8735a","#b9a58a","#8d8f92","#c4b8a4","#7f5643","#9c8b78"],utility:["#a7a59e","#b9b4a6","#8e9196"],concrete:["#bdb8ae","#b3aea4"],barn:["#9c3b2e","#8e3a2c"],glass:["#cfdcdf"],roofFlat:["#7d7f82","#6f7174","#8a8b8c","#66686b","#90908c"],roofPitch:["#4a4c52","#5b4b40","#3f4248","#6b5848","#55585e"]},Uh={"Beardshear Hall":{wall:"#d8caa4",win:5},"Curtiss Hall":{wall:"#d4c8a6",win:5},"Memorial Union":{wall:"#d3c6a4",win:5},"Morrill Hall":{wall:"#8c4632",win:5},"Catt Hall":{wall:"#9a4b35",win:5,roof:"hipped",roofCol:"#4b3a36"},"Farm House Museum":{wall:"#e2d6bc",win:4,roof:"hipped",roofCol:"#4a4c52"},"Farm House":{wall:"#e2d6bc",win:4,roof:"hipped",roofCol:"#4a4c52"},"Parks Library":{wall:"#93583f",win:5},"Marston Hall":{wall:"#8e4c38",win:5},"State Gymnasium":{wall:"#8f4b36",win:1},"Carver Hall":{wall:"#a58a6c",win:2},"Gilman Hall":{wall:"#8d5640",win:1},"Hilton Coliseum":{wall:"#c4beb2",win:0,roofCol:"#e8e6e0"},"Stephens Auditorium":{wall:"#c9c1b2",win:0},"Sloss House":{wall:"#e0d3b5",win:4,roof:"hipped",roofCol:"#4b3a36"}},De={none:0,punched:1,ribbon:2,curtain:3,house:4,classical:5};function Ue(s,t){return s[Math.floor(t*s.length)%s.length]}function ov(s,t,e){const n=Uh[s.n||s.pn],i=$r(s.id),r=$r(s.id*7+3);let o,a,l,c=3.6;switch(s.c){case 0:case 9:{i<.55?(o=Ue(fe.brick,r),a=De.punched):i<.72?(o=Ue(fe.lime,r),a=De.classical):i<.84?(o=Ue(fe.buff,r),a=De.punched):(o=Ue(fe.modern,r),a=r<.5?De.curtain:De.ribbon);break}case 1:o=i<.5?Ue(fe.brick,r):i<.75?Ue(fe.buff,r):Ue(fe.beige,r),a=De.punched,c=3.1;break;case 2:o=Ue(fe.siding,r),a=De.house,c=2.9;break;case 3:o=Ue(fe.commercial,r),a=i<.5?De.ribbon:De.punched,c=3.6;break;case 4:o=Ue(fe.utility,r),a=De.none;break;case 5:o=Ue(fe.concrete,r),a=De.none;break;case 6:o=Ue(fe.utility,r),a=De.none;break;case 7:o=s.n&&/greenhouse/i.test(s.n)||i<.4?fe.glass[0]:Ue(fe.barn,r),a=De.none;break;default:t<260?(o=Ue(fe.siding,r),a=De.house,c=2.9):t<1400?(o=i<.5?Ue(fe.commercial,r):Ue(fe.beige,r),a=De.punched,c=3.2):(o=i<.6?Ue(fe.brick,r):Ue(fe.modern,r),a=i<.6?De.punched:De.ribbon)}l=s.r==="hipped"||s.r==="gabled"||s.r==="pyramidal"||n&&n.roof?Ue(fe.roofPitch,r):Ue(fe.roofFlat,i),n&&(n.wall&&(o=n.wall),n.win!=null&&(a=n.win),n.roofCol&&(l=n.roofCol));let u=fe.brick.includes(o)||fe.buff.includes(o)?"#cdbf9c":null;s.ar&&(l=s.ar);const f=s.fa;if(f){f.w&&(o=f.w),f.t?u=f.t:f.m&&/limestone|concrete|glass|stucco|metal/.test(f.m)&&(u=null),f.win&&Fc[f.win]!=null&&(a=Fc[f.win]);const d=f.r&&/hip|gable|mansard|mixed|pyramid/.test(f.r);f.rc&&(d||!s.ar)&&(l=f.rc)}return(s.n||s.pn)==="Memorial Union"&&(l="#86a397"),s.wc&&/^#?[0-9a-f]{6}$/i.test(s.wc)&&(o=s.wc.startsWith("#")?s.wc:"#"+s.wc),s.rc&&/^#?[0-9a-f]{6}$/i.test(s.rc)&&(l=s.rc.startsWith("#")?s.rc:"#"+s.rc),s.rc==="white"&&(l="#e8e6e0"),e<4.2&&a!==De.none&&(a=s.c===2?De.house:De.none),{wall:o,win:a,roofCol:l,floor:c,trim:u}}const Fc={punched:1,ribbon:2,curtain:3,sparse:4,"tall-arched":5};function av(s,t){const e=s.fa&&s.fa.m||"";if(/limestone|stone/.test(e))return Re.limestone;if(/buff/.test(e))return Re.buff_brick;if(/brick/.test(e))return Re.red_brick;if(/concrete|glass/.test(e))return Re.concrete;if(/stucco/.test(e))return Re.stucco;if(/metal/.test(e))return Re.metal_panel;if(fe.brick.includes(t)||fe.barn.includes(t))return Re.red_brick;if(fe.buff.includes(t))return Re.buff_brick;if(fe.lime.includes(t))return Re.limestone;if(fe.siding.includes(t))return Re.stucco;if(fe.utility.includes(t))return Re.metal_panel;if(fe.glass.includes(t))return Re.plain;const n=new pt(t);return n.r>n.g*1.25&&n.r>n.b*1.3?Re.red_brick:Re.concrete}function lv(s,t){if(s.r)return s.r;const e=s.fa&&s.fa.r;if(e){if(/hip|mansard|mixed/.test(e))return"hipped";if(/gable/.test(e))return"gabled";if(/pyramid/.test(e))return"pyramidal";if(/dome/.test(e))return s.n==="Beardshear Hall","flat";if(/flat/.test(e))return"flat"}return t&&t.roof||"flat"}class cv{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.t=[],this.m=[],this.gd=[],this.trim=null,this.yOff=0,this.slot=0,this.gnd=null}tri(t,e,n,i,r,o){const a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],u=n[1]-t[1],f=n[2]-t[2];let d=l*f-c*u,p=c*h-a*f,v=a*u-l*h,m=!1;o&&d*o[0]+p*o[1]+v*o[2]<0&&(m=!0,d=-d,p=-p,v=-v);const g=Math.hypot(d,p,v)||1;d/=g,p/=g,v/=g;const _=m?[t,n,e]:[t,e,n],y=m?[0,2,1]:[0,1,2];for(let x=0;x<3;x++){const T=_[x];this.p.push(T[0],T[1]+this.yOff,T[2]),this.n.push(d,p,v),this.c.push(i.r,i.g,i.b);const b=y[x];this.w.push(r?r[b*2]:0,r?r[b*2+1]:0,r?r[6]:0,r?r[7]:0),this.m.push(this.slot),this.gd.push(this.gnd?this.gnd[b]:-99);const C=r&&this.trim;this.t.push(C?C[0]:0,C?C[1]:0,C?C[2]:0,C?C[3]:-1)}}quad(t,e,n,i,r,o,a){const l=o?[o[0],o[1],o[2],o[3],o[4],o[5],o[8],o[9]]:null,c=o?[o[0],o[1],o[4],o[5],o[6],o[7],o[8],o[9]]:null,h=this.quadGnd;this.gnd=h?[h[0],h[1],h[2]]:null,this.tri(t,e,n,r,l,a),this.gnd=h?[h[0],h[2],h[3]]:null,this.tri(t,n,i,r,c,a),this.gnd=null}build(){const t=new _e;return t.setAttribute("position",new Yt(this.p,3)),t.setAttribute("normal",new Yt(this.n,3)),t.setAttribute("color",new Yt(this.c,3)),t.setAttribute("aWin",new Yt(this.w,4)),t.setAttribute("aTrim",new Yt(this.t,4)),t.setAttribute("aMat",new Yt(this.m,1)),t.setAttribute("aGnd",new Yt(this.gd,1)),t}box(t,e,n,i,r,o,a,l){const c=Math.cos(o),h=Math.sin(o),u=(m,g,_)=>[t+m*c-g*h,_,e+m*h+g*c],f=n/2,d=i/2,p=a+r,v=[[-f,-d],[f,-d],[f,d],[-f,d]];for(let m=0;m<4;m++){const[g,_]=v[m],[y,x]=v[(m+1)%4],T=(g+y)/2,b=(_+x)/2,C=[T*c-b*h,0,T*h+b*c];this.quad(u(g,_,a),u(y,x,a),u(y,x,p),u(g,_,p),l,null,C)}this.quad(u(-f,-d,p),u(f,-d,p),u(f,d,p),u(-f,d,p),l,null,[0,1,0])}}new pt;function Rs(s,t=0){const e=new pt(s);return t&&e.offsetHSL(0,0,t),e}function hv(s,t){const e=new cv,n=[];for(const c of s.buildings){if(c.skip)continue;const h=Ne(c.p);if(h.length<3)continue;const u=(c.holes||[]).map(Ne).filter(ft=>ft.length>=3),f=jr(h),d=Math.abs(f),p=Math.max(c.h,2.5),v=ro(h),m=t.footprintStats(h),g=m.mean;e.yOff=g;const _=c.m?Math.min(c.m,p-.3):Math.min(0,m.min-g)-.8,y=ov(c,d,p),x=Uh[c.n||c.pn],T=lv(c,x),b=Rs(y.wall,($r(c.id*13)-.5)*.04),C=Rs(y.roofCol),I=$r(c.id*31)*1e3;let w=p,M=p,E=null;if((T==="hipped"||T==="gabled"||T==="pyramidal")&&d<6e3)if(E=Xs(h),E&&d/E.area>.72){const ft=Math.min(E.wid*.42,c.c===2||c.c===4?3.6:6);w=Math.max(p-ft,_+2.4),M=w+ft}else E=null;let V=null;!E&&!u.length&&(T==="hipped"||T==="gabled"||T==="pyramidal")&&c.c!==6&&(V=gv(h,f,p-_),V&&(w=p-V.rise,M=p));const N=T==="dome";N&&(w=p-6,M=p);const H=E||N||V?w:p;if(y.trim){const ft=new pt(y.trim);e.trim=[ft.r,ft.g,ft.b,H]}else e.trim=null;const F=av(c,y.wall);e.slot=F;const Y=[{r:h,outward:-$s(h)}].concat(u.map(ft=>({r:ft,outward:$s(ft)})));if(c.c!==6)for(const{r:ft,outward:q}of Y){let it=0;for(let Et=0;Et<ft.length;Et++){const G=ft[Et],D=ft[(Et+1)%ft.length],Q=D[0]-G[0],W=D[1]-G[1],ht=Math.hypot(Q,W);if(ht<.01)continue;const _t=[-q*W,0,q*Q],Tt=it+ht,Ot=t.height(G[0],G[1])-g,tt=t.height(D[0],D[1])-g;e.quadGnd=[Ot,tt,tt,Ot],e.quad([G[0],_,G[1]],[D[0],_,D[1]],[D[0],H,D[1]],[G[0],H,G[1]],b,[it,_,Tt,_,Tt,H,it,H,y.win,I+Et*.37],_t),e.quadGnd=null,it=Tt}}e.trim=null;const et=!!(E||V);if(e.slot=N?Re.plain:et?c.c===2||c.c===4||d<260?Re.roof_shingle:Re.roof_slate:Re.roof_flat,E)xv(e,E,w,M,T,C,b);else if(V)vv(e,h,V.ring,w,M,C);else if(N)_v(e,h,w,M,C);else{Kr(e,h,u,p,C),(c.c===6||_>.5)&&Kr(e,h,u,_,C,!0);const ft=typeof location<"u"&&location.search||"";if(c.c!==2&&c.c!==4&&c.c!==6&&c.c!==7&&d>120&&h.length<=120&&!/nodetail/.test(ft)){const it=y.trim?Rs(y.trim):Rs(y.wall,.06);if((F===Re.limestone||y.trim)&&(c.c===0||c.c===9||c.c===1)&&p>7&&!/nocornice/.test(ft)&&(e.slot=Re.limestone,fv(e,h,f,p-.55,p,.3,it)),e.slot=F,/noparapet/.test(ft)||dv(e,h,f,p,c.c===0||c.c===9?.85:.55,b,it),d>450){e.slot=Re.metal_panel;const Et=mv(c.id),G=Xs(h),D=Math.min(7,Math.max(1,Math.floor(d/650)));for(let Q=0,W=0;Q<D&&W<40;W++){const ht=v.x0+Et()*(v.x1-v.x0),_t=v.z0+Et()*(v.z1-v.z0);if(!Fe(ht,_t,h)||pv(ht,_t,h)<4)continue;const Tt=2+Et()*4,Ot=1.6+Et()*3,tt=1.1+Et()*1.6;e.box(ht,_t,Tt,Ot,tt,G?G.ang:0,p,Rs(Et()<.5?"#b9bdbf":"#9ea3a6")),Q++}}}}const $=E||V?(w+M)/2:N?p-2:p,mt={id:c.id,ring:h,...v,base:g+(c.c===6?Math.max(_,p-.5):_),top:g+$,ground:g,h:p,name:c.n||"",cat:c.c,area:d};n.push(mt)}const i=e.build(),r=Qg(),o={uNight:{value:0},uSnow:{value:0},uSkyHor:{value:new pt},uSkyTop:{value:new pt},uLit:{value:.5},uAlb:{value:r.alb},uNR:{value:r.nr},uTexOn:{value:0},uTexSize:{value:li.map(()=>new rt(1,1))},uTexMean:{value:li.map(()=>new pt(1,1,1))}},a=new se({vertexColors:!0,roughness:.88,metalness:0});a.onBeforeCompile=c=>{Object.assign(c.uniforms,o),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aWin; attribute vec4 aTrim; attribute float aMat; attribute float aGnd;
        varying vec4 vWin; varying vec4 vTrim; varying vec3 vWN; varying vec3 vBPos; varying float vMat; varying float vGnd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWin = aWin; vTrim = aTrim; vWN = normal; vMat = aMat; vGnd = aGnd; vBPos = (modelMatrix * vec4(position, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vWin; varying vec4 vTrim; varying vec3 vWN; varying vec3 vBPos; varying float vMat; varying float vGnd;
        uniform float uNight, uSnow, uLit, uTexOn; uniform vec3 uSkyHor, uSkyTop;
        uniform sampler2DArray uAlb, uNR; uniform vec2 uTexSize[${li.length}]; uniform vec3 uTexMean[${li.length}];
        float bh(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
        float bn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }
        float box(vec2 c, vec2 lo, vec2 hi, vec2 aa) {
          return smoothstep(lo.x - aa.x, lo.x + aa.x, c.x) * (1.0 - smoothstep(hi.x - aa.x, hi.x + aa.x, c.x)) *
                 smoothstep(lo.y - aa.y, lo.y + aa.y, c.y) * (1.0 - smoothstep(hi.y - aa.y, hi.y + aa.y, c.y)); }`).replace("#include <color_fragment>",`
        float style = floor(vWin.z + 0.5);
        float seed = vWin.w;
        vec2 wv = vWin.xy;
        vec3 WN = normalize(vWN);
        float isWall = 1.0 - step(0.5, abs(WN.y));
        int mi = int(vMat + 0.5);
        vec2 tuv = isWall > 0.5 ? wv / uTexSize[mi] : vec2(vBPos.x, vBPos.z) / uTexSize[mi];
        vec4 talb = texture(uAlb, vec3(tuv, float(mi)));
        vec4 tnr = texture(uNR, vec3(tuv, float(mi)));
        vec3 wc = vColor * mix(vec3(1.0), talb.rgb / max(uTexMean[mi], vec3(0.02)), uTexOn);
        float glass = 0.0, lit = 0.0, frame = 0.0, recess = 0.0, door = 0.0, blind = 0.0;
        if (isWall > 0.5 && style > 0.5) {
          float sx = 3.2, fh = 3.6; vec2 lo = vec2(0.26, 0.3), hi = vec2(0.74, 0.82);
          if (style == 2.0) { sx = 1.6; lo = vec2(0.03, 0.36); hi = vec2(0.97, 0.8); }
          else if (style == 3.0) { sx = 1.5; fh = 3.6; lo = vec2(0.025, 0.16); hi = vec2(0.975, 0.96); }
          else if (style == 4.0) { sx = 4.2; fh = 2.9; lo = vec2(0.32, 0.32); hi = vec2(0.64, 0.78); }
          else if (style == 5.0) { sx = 3.4; fh = 4.2; lo = vec2(0.32, 0.2); hi = vec2(0.68, 0.86); }
          vec2 cell = vec2(wv.x / sx, wv.y / fh);
          vec2 ci = floor(cell), cf = fract(cell);
          vec2 aa = fwidth(cell) * 1.2;
          float r = bh(ci + seed);
          float skip = style == 4.0 ? step(0.62, r) : 0.0;
          float lg = vGnd < -90.0 ? 0.0 : vGnd; // local ground under this part of the wall
          float above = step(lg + 0.6, wv.y);
          float win = box(cf, lo, hi, aa) * (1.0 - skip) * above;
          // Doors on the ground floor of academic buildings.
          if ((style == 1.0 || style == 5.0) && ci.y == floor((lg + 0.3) / fh) && abs(lg - ci.y * fh) < 0.8 && bh(ci * 3.1 + seed) < 0.08) {
            door = box(cf, vec2(0.3, 0.0), vec2(0.7, 0.72), aa);
            win = max(win * (1.0 - door), 0.0);
          }
          // Mullions and transom bars.
          float mull = 0.0;
          if (style == 1.0 || style == 5.0 || style == 4.0) {
            float midx = (lo.x + hi.x) * 0.5;
            mull = (1.0 - smoothstep(0.012, 0.012 + aa.x, abs(cf.x - midx))) + (1.0 - smoothstep(0.015, 0.015 + aa.y, abs(cf.y - mix(lo.y, hi.y, 0.68))));
            // Stone/painted surround: sill below, lintel above.
            vec2 lo2 = lo - vec2(0.04, 0.06), hi2 = hi + vec2(0.04, 0.05);
            frame = max(box(cf, lo2, hi2, aa) * (1.0 - skip) * above - win, 0.0);
            // Shadow from the lintel and jamb inside the reveal.
            recess = smoothstep(hi.y - 0.14, hi.y, cf.y) * 0.55 + (1.0 - smoothstep(lo.x, lo.x + 0.06, cf.x)) * 0.35;
          } else if (style == 3.0) {
            // Curtain wall: opaque spandrel at each floor line, thin mullions.
            win *= 1.0 - box(cf, vec2(-0.1, -0.1), vec2(1.1, 0.16), aa) * 0.0;
            mull = 1.0 - smoothstep(0.012, 0.012 + aa.y, abs(cf.y - 0.58));
          } else if (style == 2.0) {
            mull = 1.0 - smoothstep(0.02, 0.02 + aa.x, abs(cf.x - 0.5));
          }
          glass = clamp(win - mull * win, 0.0, 1.0);
          frame = clamp(frame + mull * win * 0.0, 0.0, 1.0);
          float bar = clamp(mull * win, 0.0, 1.0);
          lit = step(1.0 - uLit, bh(ci * 1.37 + seed * 3.1));
          blind = step(0.72, bh(ci * 2.7 + seed));
          // Window bars use a light painted frame colour.
          wc = mix(wc, vec3(0.78, 0.77, 0.74), bar * 0.9);
        }
        // Grime near the ground, trim bands, cornice/belt course.
        if (isWall > 0.5) {
          float lgw = vGnd < -90.0 ? 0.0 : vGnd;
          wc *= 0.8 + 0.2 * smoothstep(lgw - 0.5, lgw + 2.4, wv.y);
          wc *= 0.97 + 0.06 * bn(vec2(wv.x * 0.35, wv.y * 0.6));
          if (vTrim.a > 0.0) {
            float band = step(vTrim.a - 0.7, wv.y);
            float belt = step(abs(wv.y - lgw - 1.0), 0.16);
            vec3 trimC = vTrim.rgb * mix(vec3(1.0), texture(uAlb, vec3(wv / 2.0, 3.0)).rgb / max(uTexMean[3], vec3(0.02)), uTexOn * 0.8);
            wc = mix(wc, trimC, clamp(band + frame + belt, 0.0, 1.0));
          }
        } else {
          float sn = uSnow * smoothstep(0.3, 0.7, WN.y);
          wc = mix(wc, vec3(0.88, 0.9, 0.94), sn * smoothstep(0.2, 0.5, bn(vBPos.xz * 0.6) * 0.6 + uSnow * 0.6));
        }
        // Glass: sky reflection by fresnel over a dim interior (some blinds drawn).
        vec3 V = normalize(cameraPosition - vBPos);
        vec3 Rv = reflect(-V, WN);
        float fres = pow(1.0 - clamp(dot(V, WN), 0.0, 1.0), 3.0);
        vec3 skyR = Rv.y > 0.0 ? mix(uSkyHor, uSkyTop, smoothstep(0.0, 0.6, Rv.y)) : mix(uSkyHor * 0.5, vec3(0.1, 0.11, 0.09), smoothstep(0.0, -0.3, Rv.y));
        vec3 interior = mix(vec3(0.035, 0.04, 0.045), vec3(0.32, 0.29, 0.24), blind * 0.6);
        vec3 glassCol = mix(interior, skyR * 0.9, 0.22 + 0.7 * fres) * (1.0 - recess * 0.6);
        vec3 doorCol = vec3(0.09, 0.07, 0.06);
        diffuseColor.rgb = mix(mix(wc, glassCol, glass), doorCol, door);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += glass * lit * uNight * vec3(1.0, 0.72, 0.4) * (0.45 + 0.35 * bh(floor(vWin.xy / 3.0) + 7.0)) * (1.0 - blind * 0.5);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(roughnessFactor, clamp(tnr.a, 0.35, 1.0), uTexOn), 0.06, glass);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (uTexOn > 0.5 && glass < 0.5 && mi > 0) {
          vec3 nts = tnr.xyz * 2.0 - 1.0;
          nts.xy *= 1.3;
          vec3 T = isWall > 0.5 ? normalize(vec3(-WN.z, 0.0, WN.x)) : vec3(1.0, 0.0, 0.0);
          vec3 B = isWall > 0.5 ? vec3(0.0, 1.0, 0.0) : normalize(cross(WN, T));
          vec3 nw = normalize(T * nts.x + B * nts.y + WN * nts.z);
          normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz);
        }`)},a.customProgramCacheKey=()=>"isu-bldg-v5";const l=new Dt(i,a);return l.castShadow=!0,l.receiveShadow=!0,{mesh:l,uniforms:o,colliders:n}}function Nh(s,t,e){const n=s.length,i=[],r=$s(s);for(let a=0;a<n;a++){const l=s[(a-1+n)%n],c=s[a],h=s[(a+1)%n];let u=c[0]-l[0],f=c[1]-l[1],d=h[0]-c[0],p=h[1]-c[1];const v=Math.hypot(u,f)||1,m=Math.hypot(d,p)||1;u/=v,f/=v,d/=m,p/=m;const g=[-f*r,u*r],_=[-p*r,d*r];let y=g[0]+_[0],x=g[1]+_[1];const T=Math.hypot(y,x);T<1e-6?(y=g[0],x=g[1]):(y/=T,x/=T);const b=y*g[0]+x*g[1],C=e/Math.max(b,.3);i.push([c[0]+y*C,c[1]+x*C])}for(let a=0;a<n;a++){const l=s[a],c=s[(a+1)%n],h=i[a],u=i[(a+1)%n];if((c[0]-l[0])*(u[0]-h[0])+(c[1]-l[1])*(u[1]-h[1])<=0)return null}const o=jr(i);if(Math.sign(o)!==Math.sign(t)||Math.abs(o)<Math.abs(t)*.08||zh(i))return null;for(const a of i)if(!Fe(a[0],a[1],s))return null;return i}function zh(s){const t=s.length,e=(n,i,r)=>(i[0]-n[0])*(r[1]-n[1])-(i[1]-n[1])*(r[0]-n[0]);for(let n=0;n<t;n++){const i=s[n],r=s[(n+1)%t];for(let o=n+2;o<t;o++){if(n===0&&o===t-1)continue;const a=s[o],l=s[(o+1)%t],c=e(i,r,a),h=e(i,r,l),u=e(a,l,i),f=e(a,l,r);if(c>0!=h>0&&u>0!=f>0)return!0}}return!1}function $s(s){let t=-1,e=0;for(let h=0;h<s.length;h++){const u=s[h],f=s[(h+1)%s.length],d=Math.hypot(f[0]-u[0],f[1]-u[1]);d>t&&(t=d,e=h)}const n=s[e],i=s[(e+1)%s.length],r=(i[0]-n[0])/t,o=(i[1]-n[1])/t,a=Math.min(.05,t*.01),l=(n[0]+i[0])/2-o*a,c=(n[1]+i[1])/2+r*a;return Fe(l,c,s)?1:-1}function uv(s,t,e){const n=s.length,i=[],r=$s(s);for(let o=0;o<n;o++){const a=s[(o-1+n)%n],l=s[o],c=s[(o+1)%n];let h=l[0]-a[0],u=l[1]-a[1],f=c[0]-l[0],d=c[1]-l[1];const p=Math.hypot(h,u)||1,v=Math.hypot(f,d)||1;h/=p,u/=p,f/=v,d/=v;const m=[-u*r,h*r],g=[-d*r,f*r];let _=m[0]+g[0],y=m[1]+g[1];const x=Math.hypot(_,y);x<1e-6?(_=m[0],y=m[1]):(_/=x,y/=x);const T=e/Math.max(_*m[0]+y*m[1],.4);i.push([l[0]+_*T,l[1]+y*T])}return i}function fv(s,t,e,n,i,r,o){const a=uv(t,e,-.3);if(zh(a))return;const l=t.length;let c=0;for(let h=0;h<l;h++){const u=(h+1)%l,f=a[h],d=a[u],p=t[h],v=t[u],m=(f[0]+d[0])/2-(p[0]+v[0])/2,g=(f[1]+d[1])/2-(p[1]+v[1])/2,_=c+Math.hypot(d[0]-f[0],d[1]-f[1]);s.quad([f[0],n,f[1]],[d[0],n,d[1]],[d[0],i,d[1]],[f[0],i,f[1]],o,[c,n,_,n,_,i,c,i,0,0],[m,0,g]),c=_,s.quad([p[0],n,p[1]],[v[0],n,v[1]],[d[0],n,d[1]],[f[0],n,f[1]],o,null,[0,-1,0]),s.quad([f[0],i,f[1]],[d[0],i,d[1]],[v[0],i,v[1]],[p[0],i,p[1]],o,null,[0,1,0])}}function dv(s,t,e,n,i,r,o){const a=n+i,l=t.length,c=Nh(t,e,.32),h=$s(t);let u=0;for(let f=0;f<l;f++){const d=(f+1)%l,p=t[f],v=t[d],m=v[0]-p[0],g=v[1]-p[1],_=u+Math.hypot(m,g),y=[u,n,_,n,_,a,u,a,0,0],x=[h*g,0,-h*m];if(s.quad([p[0],n,p[1]],[v[0],n,v[1]],[v[0],a,v[1]],[p[0],a,p[1]],r,y,x),c){const T=c[f],b=c[d];s.quad([b[0],n,b[1]],[T[0],n,T[1]],[T[0],a,T[1]],[b[0],a,b[1]],r,y,[-x[0],0,-x[2]]),s.quad([p[0],a+.08,p[1]],[v[0],a+.08,v[1]],[b[0],a+.08,b[1]],[T[0],a+.08,T[1]],o,null,[0,1,0]),s.quad([p[0],a,p[1]],[v[0],a,v[1]],[v[0],a+.08,v[1]],[p[0],a+.08,p[1]],o,null,x)}u=_}}function pv(s,t,e){let n=1/0;for(let i=0,r=e.length-1;i<e.length;r=i++){const o=e[r][0],a=e[r][1],l=e[i][0]-o,c=e[i][1]-a,h=l*l+c*c||1;let u=((s-o)*l+(t-a)*c)/h;u=u<0?0:u>1?1:u,n=Math.min(n,Math.hypot(s-o-l*u,t-a-c*u))}return n}function mv(s){let t=s*2654435761>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function gv(s,t,e){if(s.length>80)return null;for(const n of[6,4.8,3.8,3,2.3,1.6]){const i=Nh(s,t,n);if(i){const r=Math.min(n*.75,e*.42);return r<1.2?null:{ring:i,rise:r}}}return null}function vv(s,t,e,n,i,r){const o=t.length;for(let a=0;a<o;a++){const l=(a+1)%o,c=t[a],h=t[l],u=e[a],f=e[l],d=(c[0]+h[0])/2-(u[0]+f[0])/2,p=(c[1]+h[1])/2-(u[1]+f[1])/2;s.quad([c[0],n,c[1]],[h[0],n,h[1]],[f[0],i,f[1]],[u[0],i,u[1]],r,null,[d,1,p])}Kr(s,e,[],i,r),Kr(s,t,[],n,r,!0)}function Kr(s,t,e,n,i,r=!1){const o=t.map(([u,f])=>new rt(u,f)),a=e.map(u=>u.map(([f,d])=>new rt(f,d)));let l;try{l=Rn.triangulateShape(o,a)}catch{return}const c=o.concat(...a),h=r?[0,-1,0]:[0,1,0];for(const u of l){const f=c[u[0]],d=c[u[1]],p=c[u[2]];s.tri([f.x,n,f.y],[d.x,n,d.y],[p.x,n,p.y],i,null,h)}}function xv(s,t,e,n,i,r,o,a){const c=t.u0-.35,h=t.u1+.35,u=t.v0-.35,f=t.v1+.35,d=(u+f)/2,p=(m,g,_)=>{const[y,x]=t.toW(m,g);return[y,_,x]},v=(f-u)/2;if(i==="gabled"){const m=p(0,-1,0),g=p(0,1,0);s.quad(p(c,u,e),p(h,u,e),p(h,d,n),p(c,d,n),r,null,[m[0],1,m[2]]),s.quad(p(h,f,e),p(c,f,e),p(c,d,n),p(h,d,n),r,null,[g[0],1,g[2]]);const _=p(-1,0,0),y=p(1,0,0);s.tri(p(c+.35,u+.35,e),p(c+.35,f-.35,e),p(c+.35,d,n-.2),o,null,_),s.tri(p(h-.35,u+.35,e),p(h-.35,f-.35,e),p(h-.35,d,n-.2),o,null,y)}else{const m=h-c,g=Math.min(v,m/2),_=c+g,y=h-g,x=p(0,-1,0),T=p(0,1,0),b=p(-1,0,0),C=p(1,0,0);s.quad(p(c,u,e),p(h,u,e),p(y,d,n),p(_,d,n),r,null,[x[0],1,x[2]]),s.quad(p(h,f,e),p(c,f,e),p(_,d,n),p(y,d,n),r,null,[T[0],1,T[2]]),s.tri(p(c,f,e),p(c,u,e),p(_,d,n),r,null,[b[0],1,b[2]]),s.tri(p(h,u,e),p(h,f,e),p(y,d,n),r,null,[C[0],1,C[2]])}s.quad(p(c,u,e),p(h,u,e),p(h,f,e),p(c,f,e),o,null,[0,-1,0])}function _v(s,t,e,n,i){const[r,o]=Ge(t),a=7,l=[];for(let c=0;c<=a;c++){const h=c/a,u=Math.cos(h*Math.PI/2),f=e+(n-e)*Math.sin(h*Math.PI/2);l.push(t.map(([d,p])=>[r+(d-r)*u,f,o+(p-o)*u]))}for(let c=0;c<a;c++){const h=l[c],u=l[c+1];for(let f=0;f<h.length;f++){const d=(f+1)%h.length,p=(h[f][0]+h[d][0])/2-r,v=(h[f][2]+h[d][2])/2-o;s.quad(h[f],h[d],u[d],u[f],i,null,[p*.02,1,v*.02])}}}class yv{constructor(t,e=24,n=null){this.terrain=n||{height:()=>0,enabled:!1},this.items=[],this.grid=new Map,this.cell=e,this.stamp=0,this.seen=[],t.forEach(i=>this.add(i)),this.extra=[],this.extraGrid=new Map,this.heightFns=[],this.walls=[]}add(t){const e=this.items.length;this.items.push(t),this.seen.push(0);const n=this.cell;for(let i=Math.floor(t.x0/n);i<=Math.floor(t.x1/n);i++)for(let r=Math.floor(t.z0/n);r<=Math.floor(t.z1/n);r++){const o=i*100003+r;let a=this.grid.get(o);a||this.grid.set(o,a=[]),a.push(e)}}addCylinder(t,e,n,i){const r=this.extra.length;this.extra.push({x:t,z:e,r:n,top:i});const o=this.cell,a=Math.floor(t/o)*100003+Math.floor(e/o);let l=this.extraGrid.get(a);l||this.extraGrid.set(a,l=[]),l.push(r)}near(t,e,n){const i=[];this.stamp++;const r=this.cell;for(let o=Math.floor((t-n)/r);o<=Math.floor((t+n)/r);o++)for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++){const l=this.grid.get(o*100003+a);if(l)for(const c of l)this.seen[c]!==this.stamp&&(this.seen[c]=this.stamp,i.push(this.items[c]))}return i}nearCyl(t,e,n){const i=[],r=this.cell;for(let o=Math.floor((t-n)/r);o<=Math.floor((t+n)/r);o++)for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++){const l=this.extraGrid.get(o*100003+a);if(l)for(const c of l)i.push(this.extra[c])}return i}groundAt(t,e,n=1/0){let i=this.terrain.height(t,e);for(const r of this.near(t,e,.5))t<r.x0||t>r.x1||e<r.z0||e>r.z1||r.top<=n&&r.top>i&&Fe(t,e,r.ring)&&(i=r.top);for(const r of this.heightFns){const o=r(t,e);o<=n&&o>i&&(i=o)}return i}fnHeight(t,e){let n=-1/0;for(const i of this.heightFns){const r=i(t,e);r>n&&(n=r)}return n}blockRaised(t,e,n,i){const r=t.y+i;return this.fnHeight(t.x,t.z)<=r?!1:(this.fnHeight(t.x,n)<=r?t.z=n:this.fnHeight(e,t.z)<=r?t.x=e:(t.x=e,t.z=n),!0)}footprintAt(t,e){for(const n of this.near(t,e,.5))if(!(t<n.x0||t>n.x1||e<n.z0||e>n.z1)&&n.cat!==6&&Fe(t,e,n.ring))return n;return null}solidAt(t,e,n){for(const i of this.near(t,n,.5))if(!(t<i.x0||t>i.x1||n<i.z0||n>i.z1)&&e<i.top&&e>i.base&&Fe(t,n,i.ring))return!0;return!1}resolve(t,e,n,i=.55){let r=!1;for(let o=0;o<3;o++){let a=!1;for(const l of this.near(t.x,t.z,e+.5))t.x<l.x0-e||t.x>l.x1+e||t.z<l.z0-e||t.z>l.z1+e||t.y>=l.top-i||t.y+n<=l.base||Mv(t,e,l.ring)&&(a=!0,r=!0);for(const l of this.walls)t.x<l.x0-e||t.x>l.x1+e||t.z<l.z0-e||t.z>l.z1+e||t.y>=(l.topAt?l.topAt(t.x,t.z):l.top)-i||l.open&&l.open(t.x,t.z)||Sv(t,e,l.ring)&&(a=!0,r=!0);for(const l of this.nearCyl(t.x,t.z,e+1)){if(t.y>=l.top-i)continue;const c=t.x-l.x,h=t.z-l.z,u=Math.hypot(c,h),f=e+l.r;u<f&&u>1e-4&&(t.x=l.x+c/u*f,t.z=l.z+h/u*f,a=!0,r=!0)}if(!a)break}return r}}function Mv(s,t,e){const n=Fe(s.x,s.z,e);let i=1/0,r=0,o=0;for(let l=0,c=e.length-1;l<e.length;c=l++){const h=e[c][0],u=e[c][1],f=e[l][0],d=e[l][1],p=f-h,v=d-u,m=p*p+v*v;let g=m>0?((s.x-h)*p+(s.z-u)*v)/m:0;g=g<0?0:g>1?1:g;const _=h+p*g,y=u+v*g,x=(s.x-_)**2+(s.z-y)**2;x<i&&(i=x,r=_,o=y)}const a=Math.sqrt(i);if(n){const l=(r-s.x)/(a||1),c=(o-s.z)/(a||1);return s.x=r+l*t,s.z=o+c*t,!0}if(a<t){const l=(s.x-r)/(a||1),c=(s.z-o)/(a||1);return s.x=r+l*t,s.z=o+c*t,!0}return!1}function Sv(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const o=e[r][0],a=e[r][1],l=e[i][0],c=e[i][1],h=l-o,u=c-a,f=h*h+u*u;let d=f>0?((s.x-o)*h+(s.z-a)*u)/f:0;d=d<0?0:d>1?1:d;const p=o+h*d,v=a+u*d,m=Math.hypot(s.x-p,s.z-v);m<t&&m>1e-5&&(s.x=p+(s.x-p)/m*t,s.z=v+(s.z-v)/m*t,n=!0)}return n}function wv(){const s=[],t=(r,o,a,l,c)=>{const h=new Zs(r,c),u=h.attributes.position;for(let f=0;f<u.count;f++){const d=u.getX(f),p=u.getY(f),v=u.getZ(f),m=1+.14*Math.sin(d*9.1+v*6.7)*Math.cos(p*7.3+d*4.1);u.setXYZ(f,d*m+o,p*m*.85+a,v*m+l)}return h};s.push(t(.34,0,.66,0,1),t(.23,.2,.76,.1,0),t(.22,-.17,.6,-.13,0),t(.2,.04,.86,-.16,0));const e=Cn(s.map(r=>r.index?r.toNonIndexed():r)),n=e.attributes.position,i=e.attributes.normal;for(let r=0;r<n.count;r++){const o=new L(n.getX(r),(n.getY(r)-.68)*1.3,n.getZ(r)).normalize();i.setXYZ(r,o.x,o.y,o.z)}return e}function bv(){const s=[],t=new le(.014,.026,.55,6).translate(0,.275,0);s.push(t);const e=(n,i,r,o)=>{const a=new le(.005,.011,n,4).translate(0,n/2,0);a.rotateZ(r),a.rotateY(i),a.translate(0,o,0),s.push(a)};return e(.36,0,.7,.42),e(.32,2.1,.75,.46),e(.34,4.2,.65,.5),e(.26,1,.45,.6),e(.24,3.3,.5,.62),e(.22,5.2,.4,.66),e(.2,.5,.2,.7),Cn(s.map(n=>n.index?n.toNonIndexed():n))}function Ev(){const s=[new le(.02,.035,.3,6).translate(0,.15,0)];return s.push(new dn(.3,.45,9).translate(0,.38,0)),s.push(new dn(.24,.4,9).translate(0,.6,0)),s.push(new dn(.16,.36,9).translate(0,.8,0)),Cn(s.map(t=>t.index?t.toNonIndexed():t))}function Tv(s,t,e){const n=[],i=s.points.tree;for(let q=0;q<i.length;q+=2)n.push([i[q]/10,i[q+1]/10,0,0]);const r=s.points.tree2||[];for(let q=0;q<r.length;q+=3)n.push([r[q]/10,r[q+1]/10,1,r[q+2]/10]);const o=n.filter(([q,it])=>!t.footprintAt(q,it)),a=[],l=[];for(const[q,it,Et,G]of o){const D=Yr(Math.round(q*10),Math.round(it*10)),Q=Yr(Math.round(it*10)+17,Math.round(q*10)-3),W=Et===1?D<.12:D<.18,ht=G||7+Q*9+(W?2:0),_t=e.height(q,it);(W?l:a).push({x:q,y:_t,z:it,s:ht,rot:D*6.283,h:D,h2:Q}),t.addCylinder(q,it,.22+ht*.012,_t+ht*.6)}const c=new se({roughness:.92,metalness:0}),h={uLeaf:{value:1},uSnow:{value:0},uTime:{value:0},uWind:{value:.3}};c.onBeforeCompile=q=>{Object.assign(q.uniforms,h),q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vOP; varying float vIH; varying vec3 vTW; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOP = position;
        #ifdef USE_INSTANCING
          vTW = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;
        #else
          vTW = (modelMatrix * vec4(position, 1.0)).xyz;
        #endif
        #ifdef USE_INSTANCING
          vIH = fract(instanceMatrix[3].x * 0.137 + instanceMatrix[3].z * 0.071);
          float sway = sin(uTime * 1.3 + vIH * 30.0) * uWind * 0.03 * position.y;
          transformed.x += sway; transformed.z += sway * 0.6;
        #else
          vIH = 0.5;
        #endif`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vOP; varying float vIH; varying vec3 vTW; uniform float uLeaf, uSnow;
        float th(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float tn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(th(i), th(i + vec3(1,0,0)), f.x), mix(th(i + vec3(0,1,0)), th(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(th(i + vec3(0,0,1)), th(i + vec3(1,0,1)), f.x), mix(th(i + vec3(0,1,1)), th(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`
        float leafy = tn(vOP * 26.0 + vIH * 10.0) * 0.6 + tn(vOP * 70.0) * 0.4;
        float density = mix(0.12, 0.97, uLeaf);
        if (leafy > density) discard;
        // Dissolve canopies that get between the camera and the player.
        float camD = distance(cameraPosition, vTW);
        if (camD < 5.0 && fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > (camD - 1.5) / 3.5) discard;
        vec4 diffuseColor = vec4( diffuse, opacity );
        diffuseColor.rgb *= 0.7 + 0.45 * smoothstep(0.35, 0.95, vOP.y) + 0.15 * (leafy - 0.5);
        float sn = uSnow * smoothstep(0.1, 0.7, normalize(vNormal).y + 0.3) * (1.0 - 0.6 * uLeaf);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.89, 0.93), sn * step(0.5, tn(vOP * 40.0) + 0.3));`)},c.customProgramCacheKey=()=>"isu-canopy-v2";const u=new se({color:"#4d3d31",roughness:1}),f=new se({color:"#ffffff",roughness:.95}),d={uSnow:h.uSnow};f.onBeforeCompile=q=>{Object.assign(q.uniforms,d),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float csn = uSnow * smoothstep(0.2, 0.6, (inverse(mat3(viewMatrix)) * normal).y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.89, 0.93), csn * 0.85);`)},f.customProgramCacheKey=()=>"isu-conifer-v1";const p=320,v=new Map,m=q=>{const it=Math.floor(q.x/p)+","+Math.floor(q.z/p);let Et=v.get(it);return Et||v.set(it,Et={d:[],c:[],cx:(Math.floor(q.x/p)+.5)*p,cz:(Math.floor(q.z/p)+.5)*p}),Et};a.forEach(q=>m(q).d.push(q)),l.forEach(q=>m(q).c.push(q));const g=new ce,_=new ui,y=new L,x=new L,T=new L(0,1,0),b=(q,it,Et)=>{it.forEach((G,D)=>{_.setFromAxisAngle(T,G.rot),y.set(G.s*Et,G.s,G.s*Et),x.set(G.x,G.y-.15,G.z),g.compose(x,_,y),q.setMatrixAt(D,g)}),q.instanceMatrix.needsUpdate=!0,q.computeBoundingSphere()},C=bv(),I=wv(),w=Ev(),M=(()=>{const q=new Zs(.36,0).toNonIndexed();q.scale(1.15,.95,1.15),q.translate(0,.68,0);const it=q.attributes.position,Et=q.attributes.normal;for(let G=0;G<it.count;G++){const D=new L(it.getX(G),(it.getY(G)-.68)*1.3,it.getZ(G)).normalize();Et.setXYZ(G,D.x,D.y,D.z)}return q})(),E=new dn(.3,.85,6).translate(0,.5,0),V=new re,N=new pt,H=[];for(const q of v.values()){const it={...q};q.d.length&&(it.wood=new Zi(C,u,q.d.length),it.canopy=new Zi(I,c,q.d.length),it.canopyFar=new Zi(M,c,q.d.length),b(it.wood,q.d,1),b(it.canopy,q.d,1.22),b(it.canopyFar,q.d,1.22),it.canopyFar.visible=!1,V.add(it.wood,it.canopy,it.canopyFar)),q.c.length&&(it.cone=new Zi(w,f,q.c.length),it.coneFar=new Zi(E,f,q.c.length),b(it.cone,q.c,.75),b(it.coneFar,q.c,.75),q.c.forEach((Et,G)=>{N.setHSL(.36+Et.h*.05,.32,.17+Et.h2*.06),it.cone.setColorAt(G,N),it.coneFar.setColorAt(G,N)}),it.coneFar.visible=!1,V.add(it.cone,it.coneFar));for(const Et of[it.wood,it.canopy,it.cone])Et&&(Et.castShadow=!0,Et.receiveShadow=!0);H.push(it)}let F=!0,Y=!0,et=!0;function $(q){const it=new pt,Et=new pt,G=new pt,D=new pt("#7a6a5a"),Q=["#b8371f","#d9731c","#e0a526","#8f4a24","#c9581e","#d9b33a"];for(const W of H)W.canopy&&(W.d.forEach((ht,_t)=>{Et.setHSL(.25+ht.h*.06,.34+ht.h2*.12,.14+ht.h2*.06),G.set(Q[Math.floor(ht.h*Q.length)%Q.length]),it.copy(Et).lerp(G,q.autumn),q.leaf<.4&&it.lerp(D,1-q.leaf/.4),q.bloom>.5&&ht.h>.85&&it.lerp(new pt("#f2c7d5"),.6),W.canopy.setColorAt(_t,it),W.canopyFar.setColorAt(_t,it)}),W.canopy.instanceColor.needsUpdate=!0,W.canopyFar.instanceColor.needsUpdate=!0);h.uLeaf.value=q.leaf,et=q.leaf>.04,F=q.leaf>.35,mt()}function mt(){for(const q of H)q.canopy&&(q.canopy.castShadow=Y&&F,q.canopyFar.castShadow=!1),q.wood&&(q.wood.castShadow=Y),q.cone&&(q.cone.castShadow=Y,q.coneFar.castShadow=!1)}function ft(q){for(const it of H){const Et=Math.hypot(q.x-it.cx,q.z-it.cz)-230,G=Et<420;it.wood&&(it.wood.visible=Et<900||!et),it.canopy&&(it.canopy.visible=et&&G,it.canopyFar.visible=et&&!G),it.cone&&(it.cone.visible=G,it.coneFar.visible=!G)}}return{group:V,uniforms:h,setSeason:$,update:ft,count:a.length+l.length,setShadows(q){Y=q,mt()}}}function un(s,t){const e=s.toNonIndexed(),n=new pt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)i[r]=n.r,i[r+1]=n.g,i[r+2]=n.b;return e.setAttribute("color",new ze(i,3)),e}function Xo(s,t,e,n=400){const i=new Map;for(const o of e){const a=Math.floor(o.x/n)+","+Math.floor(o.z/n);let l=i.get(a);l||i.set(a,l=[]),l.push(o)}const r=new re;for(const o of i.values())r.add(kr(s,t,o));return r}function kr(s,t,e,n){const i=new Zi(s,t,Math.max(e.length,1));i.count=e.length;const r=new ce,o=new ui,a=new L(1,1,1),l=new L,c=new L(0,1,0);return e.forEach((h,u)=>{l.set(h.x,h.y||0,h.z),o.setFromAxisAngle(c,h.rot||0),a.setScalar(h.s||1),r.compose(l,o,a),i.setMatrixAt(u,r)}),i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),i}function Av(s,t,e,n){const i=(D,Q)=>n.height(D,Q),r=new re,o=s.points,a=new se({vertexColors:!0,roughness:.7,metalness:.2}),l=new Cc(20),c=[];for(const D of e)for(let Q=0;Q<D.pts.length-1;Q++){const W=D.pts[Q],ht=D.pts[Q+1],_t=c.length;c.push({a:W,b:ht,k:D.k,w:D.w}),l.insertBox(Math.min(W[0],ht[0]),Math.min(W[1],ht[1]),Math.max(W[0],ht[0]),Math.max(W[1],ht[1]),_t)}const h=(D,Q,W,ht)=>{let _t=null,Tt=W*W;for(const Ot of l.query(D-W,Q-W,D+W,Q+W)){const tt=c[Ot];if(ht&&!ht(tt))continue;const[ot,P,bt]=hl(D,Q,tt.a[0],tt.a[1],tt.b[0],tt.b[1]);bt<Tt&&(Tt=bt,_t={s:tt,qx:ot,qz:P,d:Math.sqrt(bt)})}return _t},u=[],f=new Cc(15),d=(D,Q)=>{for(const W of f.query(D-14,Q-14,D+14,Q+14)){const ht=u[W];if((ht.x-D)**2+(ht.z-Q)**2<14*14)return}t.footprintAt(D,Q)||(f.insertBox(D,Q,D,Q,u.length),u.push({x:D,z:Q,rot:0}))};for(let D=0;D<o.lamp.length;D+=2)d(o.lamp[D]/10,o.lamp[D+1]/10);for(const D of e){if(!(D.k===0||D.k===2&&D.w>=2))continue;const Q=D.k===0?42:30,W=D.w/2+(D.k===0?1.6:.7);let ht=Q*.5,_t=1;for(let Tt=0;Tt<D.pts.length-1;Tt++){const[Ot,tt]=D.pts[Tt],[ot,P]=D.pts[Tt+1],bt=Math.hypot(ot-Ot,P-tt);if(bt<.01)continue;const dt=(ot-Ot)/bt,St=(P-tt)/bt;for(;ht<bt;){const vt=Ot+dt*ht,Bt=tt+St*ht;(D.k===0||Math.hypot(vt,Bt)<1100)&&d(vt-St*W*_t,Bt+dt*W*_t),D.k===0&&(_t=-_t),ht+=Q}ht-=bt}}for(const D of u)D.y=i(D.x,D.z),t.addCylinder(D.x,D.z,.12,D.y+4.2);const p=Cn([un(new le(.06,.09,4,5,1,!0).translate(0,2,0),"#1f2226"),un(new le(.16,.2,.35,6,1,!0).translate(0,.17,0),"#1f2226"),un(new le(.13,.1,.18,6).translate(0,4.05,0),"#1f2226")]);r.add(Xo(p,a,u));const v=new se({color:"#f4ecd8",emissive:new pt("#ffd79a"),emissiveIntensity:0,roughness:.4});r.add(Xo(new Pe(.24,8,5).translate(0,4.36,0),v,u));const m=(()=>{const D=document.createElement("canvas");D.width=D.height=128;const Q=D.getContext("2d"),W=Q.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,214,150,1)"),W.addColorStop(.35,"rgba(255,190,120,0.55)"),W.addColorStop(1,"rgba(255,170,100,0)"),Q.fillStyle=W,Q.fillRect(0,0,128,128);const ht=new eo(D);return ht.colorSpace=Ve,ht})(),g=new Ii({map:m,transparent:!0,blending:Os,depthWrite:!1,opacity:0,fog:!0}),_=u.map(D=>{const W=i(D.x+3,D.z)-i(D.x-3,D.z),ht=i(D.x,D.z+3)-i(D.x,D.z-3);return{...D,y:D.y+.06,nx:-W/(2*3),nz:-ht/(2*3)}}),y=Xo(new zn(13,13).rotateX(-Math.PI/2),g,_),x=new L(0,1,0),T=new L,b=new ui,C=new ce,I=new L(1,1,1),w=new L,M=(D,Q)=>Math.round(D*10)+","+Math.round(Q*10),E=new Map(_.map(D=>[M(D.x,D.z),D]));y.children.forEach(D=>{for(let Q=0;Q<D.count;Q++){D.getMatrixAt(Q,C),w.setFromMatrixPosition(C);const W=E.get(M(w.x,w.z))||{nx:0,nz:0};T.set(W.nx,1,W.nz).normalize(),b.setFromUnitVectors(x,T),C.compose(w,b,I),D.setMatrixAt(Q,C)}D.instanceMatrix.needsUpdate=!0}),y.children.forEach(D=>{D.renderOrder=2}),r.add(y);const V=[];for(let D=0;D<o.bench.length;D+=2){const Q=o.bench[D]/10,W=o.bench[D+1]/10;if(t.footprintAt(Q,W))continue;const ht=h(Q,W,10,Tt=>Tt.k!==3),_t=ht?Math.atan2(ht.qx-Q,ht.qz-W):Yr(D,3)*6.28;V.push({x:Q,y:i(Q,W),z:W,rot:_t})}const N=Cn([un(new de(1.7,.06,.46).translate(0,.46,.02),"#7a5638"),un(new de(1.7,.4,.05).rotateX(-.18).translate(0,.74,-.22),"#7a5638"),un(new de(.06,.46,.5).translate(-.75,.23,0),"#222"),un(new de(.06,.46,.5).translate(.75,.23,0),"#222")]);r.add(kr(N,a,V));const H=[];for(let D=0;D<o.bin.length;D+=2){const Q=o.bin[D]/10,W=o.bin[D+1]/10;H.push({x:Q,y:i(Q,W),z:W})}r.add(kr(un(new le(.28,.25,.9,10).translate(0,.45,0),"#2b3a33"),a,H));const F=o.bus.map(D=>{const Q=D.x/10,W=D.z/10,ht=h(Q,W,15,_t=>_t.k<=1);return{x:Q,y:i(Q,W),z:W,rot:ht?Math.atan2(ht.qx-Q,ht.qz-W)+Math.PI/2:0,name:D.n}}),Y=Cn([un(new le(.04,.04,2.8,6).translate(0,1.4,0),"#6a6d70"),un(new de(.5,.62,.04).translate(0,2.55,0),"#c8102e"),un(new de(.5,.12,.045).translate(0,2.32,0),"#f1be48")]);r.add(kr(Y,a,F));const et=o.fountain.map(D=>({x:D.x/10,y:i(D.x/10,D.z/10),z:D.z/10,name:D.n})),$=[];for(const D of et){const Q=/Four Seasons/.test(D.name),W=Q?6.2:/Marriage/.test(D.name)?2.6:2.2;D.r=W;const ht=Cn([un(new le(W+.35,W+.45,.55,40,1,!0).translate(0,.27,0),"#cfc6b2"),un(new Jn(W+.2,.22,6,40).rotateX(Math.PI/2).translate(0,.55,0),"#d8d0bd")]),_t=new Dt(ht,a);_t.position.set(D.x,D.y,D.z),_t.castShadow=!0,_t.receiveShadow=!0,r.add(_t);const Tt=new Dt(new no(W+.05,40).rotateX(-Math.PI/2),new se({color:"#2f6d7c",roughness:.08,metalness:.1}));if(Tt.position.set(D.x,D.y+.42,D.z),r.add(Tt),Q){const Ot=new se({color:"#d9cfb8",roughness:.85}),tt=new Dt(new le(1.4,1.7,1.3,16),Ot);tt.position.set(D.x,D.y+.65,D.z),r.add(tt);for(let ot=0;ot<4;ot++){const P=ot*Math.PI/2+Math.PI/4,bt=new re,dt=new Dt(new vn(.32,1.2,4,10),Ot);dt.position.y=.95;const St=new Dt(new Pe(.22,12,10),Ot);St.position.y=1.85;const vt=new Dt(new dn(.5,1,12),Ot);vt.position.y=.5,bt.add(dt,St,vt),bt.position.set(D.x+Math.cos(P)*.75,D.y+1.3,D.z+Math.sin(P)*.75),bt.rotation.y=-P+Math.PI/2,bt.traverse(Bt=>{Bt.castShadow=!0}),r.add(bt)}t.addCylinder(D.x,D.z,1.7,D.y+3.4)}$.push({x:D.x,y:D.y,z:D.z,r:W,big:Q})}const mt=Cv($);r.add(mt.points);const ft=o.art.map(D=>({x:D.x/10,z:D.z/10,name:D.n,artist:D.a})),q=new se({color:"#7b5a3c",roughness:.45,metalness:.7}),it=new se({color:"#9aa3a8",roughness:.35,metalness:.8}),Et=new se({color:"#8a4b2c",roughness:.8,metalness:.3}),G=new se({color:"#cfc8b9",roughness:.9});for(const D of ft){if(t.footprintAt(D.x,D.z))continue;const Q=i(D.x,D.z),W=Yr(Math.round(D.x*10),Math.round(D.z*10)),ht=new re,_t=new Dt(new de(1.1,.7,1.1),G);_t.position.y=.35,ht.add(_t);const Tt=W<.4?q:W<.75?it:Et;let Ot;const tt=Math.floor(W*5*7)%5;tt===0?Ot=new Dt(new ol(.5,.14,64,8,2,3),Tt):tt===1?Ot=new Dt(new Jn(.7,.12,8,32),Tt):tt===2?(Ot=new Dt(new de(.35,2.2,.35),Tt),Ot.rotation.z=.25):tt===3?Ot=new Dt(new Zs(.65,0),Tt):Ot=new Dt(new vn(.25,1.1,4,10),Tt),Ot.position.y=.7+(tt===2?1.1:.75),ht.add(Ot),ht.position.set(D.x,Q,D.z),ht.rotation.y=W*6.28,ht.traverse(ot=>{ot.castShadow=!0,ot.receiveShadow=!0}),r.add(ht),t.addCylinder(D.x,D.z,.75,Q+.7)}return{group:r,lamps:u,fountains:et,arts:ft,stops:F,update(D,Q){v.emissiveIntensity=.15+Q*3.2,g.opacity=Q*.55,y.visible=Q>.02,mt.uniforms.uTime.value=D}}}function Cv(s){const e=[],n=[];for(const l of s){const c=l.big?270:90;for(let h=0;h<c;h++)e.push(l.x,l.y+(l.big?2:.6),l.z),n.push(Math.random(),Math.random(),l.big?1:0)}const i=new _e;i.setAttribute("position",new Yt(e,3)),i.setAttribute("aSeed",new Yt(n,3));const r={uTime:{value:0}},o=new Le({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aSeed; uniform float uTime; varying float vA;
      void main() {
        float T = 1.1 + aSeed.z * 0.5;
        float t = fract(uTime / T + aSeed.x) * T;
        float ang = aSeed.y * 6.2831;
        float out1 = aSeed.z > 0.5 ? 2.2 + aSeed.x * 1.6 : 0.5 + aSeed.x * 0.6;
        float up = aSeed.z > 0.5 ? 4.2 : 4.8;
        vec3 p = position + vec3(cos(ang) * out1 * t, up * t - 4.9 * t * t, sin(ang) * out1 * t);
        float floorY = position.y - (aSeed.z > 0.5 ? 1.58 : 0.18);
        if (p.y < floorY) p.y = floorY;
        vA = 1.0 - t / T;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(90.0 / -mv.z, 1.0, 14.0);
      }`,fragmentShader:`varying float vA;
      void main() { vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard;
        gl_FragColor = vec4(0.85, 0.93, 1.0, (0.55 - d * 2.0) * (0.35 + vA * 0.5)); }`}),a=new yh(i,o);return a.frustumCulled=!1,{points:a,uniforms:r}}const En=(s,t,e,n,i,r)=>new de(s,t,e).translate(n,i,r);function ke(s,t){const e=s.index?s.toNonIndexed():s,n=new pt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)i[r]=n.r,i[r+1]=n.g,i[r+2]=n.b;return e.setAttribute("color",new ze(i,3)),e.attributes.uv&&e.deleteAttribute("uv"),e}function Rv(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.fillStyle="#f3efe2",t.beginPath(),t.arc(128,128,124,0,Math.PI*2),t.fill(),t.lineWidth=8,t.strokeStyle="#2a2622",t.stroke(),t.fillStyle="#2a2622",t.font="bold 30px Georgia, serif",t.textAlign="center",t.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((i,r)=>{const o=r/12*Math.PI*2-Math.PI/2;t.fillText(i,128+Math.cos(o)*92,128+Math.sin(o)*92)});for(let i=0;i<60;i++){const r=i/60*Math.PI*2,o=i%5?112:106;t.lineWidth=i%5?2:4,t.beginPath(),t.moveTo(128+Math.cos(r)*o,128+Math.sin(r)*o),t.lineTo(128+Math.cos(r)*118,128+Math.sin(r)*118),t.stroke()}const n=new eo(s);return n.colorSpace=Ve,n.anisotropy=4,n}function Pv(s,t,e){const n=s.campanile?Ne(s.campanile.p):[[-2.5,-2.5],[2.5,-2.5],[2.5,2.5],[-2.5,2.5]],i=Xs(n),[r,o]=i?i.center:Ge(n),a=i?i.ang:0,l=e.height(r,o),c=new re;c.position.set(r,l,o),c.rotation.y=-a;const h=5,u="#b4977a",f="#c8baa0",d="#c2b49c",p="#3b4246",v="#2a2320",m=[];m.push(ke(En(h+1,1.4,h+1,0,.7,0),d)),m.push(ke(En(h,20.2,h,0,1.4+10.1,0),u));for(const N of[-1,1])for(const H of[-1,1])m.push(ke(En(.9,26.6,.9,N*(h/2-.25),1.4+13.3,H*(h/2-.25)),u));for(const N of[8,15,21.4,24.9])m.push(ke(En(h+.5,.35,h+.5,0,N,0),f));m.push(ke(En(h+.2,3.4,h+.2,0,23.1,0),u));for(const N of[-1,1])for(const H of[-1,1])m.push(ke(En(1.3,3.8,1.3,N*(h/2-.55),25.1+1.9,H*(h/2-.55)),u));for(const N of[-1,1])m.push(ke(En(h+.3,.8,.6,0,28.6,N*(h/2-.3)),u)),m.push(ke(En(.6,.8,h+.3,N*(h/2-.3),28.6,0),u));for(const N of[-.8,.8])for(const H of[-1,1])m.push(ke(En(.38,3.8,.5,N,25.1+1.9,H*(h/2-.3)),f)),m.push(ke(En(.5,3.8,.38,H*(h/2-.3),25.1+1.9,N),f));m.push(ke(new le(.85,.85,8.5,8).translate(h/2+.35,4.25,h/2+.35),u)),m.push(ke(new dn(1,2.4,8).translate(h/2+.35,8.5+1.2,h/2+.35),p)),m.push(ke(new le(1,1.25,1.4,12).translate(0,26.2,0),"#6d5a35")),m.push(ke(new le(.7,.9,1,12).translate(0,27.4,0),"#6d5a35")),m.push(ke(En(h+.9,.5,h+.9,0,29.2,0),f));for(const N of[-1,1])for(const H of[-1,1])m.push(ke(new dn(.32,1.8,6).translate(N*(h/2+.15),30.3,H*(h/2+.15)),f));m.push(ke(new dn((h+.6)*.72,4.2,4).rotateY(Math.PI/4).translate(0,29.45+2.1,0),p)),m.push(ke(new Pe(.2,8,6).translate(0,33.7,0),"#c9a24a")),m.push(ke(new le(.04,.04,1.2,4).translate(0,34.2,0),"#c9a24a"));const g=new se({vertexColors:!0,roughness:.82}),_=new Dt(Cn(m),g);_.castShadow=!0,_.receiveShadow=!0,c.add(_);const y=new Dt(new de(h-1.4,3.6,h-1.4),new se({color:v,roughness:1}));y.position.y=27,c.add(y);const x=Rv(),T=new se({map:x,roughness:.6,emissive:new pt("#fff2cc"),emissiveMap:x,emissiveIntensity:0}),b=new se({color:"#1d1a17",roughness:.5}),C=[];for(let N=0;N<4;N++){const H=new re;H.rotation.y=N*Math.PI/2;const F=new Dt(new no(1.45,40),T);F.position.set(0,23.2,h/2+.13),H.add(F);const Y=new Dt(new de(.12,.85,.04).translate(0,.38,0),b),et=new Dt(new de(.08,1.25,.04).translate(0,.56,0),b);Y.position.set(0,23.2,h/2+.17),et.position.set(0,23.2,h/2+.2),H.add(Y,et),C.push({hr:Y,mn:et}),c.add(H)}const I=Math.cos(-a),w=Math.sin(-a),M=(N,H)=>[r+N*I+H*w,o-N*w+H*I],E=h/2+.5,V=[M(-E,-E),M(E,-E),M(E,E),M(-E,E)];return t.add({id:-1,ring:V,x0:r-5,x1:r+5,z0:o-5,z1:o+5,base:l-1,top:l+29.45,name:"Campanile",cat:0,area:25}),{group:c,center:[r,o],update(N,H){const F=N%12,Y=N%1*60;for(const{hr:et,mn:$}of C)et.rotation.z=-(F/12)*Math.PI*2,$.rotation.z=-(Y/60)*Math.PI*2;T.emissiveIntensity=H*.9}}}function Lv(s,t){const e=s.buildings.find(p=>p.n==="Beardshear Hall");if(!e)return null;const n=Ne(e.p),[i,r]=Ge(n),o=e.h+t.footprintStats(n).mean,a=new re,l=new se({color:"#c6b39b",roughness:.85}),c=new se({color:"#6a9192",roughness:.55,metalness:.1}),h=new Dt(new le(6.2,6.4,3.6,32),l);h.position.y=o+1.8;const u=new Dt(new Pe(6,32,16,0,Math.PI*2,0,Math.PI/2),c);u.position.y=o+3.6,u.scale.y=.85;const f=new Dt(new le(.9,1,1.6,12),l);f.position.y=o+3.6+5.1+.8;const d=new Dt(new Pe(1,12,8,0,Math.PI*2,0,Math.PI/2),c);return d.position.y=o+3.6+5.1+1.6,a.add(h,u,f,d),a.position.set(i,0,r),a.traverse(p=>{p.castShadow=!0,p.receiveShadow=!0}),a}function Iv(s){const t=document.createElement("canvas");t.width=2048,t.height=900;const e=t.getContext("2d"),n=t.width,i=t.height,r=n/120;for(let l=0;l<24;l++)e.fillStyle=l%2?"#3b7f37":"#438a3e",e.fillRect(l*5*r,0,5*r+1,i);e.fillStyle="#3d8238",e.fillRect(0,0,10*r,i),e.fillRect(110*r,0,10*r,i);const o=(l,c,h)=>{e.save(),e.font=`800 ${i*.15}px "Barlow Condensed", Impact, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.translate(l,i/2),e.rotate(c),e.lineWidth=10,e.strokeStyle="#b30f2a",e.strokeText(h,0,0),e.fillStyle="#f1be48",e.fillText(h,0,0),e.restore()};o(5*r,-Math.PI/2,s?"CYCLONES":"IOWA STATE"),o(115*r,Math.PI/2,s?"IOWA STATE":"CYCLONES"),e.fillStyle="#e8b84a",e.fillRect(0,0,n,i*.025),e.fillRect(0,i*.975,n,i*.025),e.strokeStyle="#f4f4ee",e.fillStyle="#f4f4ee",e.lineWidth=6,e.strokeRect(3,3,n-6,i-6);for(let l=10;l<=110;l+=5)e.lineWidth=l%10===0?5:4,e.beginPath(),e.moveTo(l*r,0),e.lineTo(l*r,i),e.stroke();for(let l=11;l<110;l++)if(l%5!==0)for(const c of[.03,.4,.6,.97])e.fillRect(l*r-1.5,c*i-8,3,16);e.font=`bold ${i*.085}px "Barlow Condensed", Impact, sans-serif`,e.textAlign="center",e.textBaseline="middle";for(let l=20;l<=100;l+=10){const c=50-Math.abs(50-(l-10));for(const[h,u]of[[.16,Math.PI],[.84,0]])e.save(),e.translate(l*r,h*i),e.rotate(u),e.fillText(String(c),0,0),e.restore()}e.lineWidth=10,e.strokeStyle="#f1be48",e.beginPath(),e.arc(60*r,i/2,i*.14,0,Math.PI*2),e.stroke();const a=new eo(t);return a.colorSpace=Ve,a.anisotropy=8,a}function Dv(s,t,e,n,i){const r=[];for(let o=0,a=i.length-1;o<i.length;a=o++){const l=i[a][0],c=i[a][1],h=i[o][0],u=i[o][1],f=h-l,d=u-c,p=e*d-n*f;if(Math.abs(p)<1e-9)continue;const v=((l-s)*d-(c-t)*f)/p,m=((l-s)*n-(c-t)*e)/p;v>0&&m>=0&&m<=1&&r.push(v)}return r.sort((o,a)=>o-a)}function Uv(s,t,e){const n=s.stadium;if(!n)return null;const i=Ne(n.p),r=n.field?Ne(n.field):null,o=Xs(r||i),[a,l]=o.center,c=e.height(a,l),h=[Math.cos(o.ang),Math.sin(o.ang)],u=109.7,f=48.8,d=u/2+7,p=f/2+5.5,v=200,m=[];for(let O=0;O<v;O++){const Z=O/v*Math.PI*2,xt=Math.cos(Z),lt=Math.sin(Z),gt=xt*h[0]+lt*h[1],Ut=-xt*h[1]+lt*h[0],zt=Math.abs(gt)>1e-6?d/Math.abs(gt):1/0,Ct=Math.abs(Ut)>1e-6?p/Math.abs(Ut):1/0;let Wt=Math.min(zt,Ct);const kt=Dv(a,l,xt,lt,i);let Kt=kt.length?kt[kt.length-1]:Wt;kt.length>=2&&(Wt=Math.max(Math.min(kt[0],Wt+12),Wt*.9));const z=Kt-Wt<10;Kt=Math.max(Kt,Wt+12),m.push({a:Z,dx:xt,dz:lt,rin:Wt,rout:Kt,open:z,endOpen:z})}const g=(O,Z)=>Math.abs((O-Z+Math.PI*3)%(Math.PI*2)-Math.PI),_=Math.atan2(h[1],h[0]),y=[];for(const O of[.62,Math.PI-.62,Math.PI+.62,-.62]){const Z=_+O,xt=Math.round((Z%(Math.PI*2)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*v)%v,lt=m[xt];let gt=!0;for(let Ut=3;Ut<=16;Ut+=3){const zt=a+lt.dx*(lt.rout+Ut),Ct=l+lt.dz*(lt.rout+Ut);for(const Wt of[-2,0,2]){const kt=zt-lt.dz*Wt,Kt=Ct+lt.dx*Wt;t.solidAt(kt,e.height(kt,Kt)+.8,Kt)&&(gt=!1)}}gt&&y.push(lt.a)}for(const O of m)O.open=O.endOpen||y.some(Z=>g(O.a,Z)<4.2/O.rout);const x=.35,T=.5;for(const O of m)O.top=Math.max(9,Math.min(26,(O.rout-2-O.rin)*.58)),O.mid=x+(O.top-x)*.45;const b=26,C=(O,Z)=>{const xt=(Z-O.rin)/(O.rout-2-O.rin);return xt<0?-1/0:xt>1?Z<=O.rout?O.top:-1/0:xt<T?x+xt/T*(O.mid-x):xt<T+.06?O.mid:O.mid+(xt-T-.06)/(1-T-.06)*(O.top-O.mid)},I=[],w=[],M=[],E=[],V=[],N=[],H=[0];for(let O=1;O<=v;O++){const Z=m[O-1],xt=m[O%v];H.push(H[O-1]+Math.hypot(Z.dx*Z.rout-xt.dx*xt.rout,Z.dz*Z.rout-xt.dz*xt.rout))}const F=new pt("#cbb17c"),Y=new pt("#b0937a"),et=new pt("#9e2630"),$=new pt("#b8b3a8"),mt=new pt("#c9c3b7"),ft=[],q=new Set([1,3,5,7,9]);for(let O=0;O<v;O++){const Z=m[O],xt=[],lt=Z.dx*h[0]*Math.sign(h[1]||1)+Z.dz*h[1]*Math.sign(h[1]||1),gt=lt>.8?et:F,Ut=lt>.8?et:Y,zt=(Kt,z,yt,nt)=>{I.push(a+Z.dx*Kt,z,l+Z.dz*Kt),w.push(yt.r,yt.g,yt.b),E.push(nt),V.push(H[O]),N.push(Z.top,Z.mid),xt.push(I.length/3-1)},Ct=Z.rout-2-Z.rin,Wt=Z.rin+T*Ct,kt=Z.rin+(T+.06)*Ct;zt(Z.rin,0,mt,-1),zt(Z.rin,x,mt,-1),zt(Z.rin,x,gt,0),zt(Wt,Z.mid,gt,Math.hypot(T*Ct,Z.mid-x)),zt(Wt,Z.mid,$,-2),zt(kt,Z.mid,$,-2),zt(kt,Z.mid,Ut,0),zt(Z.rout-2,Z.top,Ut,Math.hypot(Z.rout-2-kt,Z.top-Z.mid)),zt(Z.rout-2,Z.top,$,-2),zt(Z.rout,Z.top,$,-2),zt(Z.rout,Z.top,mt,-1),zt(Z.rout,0,mt,-1),ft.push(xt)}const it=ft[0].length;for(let O=0;O<v;O++){const Z=(O+1)%v;if(m[O].open||m[Z].open)continue;const xt=ft[O],lt=ft[Z];for(let gt=0;gt<it-1;gt++)q.has(gt)||M.push(xt[gt],lt[gt],lt[gt+1],xt[gt],lt[gt+1],xt[gt+1])}const Et=new _e;Et.setAttribute("position",new Yt(I,3)),Et.setAttribute("color",new Yt(w,3)),Et.setAttribute("aRow",new Yt(E,1)),Et.setAttribute("aArc",new Yt(V,1)),Et.setAttribute("aTM",new Yt(N,2)),Et.setIndex(M),Et.computeVertexNormals();const G=new se({vertexColors:!0,roughness:.8,side:_n});G.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
attribute float aRow, aArc; attribute vec2 aTM; varying float vRow, vArc, vY; varying vec2 vTM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRow = aRow; vArc = aArc; vY = position.y; vTM = aTM;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying float vRow, vArc, vY; varying vec2 vTM;`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec4 diffuseColor = vec4( diffuse, opacity );
        if (vRow >= 0.0) { float f = fract(vRow / 0.85); diffuseColor.rgb *= 0.72 + 0.28 * smoothstep(0.0, 0.12, f) * (1.0 - smoothstep(0.55, 0.7, f)); }
        else if (vRow > -1.5 && vY > 1.3) {
          float f = fract(vArc / 9.0);
          vec3 c = diffuseColor.rgb * (0.9 + 0.1 * step(0.14, f));
          if (vY > vTM.y + 1.2 && vY < vTM.y + 4.4 && f > 0.24 && f < 0.86) c = vec3(0.16, 0.15, 0.15);
          if (vY > 3.0 && vY < 7.5 && f > 0.3 && f < 0.8) c = vec3(0.2, 0.19, 0.19);
          if (vY > vTM.x - 3.4) c = vec3(0.58, 0.06, 0.13);
          else if (vY > vTM.x - 4.2) c = vec3(0.95, 0.74, 0.28);
          diffuseColor.rgb = c;
        }`)},G.customProgramCacheKey=()=>"isu-stands-v3";const D=new Dt(Et,G);D.castShadow=!0,D.receiveShadow=!0;const Q=new se({map:Iv(h[1]<0),roughness:.95,depthWrite:!1}),W=new Dt(new zn(u+4,f+4).rotateX(-Math.PI/2),Q);W.position.set(a,0,l),W.rotation.y=-o.ang,W.renderOrder=-5,W.receiveShadow=!0;const ht=new Dt(new zn(u+22,f+22).rotateX(-Math.PI/2),new se({color:"#3a7a36",roughness:1,depthWrite:!1}));ht.position.copy(W.position),ht.rotation.y=W.rotation.y,ht.renderOrder=-6,ht.receiveShadow=!0;const _t=document.createElement("canvas");_t.width=1024,_t.height=400;const Tt=new eo(_t);Tt.colorSpace=Ve;const Ot=new se({color:"#000",emissive:"#ffffff",emissiveMap:Tt,emissiveIntensity:1.1}),tt=new re,ot=new Dt(new zn(30,11.7),Ot),P=new Dt(new de(31.5,13,1.2),new se({color:"#2a2b2e",roughness:.6}));P.position.z=-.65,ot.position.y=P.position.y=0;const bt=[-10,10].map(O=>{const Z=new Dt(new de(1.2,34,1.2),P.material);return Z.position.set(O,-17,-.8),Z});tt.add(ot,P,...bt);const dt=[a+h[0]*(d+24),l+h[1]*(d+24)],St=[a-h[0]*(d+24),l-h[1]*(d+24)],vt=dt[1]>St[1]?dt:St;tt.position.set(vt[0],34,vt[1]),tt.lookAt(a,34,l),tt.traverse(O=>{O.castShadow=!0});const Bt=(O,Z)=>{const xt=_t.getContext("2d"),lt=_t.width,gt=_t.height,Ut=xt.createLinearGradient(0,0,0,gt);Ut.addColorStop(0,"#9e0f26"),Ut.addColorStop(1,"#5c0715"),xt.fillStyle=Ut,xt.fillRect(0,0,lt,gt),xt.fillStyle="#f1be48",xt.fillRect(0,gt-40,lt,40),xt.textAlign="center",xt.textBaseline="middle",xt.fillStyle="#fff",xt.font='bold 54px "Barlow Condensed", Impact, sans-serif',xt.fillText("WELCOME TO JACK TRICE STADIUM",lt/2,90),xt.font='bold 150px "Barlow Condensed", Impact, sans-serif',xt.fillText(O,lt/2,225),xt.fillStyle="#5c0715",xt.font='bold 30px "Barlow Condensed", Impact, sans-serif',xt.fillText(`AMES, IOWA  ·  ${Z}  ·  GO CYCLONES`,lt/2,gt-20),Tt.needsUpdate=!0};Bt("--:--","");const Rt=new re;Rt.add(D,W,ht,tt);const R=s.buildings.find(O=>O.id===183039624);if(R){const O=Ne(R.p),[Z,xt]=Ge(O),lt=(Math.atan2(xt-l,Z-a)+Math.PI*2)%(Math.PI*2),Ut=m[Math.round(lt/(Math.PI*2)*v)%v].top-1.5,zt=8,Ct=new Ks(O.map(([z,yt])=>new rt(z,-yt))),Wt=new so(Ct,{depth:zt,bevelEnabled:!1});Wt.rotateX(-Math.PI/2),Wt.translate(0,Ut,0);const kt=new Dt(Wt,[new se({color:"#c9c3b7",roughness:.8}),new se({color:"#2b3a44",roughness:.2,metalness:.3})]);kt.castShadow=!0,kt.receiveShadow=!0,Rt.add(kt);const Kt=O.reduce((z,[yt,nt])=>({x0:Math.min(z.x0,yt),x1:Math.max(z.x1,yt),z0:Math.min(z.z0,nt),z1:Math.max(z.z1,nt)}),{x0:1/0,x1:-1/0,z0:1/0,z1:-1/0});t.add({id:-3,ring:O,...Kt,base:c+Ut,top:c+Ut+zt,name:"Press Box",cat:5,area:500})}const S=(O,Z)=>{const xt=(Math.atan2(Z-l,O-a)+Math.PI*2)%(Math.PI*2),lt=Math.round(xt/(Math.PI*2)*v)%v;return m[lt]},X=Math.min(...i.map(O=>O[0]))-5,st=Math.max(...i.map(O=>O[0]))+5,ut=Math.min(...i.map(O=>O[1]))-5,at=Math.max(...i.map(O=>O[1]))+5;t.heightFns.push((O,Z)=>{if(O<X||O>st||Z<ut||Z>at)return-1/0;const xt=S(O,Z);return xt.open?-1/0:c+C(xt,Math.hypot(O-a,Z-l))});const Ft=m.map(O=>[a+O.dx*O.rout,l+O.dz*O.rout]);return t.walls.push({ring:Ft,top:c+b,topAt:(O,Z)=>c+S(O,Z).top,x0:X,x1:st,z0:ut,z1:at,open:(O,Z)=>S(O,Z).open}),Rt.position.y=c,{group:Rt,center:[a,l],fieldY:c,decals:[ht,W],tunnels:m.filter(O=>O.open).map(O=>[a+O.dx*(O.rout+8),l+O.dz*(O.rout+8)]),update(O,Z){O!==this._last&&(this._last=O,Bt(O,Z))}}}function Nv(s,t,e){const n=s.buildings.find(T=>T.n==="Marston Water Tower");if(!n)return null;const i=Ne(n.p),[r,o]=Ge(i);let a=0;for(const T of i)a=Math.max(a,Math.hypot(T[0]-r,T[1]-o));a=Math.min(Math.max(a,4),9);const l=e.height(r,o),c=n.h||50,h=new se({color:"#b9bcbd",roughness:.55,metalness:.6}),u=new se({color:"#7d8284",roughness:.6,metalness:.5}),f=new re,d=c-15,p=c-5,v=new Dt(new le(a,a,p-d,32),h);v.position.y=(d+p)/2;const m=new Dt(new Pe(a,32,12,0,Math.PI*2,Math.PI/2,Math.PI/2),h);m.scale.y=.45,m.position.y=d;const g=new Dt(new dn(a+.3,c-p-.6,32),u);g.position.y=p+(c-p-.6)/2;const _=new Dt(new Pe(.35,10,8),u);_.position.y=c-.3;const y=new Dt(new le(.8,.8,d,12),u);y.position.y=d/2,f.add(v,m,g,_,y);const x=8;for(let T=0;T<x;T++){const b=T/x*Math.PI*2,C=new L(Math.cos(b)*a*.95,d+.5,Math.sin(b)*a*.95),I=new L(Math.cos(b)*(a+1.2),0,Math.sin(b)*(a+1.2)),w=C.distanceTo(I),M=new Dt(new le(.28,.34,w,8),u);M.position.copy(C).add(I).multiplyScalar(.5),M.quaternion.setFromUnitVectors(new L(0,1,0),C.clone().sub(I).normalize()),f.add(M),t.addCylinder(r+I.x,o+I.z,.45,l+d);const E=(T+1)/x*Math.PI*2;for(const V of[.3,.55,.8]){const N=d*V,H=a+1.2+(a*.95-(a+1.2))*V,F=new L(Math.cos(b)*H,N,Math.sin(b)*H),Y=new L(Math.cos(E)*H,N,Math.sin(E)*H),et=new Dt(new le(.09,.09,F.distanceTo(Y),5),u);et.position.copy(F).add(Y).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new L(0,1,0),Y.clone().sub(F).normalize()),f.add(et)}}return f.position.set(r,l,o),f.traverse(T=>{T.castShadow=!0,T.receiveShadow=!0}),t.addCylinder(r,o,.9,l+d),t.add({id:-2,ring:Array.from({length:16},(T,b)=>[r+Math.cos(b/16*Math.PI*2)*a,o+Math.sin(b/16*Math.PI*2)*a]),x0:r-a,x1:r+a,z0:o-a,z1:o+a,base:l+d-a*.45,top:l+p,name:"Marston Water Tower",cat:0,area:Math.PI*a*a}),f}const Ba=[{id:"forward",label:"Forward",group:"Move",keys:["KeyW","ArrowUp"]},{id:"back",label:"Back",group:"Move",keys:["KeyS","ArrowDown"]},{id:"left",label:"Left",group:"Move",keys:["KeyA","ArrowLeft"]},{id:"right",label:"Right",group:"Move",keys:["KeyD","ArrowRight"]},{id:"sprint",label:"Sprint",group:"Move",keys:["ShiftLeft","ShiftRight"]},{id:"jump",label:"Jump",group:"Move",keys:["Space"]},{id:"bike",label:"Get on / off bike",group:"Bike",keys:["KeyE"]},{id:"callBike",label:"Call your bike",group:"Bike",keys:["KeyB"]},{id:"view",label:"Next camera",group:"Camera",keys:["KeyF"]},{id:"firstPerson",label:"First person",group:"Camera",keys:["KeyV"]},{id:"map",label:"Campus map",group:"World",keys:["KeyM"]},{id:"dash",label:"Start Cyclone Dash",group:"World",keys:["KeyH"]},{id:"glide",label:"Glide",group:"Fun mode",keys:["KeyX"]},{id:"charge",label:"Charge jump (hold)",group:"Fun mode",keys:["KeyC"]},{id:"twister",label:"Twister lift",group:"Fun mode",keys:["KeyR"]}];function zv(s){return s?s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):{ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",ShiftLeft:"Shift",ShiftRight:"R-Shift",Space:"Space",ControlLeft:"Ctrl",AltLeft:"Alt",Tab:"Tab",Enter:"Enter",Backquote:"`"}[s]||s:"—"}class Fv{constructor(t){this.canvas=t,this.down=new Set,this.pressed=new Set,this.released=new Set,this.look={dx:0,dy:0},this.wheel=0,this.enabled=!1,this.bindings={};const e=on.get("bindings",{});for(const n of Ba)this.bindings[n.id]=(e[n.id]||n.keys).slice();this.capture=null,this.touch={active:!1,moveId:null,lookId:null,mx:0,mz:0,ox:0,oy:0,sprint:!1},this.isTouch=matchMedia("(hover: none) and (pointer: coarse)").matches,this.dragLook=!1,addEventListener("keydown",n=>{if(this.capture){n.preventDefault(),n.stopImmediatePropagation();const r=this.capture;this.capture=null,r(n.code);return}if(n.target&&(n.target.tagName==="INPUT"||n.target.tagName==="TEXTAREA")||!this.enabled||((n.code==="Space"||n.code.startsWith("Arrow"))&&n.preventDefault(),n.repeat))return;const i=this.actionFor(n.code);i&&(this.down.add(i),this.pressed.add(i))}),addEventListener("keyup",n=>{const i=this.actionFor(n.code);i&&(this.down.delete(i),this.released.add(i))}),addEventListener("blur",()=>{this.down.clear()}),addEventListener("mousemove",n=>{this.enabled&&(document.pointerLockElement===t||this.dragLook)&&(this.look.dx+=n.movementX,this.look.dy+=n.movementY)}),t.addEventListener("mousedown",n=>{var i,r,o;!this.enabled||this.isTouch||document.pointerLockElement!==t&&(this.dragLook=!0,this.wantLock&&((o=(r=(i=t.requestPointerLock)==null?void 0:i.call(t))==null?void 0:r.catch)==null||o.call(r,()=>{})))}),addEventListener("mouseup",()=>{this.dragLook=!1}),t.addEventListener("wheel",n=>{this.enabled&&(this.wheel+=Math.sign(n.deltaY),n.preventDefault())},{passive:!1}),this.initTouch()}actionFor(t){for(const e in this.bindings)if(this.bindings[e].includes(t))return e;return null}rebind(t,e,n=0){for(const r in this.bindings)this.bindings[r]=this.bindings[r].filter(o=>o!==e);const i=this.bindings[t];i[n]=e,this.bindings[t]=i.filter(Boolean),on.set("bindings",this.bindings)}resetBindings(){for(const t of Ba)this.bindings[t.id]=t.keys.slice();on.set("bindings",this.bindings)}is(t){return this.down.has(t)}hit(t){return this.pressed.has(t)}up(t){return this.released.has(t)}press(t){this.down.add(t),this.pressed.add(t)}release(t){this.down.delete(t),this.released.add(t)}axes(){let t=0,e=0;this.is("left")&&(t-=1),this.is("right")&&(t+=1),this.is("forward")&&(e+=1),this.is("back")&&(e-=1),this.touch.active&&(t+=this.touch.mx,e+=this.touch.mz);const n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,z:e,mag:Math.min(n,1)}}endFrame(){this.pressed.clear(),this.released.clear(),this.look.dx=0,this.look.dy=0,this.wheel=0}initTouch(){const t=this.canvas,e=this.touch;t.addEventListener("touchstart",i=>{var r;if(this.enabled){for(const o of i.changedTouches)o.clientX<innerWidth*.45&&e.moveId==null?(e.moveId=o.identifier,e.ox=o.clientX,e.oy=o.clientY,e.active=!0,(r=this.onStick)==null||r.call(this,!0,o.clientX,o.clientY,0,0)):e.lookId==null&&(e.lookId=o.identifier,e.lx=o.clientX,e.ly=o.clientY);i.preventDefault()}},{passive:!1}),t.addEventListener("touchmove",i=>{var r;for(const o of i.changedTouches)if(o.identifier===e.moveId){const a=o.clientX-e.ox,l=o.clientY-e.oy,c=56,h=Math.hypot(a,l),u=h>c?c/h:1;e.mx=a*u/c,e.mz=-(l*u)/c,e.sprint=h>c*1.5,(r=this.onStick)==null||r.call(this,!0,e.ox,e.oy,a*u,l*u)}else o.identifier===e.lookId&&(this.look.dx+=(o.clientX-e.lx)*1.4,this.look.dy+=(o.clientY-e.ly)*1.4,e.lx=o.clientX,e.ly=o.clientY);i.preventDefault()},{passive:!1});const n=i=>{var r;for(const o of i.changedTouches)o.identifier===e.moveId&&(e.moveId=null,e.active=!1,e.mx=e.mz=0,e.sprint=!1,(r=this.onStick)==null||r.call(this,!1)),o.identifier===e.lookId&&(e.lookId=null)};t.addEventListener("touchend",n),t.addEventListener("touchcancel",n)}}const Us=["#f1d0b5","#e0b08c","#c68e64","#a86f48","#7d4f32","#553423"],Ns=["#2a1f19","#0f0e10","#4f3523","#7a5634","#a9773f","#d9b56a","#8a3b22","#b9b4ae","#c8102e","#3d5fa8"],zs=["#c8102e","#f1be48","#f3efe6","#1f2126","#6f747c","#2b3e63","#2f6b4f","#c9623a","#6b4a8a","#7fb0d0","#e3a1b4","#4a3a2c"],Fs=["#2b3e63","#1f2126","#5b5f66","#7a6650","#c7b79a","#3b4a35"],Hr={build:"broad",top:"hoodie",hat:"none",hair:"short",skin:2,hairCol:0,topCol:0,pantsCol:0,name:""},yi=(s,t=.85)=>new se({color:s,roughness:t});class Ov{constructor(t=Hr){this.root=new re,this.look={...Hr,...t},this.m={skin:yi(Us[2]),hair:yi(Ns[0],.9),top:yi(zs[0]),pants:yi(Fs[0]),shoe:yi("#f2f2f2",.6),dark:yi("#1b1b1d"),accent:yi("#f1be48")},this.build(),this.applyLook(this.look),this.phase=0,this.blend={walk:0,run:0,air:0,bike:0,glide:0,swim:0}}build(){const t=this.root;for(;t.children.length;)t.remove(t.children[0]);const{skin:e,hair:n,top:i,pants:r,shoe:o,dark:a}=this.m,l=(u,f,d=0,p=0,v=0,m)=>{const g=new Dt(u,f);return g.position.set(d,p,v),g.castShadow=!0,(m||t).add(g),g};this.hips=new re,this.hips.position.y=.92,t.add(this.hips),this.torso=new re,this.hips.add(this.torso),this.chest=l(new vn(.2,.36,4,10),i,0,.3,0,this.torso),this.chest.scale.set(1.05,1,.68),this.pelvis=l(new vn(.17,.08,4,10),r,0,.02,0,this.hips),this.pelvis.scale.set(1.05,1,.75),this.hood=l(new Jn(.13,.06,6,14),i,0,.6,-.05,this.torso),this.hood.rotation.x=Math.PI/2+.3,this.pocket=l(new de(.26,.12,.05),i,0,.14,.14,this.torso),this.neck=new re,this.neck.position.y=.66,this.torso.add(this.neck),l(new le(.055,.065,.1,8),e,0,.02,0,this.neck),this.head=new re,this.head.position.y=.17,this.neck.add(this.head),l(new Pe(.135,16,12),e,0,0,0,this.head).scale.set(.92,1.06,1),l(new Pe(.023,8,6),a,-.047,.02,.12,this.head),l(new Pe(.023,8,6),a,.047,.02,.12,this.head),l(new de(.05,.011,.01),a,0,-.055,.128,this.head),this.hairGroup=new re,this.head.add(this.hairGroup),this.hatGroup=new re,this.head.add(this.hatGroup);const h=u=>{const f=new re;f.position.set(u*.25,.52,0),this.torso.add(f);const d=l(new vn(.06,.22,4,8),i,0,-.15,0,f),p=new re;p.position.y=-.3,f.add(p);const v=l(new vn(.052,.2,4,8),i,0,-.13,0,p);l(new Pe(.05,8,6),e,0,-.29,.01,p);const m=new re;m.position.set(u*.1,-.02,0),this.hips.add(m),l(new vn(.08,.3,4,8),r,0,-.21,0,m);const g=new re;return g.position.y=-.43,m.add(g),l(new vn(.065,.3,4,8),r,0,-.2,0,g),l(new de(.11,.08,.24),o,0,-.43,.05,g),{sh:f,up:d,el:p,lo:v,hip:m,kn:g}};this.L=h(-1),this.R=h(1)}applyLook(t){this.look={...Hr,...t};const e=this.look;this.m.skin.color.set(Us[e.skin]||Us[2]),this.m.hair.color.set(Ns[e.hairCol]||Ns[0]),this.m.top.color.set(zs[e.topCol]||zs[0]),this.m.pants.color.set(Fs[e.pantsCol]||Fs[0]);const n=e.build==="slim";this.chest.scale.set(n?.92:1.08,1,n?.66:.7),this.pelvis.scale.set(n?1.08:1,1,.75);for(const c of[this.L,this.R])c.sh.position.x=Math.sign(c.sh.position.x)*(n?.22:.26);this.hood.visible=e.top==="hoodie"||e.top==="puffer",this.pocket.visible=e.top==="hoodie";const i=e.top==="puffer";this.chest.scale.multiplyScalar(i?1.12:1);const r=e.top==="tee"?this.m.skin:this.m.top;for(const c of[this.L,this.R])c.lo.material=r,c.up.scale.setScalar(i?1.25:1),c.lo.scale.setScalar(i?1.15:1);const o=this.hairGroup;for(;o.children.length;)o.remove(o.children[0]);const a=(c,h,u,f,d=1,p=1,v=1)=>{const m=new Dt(c,this.m.hair);return m.position.set(h,u,f),m.scale.set(d,p,v),m.castShadow=!0,o.add(m),m};if(e.hair!=="buzz"?a(new Pe(.145,16,10,0,Math.PI*2,0,Math.PI*.55),0,.015,-.01,.98,1.05,1.04):a(new Pe(.139,16,10,0,Math.PI*2,0,Math.PI*.5),0,.01,-.005,.95,1.06,1.01),e.hair==="long"&&a(new vn(.12,.2,4,10),0,-.12,-.06,1.15,1,.6),e.hair==="ponytail"&&(a(new vn(.05,.18,4,8),0,-.08,-.17).rotation.x=.5),e.hair==="bun"&&a(new Pe(.07,10,8),0,.1,-.13),e.hair==="curly")for(let c=0;c<9;c++){const h=c/9*Math.PI*2;a(new Pe(.06,8,6),Math.cos(h)*.11,.07+Math.sin(c)*.02,Math.sin(h)*.11-.02)}const l=this.hatGroup;for(;l.children.length;)l.remove(l.children[0]);if(e.hat==="beanie"){const c=new Dt(new Pe(.152,16,10,0,Math.PI*2,0,Math.PI*.52),this.m.top);c.position.y=.025,l.add(c);const h=new Dt(new Jn(.142,.03,6,20),this.m.accent);h.rotation.x=Math.PI/2,h.position.y=.03,l.add(h);const u=new Dt(new Pe(.045,8,6),this.m.accent);u.position.y=.18,l.add(u)}else if(e.hat==="cap"){const c=new Dt(new Pe(.148,16,10,0,Math.PI*2,0,Math.PI*.5),this.m.top);c.position.y=.03,l.add(c);const h=new Dt(new le(.11,.11,.015,16,1,!1,-Math.PI/2,Math.PI),this.m.top);h.position.set(0,.04,.12),h.scale.z=1.1,l.add(h)}l.traverse(c=>{c.castShadow=!0})}animate(t,e){const n=this.blend,i=(p,v,m=10)=>{n[p]+=(v-n[p])*(1-Math.exp(-m*t))},r=e.speed,o=e.mode==="bike";i("bike",o?1:0,14),i("glide",e.mode==="glide"?1:0,8),i("swim",e.mode==="swim"?1:0,8),i("air",!e.grounded&&!o&&e.mode!=="glide"&&e.mode!=="swim"?1:0,12),i("walk",e.grounded&&!o?Math.min(r/4.5,1):0,8),i("run",e.grounded&&!o?Math.min(Math.max((r-4.5)/4,0),1):0,8);const a=1.1+n.run*.6;this.phase+=t*(r/a)*Math.PI*(o?0:1),o&&(this.pedal=(this.pedal||0)+t*e.speed*1.6);const l=Math.sin(this.phase),c=Math.cos(this.phase),h=.55*n.walk+.35*n.run,u=performance.now()/1e3,f=Math.sin(u*2)*.01*(1-n.walk);this.hips.position.y=.92+Math.abs(c)*.05*(n.walk+n.run)+f,this.hips.rotation.set(0,0,0),this.torso.rotation.set(.08*n.run+.04*n.walk,l*.12*n.walk,0),this.neck.rotation.set(-.06*n.run,0,0);const d=[[this.L,1],[this.R,-1]];for(const[p,v]of d)p.hip.rotation.set(v*l*h,0,0),p.kn.rotation.set(Math.max(0,-v*c)*(.9*n.walk+.6*n.run)+.05,0,0),p.sh.rotation.set(-v*l*h*.9,0,v*-.08*(1-n.glide)),p.el.rotation.set(-.25-.9*n.run,0,0);if(n.air>.01){const p=e.vy>0?1:0;for(const[v,m]of d)v.hip.rotation.x+=(-.5+m*.25)*n.air,v.kn.rotation.x+=(.9-.2*p)*n.air,v.sh.rotation.x+=(-1.4*p-.3)*n.air,v.sh.rotation.z+=m*-.4*n.air}if(n.glide>.01){this.torso.rotation.x+=.5*n.glide;for(const[p,v]of d)p.sh.rotation.x=p.sh.rotation.x*(1-n.glide),p.sh.rotation.z=p.sh.rotation.z*(1-n.glide)+v*1.45*n.glide,p.el.rotation.x*=1-n.glide,p.hip.rotation.x=p.hip.rotation.x*(1-n.glide)+.25*n.glide,p.kn.rotation.x=p.kn.rotation.x*(1-n.glide)+.25*n.glide}if(n.swim>.01){this.torso.rotation.x+=.9*n.swim,this.hips.position.y-=.35*n.swim;for(const[p,v]of d)p.sh.rotation.x=p.sh.rotation.x*(1-n.swim)+(-2.2+Math.sin(u*4+v*1.6)*1.4)*n.swim,p.hip.rotation.x=p.hip.rotation.x*(1-n.swim)+(.6+Math.sin(u*7+v)*.3)*n.swim}if(n.bike>.01){const p=n.bike;this.hips.position.y=this.hips.position.y*(1-p)+.95*p,this.hips.position.z=-.32*p,this.torso.rotation.x=this.torso.rotation.x*(1-p)+.45*p;const v=this.pedal||0;for(const[m,g]of d){const _=v+(g>0?0:Math.PI);m.hip.rotation.x=m.hip.rotation.x*(1-p)+(-1+Math.sin(_)*.45)*p,m.kn.rotation.x=m.kn.rotation.x*(1-p)+(1.2+Math.cos(_)*.45)*p,m.sh.rotation.x=m.sh.rotation.x*(1-p)+-1.05*p,m.sh.rotation.z=m.sh.rotation.z*(1-p)+g*-.12*p,m.el.rotation.x=m.el.rotation.x*(1-p)+-.35*p}}else this.hips.position.z=0}}const Oc=22,Bv=4.6,kv=8.6,Hv=12.5,Bc=7,Gv=.32,Vv=1.75,Ki=.55,Lr=[{id:"explore",label:"Explore",fov:60,dist:5.2,height:1.55},{id:"wide",label:"Wide",fov:48,dist:11,height:1.8},{id:"drone",label:"Drone",fov:45,dist:34,height:2,pitch:.75}];function Wv(s="#c8102e"){const t=new re,e=new se({color:s,roughness:.35,metalness:.5}),n=new se({color:"#1c1d20",roughness:.7}),i=new se({color:"#b9bcc0",roughness:.25,metalness:.9}),r=u=>{const f=new re,d=new Dt(new Jn(.34,.035,8,28),n);d.rotation.y=Math.PI/2;const p=new Dt(new Jn(.31,.012,6,24),i);p.rotation.y=Math.PI/2,f.add(d,p);for(let v=0;v<6;v++){const m=new Dt(new le(.004,.004,.62,3),i);m.rotation.x=v/6*Math.PI,f.add(m)}return f.position.set(0,.36,u),t.add(f),f},o=r(.52),a=r(-.52),l=(u,f,d,p,v,m,g=.022,_=e)=>{const y=new L(u,f,d),x=new L(p,v,m),T=y.distanceTo(x),b=new Dt(new le(g,g,T,6),_);b.position.copy(y).add(x).multiplyScalar(.5),b.quaternion.setFromUnitVectors(new L(0,1,0),x.clone().sub(y).normalize()),t.add(b)};l(0,.36,-.52,0,.55,-.05),l(0,.42,.02,0,.88,-.18),l(0,.42,.02,0,.86,.38),l(0,.86,-.15,0,.88,.38),l(0,.88,-.18,0,.36,-.52,.016),l(0,.36,.52,0,.98,.42,.02,i),l(-.26,1.02,.36,.26,1.02,.36,.016,n);const c=new Dt(new de(.14,.05,.26),n);c.position.set(0,.92,-.2),t.add(c);const h=new Dt(new de(.34,.18,.24),new se({color:"#2a2a2a",roughness:.8,wireframe:!0}));return h.position.set(0,.95,.56),t.add(h),t.traverse(u=>{u.castShadow=!0}),{g:t,front:o,back:a}}class Xv{constructor(t,e,n){this.scene=t,this.col=e,this.water=n.filter(r=>!r.pool).map(r=>({...r,...ro(r.ring)})),this.avatar=new Ov,this.obj=new re,this.obj.add(this.avatar.root),t.add(this.obj),this.pos=new L(0,0,40),this.vel=new L,this.yaw=Math.PI,this.grounded=!0,this.mode="walk",this.coyote=0,this.airJumps=0,this.charge=0,this.twisterCd=0,this.fun={doubleJump:!0,glide:!0,charge:!0,twister:!0,superSprint:!0,enabled:!1};const i=Wv();this.bike={obj:i.g,front:i.front,back:i.back,pos:new L(2,0,40),yaw:Math.PI,speed:0,lean:0,steer:0,vy:0,grounded:!0},t.add(i.g),this.twister=qv(),t.add(this.twister.obj),this.events=[],this.speed=0}inWater(t,e){for(const n of this.water)if(!(t<n.x0||t>n.x1||e<n.z0||e>n.z1)&&Fe(t,e,n.ring)&&!n.holes.some(i=>Fe(t,e,i)))return n;return null}H(t,e){return this.col.terrain.height(t,e)}floorAt(t,e,n){const i=this.inWater(t,e);return i?(i.level||0)-1.25:this.col.groundAt(t,e,n)}openSpot(t,e){const n=(i,r)=>!this.col.footprintAt(i,r)&&!this.inWater(i,r)&&!this.col.solidAt(i,this.H(i,r)+.8,r)&&this.col.groundAt(i,r,999)-this.H(i,r)<.3;if(n(t,e))return[t,e];for(let i=2;i<=80;i+=2){const r=Math.ceil(i*1.2);for(let o=0;o<r;o++){const a=o/r*Math.PI*2,l=t+Math.cos(a)*i,c=e+Math.sin(a)*i;if(n(l,c))return[l,c]}}return[t,e]}teleport(t,e,n){[t,e]=this.openSpot(t,e);const i=this.col.groundAt(t,e,999);this.pos.set(t,i,e),this.vel.set(0,0,0),n!=null&&(this.yaw=n),this.mode==="bike"?(this.bike.pos.copy(this.pos),this.bike.yaw=this.yaw,this.bike.speed=0):this.placeBikeBeside()}placeBikeBeside(){const t=this.bike;for(const e of[1,-1,2,-2]){const n=this.pos.x+Math.cos(this.yaw)*1.4*e,i=this.pos.z-Math.sin(this.yaw)*1.4*e;if(!this.col.solidAt(n,this.H(n,i)+.5,i)&&!this.inWater(n,i))return t.pos.set(n,this.floorAt(n,i,this.pos.y+.6),i),t.yaw=this.yaw,t.speed=0,!0}return t.pos.copy(this.pos),t.yaw=this.yaw,!0}update(t,e,n){this.events.length=0;const i=e.axes(),r=-Math.sin(n),o=-Math.cos(n),a=Math.cos(n),l=-Math.sin(n);let c=r*i.z+a*i.x,h=o*i.z+l*i.x;const u=Math.hypot(c,h);u>1e-4&&(c/=u,h/=u);const f=e.is("sprint")||e.touch.sprint;this.twisterCd=Math.max(0,this.twisterCd-t),e.hit("bike")&&this.toggleBike(),e.hit("callBike")&&this.mode!=="bike"&&(this.placeBikeBeside(),this.events.push("bikeCalled")),this.mode==="bike"?this.updateBike(t,e,i,f):this.updateWalk(t,e,c,h,i.mag,f),this.obj.position.copy(this.pos),this.obj.rotation.y=this.yaw,this.mode==="bike"?(this.obj.rotation.z=0,this.obj.rotateOnAxis(new L(0,0,1),-this.bike.lean)):this.obj.rotation.z=0,this.avatar.animate(t,{speed:this.speed,grounded:this.grounded,vy:this.vel.y,mode:this.mode});const d=this.bike;d.obj.position.copy(d.pos),d.obj.rotation.set(0,d.yaw,0),d.obj.rotateOnAxis(new L(0,0,1),-d.lean);const p=d.speed*t/.36;d.front.rotation.x+=p,d.back.rotation.x+=p,this.twister.update(t)}toggleBike(){const t=this.bike;if(this.mode==="bike"){if(Math.abs(t.speed)>2.5){this.wantDismount=!0;return}this.wantDismount=!1,this.mode="walk";const e=this.pos.x+Math.cos(this.yaw)*.9,n=this.pos.z-Math.sin(this.yaw)*.9;this.col.solidAt(e,this.pos.y+.5,n)||(this.pos.x=e,this.pos.z=n),t.speed=0,t.lean=0,this.vel.set(0,0,0),this.events.push("dismount")}else this.pos.distanceTo(t.pos)<2.6&&this.mode!=="swim"?(this.mode="bike",this.pos.copy(t.pos),this.yaw=t.yaw,t.speed=Math.min(this.speed,4),this.events.push("mount")):this.events.push("noBike")}updateWalk(t,e,n,i,r,o){const a=this.fun.enabled,l=this.inWater(this.pos.x,this.pos.z),c=!!l&&this.pos.y<(l.level||0)-.3;let h=(o?a&&this.fun.superSprint?Hv:kv:Bv)*Math.max(r,1e-4);c&&(h=o?2.6:1.7);const u=this.mode==="glide";if(u){const _=Math.sin(this.yaw),y=Math.cos(this.yaw);r>.1&&(this.yaw=za(this.yaw,Math.atan2(n,i),2.2,t));const x=Ae(Math.hypot(this.vel.x,this.vel.z),13,1.5,t);this.vel.x=_*x,this.vel.z=y*x,this.vel.y=Ae(this.vel.y,-2.2,3,t),(e.hit("glide")||e.hit("jump"))&&(this.mode="walk")}else{const _=this.grounded||c?14:3.5,y=n*h,x=i*h;this.vel.x=Ae(this.vel.x,y,_,t),this.vel.z=Ae(this.vel.z,x,_,t),r>.1&&(this.yaw=za(this.yaw,Math.atan2(n,i),this.grounded?12:5,t)),this.vel.y-=(c?4:Oc)*t}if(this.coyote=this.grounded?.12:Math.max(0,this.coyote-t),this.grounded&&(this.airJumps=a&&this.fun.doubleJump?1:0),a&&this.fun.charge&&e.is("charge")&&this.grounded&&(this.charge=Math.min(1,this.charge+t/1.1),this.vel.x*=.9,this.vel.z*=.9),a&&this.fun.charge&&e.up("charge")&&this.charge>.05&&this.grounded){const _=this.charge;this.vel.y=8+16*_,this.vel.x+=Math.sin(this.yaw)*5*_,this.vel.z+=Math.cos(this.yaw)*5*_,this.grounded=!1,this.coyote=0,this.events.push("chargeJump")}e.is("charge")||(this.charge=0),e.hit("jump")&&!u&&(c?this.vel.y<1&&(this.vel.y=3):this.grounded||this.coyote>0?(this.vel.y=Bc,this.grounded=!1,this.coyote=0,this.events.push("jump")):this.airJumps>0&&(this.airJumps--,this.vel.y=Bc*1.1,this.events.push("doubleJump"))),a&&this.fun.glide&&e.hit("glide")&&!this.grounded&&!u&&this.pos.y-this.H(this.pos.x,this.pos.z)>2.5&&(this.mode="glide",this.vel.y=Math.max(this.vel.y,-2)),a&&this.fun.twister&&e.hit("twister")&&this.twisterCd<=0&&(this.vel.y=19,this.grounded=!1,this.twisterCd=1.6,this.mode=this.mode==="glide"?"walk":this.mode,this.twister.spawn(this.pos),this.events.push("twister"));const d=this.pos.y,p=this.pos.x,v=this.pos.z;this.pos.addScaledVector(this.vel,t),this.col.resolve(this.pos,Gv,Vv,Ki),this.col.blockRaised(this.pos,p,v,Ki);const m=this.floorAt(this.pos.x,this.pos.z,Math.max(d,this.pos.y)+Ki);this.pos.y<=m?(!this.grounded&&this.vel.y<-14&&this.events.push("land"),this.pos.y=m,this.vel.y=Math.max(this.vel.y,0),this.vel.y===0&&(this.grounded=!0),this.mode==="glide"&&(this.mode="walk")):this.grounded&&this.vel.y<=0&&this.pos.y-m<.7?(this.pos.y=m,this.vel.y=0):this.grounded=!1;const g=this.inWater(this.pos.x,this.pos.z);g&&this.pos.y<=(g.level||0)-1.2?(this.pos.y=(g.level||0)-1.25,this.vel.y=Math.max(this.vel.y,0),this.grounded=!0,this.mode!=="swim"&&this.events.push("splash"),this.mode="swim"):this.mode==="swim"&&(this.mode="walk"),this.clampWorld(),this.speed=Math.hypot(this.vel.x,this.vel.z)}updateBike(t,e,n,i){const r=this.bike,o=i?13:9.2,a=this.wantDismount?-1:n.z;if(this.wantDismount&&Math.abs(r.speed)<1.2){r.speed=0,this.toggleBike(),this.updateWalk(t,e,0,0,0,!1);return}a>.1?r.speed=Math.min(o,r.speed+(i?3.8:2.8)*a*t):a<-.1?r.speed=r.speed>.2?r.speed-7*t*-a:Math.max(-1.6,r.speed-1.5*t):r.speed=Ae(r.speed,0,.35,t),r.speed>o&&(r.speed=Ae(r.speed,o,2,t));const l=-n.x;r.steer=Ae(r.steer,l,8,t);const c=2.5/(1+.24*Math.abs(r.speed))*Math.min(1,Math.abs(r.speed)/1.2)*Math.sign(r.speed||1);r.yaw=Lh(r.yaw+r.steer*c*t),r.lean=Ae(r.lean,-r.steer*Math.min(Math.abs(r.speed)/9,1)*.42,6,t),e.hit("jump")&&r.grounded&&(r.vy=4.4,r.grounded=!1,this.events.push("hop"));const h=r.pos.y,u=r.pos.x,f=r.pos.z;r.vy-=Oc*t,r.pos.x+=Math.sin(r.yaw)*r.speed*t,r.pos.z+=Math.cos(r.yaw)*r.speed*t,r.pos.y+=r.vy*t;const d=r.pos.clone();this.col.blockRaised(r.pos,u,f,Ki)&&(r.speed*=.3),this.col.resolve(r.pos,.45,1.6,Ki)&&d.distanceTo(r.pos)>.02&&(r.speed*=Math.pow(.15,t*4));const p=this.floorAt(r.pos.x,r.pos.z,Math.max(h,r.pos.y)+Ki);if(r.pos.y<=p?(r.pos.y=p,r.vy=0,r.grounded=!0):r.grounded&&r.vy<=0&&r.pos.y-p<.6?(r.pos.y=p,r.vy=0):r.grounded=!1,this.inWater(r.pos.x,r.pos.z)&&r.pos.y<p+.3){this.mode="swim",this.pos.copy(r.pos),r.speed=0,r.lean=0,this.events.push("splash");return}this.pos.copy(r.pos),this.yaw=r.yaw,this.vel.set(Math.sin(r.yaw)*r.speed,r.vy,Math.cos(r.yaw)*r.speed),this.grounded=r.grounded,this.speed=Math.abs(r.speed),this.clampWorld(),r.pos.x=this.pos.x,r.pos.z=this.pos.z}clampWorld(){this.pos.x=je(this.pos.x,-2600,3100),this.pos.z=je(this.pos.z,-2600,3300)}}function qv(){const s=new le(2.6,.35,9,28,12,!0),t=new Le({transparent:!0,depthWrite:!1,side:_n,uniforms:{uT:{value:0},uA:{value:0}},vertexShader:`varying vec2 vUv; uniform float uT; void main() { vUv = uv; vec3 p = position;
      float a = uT * 9.0 + p.y * 0.6; p.xz *= 1.0 + 0.1 * sin(a * 2.0); p.x += sin(p.y * 0.7 + uT * 6.0) * 0.4;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vUv; uniform float uT, uA; void main() {
      float s = sin((vUv.x * 18.0 + vUv.y * 6.0 - uT * 14.0)) * 0.5 + 0.5;
      float a = s * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.7, vUv.y) * uA;
      gl_FragColor = vec4(mix(vec3(0.85, 0.85, 0.8), vec3(0.95, 0.75, 0.3), vUv.y), a * 0.55); }`}),e=new Dt(s,t);e.visible=!1;let n=0;return{obj:e,spawn(i){e.position.set(i.x,i.y+4.5,i.z),n=1.4,e.visible=!0},update(i){if(n<=0){e.visible=!1;return}n-=i,t.uniforms.uT.value+=i,t.uniforms.uA.value=Math.min(1,n*2)*Math.min(1,(1.4-n)*6),e.position.y+=i*4,e.rotation.y+=i*8}}}class Yv{constructor(t,e){this.cam=t,this.col=e,this.yaw=Math.PI,this.pitch=.22,this.zoom=1,this.viewIdx=0,this.first=!1,this.target=new L,this.cur=new L,this.dist=Lr[0].dist,this.fov=Lr[0].fov,this.idle=0}get view(){return Lr[this.viewIdx]}nextView(){this.viewIdx=(this.viewIdx+1)%Lr.length,this.zoom=1,this.first=!1,this.view.pitch&&(this.pitch=this.view.pitch)}update(t,e,n,i=1){const r=e.look;this.yaw-=r.dx*.0024*i,this.pitch=je(this.pitch+r.dy*.0024*i,this.first?-1.2:-.45,1.35),e.wheel&&(this.zoom=je(this.zoom*(e.wheel>0?1.12:.89),.35,4)),e.hit("view")&&this.nextView(),e.hit("firstPerson")&&(this.first=!this.first);const o=n.speed>1.5&&(n.mode==="bike"||n.mode==="glide");r.dx===0&&r.dy===0?this.idle+=t:this.idle=0,o&&this.idle>.6&&(this.yaw=za(this.yaw,n.yaw+Math.PI,1.6,t));const a=this.view,l=this.first?72:a.fov;this.fov=Ae(this.fov,l+Math.min(n.speed,13)*.5,4,t),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix());const c=n.mode==="swim"?.55:n.mode==="bike"?1.75:1.6;if(this.target.set(n.pos.x,n.pos.y+(this.first?c:a.height),n.pos.z),this.cur.lengthSq()===0&&this.cur.copy(this.target),this.cur.x=Ae(this.cur.x,this.target.x,30,t),this.cur.z=Ae(this.cur.z,this.target.z,30,t),this.cur.y=Ae(this.cur.y,this.target.y,12,t),this.first){n.obj.visible=!1,this.cam.position.copy(this.cur);const m=new L(-Math.sin(this.yaw)*Math.cos(this.pitch),-Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));this.cam.lookAt(this.cur.clone().add(m));return}n.obj.visible=!0;let h=a.dist*this.zoom;const u=Math.cos(this.pitch),f=Math.sin(this.pitch),d=new L(Math.sin(this.yaw)*u,f,Math.cos(this.yaw)*u),p=14;for(let m=1;m<=p;m++){const g=m/p*h,_=this.cur.x+d.x*g,y=this.cur.y+d.y*g,x=this.cur.z+d.z*g;if(y<this.col.terrain.height(_,x)+.25||this.col.solidAt(_,y,x)){h=Math.max(.6,g-.6);break}}this.dist=h<this.dist?h:Ae(this.dist,h,4,t),this.cam.position.copy(this.cur).addScaledVector(d,this.dist);const v=this.col.terrain.height(this.cam.position.x,this.cam.position.z)+.3;this.cam.position.y<v&&(this.cam.position.y=v),this.cam.lookAt(this.cur)}}const ts={Campanile:"Bell tower, 1898","Beardshear Hall":'Beaux-Arts "Central Building"',"Curtiss Hall":"Agriculture Hall, 1909","Marston Hall":"Engineering Hall, 1903","Morrill Hall":"Library, museum & chapel, 1891","Catt Hall":"Queen Anne Revival hall","Carver Hall":"Classroom hall, 1969","Gilman Hall":"Chemistry hall","Parks Library":"Library, 1925","Memorial Union":"Student union, 1928","State Gymnasium":"Gymnasium, 1913","Farm House Museum":"First campus building, 1860s","Lake LaVerne":"Gift of LaVerne Noyes, 1916","Fountain of the Four Seasons":"Christian Petersen limestone figures","Jack Trice Stadium":"Football stadium, 1975","Hilton Coliseum":"Arena, 1971 · home of Hilton Magic","Stephens Auditorium":"Performing arts hall, 1969","Reiman Gardens":"Public garden, 1995","Lied Recreation Center":"Indoor rec center","Friley Residence Hall":"Residence hall, 1927","Central Campus":"The central lawn","Howe Hall":"Engineering, 1999","Hoover Hall":"Engineering, 2003","Coover Hall":"Electrical engineering, 1950","Atanasoff Hall":"Computer science","Geoffroy Hall":"Residence hall, 2017","Sloss House":"Victorian house, 1880s","Scheman Building":"Home of the Brunnier Art Museum","Marriage Ring":"Fountain","Marston Water Tower":"Historic campus water tower",Campustown:"Welch Avenue strip"},$v=[{name:"Union Drive",halls:["Friley Residence Hall","Helser","Eaton Residence Hall","Martin Residence Hall","Union Drive Community Center"]},{name:"Richardson Court",halls:["Maple Residence Hall","Willow Residence Hall","Larch Residence Hall","Birch Residence Hall","Welch Residence Hall","Roberts Residence Hall","Oak-Elm Residence Hall","Barton Residence Hall","Lyon Residence Hall","Freeman Residence Hall","Linden Residence Hall"]},{name:"Towers",halls:["Wallace Residence Hall","Wilson Residence Hall"]},{name:"Frederiksen Court",prefix:"Frederiksen Court"},{name:"Iowa State Center",halls:["Hilton Coliseum","Stephens Auditorium","Scheman Building","Fisher Theater"]},{name:"Athletics District",halls:["Bergstrom","Sukup Endzone","Press Box","Stark Performance Center"]},{name:"Engineering",halls:["Howe Hall","Hoover Hall","Coover Hall","Sukup Hall","Marston Hall","Durham Center","Black Engineering"]},{name:"Central Campus",halls:["Beardshear Hall","Curtiss Hall","Parks Library","Morrill Hall","Catt Hall","Carver Hall","MacKay Hall","Physics Hall","Gilman Hall"]}];class jv{constructor(t,e,n){this.buildings=e.filter(i=>i.name&&i.cat!==6),this.areas=t.named.map(i=>{const r=Ne(i.p);return{name:i.n,kind:i.k,ring:r,...ro(r)}}).filter(i=>i.ring.length>=3&&!/^(residential|commercial)$/.test(i.kind)||i.name==="Campustown"),this.streets=t.roads.filter(i=>i.n).map(i=>({name:i.n,w:i.w,pts:Ne(i.p)})),this.points=[{name:"Campanile",x:n[0],z:n[1],r:14}];for(const i of t.points.fountain)i.n&&this.points.push({name:i.n,x:i.x/10,z:i.z/10,r:i.n.includes("Four Seasons")?12:6});for(const i of t.points.art)this.points.push({name:i.n,x:i.x/10,z:i.z/10,r:4,art:!0,artist:i.a});this.regions=[];for(const i of $v){const r=this.buildings.filter(c=>i.prefix?c.name.startsWith(i.prefix):i.halls.some(h=>c.name.startsWith(h)));if(!r.length)continue;let o=0,a=0;for(const c of r)o+=(c.x0+c.x1)/2,a+=(c.z0+c.z1)/2;o/=r.length,a/=r.length;let l=0;for(const c of r)l=Math.max(l,Math.hypot((c.x0+c.x1)/2-o,(c.z0+c.z1)/2-a));this.regions.push({name:i.name,x:o,z:a,r:l+70})}this.banners=new Map,this.current={place:"",region:""},this.cand=null,this.candT=0,this.lastBanner=-10}buildingByName(t){return this.buildings.find(e=>e.name===t)}areaByName(t){return this.areas.find(e=>e.name===t)}region(t,e){let n=null;for(const r of this.regions)Math.hypot(t-r.x,e-r.z)<r.r&&(!n||r.r<n.r)&&(n=r);if(n)return n.name;const i=this.areaByName("Campustown");return i&&Fe(t,e,i.ring)?"Campustown":Math.hypot(t,e)<1300?"Iowa State University":"Ames, Iowa"}lookup(t,e){for(const l of this.points)if(!l.art&&Math.hypot(t-l.x,e-l.z)<l.r)return l.name;let n=null,i=12;for(const l of this.buildings){if(t<l.x0-i||t>l.x1+i||e<l.z0-i||e>l.z1+i)continue;const h=Fe(t,e,l.ring)?0:Fg(t,e,l.ring);h<i&&(i=h,n=l)}if(n)return n.name;for(const l of this.points)if(l.art&&Math.hypot(t-l.x,e-l.z)<l.r)return l.name;let r=null;for(const l of this.areas)if(!(t<l.x0||t>l.x1||e<l.z0||e>l.z1)&&Fe(t,e,l.ring)){const c=(l.x1-l.x0)*(l.z1-l.z0);(!r||c<r.sz)&&(r={a:l,sz:c})}if(r&&r.a.name!=="Campustown")return r.a.name;let o=null,a=1/0;for(const l of this.streets)for(let c=0;c<l.pts.length-1;c++){const h=Math.sqrt(hl(t,e,l.pts[c][0],l.pts[c][1],l.pts[c+1][0],l.pts[c+1][1])[2]);h<l.w/2+3&&h<a&&(a=h,o=l)}return o?o.name:r?r.a.name:""}update(t,e,n){const i=this.lookup(t,e),r=this.region(t,e);this.current={place:i,region:r};let o=null;const a=ts[i]!=null?i:null;if(a!==this.cand&&(this.cand=a,this.candT=n),a&&n-this.candT>.5&&n-this.lastBanner>1.5){const l=this.banners.get(a)??-1e9;n-l>90&&(this.banners.set(a,n),this.lastBanner=n,o={title:a,sub:ts[a]})}return o}frontOf(t,e=0,n=-150,i=7){const r=this.buildingByName(t);if(!r)return null;const[o,a]=Ge(r.ring);let l=e-o,c=n-a;const h=Math.hypot(l,c)||1;l/=h,c/=h;let u=0;for(;u<400&&Fe(o+l*u,a+c*u,r.ring);)u+=1;return[o+l*(u+i),a+c*(u+i)]}}function Kv(s,t,e){const n=[],i=(o,a)=>{a&&n.push({name:o,x:a[0],z:a[1]})};i("Campanile",[t[0],t[1]+9]);const r=s.points.find(o=>o.name==="Fountain of the Four Seasons");if(r&&i("Four Seasons Fountain",[r.x,r.z-9]),e){const o=s.buildingByName("Memorial Union"),a=o?[(o.x0+o.x1)/2,(o.z0+o.z1)/2]:[0,200];let l=null,c=1/0;for(const h of e.ring){const u=Math.hypot(h[0]-a[0],h[1]-a[1]);u<c&&(c=u,l=h)}if(l){const[h,u]=Ge(e.ring),f=l[0]-h,d=l[1]-u,p=Math.hypot(f,d)||1;let v=[l[0]+f/p*4,l[1]+d/p*4];Fe(v[0],v[1],e.ring)&&(v=[l[0]+f/p*8,l[1]+d/p*8]),i("Lake LaVerne",v)}}return i("Beardshear Hall",s.frontOf("Beardshear Hall",0,-150,14)),i("Parks Library",s.frontOf("Parks Library",0,-150,8)),i("Farm House",s.frontOf("Farm House Museum",0,-150,7)||s.frontOf("Farm House",0,-150,7)),n}class Zv{constructor(t,e,n){this.cps=e.map(i=>({...i,y:n.groundAt(i.x,i.z,n.terrain.height(i.x,i.z)+2)})),this.running=!1,this.t0=0,this.elapsed=0,this.group=new re,t.add(this.group),this.beacons=this.cps.map(i=>{const r=new re,o=new Ii({color:"#f1be48",transparent:!0,opacity:.85,depthWrite:!1}),a=new Dt(new Jn(4.2,.16,8,48).rotateX(Math.PI/2),o);a.position.y=.25;const l=new Le({transparent:!0,depthWrite:!1,side:_n,blending:Os,uniforms:{uCol:{value:new pt("#f1be48")},uT:{value:0},uA:{value:.5}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform vec3 uCol; uniform float uT, uA;
          void main(){ float fall = pow(1.0 - vUv.y, 1.6);
          float a = fall * (0.55 + 0.45 * sin(vUv.y * 40.0 - uT * 5.0)) * 0.5 + fall * 0.2;
          gl_FragColor = vec4(uCol, a * uA); }`}),c=new Dt(new le(1.1,1.6,60,20,1,!0).translate(0,30,0),l);return r.add(a,c),r.position.set(i.x,i.y,i.z),r.visible=!1,this.group.add(r),{g:r,ringMat:o,beamMat:l}}),this.flash=0}times(t){return on.get("dash."+t,[])}saveTime(t,e,n){const i=this.times(t);return i.push({ms:e,name:n||"You",at:Date.now()}),i.sort((r,o)=>r.ms-o.ms),on.set("dash."+t,i.slice(0,20)),i.findIndex(r=>r.ms===e)+1}nearestStart(t,e){for(let n=0;n<this.cps.length;n++){const i=this.cps[n];if(Math.hypot(t-i.x,e-i.z)<5)return n}return-1}start(t,e){this.running=!0,this.t0=e,this.elapsed=0,this.cps.forEach((n,i)=>{n.done=i===t,n.split=i===t?0:null}),this.beacons.forEach((n,i)=>{n.g.visible=i!==t}),this.order=[t]}stop(){this.running=!1,this.beacons.forEach(t=>{t.g.visible=this.showIdle})}setIdleVisible(t){this.showIdle=t,this.running||this.beacons.forEach(e=>{e.g.visible=t})}update(t,e,n,i){for(const o of this.beacons)o.beamMat.uniforms.uT.value=i;if(!this.running){for(const o of this.beacons)o.beamMat.uniforms.uA.value=.3;return null}this.elapsed=(e-this.t0)*1e3;let r=null;this.cps.forEach((o,a)=>{o.done||Math.hypot(n.x-o.x,n.z-o.z)<4.6&&Math.abs(n.y-o.y)<8&&(o.done=!0,o.split=this.elapsed,this.beacons[a].g.visible=!1,this.order.push(a),r={hit:o,n:this.order.length,total:this.cps.length})});for(const o of this.beacons)o.beamMat.uniforms.uA.value=.6;return this.cps.every(o=>o.done)&&(this.running=!1,r={...r||{},finished:this.elapsed}),r}status(t){return this.cps.map(e=>({name:e.name,done:e.done,split:e.split!=null?Br(e.split):null,dist:Math.round(Math.hypot(t.x-e.x,t.z-e.z)),x:e.x,z:e.z}))}}const $e={paper:"#ece5d3",lawn:"#d9dcbc",grass:"#b8cf94",garden:"#a9c487",wood:"#8fb070",scrub:"#a7b981",farm:"#e2d5ae",pitch:"#8cc078",track:"#c9806a",court:"#88aebf",sand:"#e6d3a5",playground:"#d7b993",parking:"#d3cfc6",plaza:"#e9e2d2",dirt:"#d5c2a0",pool:"#8fd0e6",water:"#86b9d8",road:"#ffffff",roadCase:"#c9bda6",service:"#faf7f0",path:"#f7f1e2",bldg:"#cbbfaa",bldgEdge:"#a89c86",univ:"#c97f68",univEdge:"#9e5a46",dorm:"#d29a74",house:"#d8cdb9"};class Jv{constructor(t,e,n){this.land=n;const i=t.bounds;this.pad=160,this.x0=i.x0-this.pad,this.z0=i.z0-this.pad,this.w=i.x1-i.x0+this.pad*2,this.h=i.z1-i.z0+this.pad*2,this.scale=.85;const r=document.createElement("canvas");r.width=Math.round(this.w*this.scale),r.height=Math.round(this.h*this.scale),this.canvas=r,this.draw(t,e)}toPx(t,e){return[(t-this.x0)*this.scale,(e-this.z0)*this.scale]}fromPx(t,e){return[t/this.scale+this.x0,e/this.scale+this.z0]}draw(t,e){const n=this.canvas.getContext("2d"),i=this.scale;n.fillStyle=$e.farm,n.fillRect(0,0,this.canvas.width,this.canvas.height);const r=t.bounds,[o,a]=this.toPx(r.x0,r.z0);n.fillStyle=$e.lawn,n.fillRect(o,a,(r.x1-r.x0)*i,(r.z1-r.z0)*i);const l=this.land&&this.land.tex.image;if(l){const f=document.createElement("canvas");f.width=l.width,f.height=l.height;const d=f.getContext("2d");d.drawImage(l,0,0);const p=d.getImageData(0,0,f.width,f.height),v=p.data;for(let y=0;y<v.length;y+=4){const x=Math.min(1,Math.max(0,(v[y]-107)/46));v[y]=214,v[y+1]=209,v[y+2]=199,v[y+3]=x*255}d.putImageData(p,0,0);const m=this.land.meta,[g,_]=this.toPx(m.x0,m.z0);n.drawImage(f,g,_,(m.x1-m.x0)*i,(m.z1-m.z0)*i)}const c=(f,d)=>{n.beginPath();for(const p of[f,...d||[]])p.forEach(([v,m],g)=>{const[_,y]=this.toPx(v,m);g?n.lineTo(_,y):n.moveTo(_,y)}),n.closePath()},h=["farm","dirt","wood","scrub","grass","garden","playground","sand","pitch","track","court","parking","plaza","pool","water"];for(const f of h){n.fillStyle=$e[f]||$e.grass;for(const d of t.areas)d.k===f&&(c(Ne(d.p),(d.holes||[]).map(Ne)),n.fill("evenodd"))}n.lineCap="round",n.lineJoin="round",n.strokeStyle=$e.water;for(const f of t.streams)this.line(n,Ne(f.p)),n.lineWidth=Math.max(1.5,f.w*i),n.stroke();const u=t.roads.map(f=>({...f,pts:Ne(f.p)}));for(const f of u)(f.k===2||f.k===3)&&(this.line(n,f.pts),n.strokeStyle=$e.path,n.lineWidth=Math.max(1.1,f.w*i),n.stroke());for(const f of u)f.k<=1&&(this.line(n,f.pts),n.strokeStyle=$e.roadCase,n.lineWidth=f.w*i+2,n.stroke());for(const f of u)f.k<=1&&(this.line(n,f.pts),n.strokeStyle=f.k?$e.service:$e.road,n.lineWidth=f.w*i,n.stroke());t.stadium&&(c(Ne(t.stadium.p)),n.fillStyle=$e.univ,n.fill(),n.strokeStyle=$e.univEdge,n.lineWidth=1,n.stroke(),t.stadium.field&&(c(Ne(t.stadium.field)),n.fillStyle=$e.pitch,n.fill()));for(const f of e){if(f.cat===6)continue;c(f.ring);const d=f.cat===0||f.cat===9||f.cat===5;n.fillStyle=d?$e.univ:f.cat===1?$e.dorm:f.cat===2?$e.house:$e.bldg,n.fill(),n.strokeStyle=d?$e.univEdge:$e.bldgEdge,n.lineWidth=.8,n.stroke()}}line(t,e){t.beginPath(),e.forEach(([n,i],r)=>{const[o,a]=this.toPx(n,i);r?t.lineTo(o,a):t.moveTo(o,a)})}}class Qv{constructor(t,e){this.map=t,this.el=e,this.c=e.querySelector("canvas"),this.g=this.c.getContext("2d"),this.northUp=!1,this.range=170}resize(){const t=this.el.getBoundingClientRect(),e=Math.min(devicePixelRatio,2);this.c.width=t.width*e,this.c.height=t.height*e,this.dpr=e}draw(t,e,n,i,r=[]){const o=this.g,a=this.c.width,l=this.c.height;if(!a){this.resize();return}const c=this.map,h=a/2/this.range,u=this.northUp?0:i;o.save(),o.clearRect(0,0,a,l),o.beginPath(),o.arc(a/2,l/2,a/2,0,Math.PI*2),o.clip(),o.fillStyle="#e2d5ae",o.fillRect(0,0,a,l),o.translate(a/2,l/2),o.rotate(u);const f=h/c.scale;o.scale(f,f);const[d,p]=c.toPx(t,e);o.drawImage(c.canvas,-d,-p),o.restore(),o.save(),o.translate(a/2,l/2);for(const m of r){let g=(m.x-t)*h,_=(m.z-e)*h;const y=Math.cos(u),x=Math.sin(u);let T=g*y-_*x,b=g*x+_*y;const C=Math.hypot(T,b),I=a/2-8*this.dpr;C>I&&(T*=I/C,b*=I/C),o.beginPath(),o.arc(T,b,(m.r||4)*this.dpr,0,Math.PI*2),o.fillStyle=m.color,o.fill(),o.lineWidth=1.5*this.dpr,o.strokeStyle="#2b1a12",o.stroke()}o.rotate(u-n+Math.PI);const v=9*this.dpr;o.beginPath(),o.moveTo(0,-v),o.lineTo(v*.7,v*.75),o.lineTo(0,v*.35),o.lineTo(-v*.7,v*.75),o.closePath(),o.fillStyle="#c8102e",o.fill(),o.lineWidth=2*this.dpr,o.strokeStyle="#f1be48",o.stroke(),o.restore(),o.save(),o.translate(a/2,l/2),o.rotate(u),o.fillStyle="#2b1a12",o.font=`700 ${11*this.dpr}px "Barlow Condensed", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText("N",0,-a/2+10*this.dpr),o.restore()}}class tx{constructor(t,e,n,i){this.map=t,this.root=e,this.labels=n,this.onTeleport=i,this.c=e.querySelector("canvas"),this.g=this.c.getContext("2d"),this.zoom=1,this.cx=0,this.cz=0,this.marker=null,this.drag=null,this.c.addEventListener("pointerdown",r=>{this.drag={x:r.clientX,y:r.clientY,cx:this.cx,cz:this.cz,moved:!1},this.c.setPointerCapture(r.pointerId)}),this.c.addEventListener("pointermove",r=>{if(!this.drag)return;const o=r.clientX-this.drag.x,a=r.clientY-this.drag.y;Math.hypot(o,a)>4&&(this.drag.moved=!0);const l=this.k();this.cx=this.drag.cx-o*this.dpr/l,this.cz=this.drag.cz-a*this.dpr/l,this.render()}),this.c.addEventListener("pointerup",r=>{if(this.drag&&!this.drag.moved){const o=this.c.getBoundingClientRect(),a=this.k(),l=this.cx+((r.clientX-o.left)*this.dpr-this.c.width/2)/a,c=this.cz+((r.clientY-o.top)*this.dpr-this.c.height/2)/a;this.marker=[l,c],this.root.querySelector("[data-act=teleport]").disabled=!1,this.render()}this.drag=null}),this.c.addEventListener("wheel",r=>{r.preventDefault(),this.setZoom(this.zoom*(r.deltaY>0?.85:1.18))},{passive:!1}),e.querySelector("[data-act=zin]").onclick=()=>this.setZoom(this.zoom*1.4),e.querySelector("[data-act=zout]").onclick=()=>this.setZoom(this.zoom/1.4),e.querySelector("[data-act=teleport]").onclick=()=>{this.marker&&this.onTeleport(this.marker[0],this.marker[1])},this.layer="map",e.querySelector(".map-layer").addEventListener("click",r=>{var a;const o=(a=r.target.closest("[data-layer]"))==null?void 0:a.dataset.layer;if(o){if(this.layer=o,e.querySelectorAll(".map-layer [data-layer]").forEach(l=>l.classList.toggle("on",l.dataset.layer===o)),o==="photo"&&!this.photo&&this.map.land){const l=new Image;l.onload=()=>{this.photo=l,this.render()},l.src="./data/aerial.jpg"}this.render()}})}k(){return Math.min(this.c.width,this.c.height)/1600*this.zoom}setZoom(t){this.zoom=Math.max(.6,Math.min(t,10)),this.render()}open(t,e,n,i){this.player={x:t,z:e,yaw:n},this.extras=i||[],this.cx=t,this.cz=e,this.marker=null,this.zoom=2.2,this.root.querySelector("[data-act=teleport]").disabled=!0,requestAnimationFrame(()=>{const r=this.c.getBoundingClientRect();this.dpr=Math.min(devicePixelRatio,2),this.c.width=r.width*this.dpr,this.c.height=r.height*this.dpr,this.render()})}render(){const t=this.g,e=this.c.width,n=this.c.height,i=this.map,r=this.k();if(!e)return;t.fillStyle="#e2d5ae",t.fillRect(0,0,e,n),t.save(),t.translate(e/2,n/2),t.scale(r/i.scale,r/i.scale);const[o,a]=i.toPx(this.cx,this.cz);if(t.imageSmoothingQuality="high",t.drawImage(i.canvas,-o,-a),t.restore(),this.layer==="photo"&&this.photo&&i.land){const h=i.land.meta,u=e/2+(h.x0-this.cx)*r,f=n/2+(h.z0-this.cz)*r;t.drawImage(this.photo,u,f,(h.x1-h.x0)*r,(h.z1-h.z0)*r)}const l=(h,u)=>[e/2+(h-this.cx)*r,n/2+(u-this.cz)*r],c=this.dpr||1;t.textAlign="center",t.textBaseline="middle";for(const h of this.labels){if(h.minZoom&&this.zoom<h.minZoom)continue;const[u,f]=l(h.x,h.z);u<-50||f<-50||u>e+50||f>n+50||(t.font=`${h.big?700:600} ${(h.big?15:12)*c}px "Barlow Condensed", sans-serif`,t.lineWidth=3.5*c,t.strokeStyle="rgba(250,246,236,0.92)",t.strokeText(h.name.toUpperCase(),u,f),t.fillStyle=h.big?"#7c0d20":"#3b2a20",t.fillText(h.name.toUpperCase(),u,f))}for(const h of this.extras){const[u,f]=l(h.x,h.z);t.beginPath(),t.arc(u,f,(h.r||5)*c,0,Math.PI*2),t.fillStyle=h.color,t.fill(),t.lineWidth=1.5*c,t.strokeStyle="#2b1a12",t.stroke()}if(this.player){const[h,u]=l(this.player.x,this.player.z);t.save(),t.translate(h,u),t.rotate(-this.player.yaw+Math.PI);const f=11*c;t.beginPath(),t.moveTo(0,-f),t.lineTo(f*.7,f*.75),t.lineTo(0,f*.35),t.lineTo(-f*.7,f*.75),t.closePath(),t.fillStyle="#c8102e",t.fill(),t.lineWidth=2.5*c,t.strokeStyle="#f1be48",t.stroke(),t.restore()}if(this.marker){const[h,u]=l(this.marker[0],this.marker[1]);t.beginPath(),t.moveTo(h,u),t.arc(h,u-18*c,9*c,Math.PI*.75,Math.PI*2.25),t.closePath(),t.fillStyle="#f1be48",t.fill(),t.lineWidth=2*c,t.strokeStyle="#7c0d20",t.stroke(),t.beginPath(),t.arc(h,u-18*c,3.5*c,0,Math.PI*2),t.fillStyle="#7c0d20",t.fill()}}}const te=(s,t=document)=>t.querySelector(s),He=(s,t=document)=>Array.from(t.querySelectorAll(s)),ex={quality:"auto",timeMode:"live",hour:13,weather:"live",season:"live",sens:1,northUp:!1,showFps:!1,beacons:!0};class nx{constructor(){this.settings={...ex,...on.get("settings",{})},this.el={loader:te("#loader"),bar:te("#loader .ld-bar i"),status:te("#loader .ld-status"),title:te("#title"),custom:te("#custom"),hud:te("#hud"),settings:te("#settings"),bigmap:te("#bigmap"),dashdone:te("#dashdone"),place:te("#hud .place"),region:te("#hud .region"),time:te("#hud .time"),wx:te("#hud .wx"),fun:te("#hud .fun-badge"),banner:te("#hud .banner"),flash:te("#hud .flash"),prompts:te("#hud .prompts"),toasts:te("#hud .toasts"),help:te("#hud .help"),dashPanel:te("#hud .dash-panel"),dpTime:te("#hud .dp-time"),dpList:te("#hud .dp-list"),arrows:te("#hud .dash-arrows"),fps:te("#hud .fps"),shot:te("#title .t-shot"),live:te("#title .t-live"),touch:te("#hud .touch")},this.handlers={},this.promptKey="",this.bannerTimer=0}on(t,e){return this.handlers[t]=e,this}emit(t,...e){var n,i;(i=(n=this.handlers)[t])==null||i.call(n,...e)}saveSettings(){on.set("settings",this.settings)}progress(t,e){this.el.bar.style.width=`${Math.round(t*100)}%`,e&&(this.el.status.textContent=e)}hideLoader(){this.el.loader.classList.add("out"),setTimeout(()=>this.el.loader.remove(),1300)}fatal(t){te("#error").hidden=!1,te("#error p").textContent=t}setState(t){document.body.classList.remove("state-title","state-custom","state-play"),document.body.classList.add("state-"+t),this.el.title.hidden=t!=="title",this.el.custom.hidden=t!=="custom",this.el.hud.hidden=t!=="play"}bindTitle(){this.el.title.addEventListener("click",t=>{var n;const e=(n=t.target.closest("[data-act]"))==null?void 0:n.dataset.act;e==="play"&&this.emit("play"),e==="customize"&&this.emit("customize"),e==="settings"&&this.openSettings()})}setShot(t,e){const n=this.el.shot;n.style.opacity=0,setTimeout(()=>{n.querySelector("b").textContent=t,n.querySelector("span").textContent=e||"",n.style.opacity=1},400)}setLive(t){this.el.live.innerHTML!==t&&(this.el.live.innerHTML=t)}bindCustomize(t,e){const n=this.el.custom,i=(o,a)=>{const l=n.querySelector(`.sw[data-k=${o}]`);l.innerHTML=a.map((c,h)=>`<button data-i="${h}" style="background:${c}" aria-label="colour ${h+1}"></button>`).join("")};i("skin",Us),i("hairCol",Ns),i("topCol",zs),i("pantsCol",Fs);const r=()=>{const o=t();He(".seg[data-k]",n).forEach(l=>He("button",l).forEach(c=>c.classList.toggle("on",c.dataset.v===o[l.dataset.k]))),He(".sw[data-k]",n).forEach(l=>He("button",l).forEach(c=>c.classList.toggle("on",+c.dataset.i===o[l.dataset.k])));const a=te("#c-name");document.activeElement!==a&&(a.value=o.name||"")};this.syncCustomize=r,n.addEventListener("click",o=>{const a=o.target.closest("button");if(!a)return;const l=a.closest(".seg[data-k]"),c=a.closest(".sw[data-k]");if(l)e({[l.dataset.k]:a.dataset.v});else if(c)e({[c.dataset.k]:+a.dataset.i});else if(a.dataset.act==="random"){const h=f=>Math.floor(Math.random()*f),u=f=>{const d=He(`.seg[data-k=${f}] button`,n);return d[h(d.length)].dataset.v};e({build:u("build"),top:u("top"),hair:u("hair"),hat:u("hat"),skin:h(Us.length),hairCol:h(Ns.length),topCol:h(zs.length),pantsCol:h(Fs.length)})}else a.dataset.act==="done"&&this.emit("customDone");r()}),te("#c-name").addEventListener("input",o=>e({name:o.target.value.slice(0,20)})),r()}bindSettings(t,e){const n=this.el.settings;this.input=t,this.fun=e,n.querySelector(".tabs").addEventListener("click",i=>{var o;const r=(o=i.target.closest("[data-tab]"))==null?void 0:o.dataset.tab;r&&(He(".tabs [data-tab]",n).forEach(a=>a.classList.toggle("on",a.dataset.tab===r)),He(".tab",n).forEach(a=>{a.hidden=a.dataset.tab!==r}),n.querySelector("[data-act=resetKeys]").hidden=r!=="controls")}),n.addEventListener("click",i=>{var o;const r=(o=i.target.closest("[data-act]"))==null?void 0:o.dataset.act;r==="resume"&&this.closeSettings(),r==="custom"&&(this.closeSettings(!0),this.emit("customize")),r==="menu"&&(this.closeSettings(!0),this.emit("menu")),r==="resetKeys"&&(t.resetBindings(),this.renderBinds()),i.target===n&&this.closeSettings()}),He(".seg[data-set]",n).forEach(i=>i.addEventListener("click",r=>{const o=r.target.closest("button");o&&(this.settings[i.dataset.set]=o.dataset.v,this.saveSettings(),this.syncSettings(),this.emit("settings",i.dataset.set))})),He("input[type=range][data-set]",n).forEach(i=>i.addEventListener("input",()=>{this.settings[i.dataset.set]=+i.value,this.saveSettings(),this.syncSettings(),this.emit("settings",i.dataset.set)})),He("input[type=checkbox][data-set]",n).forEach(i=>i.addEventListener("change",()=>{this.settings[i.dataset.set]=i.checked,this.saveSettings(),this.emit("settings",i.dataset.set)})),He("input[type=checkbox][data-fun]",n).forEach(i=>i.addEventListener("change",()=>{e[i.dataset.fun]=i.checked,on.set("fun",e),this.syncSettings(),this.emit("fun")})),this.renderBinds(),this.syncSettings()}renderBinds(){const t=te(".binds",this.el.settings);let e="",n="";for(const i of Ba){i.group!==n&&(n=i.group,e+=`<div class="bind-group">${n}</div>`);const r=this.input.bindings[i.id];e+=`<div class="bind"><span>${i.label}</span><span class="keys">${[0,1].map(o=>`<button data-id="${i.id}" data-slot="${o}">${r[o]?zv(r[o]):"+"}</button>`).join("")}</span></div>`}e+='<div class="bind-group">Fixed</div><div class="bind"><span>Settings / release mouse</span><span class="keys"><button disabled>Esc</button></span></div>',t.innerHTML=e,t.onclick=i=>{const r=i.target.closest("button[data-id]");r&&(He("button.wait",t).forEach(o=>o.classList.remove("wait")),r.classList.add("wait"),r.textContent="…",this.input.capture=o=>{o!=="Escape"&&this.input.rebind(r.dataset.id,o,+r.dataset.slot),this.renderBinds()})}}syncSettings(){const t=this.el.settings,e=this.settings;He(".seg[data-set]",t).forEach(o=>He("button",o).forEach(a=>a.classList.toggle("on",a.dataset.v===String(e[o.dataset.set])))),He("input[type=range][data-set]",t).forEach(o=>{o.value=e[o.dataset.set]}),He("input[type=checkbox][data-set]",t).forEach(o=>{o.checked=!!e[o.dataset.set]}),He("input[type=checkbox][data-fun]",t).forEach(o=>{o.checked=!!this.fun[o.dataset.fun]}),te(".fun-list",t).classList.toggle("off",!this.fun.enabled),He("[data-show]",t).forEach(o=>{const[a,l]=o.dataset.show.split("=");o.hidden=String(e[a])!==l});const n=+e.hour,i=Math.floor(n),r=Math.floor(n%1*60);te(".hour-out",t).textContent=`${(i+11)%12+1}:${String(r).padStart(2,"0")} ${i<12?"AM":"PM"}`,this.el.fun.hidden=!this.fun.enabled,this.el.fps.hidden=!e.showFps,te(".tb-glide").hidden=!(this.fun.enabled&&this.fun.glide),te(".tb-twister").hidden=!(this.fun.enabled&&this.fun.twister)}openSettings(){this.el.settings.hidden=!1,this.syncSettings(),this.emit("modal",!0)}closeSettings(t){this.el.settings.hidden=!0,this.input.capture=null,t||this.emit("modal",!1)}get modalOpen(){return!this.el.settings.hidden||!this.el.bigmap.hidden||!this.el.dashdone.hidden}setWhere(t,e){const n=t||e;this._p!==n&&(this._p=n,this.el.place.textContent=n);const i=t&&t!==e?e:"";this._r!==i&&(this._r=i,this.el.region.textContent=i)}setClock(t,e){this._t!==t&&(this._t=t,this.el.time.textContent=t),this._w!==e&&(this._w=e,this.el.wx.textContent=e)}banner(t,e){const n=this.el.banner;n.querySelector("b").textContent=t,n.querySelector("span").textContent=e||"",n.classList.add("on"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>n.classList.remove("on"),4200)}flash(t,e=1600){const n=this.el.flash;n.textContent=t,n.classList.add("on"),clearTimeout(this._ft),this._ft=setTimeout(()=>n.classList.remove("on"),e)}toast(t,e=5200,n=""){const i=document.createElement("div");for(i.className="toast "+n,i.innerHTML=t,this.el.toasts.appendChild(i);this.el.toasts.children.length>3;)this.el.toasts.firstChild.remove();setTimeout(()=>{i.style.transition="opacity .5s",i.style.opacity=0,setTimeout(()=>i.remove(),600)},e)}setPrompts(t){const e=t.map(n=>n.key+n.text).join("|");e!==this.promptKey&&(this.promptKey=e,this.el.prompts.innerHTML=t.map(n=>`<div class="prompt${n.act?" tap":""}" ${n.act?`data-act="${n.act}"`:""}>${n.key?`<kbd>${n.key}</kbd>`:""}<span>${n.text}</span></div>`).join(""),this.el.prompts.onclick=n=>{var r;const i=(r=n.target.closest("[data-act]"))==null?void 0:r.dataset.act;i&&this.emit("promptAct",i)})}fadeHelp(){setTimeout(()=>this.el.help.classList.add("off"),14e3)}dashPanel(t,e,n){if(this.el.dashPanel.hidden=!t,!t){this.el.arrows.innerHTML="";return}this.el.dpTime.textContent=Br(e);const i=n.map(r=>r.name+r.done+r.dist).join();i!==this._dk&&(this._dk=i,this.el.dpList.innerHTML=n.map(r=>`<li class="${r.done?"done":""}"><span>${r.name}</span><em>${r.done?r.split:r.dist+" m"}</em></li>`).join(""))}dashArrows(t){const e=this.el.arrows;for(;e.children.length<t.length;){const n=document.createElement("div");n.className="arw",n.innerHTML="<i></i><span></span>",e.appendChild(n)}for(;e.children.length>t.length;)e.lastChild.remove();t.forEach((n,i)=>{const r=e.children[i];r.style.left=n.x+"px",r.style.top=n.y+"px",r.querySelector("i").style.transform=`rotate(${n.rot}rad)`,r.querySelector("span").textContent=n.label})}showDashDone(t,e,n,i){const r=this.el.dashdone;r.hidden=!1,this.emit("modal",!0),te(".dd-time",r).textContent=Br(t);const o=n.times(e),a=o.filter(d=>d.ms<t).length;te(".dd-rank",r).textContent=o.length?a===0?"A new personal best!":`Your #${a+1} time on this device.`:"Your first finish on this device.";const l=te(".dd-name input",r);l.value=i||"";const c=te("[data-act=save]",r);c.disabled=!1,c.textContent="Save time";let h=e,u=null;const f=()=>{He(".tabs [data-mode]",r).forEach(p=>p.classList.toggle("on",p.dataset.mode===h));const d=n.times(h).slice(0,10);te(".dd-list",r).innerHTML=d.length?d.map(p=>`<li class="${p.at===u?"me":""}"><span>${ix(p.name)}</span><b>${Br(p.ms)}</b></li>`).join(""):'<li class="empty">No times yet</li>'};f(),r.onclick=d=>{var m,g,_;const p=(m=d.target.closest("[data-mode]"))==null?void 0:m.dataset.mode;p&&(h=p,f());const v=(g=d.target.closest("[data-act]"))==null?void 0:g.dataset.act;v==="save"&&!c.disabled&&(n.saveTime(e,t,l.value.trim()||"Cy"),u=(_=n.times(e).find(y=>y.ms===t))==null?void 0:_.at,c.disabled=!0,c.textContent="Saved",h=e,f()),(v==="close"||d.target===r)&&(r.hidden=!0,this.emit("modal",!1)),v==="again"&&(r.hidden=!0,this.emit("modal",!1),this.emit("dashAgain"))}}}function ix(s){return String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const Ee=new URLSearchParams(location.search),Mt=new nx,Mi=()=>new Promise(s=>setTimeout(s,0));async function sx(s){const t=await fetch("./data/world.json");if(!t.ok)throw new Error(`Could not load campus data (HTTP ${t.status}).`);const e=+t.headers.get("content-length")||15e5;if(!t.body||!t.body.getReader)return t.json();const n=t.body.getReader(),i=[];let r=0;for(;;){const{done:l,value:c}=await n.read();if(l)break;i.push(c),r+=c.length,s(Math.min(r/e,1))}const o=new Uint8Array(r);let a=0;for(const l of i)o.set(l,a),a+=l.length;return JSON.parse(new TextDecoder().decode(o))}async function rx(){try{const s="./",t=await(await fetch(`${s}data/landcover.json`)).json(),e=await new yg().loadAsync(`${s}data/landcover.jpg`);return e.colorSpace=qn,e.anisotropy=4,e.generateMipmaps=!0,{tex:e,meta:t}}catch(s){return console.warn("landcover unavailable",s),null}}function ox(s,t){const e=[];if(!t.enabled)return e;const n=i=>{const r=[];for(let o=0;o<i.length;o+=2)r.push([i[o]/10,i[o+1]/10]);return r};for(const i of s.areas){if(i.k!=="water")continue;const r=n(i.p);let o=1/0,a=-1/0,l=1/0,c=-1/0;for(const[m,g]of r)o=Math.min(o,m),a=Math.max(a,m),l=Math.min(l,g),c=Math.max(c,g);const h=[],u=(i.holes||[]).map(n);for(let m=o;m<=a;m+=2.5)for(let g=l;g<=c;g+=2.5)Fe(m,g,r)&&!u.some(_=>Fe(m,g,_))&&h.push(t.height(m,g));h.length||h.push(t.height((o+a)/2,(l+c)/2)),h.sort((m,g)=>m-g);const f=h[Math.floor(h.length*.25)],d=(i.holes||[]).map(n);t.flatten(r,f-2.4,"max",0,d);const[p,v]=Ge(r);e.push({cx:p,cz:v,level:f})}if(s.stadium){const i=n(s.stadium.field||s.stadium.p),[r,o]=Ge(i),a=t.height(r,o),l=(c,h)=>{const[u,f]=Ge(c);return c.map(([d,p])=>{const v=d-u,m=p-f,g=Math.hypot(v,m)||1;return[d+v/g*h,p+m/g*h]})};t.flatten(l(i,14),a,"set")}for(const i of s.roads)i.b&&t.burnDeck(n(i.p),i.w);for(const i of s.points.fountain){const r=i.x/10,o=i.z/10,a=/Four Seasons/.test(i.n)?8:4,l=Array.from({length:16},(c,h)=>[r+Math.cos(h/16*6.283)*a,o+Math.sin(h/16*6.283)*a]);t.flatten(l,t.height(r,o),"set")}return e}async function ax(){var Oe;const s=document.getElementById("gl");let t;try{t=new P0({canvas:s,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ee.has("shot")})}catch{Mt.fatal("This browser could not start WebGL 2. Try a recent Chrome, Edge, Firefox or Safari.");return}t.outputColorSpace=Ve,t.toneMapping=Ha,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Hc,t.info.autoReset=!1;const e=new _h,n=new rn(60,innerWidth/innerHeight,.3,7e3);n.position.set(120,90,160),Mt.progress(.02,"Fetching the campus…");const i=await sx(U=>Mt.progress(.02+U*.6,"Fetching the campus…"));Mt.progress(.64,"Planting lawns and paving Lincoln Way…"),await Mi();const r=await rx(),o=Ee.get("terrain")==="0"?new Ys:await Ys.load("./"),a=ox(i,o),l=jg(i,r);for(const U of l.water){const j=a.find(It=>Math.abs(It.cx-Ge(U.ring)[0])<1&&Math.abs(It.cz-Ge(U.ring)[1])<1);U.level=j?j.level:o.height(...Ge(U.ring))}e.add(l.group),Mt.progress(.72,"Raising buildings…"),await Mi();const c=hv(i,o);e.add(c.mesh);const h=new yv(c.colliders,24,o);Mt.progress(.78,"Building the Campanile and Jack Trice…"),await Mi();const u=Pv(i,h,o);e.add(u.group);const f=Lv(i,o);f&&e.add(f);const d=Nv(i,h,o);d&&e.add(d);const p=Uv(i,h,o);if(p&&e.add(p.group),p&&o.enabled){const[U,j]=p.center;o.capBy((It,$t)=>h.fnHeight(It,$t),U-160,j-160,U+160,j+160,.5)}const v=o.enabled||Ee.get("drape")==="1";let m=null;if(v){e.remove(l.group);const U=p?p.decals:[];for(const j of U)(Oe=j.parent)==null||Oe.remove(j),j.position.y=0,j.material=new Ii({map:j.material.map,color:j.material.color,depthWrite:!1});m=new Zg(t,o,i,l,U),e.add(m.group)}Mt.progress(.84,"Planting trees…"),await Mi();const g=Tv(i,h,o);e.add(g.group),Mt.progress(.9,"Lighting the lamps…"),await Mi();const _=Av(i,h,l.roads,o);e.add(_.group);const y=new Gg(e),x=new wg(16769200,0,16,1.6);e.add(x);const T=new Xg(e),b=new jv(i,h.items.filter(U=>U.name),u.center);e.add(rv(i,b,h));const C=l.water.find(U=>!U.pool&&b.areaByName("Lake LaVerne")&&Fe(...Ge(b.areaByName("Lake LaVerne").ring),U.ring))||l.water.filter(U=>!U.pool).sort((U,j)=>Math.hypot(...Ge(U.ring))-Math.hypot(...Ge(j.ring)))[0];Mt.progress(.94,"Drawing the campus map…"),await Mi();const I=new Jv(i,h.items,r),w=new Qv(I,document.querySelector("#hud .mini")),M=new Fv(s),E=new Xv(e,h,l.water),V={...Hr,...on.get("look",{})};E.avatar.applyLook(V),Object.assign(E.fun,on.get("fun",{}));const N=new Yv(n,h);(()=>{const U=u.center;E.teleport(U[0]+2,U[1]+26,Math.PI),N.yaw=0,N.pitch=.18})();const F=new Zv(e,Kv(b,u.center,C),h);F.setIdleVisible(Mt.settings.beacons);const Y=[];for(const U of Object.keys(ts)){const j=b.buildingByName(U);if(j)Y.push({name:U,x:(j.x0+j.x1)/2,z:(j.z0+j.z1)/2,big:!0});else{const It=b.areaByName(U);if(It){const[$t,me]=Ge(It.ring);Y.push({name:U,x:$t,z:me,big:!0})}}}for(const U of b.regions)Y.push({name:U.name,x:U.x,z:U.z,minZoom:0});for(const U of b.buildings)!ts[U.name]&&U.area>600&&Y.push({name:U.name,x:(U.x0+U.x1)/2,z:(U.z0+U.z1)/2,minZoom:3.2});const et=new tx(I,document.getElementById("bigmap"),Y,(U,j)=>{if(F.running){Mt.toast("Teleporting is off during a Cyclone Dash.");return}mt(),E.teleport(U,j),N.cur.set(0,0,0),Mt.toast(`<b>Teleported</b> ${b.lookup(U,j)||b.region(U,j)}`,2600)}),$=()=>{var j;if(ot!=="play")return;(j=document.exitPointerLock)==null||j.call(document);const U=F.cps.filter(It=>!F.running||!It.done).map(It=>({x:It.x,z:It.z,color:"#f1be48",r:6}));U.push({x:E.bike.pos.x,z:E.bike.pos.z,color:"#7fb0d0",r:4}),document.getElementById("bigmap").hidden=!1,Mt.emit("modal",!0),et.open(E.pos.x,E.pos.z,E.yaw,U)},mt=()=>{document.getElementById("bigmap").hidden=!0,Mt.emit("modal",!1)};document.getElementById("bigmap").addEventListener("click",U=>{(U.target.closest("[data-act=close]")||U.target.id==="bigmap")&&mt()}),document.querySelector("#hud .mini").addEventListener("click",$),document.querySelector("#hud [data-act=map]").addEventListener("click",$),document.querySelector("#hud [data-act=settings]").addEventListener("click",()=>{var U;(U=document.exitPointerLock)==null||U.call(document),Mt.openSettings()}),document.querySelector("#hud .dp-quit").addEventListener("click",()=>{F.running&&(F.stop(),Mt.toast("Cyclone Dash abandoned.",2e3))});const ft=new Lg(t),q=new Ig(e,n);ft.addPass(q);let it=null;const Et=new hs(new rt(innerWidth,innerHeight),.4,.4,.9);ft.addPass(Et),ft.addPass(new Ng);let G="medium",D=!0;const Q=U=>{G=U;const j=Math.min(devicePixelRatio,U==="high"?2:U==="medium"?1.5:1);t.setPixelRatio(j),t.setSize(innerWidth,innerHeight,!1),ft.setPixelRatio(j),ft.setSize(innerWidth,innerHeight),D=U!=="low",t.shadowMap.enabled=!0,y.shadowsOn=U!=="low",y.setShadowSize(U==="high"?4096:U==="medium"?2048:1024,U==="high"?90:70),g.setShadows(U!=="low")},W=Ee.get("q")||(Mt.settings.quality==="auto"?M.isTouch?"low":"medium":Mt.settings.quality);Q(W),addEventListener("resize",()=>{n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),Q(G),w.resize()});const ht=Ee.has("t")?parseFloat(Ee.get("t")):null;Ee.get("wx")?T.override=Ee.get("wx"):Mt.settings.weather!=="live"&&(T.override=Mt.settings.weather),T.override||await Promise.race([T.fetchLive(),new Promise(U=>setTimeout(U,2500))]),T.snapNext();let _t="";const Tt=()=>ht!=null?Rc(new Date,ht):Mt.settings.timeMode==="custom"?Rc(new Date,+Mt.settings.hour):new Date,Ot=U=>{const j=Fa(U),It=Ee.get("season")||(Mt.settings.season!=="live"?Mt.settings.season:null),$t=It||`${j.month}-${j.day}`;if($t===_t)return;_t=$t;const me=Ic(j.month,j.day,It);Kg(l.uniforms,me),g.setSeason(me),m==null||m.invalidate(),tt=me};let tt=Ic(1,1),ot="loading",P=+(Ee.get("shot")||0),bt=0;const dt=U=>{if(U==="Campanile")return[u.center[0],o.height(...u.center)+18,u.center[1]];if(U==="Jack Trice Stadium"&&p)return[p.center[0],p.fieldY+8,p.center[1]];const j=b.buildingByName(U);if(j)return[(j.x0+j.x1)/2,(j.ground||0)+(j.top-(j.ground||0))*.6,(j.z0+j.z1)/2];const It=b.areaByName(U);if(It){const[$t,me]=Ge(It.ring);return[$t,o.height($t,me)+4,me]}return null},St=[{name:"Campanile",r:46,h:22,speed:.06,a0:.6},{name:"Beardshear Hall",r:110,h:44,speed:.04,a0:4.2},{name:"Memorial Union",r:150,h:52,speed:-.035,a0:2.4},{name:"Central Campus",r:260,h:110,speed:.03,a0:1.6},{name:"Parks Library",r:120,h:50,speed:.04,a0:3},{name:"Jack Trice Stadium",r:230,h:95,speed:.03,a0:5.4},{name:"Hilton Coliseum",r:150,h:60,speed:-.04,a0:.4},{name:"Lake LaVerne",r:140,h:40,speed:.035,a0:4.8}].map(U=>({...U,target:dt(U.name)})).filter(U=>U.target),vt=11,Bt=U=>{var j;ot=U,S=!1;for(const It of["settings","bigmap","dashdone"])document.getElementById(It).hidden=!0;M.capture=null,M.down.clear(),Mt.setState(U),M.enabled=U==="play",M.wantLock=U==="play"&&!M.isTouch,U!=="play"&&((j=document.exitPointerLock)==null||j.call(document)),U==="title"&&(bt=0,Mt.setShot(St[P%St.length].name,ts[St[P%St.length].name])),U==="play"&&(w.resize(),Mt.fadeHelp()),document.body.classList.toggle("touch-ui",M.isTouch),Mt.el.touch.hidden=!(U==="play"&&M.isTouch)};Mt.bindTitle(),Mt.on("play",()=>{Bt("play"),N.cur.set(0,0,0)}).on("customize",()=>Bt("custom")).on("customDone",()=>Bt(Rt==="play"?"play":"title")).on("menu",()=>{F.running&&F.stop(),Bt("title")}).on("modal",U=>{var j;S=U,U&&((j=document.exitPointerLock)==null||j.call(document)),M.down.clear()}).on("settings",U=>{U==="quality"&&Q(Mt.settings.quality==="auto"?G:Mt.settings.quality),U==="weather"&&(T.override=Mt.settings.weather==="live"?null:Mt.settings.weather,T.override||T.fetchLive()),U==="season"&&(_t=""),U==="northUp"&&(w.northUp=Mt.settings.northUp),U==="beacons"&&F.setIdleVisible(Mt.settings.beacons)}).on("fun",()=>{F.running&&(F.stop(),Mt.toast("Fun mode changed, so your Cyclone Dash was stopped."))}).on("promptAct",U=>{M.press(U),setTimeout(()=>M.release(U),120)}).on("dashAgain",()=>{const U=F.cps[0];E.teleport(U.x,U.z,0),N.cur.set(0,0,0)});let Rt="title";const R=Bt;Mt.on("customize",()=>{var U;Rt=ot,R("custom"),N.customT=0,(U=Mt.syncCustomize)==null||U.call(Mt)}),Mt.bindCustomize(()=>E.avatar.look,U=>{const j={...E.avatar.look,...U};E.avatar.applyLook(j),on.set("look",j)}),Mt.bindSettings(M,E.fun),w.northUp=Mt.settings.northUp;let S=!1;s.addEventListener("click",()=>{var U,j,It;ot==="play"&&!S&&!M.isTouch&&document.pointerLockElement!==s&&((It=(j=(U=s.requestPointerLock)==null?void 0:U.call(s))==null?void 0:j.catch)==null||It.call(j,()=>{}))}),addEventListener("keydown",U=>{var j;if(U.code==="Escape"){if(M.capture)return;if(!document.getElementById("bigmap").hidden){mt();return}if(!document.getElementById("dashdone").hidden){document.getElementById("dashdone").hidden=!0,Mt.emit("modal",!1);return}ot==="play"?Mt.el.settings.hidden?Mt.openSettings():Mt.closeSettings():ot==="custom"?Mt.emit("customDone"):Mt.el.settings.hidden||Mt.closeSettings()}ot==="title"&&U.code==="Enter"&&Mt.el.settings.hidden&&Mt.emit("play"),ot==="play"&&!S&&(U.code,(j=M.bindings.map)==null||j[0])}),document.addEventListener("pointerlockchange",()=>{ot==="play"&&document.pointerLockElement!==s&&!S&&!M.dragLook&&Mt.el.settings.hidden&&document.getElementById("bigmap").hidden&&Mt._lockedOnce&&Mt.openSettings(),document.pointerLockElement===s&&(Mt._lockedOnce=!0)});const X=document.querySelector("#hud .stick");M.onStick=(U,j,It,$t,me)=>{X.classList.toggle("on",U),U&&(X.style.left=j+"px",X.style.top=It+"px",X.firstElementChild.style.transform=`translate(${$t}px, ${me}px)`)},document.querySelectorAll("#hud .tb").forEach(U=>{const j=U.dataset.t,It=()=>j==="bike"&&E.mode!=="bike"&&E.pos.distanceTo(E.bike.pos)>2.6?"callBike":j;let $t=j;U.addEventListener("touchstart",me=>{me.preventDefault(),j==="sprint"?(M.touch.sprint=!M.touch.sprint,U.classList.toggle("on",M.touch.sprint)):($t=It(),M.press($t))},{passive:!1}),U.addEventListener("touchend",me=>{me.preventDefault(),j!=="sprint"&&M.release($t)},{passive:!1})});const st=b.buildingByName("Memorial Union"),ut=st?(()=>{let U=null;for(const j of st.ring)(!U||j[1]<U[1]-.5||Math.abs(j[1]-U[1])<6&&Math.abs(j[0]-(st.x0+st.x1)/2)<Math.abs(U[0]-(st.x0+st.x1)/2))&&(U=j);return U?[U[0],U[1]-3]:null})():null,at=b.points.find(U=>U.name==="Fountain of the Four Seasons");let Ft=on.get("zodiac",!1),O=-999,Z="",xt=0;const lt=Mt.el.fps;let gt=0,Ut=0,zt=0,Ct=0,Wt=0,kt=0,Kt=!1,z=0,yt=0;const nt=new Rh;let ct=0;const At=new L;if(window.__isu={ready:!1,teleport:(U,j,It)=>{E.teleport(U,j,It),N.cur.set(0,0,0)},play:()=>Mt.emit("play"),customize:()=>Mt.emit("customize"),cam:(U,j,It)=>{N.yaw=U,N.pitch=j,It&&(N.zoom=It)},view:U=>{N.viewIdx=U},H:(U,j)=>o.height(U,j),placeAt:(U,j)=>{E.pos.set(U,E.floorAt(U,j,999),j),E.vel.set(0,0,0),N.cur.set(0,0,0)},terrainOn:o.enabled,look:(U,j,It,$t,me,Me,Be=50)=>{it=new rn(Be,innerWidth/innerHeight,.3,7e3),it.position.set(U,j,It),it.lookAt($t,me,Me),document.getElementById("hud").style.visibility="hidden",E.pos.set($t,0,Me+2e3)},topdown:(U,j,It,$t)=>{const me=(U+It)/2,Me=(j+$t)/2,Be=(It-U)/2,ge=($t-j)/2;it=new js(-Be,Be,ge,-ge,1,3e3),it.position.set(me,1500,Me),it.up.set(0,0,-1),it.lookAt(me,0,Me),document.getElementById("hud").style.visibility="hidden",E.pos.set(me,0,Me),y.fogOff=!0},fun:U=>{E.fun.enabled=U,Mt.syncSettings()},press:(U,j=100)=>{M.press(U),setTimeout(()=>M.release(U),j)},hold:U=>M.press(U),release:U=>M.release(U),state:()=>({state:ot,pos:E.pos.toArray().map(U=>+U.toFixed(2)),mode:E.mode,place:b.current,dash:F.running}),stats:()=>({calls:t.info.render.calls,tris:t.info.render.triangles,geos:t.info.memory.geometries,tex:t.info.memory.textures,q:G}),scene:e,bldMesh:c.mesh,treesGroup:g.group,propsGroup:_.group,places:b,dash:F,player:E,world:i,stadiumTunnels:p==null?void 0:p.tunnels,lamps:_.lamps.length,zodiac:ut},Ee.get("at")){const[U,j,It]=Ee.get("at").split(",").map(Number);E.teleport(U,j,It||0)}if(Ee.get("cam")){const[U,j,It]=Ee.get("cam").split(",").map(Number);N.yaw=U,N.pitch=j,It&&(N.zoom=It)}Ee.get("view")&&(N.viewIdx=+Ee.get("view")),Ee.get("fun")&&(E.fun.enabled=Ee.get("fun")==="1"),Mt.progress(.98,"Almost there…"),await Mi(),Ot(Tt());{const U=Tt(),j=Oa(U),It=Lc(U),$t=T.update(.016,n.position,0);y.update(.016,0,j,It,$t.S,E.pos)}t.compile(e,n),Bt(Ee.has("play")?"play":Ee.has("custom")?"custom":"title"),Ee.has("custom")&&(Rt="title"),Mt.progress(1,"Welcome to Ames."),Mt.hideLoader();function Lt(){var Ln;requestAnimationFrame(Lt);const U=nt.getDelta(),j=Math.min(U,1/20);ct+=j;const It=Tt(),$t=Fa(It);Ot(It);const me=Oa(It),Me=Lc(It);if(ot==="play"&&!S){M.hit("map")&&$(),E.update(j,M,N.yaw);for(const Ce of E.events)Ce==="noBike"&&Mt.toast(M.isTouch?"Your bike is too far away. Tap <b>Bike</b> again to call it.":`Your bike is too far away. Press <b>${xe("callBike")}</b> to call it.`,2600),Ce==="slowDown"&&Mt.toast("Slow down before you hop off.",1800),Ce==="bikeCalled"&&Mt.toast("Your bike is parked beside you.",1800),Ce==="splash"&&!E._splashed&&(E._splashed=!0,Mt.toast("<b>Splash!</b> Lake LaVerne is chilly. Swim to shore.",3e3));N.update(j,M,E,Mt.settings.sens),document.body.classList.toggle("fp",N.first);const Jt=F.running?-1:F.nearestStart(E.pos.x,E.pos.z);M.hit("dash")&&!F.running&&Jt>=0&&(F.start(Jt,ct),F.mode=E.fun.enabled?"fun":"regular",Mt.flash(`Go! ${F.cps[Jt].name} · 1/${F.cps.length}`)),F.running&&(M.is("dash")?(xt+=j,xt>1.1&&(F.stop(),xt=0,Mt.toast("Cyclone Dash abandoned.",2e3))):xt=0);const ne=F.update(j,ct,E.pos,ct);ne!=null&&ne.hit&&Mt.flash(`${ne.hit.name} · ${ne.n}/${ne.total}${ne.finished,""}`),ne!=null&&ne.finished&&(Mt.flash("Finished!",1400),(Ln=document.exitPointerLock)==null||Ln.call(document),Mt.showDashDone(ne.finished,F.mode,F,E.avatar.look.name),F.stop());const be=[];if(E.mode!=="bike"&&E.pos.distanceTo(E.bike.pos)<2.6&&be.push({key:xe("bike"),text:"Ride your bike",act:"bike"}),E.mode==="bike"&&E.speed<.5&&be.push({key:xe("bike"),text:"Get off",act:"bike"}),Jt>=0&&be.push({key:xe("dash"),text:`Start Cyclone Dash at ${F.cps[Jt].name}`,act:"dash"}),E.mode==="swim"&&be.push({key:"",text:"Swimming"}),E.fun.enabled&&E.charge>.05&&be.push({key:"",text:`Charging ${Math.round(E.charge*100)}%`}),Mt.setPrompts(be),z-=j,z<=0){z=.25;const Ce=b.update(E.pos.x,E.pos.z,ct);Ce&&!F.running&&Mt.banner(Ce.title,Ce.sub),Mt.setWhere(b.current.place,b.current.region),ut&&Math.hypot(E.pos.x-ut[0],E.pos.z-ut[1])<3.2&&ct-O>60&&E.pos.y-o.height(E.pos.x,E.pos.z)<1&&(O=ct,Ft=!0,on.set("zodiac",!0),Mt.toast("<b>You stepped on the Zodiac!</b><br>Legend says you'll fail your next test. Toss a coin in the Fountain of the Four Seasons to break the curse.",7e3)),Ft&&at&&Math.hypot(E.pos.x-at.x,E.pos.z-at.z)<9&&(Ft=!1,on.set("zodiac",!1),Mt.toast("<b>Coin tossed.</b> The Zodiac curse is broken. Good luck on that test.",5e3,"gold"));const pn=`${$t.year}-${$t.month}-${$t.day}`;($t.hour>23.995||$t.hour<.02)&&Math.hypot(E.pos.x-u.center[0],E.pos.z-u.center[1])<18&&Z!==pn&&(Z=pn,Mt.banner("Midnight at the Campanile","Folklore says a kiss here makes you a true Iowa Stater"),b.banners.set("Campanile",ct),b.lastBanner=ct+4)}}else if(ot==="title"){if(bt+=j,bt>vt){bt=0,P=(P+1)%St.length;const fi=St[P];Mt.setShot(fi.name,ts[fi.name])}const Jt=St[P%St.length],ne=Jt.a0+bt*Jt.speed,be=Math.min(1,bt/1.2,(vt-bt)/.8);n.position.set(Jt.target[0]+Math.sin(ne)*Jt.r,Jt.target[1]-(Jt.name==="Campanile"?18:0)+Jt.h+Math.sin(bt*.2)*3,Jt.target[2]+Math.cos(ne)*Jt.r),n.lookAt(Jt.target[0],Jt.target[1],Jt.target[2]),n.fov!==50&&(n.fov=50,n.updateProjectionMatrix()),t.toneMappingExposure=.15+.85*Math.max(0,be);const Ce=T.current(),pn=Ih(Ce);Mt.setLive(`Ames ${Ir($t.hour)}<br>${Ce.unavailable?"Weather unavailable":`${Math.round(Ce.temp)}°F · ${pn.label}`} · ${lx(tt.name)}`)}else if(ot==="custom"){N.customT=(N.customT||0)+j;const Jt=E.yaw+Math.sin(N.customT*.35)*.6,ne=E.pos,be=innerWidth>640,Ce=be?4.2:6.2;E.obj.rotation.set(0,E.yaw,0),n.position.set(ne.x+Math.sin(Jt)*Ce,ne.y+1.45,ne.z+Math.cos(Jt)*Ce);const pn=be?.95:0;At.set(ne.x+Math.cos(Jt)*pn,ne.y+(be?.95:-.45),ne.z-Math.sin(Jt)*pn),n.lookAt(At),n.fov!==45&&(n.fov=45,n.updateProjectionMatrix()),E.obj.visible=!0,E.obj.position.copy(E.pos),E.avatar.animate(j,{speed:0,grounded:!0,vy:0,mode:"walk"})}ot!=="title"&&(t.toneMappingExposure=Ae(t.toneMappingExposure,1,3,j));const Be=ot==="play"||ot==="custom"?E.pos:At.copy(n.position).setY(0),ge=T.update(j,n.position,ct);y.update(j,ct,me,Me,ge.S,Be),y.dome.position.copy(n.position);const Pn=y.night;if(l.uniforms.uTime.value=ct,l.uniforms.uSkyHor.value.copy(y.horizon),l.uniforms.uSkyTop.value.copy(y.uniforms.uTop.value),m&&(Math.abs(l.uniforms.uSnow.value-ge.S.snowCover)>.04||Math.abs(l.uniforms.uWet.value-ge.S.wet)>.08)?(l.uniforms.uSnow.value=ge.S.snowCover,l.uniforms.uWet.value=ge.S.wet,m.invalidate()):m||(l.uniforms.uSnow.value=ge.S.snowCover,l.uniforms.uWet.value=ge.S.wet),c.uniforms.uNight.value=y.lampLevel,c.uniforms.uSnow.value=ge.S.snowCover,c.uniforms.uSkyHor.value.copy(y.horizon),c.uniforms.uSkyTop.value.copy(y.uniforms.uTop.value),c.uniforms.uLit.value=$t.hour>1&&$t.hour<6?.18:$t.hour>=23||$t.hour<=1?.35:.55,g.uniforms.uSnow.value=ge.S.snowCover,g.uniforms.uTime.value=ct,g.uniforms.uWind.value=ge.S.wind,g.update(n.position),_.update(ct,y.lampLevel),u.update($t.hour,Pn),Et.strength=.15+Pn*.4,x.intensity=Pn*9,x.position.set(E.pos.x,E.pos.y+3.2,E.pos.z),ot==="play"){if(yt-=j,yt<=0){yt=.5;const ne=ge.d;Mt.setClock(Ir($t.hour),ge.w.unavailable?"Weather unavailable":`${Math.round(ge.w.temp)}°F · ${ne.label}`),p&&p.update(Ir($t.hour),ge.w.unavailable?"":`${Math.round(ge.w.temp)}°F`)}const Jt=[];for(const ne of F.cps)!(F.running&&ne.done)&&(F.running||Mt.settings.beacons)&&Jt.push({x:ne.x,z:ne.z,color:"#f1be48",r:4});E.mode!=="bike"&&Jt.push({x:E.bike.pos.x,z:E.bike.pos.z,color:"#7fb0d0",r:3}),w.draw(E.pos.x,E.pos.z,E.yaw,N.yaw,Jt),Mt.dashPanel(F.running,F.elapsed,F.running?F.status(E.pos):[]),F.running&&Mt.dashArrows(Zt())}else if(p&&ot==="title"&&(yt-=j,yt<=0)){yt=1;const Jt=T.current();p.update(Ir($t.hour),Jt.unavailable?"":`${Math.round(Jt.temp)}°F`)}if(t.info.reset(),F.group.visible=ot==="play",it&&(q.camera=it,y.dome.position.copy(it.position)),m){const Jt=ot==="title"?St[P%St.length].target:null,ne=it?it.position:ot==="play"||ot==="custom"?E.pos:Jt?At.set(Jt[0],0,Jt[2]):n.position;m.update(ne),m.waterUniforms.uTime.value=ct,m.waterUniforms.uSkyHor.value.copy(y.horizon),m.waterUniforms.uSkyTop.value.copy(y.uniforms.uTop.value)}if(D?ft.render():t.render(e,it||n),M.endFrame(),gt+=U,Ut++,zt+=U,zt>.5&&(lt.hidden||(lt.textContent=`${Math.round(Ut/gt)} fps`),zt=0,gt=0,Ut=0),Mt.settings.quality==="auto"&&!Ee.get("q")&&(Ct+=U,Wt+=U,kt++,Ct>4)){const Jt=Wt/kt*1e3,ne=["low","medium","high"],be=ne.indexOf(G);Jt>26&&be>0?(Q(ne[be-1]),Kt=!0):Jt<11&&be<2&&kt>200&&!Kt&&(Q(ne[be+1]),Kt=!0),Ct=0,Wt=0,kt=0}window.__isu.ready||(window.__isu.ready=!0)}function Zt(){const U=[],j=innerWidth,It=innerHeight;for(const $t of F.cps){if($t.done)continue;At.set($t.x,$t.y+6,$t.z).project(n);const me=At.z>1;let Me=(At.x*.5+.5)*j,Be=(-At.y*.5+.5)*It;me&&(Me=j-Me,Be=It-Be);const ge=70,Pn=j>700?270:70,Ln=!me&&Me>Pn&&Me<j-ge&&Be>ge&&Be<It-ge;if(!Ln){const be=(Pn+j-ge)/2,Ce=It/2,pn=Me-be,fi=Be-Ce,Js=Math.min((j-ge-Pn)/2/Math.abs(pn||.001),(It/2-ge)/Math.abs(fi||.001));Me=be+pn*Js,Be=Ce+fi*Js}const Jt=Math.atan2(Be-It/2,Me-j/2)+Math.PI/2,ne=Math.round(Math.hypot(E.pos.x-$t.x,E.pos.z-$t.z));U.push({x:Me,y:Be,rot:Ln?Math.PI:Jt,label:`${$t.name} · ${ne} m`})}return U}function xe(U){var It;if(M.isTouch)return U==="dash"?"Tap":"";const j=(It=M.bindings[U])==null?void 0:It[0];return j?j.startsWith("Key")?j.slice(3):j:""}requestAnimationFrame(Lt),setTimeout(()=>{ev("./",M.isTouch?512:1024).then(U=>{const j=c.uniforms;j.uAlb.value=U.alb,j.uNR.value=U.nr,U.sizes.forEach((It,$t)=>j.uTexSize.value[$t].copy(It)),U.means.forEach((It,$t)=>j.uTexMean.value[$t].copy(It)),j.uTexOn.value=Ee.get("tex")==="0"?0:1,window.__isu.texReady=!0}).catch(U=>{console.warn("building textures unavailable",U),window.__isu.texReady=!0})},50)}function Ir(s){const t=Math.floor(s)%24,e=Math.floor(s%1*60);return`${(t+11)%12+1}:${String(e).padStart(2,"0")} ${t<12?"AM":"PM"}`}const lx=s=>s[0].toUpperCase()+s.slice(1);ax().catch(s=>{console.error(s),Mt.fatal(`Something went wrong while building the campus: ${s.message}`)});
